const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI('AIzaSyAHx-bzLBBxq20Cx7CsEoXrkBr5XvWe9wx0');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

async function run() {
  try {
    const result = await model.generateContent("Say hello world");
    const response = await result.response;
    console.log("SUCCESS:", response.text());
  } catch(e) {
    console.log("ERROR:", e.message);
  }
}
run();
