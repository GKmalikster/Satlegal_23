/**
 * Admin Account Creator
 * Creates the initial admin account for SatLegal
 *
 * Usage:
 *   node backend/scripts/create-admin.js
 *
 * Or with custom credentials:
 *   ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=MyPass123 node backend/scripts/create-admin.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const { User } = require('../models');

const ADMIN_EMAIL    = process.env.ADMIN_EMAIL    || 'admin@satlegal.in';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'SatLegal@Admin2024';
const ADMIN_NAME     = process.env.ADMIN_NAME     || 'SatLegal Administrator';

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/satlegal');
    console.log('✅ Connected to MongoDB\n');

    // Check if admin already exists
    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      if (existing.role === 'admin') {
        console.log(`ℹ️  Admin already exists: ${ADMIN_EMAIL}`);
        console.log('   Use ADMIN_EMAIL env var to create a different admin account.');
      } else {
        console.log(`⚠️  An account with email ${ADMIN_EMAIL} exists but is not an admin (role: ${existing.role}).`);
        console.log('   Please use a different ADMIN_EMAIL or manually update the role in MongoDB.');
      }
      await mongoose.disconnect();
      return;
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    const admin = new User({
      name:     ADMIN_NAME,
      email:    ADMIN_EMAIL,
      phone:    '+91-0000000000',
      password: hashedPassword,
      role:     'admin',
      status:   'active',
      userType: 'individual'
    });

    await admin.save();

    console.log('🔐 Admin account created successfully!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   Email    : ${ADMIN_EMAIL}`);
    console.log(`   Password : ${ADMIN_PASSWORD}`);
    console.log(`   Login URL: /auth/admin-login.html`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n⚠️  IMPORTANT: Change the admin password after first login!');
    console.log('   You can update it via the Profile tab in the admin dashboard.\n');

    await mongoose.disconnect();
    console.log('✅ Done.');
  } catch (err) {
    console.error('❌ Error creating admin:', err.message);
    process.exit(1);
  }
}

createAdmin();
