/**
 * Database Seeder – Creates sample data for testing
 * Run: node backend/scripts/seed-database.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const { User, LawyerProfile, CaseInquiry, Transaction } = require('../models');
const { generateInquiryId, generateTransactionId } = require('../utils/generator');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/satlegal');
    console.log('✅ Connected to MongoDB\n');

    // Sample users
    const userPass = await bcrypt.hash('Test@1234', 10);
    const testUser = await User.findOneAndUpdate(
      { email: 'testuser@satlegal.in' },
      { name: 'Priya Sharma', email: 'testuser@satlegal.in', phone: '+91-9876543210', password: userPass, role: 'user' },
      { upsert: true, new: true }
    );
    console.log('👤 Test user: testuser@satlegal.in / Test@1234');

    // Sample lawyer
    const lawyerPass = await bcrypt.hash('Lawyer@1234', 10);
    const lawyerUser = await User.findOneAndUpdate(
      { email: 'lawyer@satlegal.in' },
      { name: 'Adv. Rajesh Kumar', email: 'lawyer@satlegal.in', phone: '+91-9123456789', password: lawyerPass, role: 'lawyer' },
      { upsert: true, new: true }
    );
    await LawyerProfile.findOneAndUpdate(
      { userId: lawyerUser._id },
      {
        userId: lawyerUser._id,
        barCouncilNumber: 'MH/12345/2010',
        barCouncilState:  'Maharashtra',
        yearsOfExperience: 14,
        specializations: [
          'Property – Boundary Dispute / Encroachment',
          'Property – Hindu Succession / Inheritance Dispute',
          'Civil – Partition Suit',
          'Family – Divorce (Hindu Marriage Act)'
        ],
        city: 'Mumbai', state: 'Maharashtra',
        languages: ['English', 'Hindi', 'Marathi'],
        bio: 'Experienced property and family law advocate with 14+ years of practice at Bombay High Court.',
        feeStructure: { consultationFee: 2000, hourlyRate: 5000, caseFilingFee: 10000, minimumFee: 5000 },
        availability: { days: ['Monday','Tuesday','Wednesday','Thursday','Friday'], hours: '10 AM - 6 PM' },
        status: 'approved'
      },
      { upsert: true }
    );
    console.log('⚖️  Test lawyer: lawyer@satlegal.in / Lawyer@1234 (approved)');

    // Sample inquiry
    const existing = await CaseInquiry.findOne({ userId: testUser._id });
    if (!existing) {
      const inquiry = await CaseInquiry.create({
        userId: testUser._id,
        inquiryId: generateInquiryId(),
        description: 'My father died without a will. I am his daughter. My brothers claim I have no right to ancestral property under Hindu law.',
        applicableLaws: [
          { caseType: 'Property – Hindu Succession / Inheritance Dispute', lawCategory: 'Family & Succession', actName: 'Hindu Succession Act, 1956 (Amended 2005)', confidence: 95, priority: 1 },
          { caseType: 'Civil – Partition Suit', lawCategory: 'Civil', actName: 'CPC Order 20 Rule 18', confidence: 80, priority: 2 }
        ],
        selectedLaws: ['Property – Hindu Succession / Inheritance Dispute'],
        status: 'assessed',
        assessments: [{
          caseType: 'Property – Hindu Succession / Inheritance Dispute',
          questions: [
            { question: 'Was your father Hindu?', answer: 'Yes', answeredAt: new Date() },
            { question: 'Did he die intestate (without a will)?', answer: 'Yes, without a will', answeredAt: new Date() },
            { question: 'Is the property ancestral or self-acquired?', answer: 'It is ancestral property', answeredAt: new Date() }
          ],
          completedAt: new Date()
        }],
        probabilityScores: [{
          caseType: 'Property – Hindu Succession / Inheritance Dispute',
          overallScore: 82,
          components: { evidence: 75, legalStrength: 90, procedural: 80, precedent: 82 },
          calculatedAt: new Date()
        }]
      });
      await Transaction.create([
        { transactionId: generateTransactionId(), userId: testUser._id, type: 'inquiry_created', inquiryId: inquiry._id, description: `Inquiry created: ${inquiry.inquiryId}` },
        { transactionId: generateTransactionId(), userId: testUser._id, type: 'assessment_completed', inquiryId: inquiry._id, description: 'Assessment completed for Hindu Succession Act' }
      ]);
      console.log(`📋 Sample inquiry created: ${inquiry.inquiryId}`);
    }

    console.log('\n🌱 Seed data loaded successfully!\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
