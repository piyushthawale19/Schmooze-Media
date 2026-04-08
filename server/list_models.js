require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '');

async function run() {
  try {
    const models = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY.trim()}`)
    const data = await models.json();
    console.log("AVAILABLE MODELS:");
    if (data.models) {
        require('fs').writeFileSync('models.json', JSON.stringify(data.models.map(m => m.name), null, 2));
        console.log("Wrote models to models.json!!");
    } else {
        console.log(data);
    }
  } catch(e) {
    console.error("API CALL FAILED:", e.message);
  }
}
run();
