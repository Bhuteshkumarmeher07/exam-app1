import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  // Agar result data nahi hai (direct /result pe aaye), to login page bhej do
  const result = location.state;
  if (!result) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No result found!</h2>
        <button onClick={() => navigate("/")}>Go to Login</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Exam Finished 🎉</h2>
      <h3>Your Score: {result.score} / {result.total}</h3>
      <button onClick={() => navigate("/exam")} style={{ marginTop: "20px" }}>
        Retake Exam
      </button>
    </div>
  );
}

export default Result;
