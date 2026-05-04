const mongoose = require('mongoose');

const interviewSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['mock', 'preparation', 'practice'],
    required: true
  },
  role: String,
  experience: String,
  jobDescription: String,
  resume: String,
  questions: [{
    question: String,
    answer: String,
    feedback: String,
    score: Number
  }],
  overallScore: Number,
  feedback: String,
  duration: Number,
  completedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
