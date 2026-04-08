const express = require('express');
const router = express.Router();
const ideaController = require('../controllers/ideaController');
const authMiddleware = require('../middleware/authMiddleware');

// Define protected routes for managing startup ideas
router.use(authMiddleware);
router.post('/', ideaController.createIdea);
router.get('/', ideaController.listIdeas);
router.get('/:id', ideaController.getIdea);
router.delete('/:id', ideaController.deleteIdea);

module.exports = router;
