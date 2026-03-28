const express = require('express');
const smartMatchController = require('../controllers/smartMatchController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, smartMatchController.smartMatch);

module.exports = router;
