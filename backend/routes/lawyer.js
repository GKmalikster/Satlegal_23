const express = require('express');
const router  = express.Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { User, LawyerProfile, LawyerLead, Transaction } = require('../models');
const { protect, authorize } = require('../middleware/auth');
const upload  = require('../middleware/upload');
const { generateTransactionId } = require('../utils/generator');
const { sendEmail, emailTemplates } = require('../utils/email');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'satlegal-secret', {
  expiresIn: process.env.JWT_EXPIRE || '7d'
});

// ── Lawyer Registration ───────────────────────────────────────────────────────
// POST /api/lawyer/register
router.post('/register', [
  body('name').trim().notEmpty(),
  body('email').isEmail().normalizeEmail(),
  body('phone').trim().notEmpty(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('barCouncilNumber').trim().notEmpty().withMessage('Bar Council Number required'),
  body('barCouncilState').trim().notEmpty(),
  body('yearsOfExperience').isInt({ min: 0 }),
  body('specializations').isArray({ min: 1 }).withMessage('At least one specialisation required'),
  body('city').trim().notEmpty(),
  body('state').trim().notEmpty(),
  body('consultationFee').isFloat({ min: 0 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

  try {
    const { name, email, phone, password, barCouncilNumber, barCouncilState,
            yearsOfExperience, specializations, city, state, languages, bio,
            consultationFee, hourlyRate, caseFilingFee, minimumFee,
            availabilityDays, availabilityHours } = req.body;

    const existingUser   = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ success: false, message: 'Email already registered.' });

    const existingBCN = await LawyerProfile.findOne({ barCouncilNumber });
    if (existingBCN) return res.status(409).json({ success: false, message: 'Bar Council Number already registered.' });

    const hashed = await bcrypt.hash(password, 10);
    const user   = await User.create({ name, email, phone, password: hashed, role: 'lawyer' });

    const profile = await LawyerProfile.create({
      userId:           user._id,
      barCouncilNumber,
      barCouncilState,
      yearsOfExperience: parseInt(yearsOfExperience),
      specializations:  Array.isArray(specializations) ? specializations : [specializations],
      city, state,
      languages:        languages || [],
      bio:              bio || '',
      feeStructure: {
        consultationFee: parseFloat(consultationFee),
        hourlyRate:      hourlyRate ? parseFloat(hourlyRate) : undefined,
        caseFilingFee:   caseFilingFee ? parseFloat(caseFilingFee) : undefined,
        minimumFee:      minimumFee ? parseFloat(minimumFee) : undefined
      },
      availability: {
        days:  availabilityDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        hours: availabilityHours || '9 AM - 6 PM'
      }
    });

    const token = signToken(user._id);
    res.status(201).json({
      success: true,
      message: 'Lawyer registration submitted. Your profile is under review. You will be notified once approved.',
      token,
      user:    { id: user._id, name, email, role: 'lawyer' },
      profile: { id: profile._id, status: profile.status }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// All routes below require lawyer login
router.use(protect);
router.use(authorize('lawyer', 'admin'));

// ── Lawyer Dashboard Stats ────────────────────────────────────────────────────
// GET /api/lawyer/dashboard
router.get('/dashboard', async (req, res) => {
  try {
    const profile = await LawyerProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ success: false, message: 'Lawyer profile not found.' });

    const [newLeads, acceptedLeads, completedLeads, recentLeads] = await Promise.all([
      LawyerLead.countDocuments({ lawyerId: profile._id, status: 'new' }),
      LawyerLead.countDocuments({ lawyerId: profile._id, status: 'accepted' }),
      LawyerLead.countDocuments({ lawyerId: profile._id, status: 'completed' }),
      LawyerLead.find({ lawyerId: profile._id }).sort({ createdAt: -1 }).limit(5)
    ]);

    res.json({
      success: true,
      profile: {
        id: profile._id,
        status: profile.status,
        stats: profile.stats
      },
      stats: { newLeads, acceptedLeads, completedLeads },
      recentLeads
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Update Lawyer Profile ─────────────────────────────────────────────────────
// PUT /api/lawyer/profile
router.put('/profile', async (req, res) => {
  try {
    const profile = await LawyerProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found.' });

    const allowed = ['bio', 'languages', 'city', 'state', 'specializations'];
    allowed.forEach(key => {
      if (req.body[key] !== undefined) profile[key] = req.body[key];
    });
    profile.updatedAt = new Date();
    await profile.save();

    res.json({ success: true, message: 'Profile updated.', profile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Update Fee Structure ──────────────────────────────────────────────────────
// PUT /api/lawyer/fee-structure
router.put('/fee-structure', async (req, res) => {
  try {
    const { consultationFee, hourlyRate, caseFilingFee, minimumFee } = req.body;
    const profile = await LawyerProfile.findOneAndUpdate(
      { userId: req.user._id },
      { $set: {
          'feeStructure.consultationFee': consultationFee,
          'feeStructure.hourlyRate':      hourlyRate,
          'feeStructure.caseFilingFee':   caseFilingFee,
          'feeStructure.minimumFee':      minimumFee,
          updatedAt: new Date()
        }
      },
      { new: true }
    );
    res.json({ success: true, message: 'Fee structure updated.', feeStructure: profile.feeStructure });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Update Availability ───────────────────────────────────────────────────────
// PUT /api/lawyer/availability
router.put('/availability', async (req, res) => {
  try {
    const { days, hours } = req.body;
    const profile = await LawyerProfile.findOneAndUpdate(
      { userId: req.user._id },
      { $set: { 'availability.days': days, 'availability.hours': hours, updatedAt: new Date() } },
      { new: true }
    );
    res.json({ success: true, message: 'Availability updated.', availability: profile.availability });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Upload Verification Documents ─────────────────────────────────────────────
// POST /api/lawyer/documents
router.post('/documents', upload.single('document'), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded.' });
  try {
    const { documentType } = req.body; // barCouncilCertificate | idProof | degreeCertificate
    const profile = await LawyerProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found.' });

    const docIdx = profile.verificationDocuments.findIndex(d => d.type === documentType);
    const doc = { type: documentType, url: req.file.filename, uploadedAt: new Date() };
    if (docIdx >= 0) profile.verificationDocuments[docIdx] = doc;
    else profile.verificationDocuments.push(doc);

    await profile.save();
    res.json({ success: true, message: 'Document uploaded.', document: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Get All Leads ─────────────────────────────────────────────────────────────
// GET /api/lawyer/leads
router.get('/leads', async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const profile = await LawyerProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found.' });

    const filter = { lawyerId: profile._id };
    if (status) filter.status = status;

    const total = await LawyerLead.countDocuments(filter);
    const leads = await LawyerLead.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, total, pages: Math.ceil(total / limit), leads });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Update Lead Status ────────────────────────────────────────────────────────
// PUT /api/lawyer/lead/:id
router.put('/lead/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;
    const profile = await LawyerProfile.findOne({ userId: req.user._id });

    const lead = await LawyerLead.findOne({ leadId: req.params.id, lawyerId: profile._id });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });

    if (lead.status === 'new') lead.viewedAt = new Date();
    lead.status       = status || lead.status;
    lead.lawyerNotes  = notes || lead.lawyerNotes;
    lead.respondedAt  = new Date();
    lead.updatedAt    = new Date();
    await lead.save();

    // Update lawyer stats
    if (status === 'accepted') {
      await LawyerProfile.findByIdAndUpdate(profile._id, { $inc: { 'stats.acceptedLeads': 1 } });
    }
    if (status === 'completed') {
      await LawyerProfile.findByIdAndUpdate(profile._id, { $inc: { 'stats.completedCases': 1 } });
    }

    res.json({ success: true, message: `Lead ${status}.`, lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Send Fee Quote ────────────────────────────────────────────────────────────
// POST /api/lawyer/lead/:id/quote
router.post('/lead/:id/quote', async (req, res) => {
  try {
    const { amount, description } = req.body;
    const profile = await LawyerProfile.findOne({ userId: req.user._id });

    const lead = await LawyerLead.findOneAndUpdate(
      { leadId: req.params.id, lawyerId: profile._id },
      { $set: { 'quotedFee.amount': amount, 'quotedFee.description': description, updatedAt: new Date() } },
      { new: true }
    );
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });

    res.json({ success: true, message: 'Quote sent.', lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Earnings Analytics ────────────────────────────────────────────────────────
// GET /api/lawyer/earnings
router.get('/earnings', async (req, res) => {
  try {
    const profile = await LawyerProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found.' });

    const completedLeads = await LawyerLead.find({
      lawyerId: profile._id,
      status: 'completed',
      'quotedFee.amount': { $gt: 0 }
    });

    const totalEarnings   = completedLeads.reduce((sum, l) => sum + (l.quotedFee?.amount || 0), 0);
    const pendingLeads    = await LawyerLead.countDocuments({ lawyerId: profile._id, status: 'accepted' });
    const acceptanceRate  = profile.stats.totalLeads > 0
      ? Math.round((profile.stats.acceptedLeads / profile.stats.totalLeads) * 100)
      : 0;

    res.json({
      success: true,
      earnings: {
        total: totalEarnings,
        completedCases: completedLeads.length,
        pendingCases: pendingLeads,
        acceptanceRate
      },
      stats: profile.stats
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
