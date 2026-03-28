const { Vendor } = require('../models');

const getVendors = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.location) {
      filter.location = { $regex: req.query.location, $options: 'i' };
    }
    const vendors = await Vendor.find(filter);
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }
    res.json(vendor);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid vendor ID' });
    }
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const createVendor = async (req, res) => {
  try {
    const { name, category, price, location, rating, images, description } =
      req.body;
    if (!name || !category || price == null || !location) {
      return res.status(400).json({
        message: 'name, category, price, and location are required',
      });
    }

    const vendor = await Vendor.create({
      owner: req.user._id,
      name,
      category,
      price,
      location,
      rating: rating ?? 0,
      images: Array.isArray(images) ? images : [],
      description: description ?? '',
    });

    res.status(201).json({
      message: 'Listing created successfully',
      vendor,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

const getMyListings = async (req, res) => {
  try {
    const listings = await Vendor.find({ owner: req.user._id });
    res.json({ listings });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
};

module.exports = {
  getVendors,
  getVendorById,
  createVendor,
  getMyListings,
};
