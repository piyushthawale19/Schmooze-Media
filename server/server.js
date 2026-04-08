require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const ideaRoutes = require('./routes/ideaRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Log API key status for debugging (length only for security)
if (process.env.GEMINI_API_KEY) {
  console.log(`API Key loaded. Length: ${process.env.GEMINI_API_KEY.length}. Starts with: ${process.env.GEMINI_API_KEY.substring(0, 4)}`);
} else {
  console.warn('GEMINI_API_KEY is missing from environment.');
}

// Initialize global middleware for Express application
app.use(cors());
app.use(express.json());

// Connect to MongoDB database using Mongoose
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/schmooze-media')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Mount authentication and idea management routes
app.use('/api/auth', authRoutes);
app.use('/api/ideas', ideaRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
