import React, { useState, useEffect } from "react";
import "./QuizScreen.css";

function QuizScreen({ questions,  setScore, finishQuiz }) {
  const [current, setCurrent] = useState(0);
  const [options, setOptions] = useState([]);
  const [answers, setAnswers] = useState(
    questions.map(() => ({ selected: "", submitted: false }))
  );

  useEffect(() => {
    if (questions.length > 0) {
      const currentQ = questions[current];
      const shuffled = [currentQ.correct_answer, ...currentQ.incorrect_answers]
        .sort(() => Math.random() - 0.5);
      setOptions(shuffled);
    }
  }, [current, questions]);

  const handleSelect = (opt) => {
    if (!answers[current].submitted) {
      const newAnswers = [...answers];
      newAnswers[current].selected = opt;
      setAnswers(newAnswers);
    }
  };

  const handleSubmit = () => {
    if (!answers[current].selected) return alert("Please select an option");
    const newAnswers = [...answers];
    newAnswers[current].submitted = true;
    setAnswers(newAnswers);

    if (answers[current].selected === questions[current].correct_answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const getOptionClass = (option) => {
    const currentAnswer = answers[current];
    if (!currentAnswer.submitted) return "";
    if (option === questions[current].correct_answer) return "correct";
    if (option === currentAnswer.selected && option !== questions[current].correct_answer)
      return "wrong";
    return "";
  };

  if (questions.length === 0) return <div>Loading...</div>;

  return (
    <div className="quiz-container">
      <h2 dangerouslySetInnerHTML={{ __html: questions[current].question }} />

      <div className="options">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(opt)}
            className={`${answers[current].selected === opt ? "selected" : ""} ${getOptionClass(opt)}`}
            dangerouslySetInnerHTML={{ __html: opt }}
          />
        ))}
      </div>

      <div className="navigation">
        <button onClick={handlePrevious} disabled={current === 0}>Previous</button>

        {!answers[current].submitted && (
          <button onClick={handleSubmit} className="submit-btn">Submit</button>
        )}

         
          <button onClick={handleNext} className="next-btn">
            {current + 1 === questions.length ? "Finish" : "Next"}
          </button>
         
      </div>

      <p>Question {current + 1} of {questions.length}</p>
      <button className="btn finish-btn" onClick={finishQuiz}>Finish Quiz</button>
    </div>
  );
}

export default QuizScreen;
