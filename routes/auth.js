// routes/auth.js
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { jwtSecret, jwtExpiresIn } = require('../config');
const { findByUsername, findById } = require('../models/user');
const router = express.Router();
const authenticateJWT = require('../middleware/auth');

// Fungsi untuk membuat token JWT
const generateToken = (user) => {
    return jwt.sign({ id: user.id }, jwtSecret, { expiresIn:
jwtExpiresIn });
};

// Login dan menghasilkan token JWT
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = findByUsername(username);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: 'User not found'
    });
  }

  const isPasswordValid = bcrypt.compareSync(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  const token = jwt.sign({ id: user.id }, jwtSecret, {
    expiresIn: jwtExpiresIn
  });

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: {
        id: user.id,
        username: user.username,
        robux: user.robux,
        totalFriends: user.friends
      },
      token: token
    }
  });
});

// Rute yang dilindungi
router.get('/protected', authenticateJWT, (req, res) => {
    res.json({ message: 'This is protected data', user:req.user });
});

module.exports = router;