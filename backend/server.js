'use strict';

// ── Process-level crash protection ────────────────────────────────────────────
// Must be FIRST – catches any uncaught error before the server starts
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err.message);
  console.error(err.stack);
  // Don't exit on uncaught exceptions – keep the server alive
});

process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled Promise Rejection:', reason);
  // Don't exit – log and continue
});

// ── Environment ───────────────────────────────────────────────────────────────
try {
  require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
} catch (e) {
  // dotenv is optional – env vars may be injected by the platform
}

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const helmet   = require('helmet');
const morgan   = require('morgan');
const path     = require('path');
const fs       = require('fs');
const rateLimit = require('express-rate-limit');

const app = express();

// ── Auto-create uploads directory ────────────────────────────────────────────
const uploadsDir = path.join(__dirname, '../uploads');
try {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
} catch (e) {
  console.warn('⚠️  Could not create uploads dir:', e.message);
}

// ── Security & CORS ──────────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: '*', credentials: true }));

// ── Rate Limiting ────────────────────────────────────────────────────────────
try {
  const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
  const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30 });
  app.use('/api/', limiter);
  app.use('/api/auth/', authLimiter);
} catch (e) {
  console.warn('⚠️  Rate limiter setup failed (non-fatal):', e.message);
}

// ── Body Parsers ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Logging ──────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ── Static Files ─────────────────────────────────────────────────────────────
const frontendDir = path.join(__dirname, '../frontend');
app.use(express.static(frontendDir));
app.use('/uploads', express.static(uploadsDir));

// ── Database ─────────────────────────────────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/satlegal';
mongoose.set('strictQuery', false);
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('⚠️  MongoDB not connected (API routes need DB):', err.message));

// ── API Routes ────────────────────────────────────────────────────────────────
// Each route is loaded inside a try/catch so one bad route doesn't crash others
const routes = [
  ['/api/auth',      './routes/auth'],
  ['/api/user',      './routes/user'],
  ['/api/inquiry',   './routes/inquiry'],
  ['/api/lawyer',    './routes/lawyer'],
  ['/api/admin',     './routes/admin'],
  ['/api/analytics', './routes/analytics'],
];
for (const [mount, file] of routes) {
  try {
    app.use(mount, require(file));
    console.log('✅ Route loaded:', mount);
  } catch (e) {
    console.error('❌ Failed to load route', mount, ':', e.message);
  }
}

// ── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'running',
    version: '2.0.0',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()) + 's',
    timestamp: new Date().toISOString()
  });
});

// ── SPA Fallback ─────────────────────────────────────────────────────────────
// Serve index.html for all non-API routes (lets browser handle navigation)
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ success: false, message: 'API endpoint not found' });
  }
  res.sendFile(path.join(frontendDir, 'index.html'), (err) => {
    if (err) {
      res.status(500).send('Server error – frontend not found. Please check deployment.');
    }
  });
});

// ── Error Handler ─────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Express error:', err.message);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ success: false, message: 'File too large (max 10MB).' });
  }
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Server error' : err.message
  });
});

// ── Start (skip in Vercel serverless – Vercel calls the exported app directly) ─
if (process.env.VERCEL !== '1') {
  const PORT = parseInt(process.env.PORT, 10) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 SatLegal running on port ${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📂 Frontend: ${frontendDir}`);
    console.log(`🗄️  MongoDB: ${MONGODB_URI.includes('@') ? 'Atlas (cloud)' : 'localhost'}\n`);
  });
}

// Required for Vercel serverless
module.exports = app;
