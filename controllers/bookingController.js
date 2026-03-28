const { Booking } = require('../models');

const createBooking = async (req, res) => {
  try {
    const { vendorId, date, package: packageName } = req.body;
    if (vendorId == null || date == null || packageName == null) {
      return res.status(400).json({
        message: 'vendorId, date, and package are required',
      });
    }

    const booking = await Booking.create({
      customerId: req.user._id,
      vendorId,
      date,
      package: packageName,
    });

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid vendor ID' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  createBooking,
};
