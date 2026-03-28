const { Booking } = require('../models');

const createBooking = async (req, res) => {
  try {
    const { vendorId, vendorUserId, date, package: packageName, location, amount } = req.body;
    if (vendorId == null || date == null || packageName == null || vendorUserId == null) {
      return res.status(400).json({
        message: 'vendorId, vendorUserId, date, and package are required',
      });
    }

    const booking = await Booking.create({
      customerId: req.user._id,
      vendorId,
      vendorUserId,
      date,
      package: packageName,
      location: location || '',
      amount: amount || 0,
      status: 'pending',
    });

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const getVendorBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ vendorUserId: req.user._id })
      .populate('customerId', 'name email phone')
      .populate('vendorId', 'name category')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const getCustomerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customerId: req.user._id })
      .populate('vendorId', 'name category price')
      .populate('vendorUserId', 'name')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const acceptBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.vendorUserId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'accepted';
    booking.respondedAt = new Date();
    await booking.save();

    res.json({
      message: 'Booking accepted',
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const rejectBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { rejectionMessage } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.vendorUserId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'rejected';
    booking.rejectionMessage = rejectionMessage || '';
    booking.respondedAt = new Date();
    await booking.save();

    res.json({
      message: 'Booking rejected',
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  createBooking,
  getVendorBookings,
  getCustomerBookings,
  acceptBooking,
  rejectBooking,
};
