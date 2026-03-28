const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

function signToken(userId) {
  return jwt.sign({ userId: userId.toString() }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
}

function userResponse(user) {
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}

const register = async (req, res) => {
  try {
    const { email, password, role, name } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({
        message: 'email, password, and role are required',
      });
    }
    if (!['vendor', 'customer'].includes(role)) {
      return res.status(400).json({ message: 'role must be vendor or customer' });
    }
    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({
        message: 'password must be at least 6 characters',
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      email: email.toLowerCase().trim(),
      password: passwordHash,
      role,
      name: name || undefined,
    });

    const token = signToken(user._id);
    res.status(201).json({
      message: 'Registration successful',
      user: userResponse(user),
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    user.password = undefined;
    res.json({
      message: 'Login successful',
      user: userResponse(user),
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  register,
  login,
};
