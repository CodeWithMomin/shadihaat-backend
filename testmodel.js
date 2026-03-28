require('dotenv').config(); // ✅ ADD THIS

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function listModels() {
  const res = await ai.models.list();

  res.data.forEach((model) => {
    console.log(model.name);
  });
}

listModels();