const  getAIResponse  = require( "../services/openaiService.js");
const  {
  buildSmartMatchPrompt,
  buildBudgetPrompt,
} = require ("../utils/promptBuilder.js");

// Dummy vendor data (replace with DB later)
const vendors = [
  { name: "Royal Photography", price: 40000, rating: 4.5, category: "Photographer", location: "Srinagar" },
  { name: "Elite Studios", price: 50000, rating: 4.8, category: "Photographer", location: "Srinagar" },
  { name: "Budget Clicks", price: 30000, rating: 4.2, category: "Photographer", location: "Srinagar" },
];

// 🔥 SMART MATCH
 const smartMatch = async (req, res) => {
  try {
    const { budget, location, category } = req.body;

    // 1. Filter + Score
   const matched = vendors
  .filter(v => v.category.toLowerCase() === category.toLowerCase())
  .map(v => {
    let score = 0;

    if (v.price <= budget) score += 10;
    if (v.location.toLowerCase() === location.toLowerCase()) score += 10;

    score += v.rating * 2;

    return { ...v, score };
  })
  .sort((a, b) => b.score - a.score);

    // 2. AI Explanation
    const prompt = buildSmartMatchPrompt(matched, req.body);
    const aiText = await getAIResponse(prompt);

    res.json({
      vendors: matched,
      aiExplanation: aiText,
    });

  } catch (err) {
    console.error("SMART MATCH ERROR:", err);
    res.status(500).json({ error: err.message});
  }
};

// 💰 BUDGET PLANNER
 const budgetPlanner = async (req, res) => {
  try {
    const { totalBudget } = req.body;

    // 1. Logic
    const budget = {
      venue: totalBudget * 0.4,
      catering: totalBudget * 0.3,
      photography: totalBudget * 0.15,
      makeup: totalBudget * 0.1,
      misc: totalBudget * 0.05,
    };

    // 2. AI Explanation
    const prompt = buildBudgetPrompt(budget);
    const aiText = await getAIResponse(prompt);

    res.json({
      budget,
      aiExplanation: aiText,
    });

  } catch (err) {
    console.error("SMART MATCH ERROR:", err);
    res.status(500).json({ error: err.message});
  }
};

module.exports = {
  budgetPlanner,
  smartMatch,
};