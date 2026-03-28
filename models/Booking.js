const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
  vendorUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: String,
  package: String,
  location: String,
  amount: Number,
  status: { type: String, default: 'pending', enum: ['pending', 'accepted', 'rejected', 'completed'] },
  rejectionMessage: String,
  createdAt: { type: Date, default: Date.now },
  respondedAt: Date,
});

module.exports = mongoose.model('Booking', bookingSchema);
