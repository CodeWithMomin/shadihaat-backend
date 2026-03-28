const express = require('express');
const {
  smartMatch,
  budgetPlanner,
} = require ("../controllers/aiController.js");
const { getAIResponse } = require('../services/openaiService.js');

const router = express.Router();

router.post("/smart-match", smartMatch);
router.post("/budget-planner", budgetPlanner);

module.exports  = router;