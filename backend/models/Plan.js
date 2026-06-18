const mongoose = require('mongoose');

const PlanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: [true, 'Please add a title for the study plan'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  subjects: {
    type: [String],
    required: [true, 'Please add at least one subject']
  },
  examDate: {
    type: Date,
    required: [true, 'Please add an exam date']
  },
  dailyHours: {
    type: Number,
    required: [true, 'Please add available daily study hours'],
    min: [1, 'Daily hours must be at least 1'],
    max: [24, 'Daily hours cannot exceed 24']
  },
  schedule: [{
    day: Number,
    date: Date,
    tasks: [{
      subject: String,
      durationMinutes: Number,
      topic: String, // generic string like "Review or Practice"
      completed: {
        type: Boolean,
        default: false
      }
    }]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Plan', PlanSchema);
