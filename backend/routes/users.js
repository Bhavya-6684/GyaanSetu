// routes/users.js
const express = require('express');
const router  = express.Router();
const { users } = require('../db');
const { v4: uuidv4 } = require('uuid');

// POST /api/auth/register
router.post('/auth/register', (req, res) => {
  const { name, email, password, role = 'student' } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  if (users.findByEmail(email)) return res.status(409).json({ error: 'Email already registered' });

  const user = users.create({
    id: uuidv4(), name, email, password, role,
    enrolled: [], progress: {}, coins: 0,
    created_at: new Date().toISOString()
  });
  const { password: _p, ...safe } = user;
  res.status(201).json({ user: safe });
});

// POST /api/auth/login
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.findByEmail(email);
  if (!user || user.password !== password) return res.status(401).json({ error: 'Invalid credentials' });
  const { password: _p, ...safe } = user;
  res.json({ user: safe });
});

// GET /api/users/:id
router.get('/:id', (req, res) => {
  const user = users.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password: _p, ...safe } = user;
  res.json({ user: safe });
});

module.exports = router;
