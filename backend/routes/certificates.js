// routes/certificates.js
const express = require('express');
const router  = express.Router();
const { certificates, coins } = require('../db');

// POST /api/certificates — issue certificate for course completion
router.post('/', (req, res) => {
  const { userId, courseId, courseName, mentorName, studentName, completionDate } = req.body;
  if (!userId || !courseId || !courseName) return res.status(400).json({ error: 'Missing required fields' });

  const existing = certificates.findByUserAndCourse(userId, courseId);
  if (existing) return res.status(409).json({ error: 'Certificate already issued', certificate: existing });

  // Award 500 coins for course completion
  coins.award(userId, 500, `Course completed: ${courseName}`);

  const cert = certificates.add({
    user_id: userId,
    course_id: courseId,
    course_name: courseName,
    mentor_name: mentorName || 'GyanSetu Mentor',
    student_name: studentName || '',
    completion_date: completionDate || new Date().toLocaleDateString('en-IN')
  });

  res.status(201).json({ certificate: cert, message: 'Certificate issued. +500 coins awarded.' });
});

// GET /api/certificates/:userId
router.get('/:userId', (req, res) => {
  res.json({ certificates: certificates.getByUser(req.params.userId) });
});

module.exports = router;
