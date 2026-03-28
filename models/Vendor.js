const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  category: String,
  price: Number,
  location: String,
  rating: Number,
  images: [String],
  description: String,
});

module.exports = mongoose.model('Vendor', vendorSchema);
