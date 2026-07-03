const express = require('express');
const router = express.Router();

// POST /api/chat — Public (proxies to Google Gemini API securely server-side)
router.post('/', async (req, res) => {
  try {
    const { messages, system } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ message: 'messages array is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({ message: 'Chat service not configured' });
    }

    // Gemini uses "user"/"model" roles (not "assistant"), and a "contents" array
    // of { role, parts: [{ text }] } instead of Anthropic's { role, content } shape.
    const contents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents,
          ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {})
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      // Surface a clear, user-friendly reason in the server logs so this is easy
      // to diagnose in future (e.g. bad/revoked key, rate limit, quota exceeded).
      console.error('Gemini API error:', response.status, data.error?.message || data);

      let friendlyMessage = data.error?.message || 'Chat API error';
      if (response.status === 400 || response.status === 401 || response.status === 403) {
        friendlyMessage = 'Chat service authentication failed — check GEMINI_API_KEY in .env';
      } else if (response.status === 429) {
        friendlyMessage = 'Chat service is busy right now (rate limit/quota) — please try again in a moment.';
      }

      return res.status(response.status).json({ message: friendlyMessage });
    }

    // Convert Gemini's response shape into the same { content: [{ text }] } shape
    // the frontend already expects (originally written for the Anthropic API),
    // so index.html needs zero changes.
    const replyText =
      data.candidates?.[0]?.content?.parts?.map(p => p.text).join('') ||
      "I'm sorry, I couldn't generate a response. Please try again.";

    res.json({ content: [{ text: replyText }] });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
