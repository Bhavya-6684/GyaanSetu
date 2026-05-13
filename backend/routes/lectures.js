// routes/lectures.js
const express = require('express');
const router  = express.Router();
const { lectures, coins } = require('../db');

// GET /api/lectures?mentorId=xxx
router.get('/', (req, res) => {
  const { mentorId } = req.query;
  const result = mentorId ? lectures.getByMentor(mentorId) : lectures.getAll();
  res.json({ lectures: result });
});

// POST /api/lectures — mentor uploads a lecture
router.post('/', (req, res) => {
  const { mentorId, title, domain, type = 'free', price = 0, youtubeUrl, description = '' } = req.body;
  if (!mentorId || !title || !youtubeUrl) return res.status(400).json({ error: 'Missing required fields' });

  const lecture = lectures.add({ mentor_id: mentorId, title, domain, type, price, youtube_url: youtubeUrl, description });

  // Award 200 coins to mentor
  coins.award(mentorId, 200, `Lecture uploaded: ${title}`);

  res.status(201).json({ lecture, message: 'Lecture uploaded. +200 coins awarded.' });
});

// PATCH /api/lectures/:id/complete — student completes a lecture
router.patch('/:id/complete', (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: 'Missing userId' });
  const newBal = coins.award(userId, 50, 'Lecture completed');
  if (newBal === null) return res.status(404).json({ error: 'User not found' });
  res.json({ balance: newBal });
});

module.exports = router;
