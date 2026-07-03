const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Event name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  time: {
    type: String,
    default: '',
    trim: true
  },
  status: {
    type: String,
    enum: ['ongoing', 'upcoming', 'past'],
    default: 'upcoming'
  },
  registrationOpen: {
    type: Boolean,
    default: true
  },
  location: {
    type: String,
    default: '',
    trim: true
  },
  image: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
