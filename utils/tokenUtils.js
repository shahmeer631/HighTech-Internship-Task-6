const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const RefreshToken = require('../models/RefreshToken');

// Generate JWT access token
exports.generateAccessToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Generate refresh token
exports.generateRefreshToken = async (userId) => {
  const refreshToken = crypto.randomBytes(40).toString('hex');
  
  // Calculate expiry date (7 days from now)
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + 7);
  
  // Save refresh token to database
  await RefreshToken.create({
    token: refreshToken,
    user: userId,
    expiryDate
  });
  
  return refreshToken;
};

// Verify refresh token
exports.verifyRefreshToken = async (token) => {
  const refreshToken = await RefreshToken.findOne({ token });
  
  if (!refreshToken) {
    throw new Error('Invalid refresh token');
  }
  
  // Check if token is expired
  if (refreshToken.expiryDate < new Date()) {
    await RefreshToken.findByIdAndDelete(refreshToken._id);
    throw new Error('Refresh token expired');
  }
  
  return refreshToken.user;
};

// Delete refresh token (for logout)
exports.deleteRefreshToken = async (token) => {
  await RefreshToken.findOneAndDelete({ token });
};

// Delete all refresh tokens for a user (for forced logout)
exports.deleteAllUserRefreshTokens = async (userId) => {
  await RefreshToken.deleteMany({ user: userId });
};