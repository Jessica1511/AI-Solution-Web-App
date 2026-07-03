const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true
  },
  icon: {
    type: String,
    default: '🔧',
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  price: {
    type: String,
    required: [true, 'Price is required'],
    trim: true
  },
  features: [{
    type: String,
    trim: true
  }],
  category: {
    type: String,
    enum: ['ai', 'web', 'mobile', 'security', 'cloud', 'data', 'other'],
    default: 'other'
  },
  active: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
