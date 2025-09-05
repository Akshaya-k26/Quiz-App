import React, { useState } from 'react';

const App = () => {
  const questions = [
    {
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which is the largest planet in our solar system?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Jupiter",
    },
    {
      question: "Who wrote 'Romeo and Juliet'?",
      options: ["Mark Twain", "Shakespeare", "Hemingway", "Tolstoy"],
      answer: "Shakespeare",
    },
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selected) => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }

    const nextQ = currentQ + 1;
    if (nextQ < questions.length) {
      setCurrentQ(nextQ);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Quiz App</h1>

      {showScore ? (
        <div>
          <h2>
            You scored {score} out of {questions.length}
          </h2>
        </div>
      ) : (
        <div>
          <h2>
            Question {currentQ + 1} of {questions.length}
          </h2>
          <p>{questions[currentQ].question}</p>
          {questions[currentQ].options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              style={{
                display: 'block',
                margin: '10px 0',
                padding: '10px',
                width: '100%',
                maxWidth: '300px',
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
