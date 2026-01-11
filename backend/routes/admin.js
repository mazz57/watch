const express = require('express');
const jwt = require('jsonwebtoken');
const { getDB } = require('../db');

const router = express.Router();

// Login endpoint
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const db = getDB();
  const admin = db.admin;

  // Simple credentials check
  if (email === admin.email && password === admin.password) {
    const token = jwt.sign(
      { email: admin.email },
      process.env.JWT_SECRET || 'secret-key',
      { expiresIn: '24h' }
    );

    return res.json({
      success: true,
      token,
      message: 'Login successful'
    });
  }

  res.status(401).json({
    success: false,
    message: 'Invalid credentials'
  });
});

module.exports = router;
