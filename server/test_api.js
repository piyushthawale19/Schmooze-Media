require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

async function run() {
  console.log("Using API Key of length:", process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0);
  console.log("Starts with:", process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.substring(0, 5) : 'None');
  
  try {
    const result = await model.generateContent("Respond with the word 'SUCCESS'");
    const response = await result.response;
    console.log("API CALL RESULT:", response.text());
  } catch(e) {
    console.error("API CALL FAILED:", e.message);
  }
}
run();
