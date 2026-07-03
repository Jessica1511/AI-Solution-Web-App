const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const auth = require('../middleware/auth');
const sendEmail = require('../sendEmail');
const { validateEnquiry, validateReply, validateStatus } = require('../middleware/validate');

// POST /api/enquiries — Public
router.post('/', validateEnquiry, async (req, res) => {
  try {
    const { name, email, phone, companyName, country, jobTitle, jobDetails } = req.body;
    const enquiry = await Enquiry.create({ name, email, phone, companyName, country, jobTitle, jobDetails });
    res.status(201).json({ message: 'Enquiry submitted successfully', enquiry });
  } catch (err) {
    console.error('Create enquiry error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/enquiries — Admin
router.get('/', auth, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const { status } = req.query;
    const filter = status ? { status } : {};
    const total = await Enquiry.countDocuments(filter);
    const enquiries = await Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    res.json({ enquiries, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error('List enquiries error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/enquiries/:id — Admin
router.get('/:id', auth, async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
    res.json(enquiry);
  } catch (err) {
    console.error('Get enquiry error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PATCH /api/enquiries/:id/status — Admin
router.patch('/:id/status', auth, validateStatus, async (req, res) => {
  try {
    const { status } = req.body;
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    );
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
    res.json(enquiry);
  } catch (err) {
    console.error('Update status error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/enquiries/:id/reply — Admin sends email reply to customer
router.post('/:id/reply', auth, validateReply, async (req, res) => {
  try {
    const { subject, message } = req.body;

    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a1a2e">
        <div style="background:#1a1a2e;padding:24px 32px;border-radius:8px 8px 0 0">
          <h2 style="color:#fff;margin:0;font-size:1.3rem">AI Solutions Ltd</h2>
        </div>
        <div style="background:#f9f9fb;padding:32px;border-radius:0 0 8px 8px;border:1px solid #e5e5ea;border-top:none">
          <p style="margin:0 0 8px;color:#555;font-size:0.9rem">Hello <strong>${enquiry.name}</strong>,</p>
          <div style="background:#fff;border-left:4px solid #1a1a2e;padding:20px 24px;border-radius:0 6px 6px 0;margin:20px 0;white-space:pre-wrap;line-height:1.7;font-size:0.95rem">${message.replace(/\n/g, '<br>')}</div>
          <hr style="border:none;border-top:1px solid #e5e5ea;margin:24px 0">
          <p style="margin:0;font-size:0.8rem;color:#888">This is a reply to your enquiry submitted from AI Solutions Ltd website.<br>
          Reference: Enquiry #${enquiry._id}</p>
        </div>
      </div>`;

    await sendEmail(enquiry.email, subject, message, html);

    if (enquiry.status === 'new') {
      await Enquiry.findByIdAndUpdate(req.params.id, { status: 'in-progress' });
    }

    res.json({ message: 'Reply sent successfully to ' + enquiry.email });
  } catch (err) {
    console.error('Reply error:', err.message);
    res.status(500).json({ message: 'Failed to send reply' });
  }
});

// DELETE /api/enquiries/:id — Admin
router.delete('/:id', auth, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
    res.json({ message: 'Enquiry deleted' });
  } catch (err) {
    console.error('Delete enquiry error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
