const express = require('express');
const router = express.Router();
const sendEmail = require('../sendEmail');

router.get('/', async (req, res) => {
  try {
    const testEmail = req.query.email || process.env.EMAIL_USER;
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a1a2e">
        <div style="background:#1a1a2e;padding:24px 32px;border-radius:8px 8px 0 0">
          <h2 style="color:#fff;margin:0;font-size:1.3rem">AI Solutions Ltd</h2>
        </div>
        <div style="background:#f9f9fb;padding:32px;border-radius:0 0 8px 8px;border:1px solid #e5e5ea;border-top:none">
          <p style="margin:0 0 8px;color:#555;font-size:0.9rem">Hello,</p>
          <div style="background:#fff;border-left:4px solid #1a1a2e;padding:20px 24px;border-radius:0 6px 6px 0;margin:20px 0;line-height:1.7;font-size:0.95rem">
            This is a test email from AI Solutions. If you received this, email sending is working correctly.
          </div>
          <hr style="border:none;border-top:1px solid #e5e5ea;margin:24px 0">
          <p style="margin:0;font-size:0.8rem;color:#888">Test email sent at ${new Date().toISOString()}</p>
        </div>
      </div>`;

    await sendEmail(testEmail, 'Test Email from AI Solutions', 'This is a test email.', html);
    res.json({ message: 'Test email sent successfully to ' + testEmail });
  } catch (err) {
    console.error('Test email error:', err.message);
    res.status(500).json({ message: 'Failed to send test email', error: err.message });
  }
});

module.exports = router;
