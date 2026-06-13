const express = require('express');
const router  = express.Router();
const bcrypt  = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const { User, LawyerProfile, CaseInquiry, LawyerLead, Transaction } = require('../models');
const { protect, authorize } = require('../middleware/auth');
const { generateInquiryId } = require('../utils/generator');

router.use(protect);
router.use(authorize('admin'));

// ── GET /api/admin/stats ─────────────────────────────────────────────────────
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalLawyers, pendingLawyers, approvedLawyers,
           totalInquiries, totalLeads, recentUsers] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ role: 'lawyer' }),
      LawyerProfile.countDocuments({ status: 'pending' }),
      LawyerProfile.countDocuments({ status: 'approved' }),
      CaseInquiry.countDocuments(),
      LawyerLead.countDocuments(),
      User.find({ role: 'user' }).sort({ createdAt: -1 }).limit(5).select('name email createdAt state gender userType')
    ]);

    res.json({
      success: true,
      stats: { totalUsers, totalLawyers, pendingLawyers, approvedLawyers, totalInquiries, totalLeads },
      recentUsers
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/analytics ─────────────────────────────────────────────────
// Returns: top laws, gender breakdown, user type, geography
router.get('/analytics', async (req, res) => {
  try {
    const { from, to } = req.query;
    const dateFilter = {};
    if (from) dateFilter.$gte = new Date(from);
    if (to) dateFilter.$lte = new Date(to);
    const inquiryMatch = Object.keys(dateFilter).length ? { createdAt: dateFilter } : {};

    // Top laws searched (from applicableLaws array in inquiries)
    const lawsAgg = await CaseInquiry.aggregate([
      { $match: inquiryMatch },
      { $unwind: '$applicableLaws' },
      { $group: { _id: '$applicableLaws.caseType', count: { $sum: 1 }, avgConfidence: { $avg: '$applicableLaws.confidence' } } },
      { $sort: { count: -1 } },
      { $limit: 15 }
    ]);

    // Gender breakdown (join with users)
    const genderAgg = await User.aggregate([
      { $match: { role: 'user' } },
      { $group: { _id: '$gender', count: { $sum: 1 } } }
    ]);

    // User type breakdown
    const userTypeAgg = await User.aggregate([
      { $match: { role: 'user' } },
      { $group: { _id: '$userType', count: { $sum: 1 } } }
    ]);

    // Geography breakdown (state)
    const geoAgg = await User.aggregate([
      { $match: { role: 'user', state: { $ne: '' } } },
      { $group: { _id: '$state', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);

    // Laws by gender (cross-tab)
    const lawsByGender = await CaseInquiry.aggregate([
      { $match: inquiryMatch },
      { $unwind: '$applicableLaws' },
      { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $group: {
        _id: { law: '$applicableLaws.caseType', gender: '$user.gender' },
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 } },
      { $limit: 50 }
    ]);

    // Laws by state (geography)
    const lawsByState = await CaseInquiry.aggregate([
      { $match: inquiryMatch },
      { $unwind: '$applicableLaws' },
      { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $match: { 'user.state': { $ne: '' } } },
      { $group: {
        _id: { law: '$applicableLaws.caseType', state: '$user.state' },
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 } },
      { $limit: 50 }
    ]);

    // Monthly trend (last 12 months)
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);
    const monthlyTrend = await CaseInquiry.aggregate([
      { $match: { createdAt: { $gte: twelveMonthsAgo } } },
      { $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 }
      }},
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      success: true,
      analytics: {
        topLaws: lawsAgg,
        genderBreakdown: genderAgg,
        userTypeBreakdown: userTypeAgg,
        geographyBreakdown: geoAgg,
        lawsByGender,
        lawsByState,
        monthlyTrend
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/lawyers ───────────────────────────────────────────────────
router.get('/lawyers', async (req, res) => {
  try {
    const { status = 'pending', page = 1, limit = 10 } = req.query;
    const filter = status !== 'all' ? { status } : {};
    const total   = await LawyerProfile.countDocuments(filter);
    const lawyers = await LawyerProfile.find(filter)
      .populate('userId', 'name email phone createdAt')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, total, pages: Math.ceil(total / limit), lawyers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/lawyer/:id ────────────────────────────────────────────────
router.get('/lawyer/:id', async (req, res) => {
  try {
    const profile = await LawyerProfile.findById(req.params.id).populate('userId', 'name email phone createdAt');
    if (!profile) return res.status(404).json({ success: false, message: 'Lawyer not found.' });
    res.json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/admin/lawyers/:id/verify ───────────────────────────────────────
router.put('/lawyers/:id/verify', async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;
    if (!['approved', 'rejected', 'suspended'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status.' });
    }

    const profile = await LawyerProfile.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    ).populate('userId', 'name email');

    if (!profile) return res.status(404).json({ success: false, message: 'Lawyer not found.' });

    res.json({ success: true, message: `Lawyer ${status}.`, profile: { id: profile._id, status, name: profile.userId?.name } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/admin/onboard-lawyer ──────────────────────────────────────────
// Admin creates a new lawyer account directly (no public signup)
router.post('/onboard-lawyer', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('phone').trim().notEmpty().withMessage('Phone is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('barCouncilNumber').trim().notEmpty().withMessage('Bar Council Number is required'),
  body('barCouncilState').trim().notEmpty().withMessage('Bar Council State is required'),
  body('yearsOfExperience').isNumeric().withMessage('Years of experience must be a number'),
  body('specializations').isArray({ min: 1 }).withMessage('At least one specialization required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('consultationFee').isNumeric().withMessage('Consultation fee must be a number')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array(), message: errors.array()[0].msg });
  }

  try {
    const { name, email, phone, password, barCouncilNumber, barCouncilState,
            yearsOfExperience, specializations, city, state, consultationFee, bio, languages } = req.body;

    // Check if email already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered.' });

    // Check Bar Council Number uniqueness
    const existingBar = await LawyerProfile.findOne({ barCouncilNumber });
    if (existingBar) return res.status(409).json({ success: false, message: 'Bar Council Number already registered.' });

    // Create user account
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, phone, password: hashed, role: 'lawyer' });

    // Create lawyer profile (auto-approved since admin is onboarding)
    const lawyerProfile = await LawyerProfile.create({
      userId: user._id,
      barCouncilNumber,
      barCouncilState,
      yearsOfExperience: parseInt(yearsOfExperience),
      specializations: Array.isArray(specializations) ? specializations : [specializations],
      city,
      state,
      languages: languages || [],
      bio: bio || '',
      feeStructure: { consultationFee: parseFloat(consultationFee), currency: 'INR' },
      isVerified: true,
      status: 'approved'
    });

    res.status(201).json({
      success: true,
      message: `Lawyer ${name} has been onboarded successfully. Login: ${email}`,
      user: { id: user._id, name, email, role: 'lawyer' },
      profile: { id: lawyerProfile._id, barCouncilNumber, status: 'approved' }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/users ─────────────────────────────────────────────────────
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '', gender = '', state = '', userType = '' } = req.query;
    const filter = { role: 'user' };
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
    if (gender) filter.gender = gender;
    if (state) filter.state = { $regex: state, $options: 'i' };
    if (userType) filter.userType = userType;

    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, total, pages: Math.ceil(total / limit), users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/inquiries ─────────────────────────────────────────────────
router.get('/inquiries', async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '', status = '', lawType = '' } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) filter.description = { $regex: search, $options: 'i' };
    if (lawType) filter['applicableLaws.caseType'] = { $regex: lawType, $options: 'i' };

    const total     = await CaseInquiry.countDocuments(filter);
    const inquiries = await CaseInquiry.find(filter)
      .populate('userId', 'name email state gender userType')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('inquiryId description applicableLaws status createdAt userId probabilityScores');

    res.json({ success: true, total, pages: Math.ceil(total / limit), inquiries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/export/users ──────────────────────────────────────────────
router.get('/export/users', async (req, res) => {
  try {
    const { gender = '', state = '', userType = '', from, to } = req.query;
    const filter = { role: 'user' };
    if (gender) filter.gender = gender;
    if (state) filter.state = { $regex: state, $options: 'i' };
    if (userType) filter.userType = userType;
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
    const data = users.map(u => ({
      Name: u.name,
      Email: u.email,
      Phone: u.phone,
      Gender: u.gender,
      State: u.state,
      City: u.city,
      UserType: u.userType,
      Joined: u.createdAt ? u.createdAt.toISOString().split('T')[0] : '',
      LastLogin: u.lastLogin ? u.lastLogin.toISOString().split('T')[0] : ''
    }));

    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/export/inquiries ─────────────────────────────────────────
router.get('/export/inquiries', async (req, res) => {
  try {
    const { lawType = '', status = '', from, to } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (lawType) filter['applicableLaws.caseType'] = { $regex: lawType, $options: 'i' };
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const inquiries = await CaseInquiry.find(filter)
      .populate('userId', 'name email state gender userType')
      .sort({ createdAt: -1 })
      .select('inquiryId description applicableLaws status createdAt userId probabilityScores');

    const data = inquiries.map(inq => ({
      InquiryID: inq.inquiryId,
      UserName: inq.userId?.name || '',
      UserEmail: inq.userId?.email || '',
      UserGender: inq.userId?.gender || '',
      UserState: inq.userId?.state || '',
      UserType: inq.userId?.userType || '',
      Laws: (inq.applicableLaws || []).map(l => l.caseType).join(' | '),
      Status: inq.status,
      WinProbability: (inq.probabilityScores || []).map(p => `${p.caseType}: ${p.overallScore}%`).join(' | '),
      Date: inq.createdAt ? inq.createdAt.toISOString().split('T')[0] : ''
    }));

    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/admin/export/analytics ─────────────────────────────────────────
router.get('/export/analytics', async (req, res) => {
  try {
    const lawsAgg = await CaseInquiry.aggregate([
      { $unwind: '$applicableLaws' },
      { $group: { _id: '$applicableLaws.caseType', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const data = lawsAgg.map(l => ({
      LawName: l._id,
      TimesSearched: l.count
    }));

    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
