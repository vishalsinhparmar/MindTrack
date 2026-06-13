const mongoose = require('mongoose');

const wellnessEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true
  },
  mood: {
    type: Number,
    required: [true, 'Mood score is required'],
    min: [1, 'Mood score must be at least 1'],
    max: [10, 'Mood score cannot be more than 10']
  },
  stressLevel: {
    type: Number,
    required: [true, 'Stress level is required'],
    min: [1, 'Stress level must be at least 1'],
    max: [10, 'Stress level cannot be more than 10']
  },
  sleepHours: {
    type: Number,
    required: [true, 'Sleep hours is required'],
    min: [0, 'Sleep hours cannot be negative'],
    max: [24, 'Sleep hours cannot be more than 24']
  },
  studyHours: {
    type: Number,
    required: [true, 'Study hours is required'],
    min: [0, 'Study hours cannot be negative'],
    max: [24, 'Study hours cannot be more than 24']
  },
  journal: {
    type: String,
    required: [true, 'Journal entry is required'],
    trim: true,
    maxlength: [2000, 'Journal entry cannot be more than 2000 characters']
  }
}, {
  timestamps: true
});

// Index for efficient queries
wellnessEntrySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('WellnessEntry', wellnessEntrySchema);
