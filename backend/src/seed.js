const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected for seeding"))
  .catch(err => console.error(err));

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Rome", "Berlin"],
    answer: "Paris"
  },
  {
    question: "Which programming language is used for web browsers?",
    options: ["Python", "C++", "Java", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: "Facebook"
  },
  {
    question: "Which database is NoSQL?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
    answer: "MongoDB"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Transfer Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "/* */", "#", "<!-- -->"],
    answer: "//"
  },
  {
    question: "Which operator is used to compare both value and type in JavaScript?",
    options: ["==", "===", "=", "!="],
    answer: "==="
  },
  {
    question: "Which HTTP method is used to retrieve data?",
    options: ["POST", "GET", "PUT", "DELETE"],
    answer: "GET"
  },
  {
    question: "Which company owns Node.js?",
    options: ["Google", "Facebook", "Joyent", "Microsoft"],
    answer: "Joyent"
  }
];

async function seed() {
  try {
    await Question.deleteMany(); // clear old questions
    await Question.insertMany(questions);
    console.log("✅ Questions inserted successfully");
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
    mongoose.disconnect();
  }
}

seed();
