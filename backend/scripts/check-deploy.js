/**
 * Pre-deployment Check Script
 * Run this before deploying to catch issues early.
 * Usage: node backend/scripts/check-deploy.js
 */

'use strict';

const path = require('path');
const fs   = require('fs');

let pass = 0, fail = 0, warn = 0;
const ok  = (msg) => { console.log('  ✅', msg); pass++; };
const err = (msg) => { console.log('  ❌', msg); fail++; };
const w   = (msg) => { console.log('  ⚠️ ', msg); warn++; };

console.log('\n═══════════════════════════════════════');
console.log('  SatLegal Pre-Deployment Check v2.0');
console.log('═══════════════════════════════════════\n');

// ── 1. Check required files exist ────────────────────────────────────────────
console.log('📁 File Structure:');
const requiredFiles = [
  'backend/server.js',
  'backend/models.js',
  'backend/laws-database.js',
  'backend/routes/auth.js',
  'backend/routes/user.js',
  'backend/routes/inquiry.js',
  'backend/routes/lawyer.js',
  'backend/routes/admin.js',
  'backend/middleware/auth.js',
  'backend/middleware/upload.js',
  'backend/utils/calculator.js',
  'backend/utils/email.js',
  'backend/utils/generator.js',
  'frontend/index.html',
  'frontend/css/styles.css',
  'frontend/js/api.js',
  'frontend/js/auth.js',
  'frontend/auth/login.html',
  'frontend/auth/signup.html',
  'frontend/auth/admin-login.html',
  'frontend/dashboard/user-dashboard.html',
  'frontend/dashboard/admin-dashboard.html',
  'frontend/dashboard/lawyer-dashboard.html',
  'frontend/dashboard/inquiry-detail.html',
  'package.json',
];

const root = path.join(__dirname, '../..');
for (const f of requiredFiles) {
  if (fs.existsSync(path.join(root, f))) ok(f);
  else err('MISSING: ' + f);
}

// ── 2. Check node_modules ─────────────────────────────────────────────────────
console.log('\n📦 Dependencies:');
const nm = path.join(root, 'node_modules');
if (fs.existsSync(nm)) {
  const required = ['express','mongoose','bcryptjs','jsonwebtoken','express-validator',
                    'express-rate-limit','helmet','cors','morgan','multer','nodemailer','dotenv'];
  for (const dep of required) {
    if (fs.existsSync(path.join(nm, dep))) ok(dep);
    else err('npm package missing: ' + dep + ' — run: npm install');
  }
} else {
  err('node_modules not found — run: npm install');
}

// ── 3. Check environment variables ───────────────────────────────────────────
console.log('\n🔧 Environment:');
try { require('dotenv').config({ path: path.join(root, '.env') }); } catch(e) {}

const envChecks = [
  ['MONGODB_URI', true,  'MongoDB connection string (required for database)'],
  ['JWT_SECRET',  true,  'JWT signing secret (required for auth)'],
  ['PORT',        false, 'Server port (defaults to 3000)'],
  ['NODE_ENV',    false, 'Environment (defaults to development)'],
  ['SMTP_USER',   false, 'Email SMTP user (optional – needed for emails)'],
];

for (const [key, required, desc] of envChecks) {
  if (process.env[key]) ok(`${key} = set`);
  else if (required)    err(`${key} NOT SET – ${desc}`);
  else                  w(`${key} not set (optional) – ${desc}`);
}

// ── 4. Test laws-database loads ───────────────────────────────────────────────
console.log('\n⚖️  Laws Database:');
try {
  const db = require('../laws-database');
  const laws = Array.isArray(db) ? db : [];
  ok(`Loaded ${laws.length} law entries`);
  if (typeof db.analyzeMultipleLaws === 'function') ok('analyzeMultipleLaws() available');
  else err('analyzeMultipleLaws() missing!');
  if (typeof db.getContextualQuestions === 'function') ok('getContextualQuestions() available');
  else err('getContextualQuestions() missing!');

  // Quick functional test
  const result = db.analyzeMultipleLaws('my employer fired me without notice', {});
  if (result && result.length > 0) ok('Law analysis returns results: ' + result[0].caseType);
  else w('Law analysis returned no results for test query');
} catch(e) {
  err('laws-database failed to load: ' + e.message);
}

// ── 5. Test generator ─────────────────────────────────────────────────────────
console.log('\n🔑 Utils:');
try {
  const gen = require('../utils/generator');
  const id = gen.generateInquiryId();
  if (id.startsWith('INQ-')) ok('generateInquiryId() works: ' + id);
  else err('generateInquiryId() returned unexpected: ' + id);
} catch(e) {
  err('generator failed: ' + e.message);
}

try {
  const { analyseLaws } = require('../utils/calculator');
  const r = analyseLaws('divorce cruelty husband', {});
  ok('calculator.analyseLaws() works: ' + (r[0]?.caseType || 'no results'));
} catch(e) {
  err('calculator failed: ' + e.message);
}

// ── 6. Summary ────────────────────────────────────────────────────────────────
console.log('\n═══════════════════════════════════════');
console.log(`  Results: ${pass} passed  |  ${warn} warnings  |  ${fail} failed`);
console.log('═══════════════════════════════════════');

if (fail === 0) {
  console.log('  🚀 Ready to deploy!\n');
  process.exit(0);
} else {
  console.log('  ❌ Fix the above errors before deploying.\n');
  process.exit(1);
}
