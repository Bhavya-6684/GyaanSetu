// routes/coins.js
const express = require('express');
const router  = express.Router();
const { users, coins } = require('../db');

// GET /api/coins/:userId
router.get('/:userId', (req, res) => {
  const user = users.findById(req.params.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ balance: user.coins || 0, history: coins.getHistory(req.params.userId) });
});

// POST /api/coins/award
router.post('/award', (req, res) => {
  const { userId, amount, reason } = req.body;
  if (!userId || !amount) return res.status(400).json({ error: 'Missing userId or amount' });
  const newBalance = coins.award(userId, amount, reason || 'Award');
  if (newBalance === null) return res.status(404).json({ error: 'User not found' });
  res.json({ balance: newBalance });
});

// POST /api/coins/withdraw
router.post('/withdraw', (req, res) => {
  const { userId, payMethod = 'UPI', payDetail = '' } = req.body;
  if (!userId) return res.status(400).json({ error: 'Missing userId' });
  const newBalance = coins.deduct(userId, 1000, `Withdrawal ₹10 via ${payMethod} to ${payDetail}`);
  if (newBalance === false) return res.status(400).json({ error: 'Insufficient coins. Need 1000 coins.' });
  res.json({ balance: newBalance, message: '₹10 withdrawal queued. Payment in 2-3 business days.' });
});

module.exports = router;
