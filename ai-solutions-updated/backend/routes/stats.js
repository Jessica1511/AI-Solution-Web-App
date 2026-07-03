const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const auth = require('../middleware/auth');

// GET /api/stats — Admin
router.get('/', auth, async (req, res) => {
  try {
    const [total, newCount, inProgress, resolved] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'new' }),
      Enquiry.countDocuments({ status: 'in-progress' }),
      Enquiry.countDocuments({ status: 'resolved' })
    ]);

    // Monthly trend — last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const monthlyRaw = await Enquiry.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const monthly = monthlyRaw.map(m => ({
      label: `${monthNames[m._id.month - 1]} ${m._id.year}`,
      count: m.count
    }));

    // Top 5 countries
    const countriesRaw = await Enquiry.aggregate([
      { $group: { _id: '$country', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    const topCountries = countriesRaw.map(c => ({ country: c._id, count: c.count }));

    // 5 most recent
    const recent = await Enquiry.find().sort({ createdAt: -1 }).limit(5);

   const statuses = {
  New: newCount,
  "In Progress": inProgress,
  Resolved: resolved
};

const countries = {};
topCountries.forEach(c => {
  countries[c.country] = c.count;
});

const monthlyFormatted = monthly.map(m => ({
  month: m.label,
  count: m.count
}));

res.json({
  total,
  new: newCount,
  inProgress,
  resolved,

  statuses,
  countries,
  monthly: monthlyFormatted,

  recent
});
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
