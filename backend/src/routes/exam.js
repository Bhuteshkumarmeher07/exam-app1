const express = require('express');
const Question = require('../models/Question');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * @route   GET /api/exam/start
 * @desc    Get random questions
 * @access  Private (JWT required)
 */
router.get('/start', auth, async (req, res) => {
  try {
    // fetch 5 random questions (adjust as needed)
    const questions = await Question.aggregate([{ $sample: { size: 5 } }]);
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route   POST /api/exam/submit
 * @desc    Submit answers and get score
 * @access  Private
 */
router.post('/submit', auth, async (req, res) => {
  try {
    const { answers } = req.body; 
    // answers = [{ questionId: "id", selectedOption: "optionText" }, ...]

    let score = 0;
    for (let ans of answers) {
      const q = await Question.findById(ans.questionId);
      if (q && q.answer === ans.selectedOption) {
        score++;
      }
    }

    res.json({ score, total: answers.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
