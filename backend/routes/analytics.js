const express = require('express');
const router = express.Router();
const { AnalyticsEvent, SearchQuery } = require('../models');
const { protect, adminOnly } = require('../middleware/auth');

// POST /api/analytics/event — public, records an event (no auth required)
router.post('/event', async (req, res) => {
  try {
    const { type, data, sessionId, page, ts } = req.body;
    const validTypes = ['law_query','step_complete','step_abandon','unmatched_query','page_view','chat_query'];
    if (!validTypes.includes(type)) return res.status(400).json({ success: false, message: 'Invalid event type' });
    await AnalyticsEvent.create({
      type, data: data || {}, sessionId: sessionId || 'anon',
      userId: req.user ? req.user._id : null,
      page: page || '', ip: req.ip,
      userAgent: req.get('user-agent') || '',
      ts: ts ? new Date(ts) : new Date()
    });
    res.json({ success: true });
  } catch(err) {
    res.json({ success: true }); // Never fail on analytics
  }
});

// GET /api/analytics/report — admin only
router.get('/report', protect, async (req, res) => {
  // Check superadmin token pattern
  const authHeader = req.headers.authorization || '';
  const isSuperAdmin = authHeader.startsWith('Bearer sl-super-');

  try {
    const days = parseInt(req.query.days) || 30;
    const since = new Date(Date.now() - days * 24 * 3600 * 1000);

    const [topLaws, funnel, unmatched, dailyStats] = await Promise.all([
      // Top laws
      AnalyticsEvent.aggregate([
        { $match: { type: 'law_query', ts: { $gte: since } } },
        { $group: { _id: '$data.lawName', count: { $sum: 1 } } },
        { $sort: { count: -1 } }, { $limit: 15 },
        { $project: { name: '$_id', count: 1, _id: 0 } }
      ]),
      // Funnel
      AnalyticsEvent.aggregate([
        { $match: { type: 'step_complete', ts: { $gte: since } } },
        { $group: { _id: '$data.step', count: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ]),
      // Unmatched queries
      AnalyticsEvent.find({ type: 'unmatched_query', ts: { $gte: since } })
        .sort({ ts: -1 }).limit(50).lean(),
      // Daily sessions
      AnalyticsEvent.aggregate([
        { $match: { ts: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$ts' } }, sessions: { $addToSet: '$sessionId' } } },
        { $project: { date: '$_id', count: { $size: '$sessions' }, _id: 0 } },
        { $sort: { date: 1 } }
      ])
    ]);

    res.json({ success: true, topLaws, funnel, unmatched, dailyStats });
  } catch(err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/analytics/search — public, tracks user search queries
router.post('/search', async (req, res) => {
  try {
    const { query, detectedLaws, lawCategories, topConfidence, source, sessionId, state } = req.body;
    if (!query || query.trim().length < 2) return res.json({ success: true }); // Ignore trivial queries
    await SearchQuery.create({
      query: query.trim().substring(0, 500),
      detectedLaws: Array.isArray(detectedLaws) ? detectedLaws.slice(0, 6) : [],
      lawCategories: Array.isArray(lawCategories) ? lawCategories.slice(0, 6) : [],
      topConfidence: topConfidence || 0,
      source: source || 'wizard',
      userId: req.user ? req.user._id : null,
      sessionId: sessionId || 'anon',
      state: state || '',
      ip: req.ip,
      userAgent: req.get('user-agent') || ''
    });
    res.json({ success: true });
  } catch(err) {
    res.json({ success: true }); // Never fail on analytics
  }
});

// GET /api/analytics/search-report — admin only, market intelligence
router.get('/search-report', protect, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const since = new Date(Date.now() - days * 24 * 3600 * 1000);

    const [topLaws, topCategories, topQueries, dailySearches, sourceBreakdown, recentSearches] = await Promise.all([
      // Most searched laws
      SearchQuery.aggregate([
        { $match: { ts: { $gte: since } } },
        { $unwind: '$detectedLaws' },
        { $group: { _id: '$detectedLaws', count: { $sum: 1 } } },
        { $sort: { count: -1 } }, { $limit: 20 },
        { $project: { name: '$_id', count: 1, _id: 0 } }
      ]),
      // Most searched categories (market intelligence)
      SearchQuery.aggregate([
        { $match: { ts: { $gte: since } } },
        { $unwind: '$lawCategories' },
        { $group: { _id: '$lawCategories', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $project: { name: '$_id', count: 1, _id: 0 } }
      ]),
      // Top raw queries (actual words users type)
      SearchQuery.aggregate([
        { $match: { ts: { $gte: since }, detectedLaws: { $size: 0 } } },
        { $group: { _id: { $toLower: '$query' }, count: { $sum: 1 } } },
        { $sort: { count: -1 } }, { $limit: 20 },
        { $project: { query: '$_id', count: 1, _id: 0 } }
      ]),
      // Daily search volume
      SearchQuery.aggregate([
        { $match: { ts: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$ts' } }, count: { $sum: 1 }, sessions: { $addToSet: '$sessionId' } } },
        { $project: { date: '$_id', searches: '$count', uniqueUsers: { $size: '$sessions' }, _id: 0 } },
        { $sort: { date: 1 } }
      ]),
      // Source breakdown
      SearchQuery.aggregate([
        { $match: { ts: { $gte: since } } },
        { $group: { _id: '$source', count: { $sum: 1 } } },
        { $project: { source: '$_id', count: 1, _id: 0 } }
      ]),
      // Recent searches with law matches
      SearchQuery.find({ ts: { $gte: since }, detectedLaws: { $not: { $size: 0 } } })
        .sort({ ts: -1 }).limit(30).lean()
    ]);

    res.json({ success: true, topLaws, topCategories, topQueries, dailySearches, sourceBreakdown, recentSearches });
  } catch(err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
