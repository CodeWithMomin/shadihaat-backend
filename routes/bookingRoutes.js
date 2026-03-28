const express = require('express');
const bookingController = require('../controllers/bookingController');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/',
  authenticate,
  requireRole('customer'),
  bookingController.createBooking
);

module.exports = router;
