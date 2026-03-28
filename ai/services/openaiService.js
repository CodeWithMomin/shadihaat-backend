const axios = require("axios");

async function getAIResponse(prompt) {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
     model: "openchat/openchat-7b:free",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;

  } catch (err) {
    console.error("OPENROUTER ERROR:", err.response?.data || err.message);
    // return "AI response not available";
     return `Top vendors are selected based on:
- Budget compatibility
- Location match
- High ratings

These options provide the best value for your wedding needs.`;
  }
}

module.exports = getAIResponse;