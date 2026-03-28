const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: String,
  price: Number,
  details: String,
}, { _id: false });

const vendorSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  category: String,
  price: Number,
  location: String,
  rating: Number,
  images: [String],
  description: String,
  packages: [packageSchema],
});

module.exports = mongoose.model('Vendor', vendorSchema);
