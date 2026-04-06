const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config');
const { findById } = require('../models/user');

const authenticateJWT = (req, res, next) => {
  const token = req.headers.authorization &&
                req.headers.authorization.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token not provided' });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = findById(decoded.id);
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

module.exports = authenticateJWT;