const mongoose = require('mongoose');

// Define startup idea schema including the AI-generated report
const ideaSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  aiReport: {
    problem: String,
    customer: String,
    market: String,
    competitor: [Object],
    tech_stack: [String],
    risk_level: String,
    profitability_score: Number,
    justification: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Idea', ideaSchema);
