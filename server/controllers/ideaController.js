const Idea = require('../models/Idea');
const aiService = require('../services/aiService');

// Create a new startup idea and generate AI validation report
exports.createIdea = async (req, res) => {
  try {
    const { title, description } = req.body;
    const aiReport = await aiService.analyzeIdea(title, description);

    const idea = new Idea({ userId: req.userId, title, description, aiReport });
    await idea.save();

    res.status(201).json(idea);
  } catch (err) {
    console.error('CREATE_IDEA ERROR:', err);
    res.status(500).json({ error: 'Failed to create idea and generate report' });
  }
};

// List all startup ideas for the authenticated user
exports.listIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch ideas' });
  }
};

// Retrieve a single startup idea by ID
exports.getIdea = async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.userId });
    if (!idea) return res.status(404).json({ error: 'Idea not found' });
    res.json(idea);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch idea details' });
  }
};

// Delete a startup idea by ID
exports.deleteIdea = async (req, res) => {
  try {
    const idea = await Idea.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!idea) return res.status(404).json({ error: 'Idea not found' });
    res.json({ message: 'Idea deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete idea' });
  }
};
