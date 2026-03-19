const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// In-memory store (demo mode)
let demoEnquiries = [];
let nextId = 1;

const isMongoConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

let Enquiry;
try { Enquiry = require('../models/Enquiry'); } catch {}

// POST /api/enquiries (public)
router.post('/', async (req, res) => {
  try {
    const { name, phone, serviceType, message } = req.body;
    if (!name || !phone || !serviceType) {
      return res.status(400).json({ message: 'Name, phone, and service type are required' });
    }
    if (!isMongoConnected()) {
      const enquiry = { _id: String(nextId++), name, phone, serviceType, message: message || '', status: 'new', isRead: false, createdAt: new Date() };
      demoEnquiries.unshift(enquiry);
      return res.status(201).json({ message: 'Enquiry submitted successfully!', enquiry });
    }
    const enquiry = await Enquiry.create({ name, phone, serviceType, message });
    res.status(201).json({ message: 'Enquiry submitted successfully!', enquiry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/enquiries (admin)
router.get('/', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) return res.json(demoEnquiries);
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// GET /api/enquiries/stats (admin)
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.json({
        total: demoEnquiries.length,
        new: demoEnquiries.filter(e => e.status === 'new').length,
        iot: demoEnquiries.filter(e => e.serviceType === 'IoT').length,
        web: demoEnquiries.filter(e => e.serviceType === 'Web').length,
        both: demoEnquiries.filter(e => e.serviceType === 'Both').length,
      });
    }
    const [total, newCount, iotCount, webCount, bothCount] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'new' }),
      Enquiry.countDocuments({ serviceType: 'IoT' }),
      Enquiry.countDocuments({ serviceType: 'Web' }),
      Enquiry.countDocuments({ serviceType: 'Both' }),
    ]);
    res.json({ total, new: newCount, iot: iotCount, web: webCount, both: bothCount });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// PATCH /api/enquiries/:id (admin)
router.patch('/:id', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const idx = demoEnquiries.findIndex(e => e._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Not found' });
      demoEnquiries[idx] = { ...demoEnquiries[idx], ...req.body, isRead: true };
      return res.json(demoEnquiries[idx]);
    }
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { ...req.body, isRead: true }, { new: true });
    if (!enquiry) return res.status(404).json({ message: 'Not found' });
    res.json(enquiry);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// DELETE /api/enquiries/:id (admin)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) {
      demoEnquiries = demoEnquiries.filter(e => e._id !== req.params.id);
      return res.json({ message: 'Enquiry deleted' });
    }
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ message: 'Enquiry deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
