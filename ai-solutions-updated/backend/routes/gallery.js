const express = require('express');
const router = express.Router();
const Gallery = require('../models/Gallery');
const auth = require('../middleware/auth');
const { validateGallery } = require('../middleware/validate');

// GET /api/gallery/public — Public
router.get('/public', async (req, res) => {
  try {
    const images = await Gallery.find({}).sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    console.error('List public gallery error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/gallery — Admin (all)
router.get('/', auth, async (req, res) => {
  try {
    const images = await Gallery.find({}).sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    console.error('List gallery error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/gallery/:id — Admin
router.get('/:id', auth, async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id);
    if (!image) return res.status(404).json({ message: 'Gallery image not found' });
    res.json(image);
  } catch (err) {
    console.error('Get gallery error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/gallery — Admin (create)
router.post('/', auth, validateGallery, async (req, res) => {
  try {
    const { title, imageUrl, description, category, event } = req.body;
    const image = await Gallery.create({
      title: title || 'Gallery Image',
      imageUrl,
      description: description || '',
      category: category || 'general',
      event: event || null
    });
    res.status(201).json({ message: 'Image added', image });
  } catch (err) {
    console.error('Create gallery error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/gallery/:id — Admin (update)
router.put('/:id', auth, validateGallery, async (req, res) => {
  try {
    const { title, imageUrl, description, category, event } = req.body;
    const image = await Gallery.findByIdAndUpdate(
      req.params.id,
      { title, imageUrl, description, category, event },
      { new: true, runValidators: true }
    );
    if (!image) return res.status(404).json({ message: 'Gallery image not found' });
    res.json({ message: 'Image updated', image });
  } catch (err) {
    console.error('Update gallery error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/gallery/:id — Admin
router.delete('/:id', auth, async (req, res) => {
  try {
    const image = await Gallery.findByIdAndDelete(req.params.id);
    if (!image) return res.status(404).json({ message: 'Gallery image not found' });
    res.json({ message: 'Image deleted' });
  } catch (err) {
    console.error('Delete gallery error:', err.message);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
