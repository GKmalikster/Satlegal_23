/**
 * Database Initialiser
 * Run: node backend/scripts/init-database.js
 * Creates indexes and default admin account
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const { User } = require('../models');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/satlegal';

async function init() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected');

    // Create admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@satlegal.in';
    const existing   = await User.findOne({ email: adminEmail });
    if (!existing) {
      const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123456', 10);
      await User.create({
        name:      'SatLegal Admin',
        email:     adminEmail,
        phone:     '+91-0000000000',
        password:  hashed,
        role:      'admin',
        isVerified: true,
        profileCompleted: true
      });
      console.log(`✅ Admin account created: ${adminEmail}`);
    } else {
      console.log(`ℹ️  Admin account already exists: ${adminEmail}`);
    }

    console.log('\n🎉 Database initialised successfully!');
    console.log(`🔐 Admin login: ${adminEmail} / ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`);
    console.log('⚠️  Change the admin password after first login!\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

init();
