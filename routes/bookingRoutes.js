const express = require('express');
const bookingController = require('../controllers/bookingController');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

// Customer creates booking
router.post(
  '/',
  authenticate,
  requireRole('customer'),
  bookingController.createBooking
);

// Get bookings (different endpoints for vendor and customer)
router.get(
  '/vendor/list',
  authenticate,
  requireRole('vendor'),
  bookingController.getVendorBookings
);

router.get(
  '/customer/list',
  authenticate,
  requireRole('customer'),
  bookingController.getCustomerBookings
);

// Accept booking
router.put(
  '/:bookingId/accept',
  authenticate,
  requireRole('vendor'),
  bookingController.acceptBooking
);

// Reject booking
router.put(
  '/:bookingId/reject',
  authenticate,
  requireRole('vendor'),
  bookingController.rejectBooking
);

module.exports = router;
