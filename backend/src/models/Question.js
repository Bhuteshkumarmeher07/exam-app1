const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }], // Array of options
  answer: { type: String, required: true }     // Correct option
});

module.exports = mongoose.model('Question', QuestionSchema);
