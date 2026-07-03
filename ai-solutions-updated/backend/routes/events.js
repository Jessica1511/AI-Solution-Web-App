const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const auth = require('../middleware/auth');
const { validateEvent } = require('../middleware/validate');

// GET /api/events/public — Public (all events)
router.get('/public', async (req, res) => {
  try {
    const events = await Event.find({}).sort({ date: -1 });
    res.json(events);
  } catch (err) {
    console.error('List public events error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/events — Admin (all events)
router.get('/', auth, async (req, res) => {
  try {
    const events = await Event.find({}).sort({ date: -1 });
    res.json(events);
  } catch (err) {
    console.error('List events error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/events/:id — Admin
router.get('/:id', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    console.error('Get event error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/events — Admin (create)
router.post('/', auth, validateEvent, async (req, res) => {
  try {
    const { name, description, date, time, status, registrationOpen, location, image } = req.body;
    const event = await Event.create({
      name, description, date, time,
      status: status || 'upcoming',
      registrationOpen: registrationOpen !== undefined ? registrationOpen : true,
      location: location || '',
      image: image || ''
    });
    res.status(201).json({ message: 'Event created', event });
  } catch (err) {
    console.error('Create event error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/events/:id — Admin (full update)
router.put('/:id', auth, validateEvent, async (req, res) => {
  try {
    const { name, description, date, time, status, registrationOpen, location, image } = req.body;
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { name, description, date, time, status, registrationOpen, location, image },
      { new: true, runValidators: true }
    );
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event updated', event });
  } catch (err) {
    console.error('Update event error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/events/:id — Admin
router.delete('/:id', auth, async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) {
    console.error('Delete event error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
