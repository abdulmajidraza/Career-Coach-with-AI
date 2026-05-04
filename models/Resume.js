const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  analysis: {
    overallScore: Number,
    atsScore: Number,
    sections: {
      formatting: Number,
      keywords: Number,
      experience: Number,
      education: Number,
      skills: Number
    },
    atsKeywords: {
      found: [String],
      missing: [String]
    },
    strengths: [String],
    improvements: [String],
    atsIssues: [String]
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Resume', resumeSchema);
