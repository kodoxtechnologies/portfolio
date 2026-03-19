const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const isMongoConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

let Admin;
try { Admin = require('../models/Admin'); } catch {}

// Demo admin credentials (used when MongoDB not available)
const DEMO_ADMIN = {
  _id: 'demo-admin',
  email: process.env.ADMIN_EMAIL || 'admin@kodox.com',
  password: process.env.ADMIN_PASSWORD || 'Kodox@Admin2024',
  name: 'Kodox Admin'
};

const seedAdmin = async () => {
  try {
    if (!isMongoConnected()) return;
    const count = await Admin.countDocuments();
    if (count === 0) {
      await Admin.create({ email: DEMO_ADMIN.email, password: DEMO_ADMIN.password, name: DEMO_ADMIN.name });
      console.log('✅ Default admin created');
    }
  } catch {}
};

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Please provide email and password' });

    if (!isMongoConnected()) {
      // Demo mode auth
      if (email !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      const token = jwt.sign(
        { id: DEMO_ADMIN._id, email: DEMO_ADMIN.email, name: DEMO_ADMIN.name },
        process.env.JWT_SECRET || 'kodox_secret',
        { expiresIn: '7d' }
      );
      return res.json({ token, admin: { id: DEMO_ADMIN._id, email: DEMO_ADMIN.email, name: DEMO_ADMIN.name } });
    }

    await seedAdmin();
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: admin._id, email: admin.email, name: admin.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({ token, admin: { id: admin._id, email: admin.email, name: admin.name } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/auth/verify
router.get('/verify', require('../middleware/auth'), (req, res) => {
  res.json({ admin: req.admin, valid: true });
});

module.exports = router;
