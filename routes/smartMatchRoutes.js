const express = require('express');
const smartMatchController = require('../controllers/smartMatchController');

const router = express.Router();

router.post('/', smartMatchController.smartMatch);

module.exports = router;
