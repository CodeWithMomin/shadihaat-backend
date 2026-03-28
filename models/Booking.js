const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
  date: String,
  package: String,
  status: { type: String, default: 'confirmed' },
});

module.exports = mongoose.model('Booking', bookingSchema);
