const express = require('express');
const budgetRoutes = require('./budgetRoutes');
const smartMatchRoutes = require('./smartMatchRoutes');

const router = express.Router();

router.use('/budget-plan', budgetRoutes);
router.use('/smart-match', smartMatchRoutes);

module.exports = router;
