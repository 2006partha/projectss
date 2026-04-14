import React from "react";
import "./ResultScreen.css";

function ResultScreen({ score, total, restart }) {
  return (
    <div className="result-container">
      <h2>Quiz Finished!</h2>
      <p>Your Score: {score} / {total}</p>
      <button className="btn restart-btn" onClick={restart}>Restart Quiz</button>
    </div>
  );
}

export default ResultScreen;
