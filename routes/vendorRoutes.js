const express = require('express');
const vendorController = require('../controllers/vendorController');
const { authenticate, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/',
  authenticate,
  requireRole('vendor'),
  vendorController.createVendor
);

router.get(
  '/me',
  authenticate,
  requireRole('vendor'),
  vendorController.getMyListings
);

router.delete(
  '/:id',
  authenticate,
  requireRole('vendor'),
  vendorController.deleteVendor
);

router.get('/', vendorController.getVendors);
router.get('/:id', vendorController.getVendorById);

module.exports = router;
