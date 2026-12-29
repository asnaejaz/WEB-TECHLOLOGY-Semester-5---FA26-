const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../../models/User');
const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (String(password).length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) return res.status(400).json({ message: 'An account with this email already exists.' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name: String(name).trim(), email: normalizedEmail, password: passwordHash });
    req.session.regenerate(sessionError => {
      if (sessionError) return next(sessionError);
      req.session.user = { id: user._id.toString(), name: user.name, email: user.email };
      req.session.save(saveError => {
        if (saveError) return next(saveError);
        res.status(201).json({ message: 'Account created successfully.', user: req.session.user });
      });
    });
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ message: 'Email is already registered.' });
    next(error);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
    const user = await User.findOne({ email: String(email).trim().toLowerCase() });
    if (!user) return res.status(401).json({ message: 'Invalid email or password.' });
    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) return res.status(401).json({ message: 'Invalid email or password.' });

    req.session.regenerate(sessionError => {
      if (sessionError) return next(sessionError);
      req.session.user = { id: user._id.toString(), name: user.name, email: user.email };
      req.session.save(saveError => {
        if (saveError) return next(saveError);
        res.status(200).json({ message: 'Login successful.', user: req.session.user });
      });
    });
  } catch (error) { next(error); }
});

// POST /api/auth/logout — destroys the login session
router.post('/logout', (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);
    res.clearCookie('coco.sid');
    res.status(200).json({ message: 'Logged out successfully.' });
  });
});

module.exports = router;
