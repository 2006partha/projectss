import React, { useState } from "react";
import StartScreen from "./StartScreen";
import QuizScreen from "./QuizScreen";
import ResultScreen from "./ResultScreen";
import "./App.css";

function App() {
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [step, setStep] = useState("start");

  const startQuiz = (fetchedQuestions) => {
    setQuestions(fetchedQuestions);
    setScore(0);
    setStep("quiz");
  };

  const finishQuiz = () => setStep("result");

  const restartQuiz = () => {
    setStep("start");
    setQuestions([]);
    setScore(0);
  };

  return (
    <div className="app-container">
  
      {step === "start" && <StartScreen startQuiz={startQuiz} />}
      {step === "quiz" && questions.length > 0 && (
        <QuizScreen
          questions={questions}
          setScore={setScore}
          finishQuiz={finishQuiz}
        />
      )}
      {step === "result" && (
        <ResultScreen
          score={score}
          total={questions.length}
          restart={restartQuiz}
        />
      )}
    </div>
  );
}

export default App;
