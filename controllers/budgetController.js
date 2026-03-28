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
      breakdown: [
        { label: 'Venue', value: Math.round(budget * 0.4), percent: 40 },
        { label: 'Catering', value: Math.round(budget * 0.3), percent: 30 },
        { label: 'Photography', value: Math.round(budget * 0.15), percent: 15 },
        { label: 'Makeup', value: Math.round(budget * 0.1), percent: 10 },
        { label: 'Misc', value: Math.round(budget * 0.05), percent: 5 },
      ],
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  planBudget,
};
