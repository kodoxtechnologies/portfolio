const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Connect to MongoDB — gracefully handles missing DB
let dbConnected = false;
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => { console.log('✅ MongoDB Connected'); dbConnected = true; })
  .catch(() => {
    console.warn('⚠️  MongoDB not available — running in DEMO mode.');
    console.warn('   Install MongoDB Community Edition to enable data persistence.');
    console.warn('   Download: https://www.mongodb.com/try/download/community');
  });

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/enquiries', require('./routes/enquiry'));
app.use('/api/projects', require('./routes/projects'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Kodox Backend Running 🚀', db: dbConnected ? 'connected' : 'demo mode', time: new Date() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Kodox Server running on port ${PORT}`);
});
