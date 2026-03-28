 const buildSmartMatchPrompt = (vendors, input) => {
  return `
User wants ${input.category} under ₹${input.budget} in ${input.location}.

Selected vendors:
${vendors.map(v => `${v.name} - ₹${v.price} - Rating ${v.rating}`).join("\n")}

Explain why these vendors are recommended.
`;
};

 const buildBudgetPrompt = (budget) => {
  return `
Total wedding budget breakdown:

Venue: ₹${budget.venue}
Catering: ₹${budget.catering}
Photography: ₹${budget.photography}
Makeup: ₹${budget.makeup}
Misc: ₹${budget.misc}

Explain this allocation and give helpful advice.
`;
};


module.exports = {
  buildBudgetPrompt,
  buildSmartMatchPrompt
};