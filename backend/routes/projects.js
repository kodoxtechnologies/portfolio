const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// In-memory fallback projects (used when MongoDB not available)
let DEMO_PROJECTS = [
  {
    _id: '1', title: 'Smart Home Automation System',
    description: 'A comprehensive IoT solution for home automation including lighting, security, and energy management using ESP32 and MQTT protocol.',
    category: 'IoT', techStack: ['ESP32', 'MQTT', 'Node.js', 'React', 'MongoDB'], featured: true, order: 1
  },
  {
    _id: '2', title: 'Industrial IoT Monitor',
    description: 'Real-time industrial equipment monitoring with predictive maintenance alerts using sensor networks and machine learning.',
    category: 'IoT', techStack: ['Raspberry Pi', 'Python', 'TensorFlow', 'InfluxDB', 'Grafana'], featured: true, order: 2
  },
  {
    _id: '3', title: 'Smart Agriculture Platform',
    description: 'IoT-based precision agriculture solution monitoring soil moisture, temperature, and automating irrigation systems.',
    category: 'IoT', techStack: ['Arduino', 'LoRaWAN', 'Node-RED', 'React', 'MySQL'], featured: false, order: 3
  },
  {
    _id: '4', title: 'Kodox Business Suite',
    description: 'Full-stack ERP solution for SMEs with inventory management, billing, HR, and analytics dashboard.',
    category: 'Software', techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'], featured: true, order: 4
  },
  {
    _id: '5', title: 'E-Commerce Platform Pro',
    description: 'Scalable multi-vendor e-commerce platform with real-time order tracking, payment gateway integration, and admin panel.',
    category: 'Software', techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe'], featured: true, order: 5
  },
  {
    _id: '6', title: 'Healthcare Management System',
    description: 'Digital health platform for clinics with patient records, appointment scheduling, prescription management, and telemedicine.',
    category: 'Software', techStack: ['React', 'Django', 'PostgreSQL', 'WebRTC', 'AWS'], featured: false, order: 6
  }
];

const isMongoConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

let Project;
try { Project = require('../models/Project'); } catch {}

let hasSeededProjects = false;

// GET /api/projects
router.get('/', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const { category } = req.query;
      const result = category ? DEMO_PROJECTS.filter(p => p.category === category) : DEMO_PROJECTS;
      return res.json(result);
    }
    // Seed if empty, but only once per server run
    if (!hasSeededProjects) {
      const count = await Project.countDocuments();
      if (count === 0) await Project.insertMany(DEMO_PROJECTS.map(({ _id, ...p }) => p));
      hasSeededProjects = true;
    }

    const { category } = req.query;
    const filter = category ? { category } : {};
    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.json(DEMO_PROJECTS); // Always return demo data on error
  }
});

// POST /api/projects (admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const newProject = { _id: Date.now().toString(), ...req.body };
      DEMO_PROJECTS.push(newProject);
      return res.status(201).json(newProject);
    }
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// PUT /api/projects/:id (admin only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) {
      const index = DEMO_PROJECTS.findIndex(p => p._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: 'Not found' });
      DEMO_PROJECTS[index] = { ...DEMO_PROJECTS[index], ...req.body };
      return res.json(DEMO_PROJECTS[index]);
    }
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// DELETE /api/projects/:id (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    if (!isMongoConnected()) {
      DEMO_PROJECTS = DEMO_PROJECTS.filter(p => p._id !== req.params.id);
      return res.json({ message: 'Project deleted' });
    }
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
