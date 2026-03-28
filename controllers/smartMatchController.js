const { Vendor } = require('../models');

function computeScore(vendor, budget, location) {
  let score = 0;
  if (vendor.price != null && vendor.price <= budget) {
    score += 40;
  }
  if (vendor.location === location) {
    score += 30;
  }
  const rating = vendor.rating ?? 0;
  score += rating * 4;
  return score;
}

const smartMatch = async (req, res) => {
  try {
    const { budget, location, category } = req.body;

    if (typeof budget !== 'number' || Number.isNaN(budget) || budget < 0) {
      return res.status(400).json({
        message: 'budget must be a non-negative number',
      });
    }
    if (typeof location !== 'string' || typeof category !== 'string') {
      return res.status(400).json({
        message: 'location and category must be strings',
      });
    }

    const vendors = await Vendor.find({ category }).lean();

    const matches = vendors
      .map((vendor) => ({
        ...vendor,
        score: computeScore(vendor, budget, location),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    res.json({ matches });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  smartMatch,
};
