const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');
const auth = require('../middleware/auth');
const { validateRegistration } = require('../middleware/validate');

// POST /api/registrations — Public (submit registration)
router.post('/', validateRegistration, async (req, res) => {
  try {
    const { name, email, phone, program } = req.body;
    const registration = await Registration.create({ name, email, phone, program });
    res.status(201).json({ message: 'Registration submitted', registration });
  } catch (err) {
    console.error('Create registration error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/registrations — Admin (all)
router.get('/', auth, async (req, res) => {
  try {
    const registrations = await Registration.find({}).sort({ createdAt: -1 });
    res.json(registrations);
  } catch (err) {
    console.error('List registrations error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/registrations/:id — Admin
router.get('/:id', auth, async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });
    res.json(registration);
  } catch (err) {
    console.error('Get registration error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/registrations/:id — Admin (update status/notes)
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, email, phone, program, status, notes } = req.body;
    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, program, status, notes },
      { new: true, runValidators: true }
    );
    if (!registration) return res.status(404).json({ message: 'Registration not found' });
    res.json({ message: 'Registration updated', registration });
  } catch (err) {
    console.error('Update registration error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/registrations/:id — Admin
router.delete('/:id', auth, async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });
    res.json({ message: 'Registration deleted' });
  } catch (err) {
    console.error('Delete registration error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
