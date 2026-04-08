const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '');
const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

// Analyze startup idea using Google Gemini API and return structured JSON
exports.analyzeIdea = async (title, description) => {
  const prompt = `You are an expert startup consultant. Analyze the given startup idea and return a structured JSON object with the fields: problem, customer, market, competitor, tech_stack, risk_level, profitability_score, justification. Rules: Keep answers concise and realistic. 'competitor' should contain exactly 3 competitors with one-line differentiation each. 'tech_stack' should be 4–6 practical technologies for MVP. 'profitability_score' must be an integer between 0–100. Return ONLY valid JSON with no markdown, no backticks, no explanation. Input: { title: '${title}', description: '${description}' }`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Clean up potential markdown formatting from AI response
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return JSON.parse(text);
  } catch (err) {
    console.error('Gemini API Error:', err);
    throw err;
  }
};
