const planBudget = async (req, res) => {
  try {
    const { budget } = req.body;
    if (typeof budget !== 'number' || Number.isNaN(budget) || budget < 0) {
      return res.status(400).json({
        message: 'budget must be a non-negative number',
      });
    }

    res.json({
      budget,
      venue: budget * 0.4,
      catering: budget * 0.3,
      photography: budget * 0.15,
      makeup: budget * 0.1,
      misc: budget * 0.05,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  planBudget,
};
