const { Vendor } = require('../models');

function computeScore(vendor, budget, location) {
  let score = 50; // Base score
  
  // Price matching (0-30 points)
  if (vendor.price != null) {
    if (vendor.price <= budget * 0.7) {
      score += 30; // Great deal
    } else if (vendor.price <= budget) {
      score += 20; // Within budget
    } else if (vendor.price <= budget * 1.2) {
      score += 10; // Slightly over budget
    }
  }
  
  // Location matching (0-20 points)
  if (vendor.location) {
    if (vendor.location.toLowerCase() === location.toLowerCase()) {
      score += 20;
    } else if (vendor.location.toLowerCase().includes(location.toLowerCase()) || 
               location.toLowerCase().includes(vendor.location.toLowerCase())) {
      score += 10; // Partial match
    }
  }
  
  // Rating bonus (0-20 points)
  const rating = vendor.rating ?? 0;
  if (rating >= 4.5) {
    score += 20;
  } else if (rating >= 4.0) {
    score += 15;
  } else if (rating >= 3.5) {
    score += 10;
  }
  
  return Math.min(100, score); // Cap at 100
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

    // Fetch vendors with owner information
    const vendors = await Vendor.find({ category })
      .populate('owner', '_id')
      .lean();

    // Score and sort vendors
    const matches = vendors
      .map((vendor) => {
        const score = computeScore(vendor, budget, location);
        return {
          _id: vendor._id,
          name: vendor.name,
          category: vendor.category,
          price: vendor.price,
          rating: vendor.rating || 0,
          location: vendor.location,
          images: vendor.images || [],
          description: vendor.description || '',
          packages: vendor.packages || [],
          owner: vendor.owner?._id || vendor.owner,
          score: Math.round(score),
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // Show top 10 matches

    res.json({ matches });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  smartMatch,
};
