const express = require('express');
const router  = express.Router();
const bcrypt  = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const { User, CaseInquiry, Transaction } = require('../models');
const { protect } = require('../middleware/auth');

// All user routes require login
router.use(protect);

// GET /api/user/profile
router.get('/profile', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password -resetPasswordToken -verificationToken');
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/user/profile
router.put('/profile', [
  body('name').optional().trim().notEmpty(),
  body('phone').optional().trim().notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  try {
    const { name, phone, gender, state, city, userType } = req.body;
    const updates = {};
    if (name)     updates.name     = name;
    if (phone)    updates.phone    = phone;
    if (gender)   updates.gender   = gender;
    if (state !== undefined) updates.state = state;
    if (city !== undefined)  updates.city  = city;
    if (userType) updates.userType = userType;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json({ success: true, message: 'Profile updated.', user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/user/change-password
router.put('/change-password', [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 6 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  try {
    const user = await User.findById(req.user._id);
    const match = await bcrypt.compare(req.body.currentPassword, user.password);
    if (!match) return res.status(400).json({ success: false, message: 'Current password is incorrect.' });

    user.password = await bcrypt.hash(req.body.newPassword, 10);
    await user.save();
    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/user/inquiries
router.get('/inquiries', async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = { userId: req.user._id };
    if (status) filter.status = status;

    const total     = await CaseInquiry.countDocuments(filter);
    const inquiries = await CaseInquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('inquiryId description applicableLaws selectedLaws status createdAt updatedAt');

    res.json({
      success: true,
      total,
      pages: Math.ceil(total / limit),
      page: parseInt(page),
      inquiries
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/user/transactions
router.get('/transactions', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const total = await Transaction.countDocuments({ userId: req.user._id });
    const transactions = await Transaction.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, total, transactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/user/dashboard-stats
router.get('/dashboard-stats', async (req, res) => {
  try {
    const userId = req.user._id;
    const [totalInquiries, assessedInquiries, lawyerRequested, recentInquiries, recentTransactions] = await Promise.all([
      CaseInquiry.countDocuments({ userId }),
      CaseInquiry.countDocuments({ userId, status: 'assessed' }),
      CaseInquiry.countDocuments({ userId, lawyerRequested: true }),
      CaseInquiry.find({ userId }).sort({ createdAt: -1 }).limit(5)
        .select('inquiryId description applicableLaws status createdAt'),
      Transaction.find({ userId }).sort({ createdAt: -1 }).limit(5)
    ]);

    res.json({
      success: true,
      stats: { totalInquiries, assessedInquiries, lawyerRequested },
      recentInquiries,
      recentTransactions
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
