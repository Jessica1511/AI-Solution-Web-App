const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const auth = require('../middleware/auth');
const { validatePortfolio } = require('../middleware/validate');

// GET /api/portfolio/public — Public
router.get('/public', async (req, res) => {
  try {
    const items = await Portfolio.find({ active: true }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('List public portfolio error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/portfolio — Admin (all)
router.get('/', auth, async (req, res) => {
  try {
    const items = await Portfolio.find({}).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('List portfolio error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/portfolio/:id — Admin
router.get('/:id', auth, async (req, res) => {
  try {
    const item = await Portfolio.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Portfolio item not found' });
    res.json(item);
  } catch (err) {
    console.error('Get portfolio error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/portfolio — Admin (create)
router.post('/', auth, validatePortfolio, async (req, res) => {
  try {
    const { name, icon, description, client, category, tags, stats, active } = req.body;
    const item = await Portfolio.create({
      name, icon, description, client, category,
      tags: tags || [],
      stats: stats || [],
      active: active !== undefined ? active : true
    });
    res.status(201).json({ message: 'Portfolio item created', item });
  } catch (err) {
    console.error('Create portfolio error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/portfolio/:id — Admin (update)
router.put('/:id', auth, validatePortfolio, async (req, res) => {
  try {
    const { name, icon, description, client, category, tags, stats, active } = req.body;
    const item = await Portfolio.findByIdAndUpdate(
      req.params.id,
      { name, icon, description, client, category, tags, stats, active },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: 'Portfolio item not found' });
    res.json({ message: 'Portfolio item updated', item });
  } catch (err) {
    console.error('Update portfolio error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/portfolio/:id — Admin
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Portfolio.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Portfolio item not found' });
    res.json({ message: 'Portfolio item deleted' });
  } catch (err) {
    console.error('Delete portfolio error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
