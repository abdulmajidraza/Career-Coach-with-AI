const express = require('express');
const router = express.Router();
const { generateInterviewKit } = require('../services/aiService');

router.post('/analyze', async (req, res) => {
  try {
    const { jobDescription, resume } = req.body;

    // Validation
    if (!jobDescription || !resume) {
      return res.status(400).json({ 
        error: 'Both job description and resume are required' 
      });
    }

    if (jobDescription.trim().length < 50) {
      return res.status(400).json({ 
        error: 'Job description is too short. Please provide more details.' 
      });
    }

    if (resume.trim().length < 100) {
      return res.status(400).json({ 
        error: 'Resume is too short. Please provide more details.' 
      });
    }

    // Generate interview kit
    const result = await generateInterviewKit(jobDescription, resume);
    
    res.json(result);
  } catch (error) {
    console.error('Error in /analyze:', error);
    res.status(500).json({ 
      error: 'Failed to generate interview kit',
      details: error.message 
    });
  }
});

module.exports = router;
