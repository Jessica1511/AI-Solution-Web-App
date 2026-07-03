const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const auth = require('../middleware/auth');
const { validateService } = require('../middleware/validate');

// GET /api/services/public — Public (active services only)
router.get('/public', async (req, res) => {
  try {
    const services = await Service.find({ active: true }).sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    console.error('List public services error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/services — Admin (all services)
router.get('/', auth, async (req, res) => {
  try {
    const services = await Service.find({}).sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    console.error('List services error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/services/:id — Admin
router.get('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    console.error('Get service error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/services — Admin (create)
router.post('/', auth, validateService, async (req, res) => {
  try {
    const { name, icon, description, price, features, category, active } = req.body;
    const service = await Service.create({
      name, icon, description, price,
      features: features || [],
      category: category || 'other',
      active: active !== undefined ? active : true
    });
    res.status(201).json({ message: 'Service created', service });
  } catch (err) {
    console.error('Create service error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/services/:id — Admin (full update)
router.put('/:id', auth, validateService, async (req, res) => {
  try {
    const { name, icon, description, price, features, category, active } = req.body;
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { name, icon, description, price, features, category, active },
      { new: true, runValidators: true }
    );
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service updated', service });
  } catch (err) {
    console.error('Update service error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/services/:id — Admin
router.delete('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (err) {
    console.error('Delete service error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
