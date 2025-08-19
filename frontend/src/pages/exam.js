import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Timer from "../components/timer";

function Exam() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  // Fetch questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await API.get("/exam/start");
        setQuestions(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load questions. Please login again.");
        navigate("/");
      }
    };
    fetchQuestions();
  }, [navigate]);

  // Select answer
  const handleOptionChange = (questionId, option) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  // Navigation
  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Submit Exam
  const submitExam = async () => {
    try {
      const formattedAnswers = Object.keys(answers).map((qid) => ({
        questionId: qid,
        selectedOption: answers[qid],
      }));
      const res = await API.post("/exam/submit", { answers: formattedAnswers });
      navigate("/result", { state: res.data });
    } catch (err) {
      console.error(err);
      alert("Error submitting exam");
    }
  };

  if (questions.length === 0) return <h3>Loading questions...</h3>;

  const currentQ = questions[currentIndex];

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Exam Page</h2>
      {/* Timer */}
      <Timer duration={1800} onTimeUp={submitExam} />

      {/* Progress indicator */}
      <p>
        Question {currentIndex + 1} of {questions.length}
      </p>

      {/* Question */}
      <div>
        <h4>{currentQ.question}</h4>
        {currentQ.options.map((opt, idx) => (
          <div key={idx}>
            <label>
              <input
                type="radio"
                name={currentQ._id}
                value={opt}
                checked={answers[currentQ._id] === opt}
                onChange={() => handleOptionChange(currentQ._id, opt)}
              />
              {opt}
            </label>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={prevQuestion} disabled={currentIndex === 0}>
          Previous
        </button>
        <button
          onClick={nextQuestion}
          disabled={currentIndex === questions.length - 1}
          style={{ marginLeft: "10px" }}
        >
          Next
        </button>
        <button
          onClick={submitExam}
          style={{ marginLeft: "10px", backgroundColor: "green", color: "white" }}
        >
          Submit Exam
        </button>
      </div>
    </div>
  );
}

export default Exam;
