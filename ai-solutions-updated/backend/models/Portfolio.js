const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true
  },
  icon: {
    type: String,
    default: '📁',
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  client: {
    type: String,
    default: '',
    trim: true
  },
  category: {
    type: String,
    default: 'other',
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  stats: [{
    num: String,
    lbl: String
  }],
  active: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
