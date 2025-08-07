
import React, { useState, useEffect } from 'react';

const questions = [
  {
    question: "Multiplication of 23*38 is  _ _ _ ?",
    options: [
      "867",
      "892",
      "874",
      "881"
    ],
    answer: "874"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Who was the first Prime Minister of India?",
    options: [
      "Jawaharlal Nehru",
      "Mahatma Gandhi",
      "Sardar Vallabhbhai Patel",
      "Rajendra Prasad"
    ],
    answer: "Jawaharlal Nehru"
  },
  {
    question: "Who is known as the 'Father of Mathematics' in India?",
    options: [
      "Aryabhata",
      "Ramanujan",
      "Bhaskara I",
      "Brahmagupta"
    ],
    answer: "Aryabhata"
  }
];

function TechQuizGame() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);

  function handleAnswer(option) {
    if (option === questions[current].answer) {
      setScore(prev => prev + 1);
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowScore(true);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setScore(0);
    setShowScore(false);
    setShowCongrats(false);
  }

  useEffect(() => {
    if (showScore && score === questions.length) {
      setShowCongrats(true);
    }
  }, [showScore, score]);

  return (
    <div
      style={{
        width: '90%',
        maxWidth: 400,
        height: 'auto',
        background: "#1a1e2b",
        borderRadius: "1rem",
        color: "#fff",
        margin: "2rem auto",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.23)",
        padding: "0.5rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "auto",
        justifyContent: "flex-start",
        position: "relative",
        boxSizing: "border-box"
      }}
    >
      {!showScore ? (
        <>
          <h3 style={{ marginBottom: -2, textAlign: 'center' }}>
            Question {current + 1} of {questions.length}
          </h3>
          <p style={{ marginBottom: 4, minHeight: 48, textAlign: 'center' }}>
            {questions[current].question}
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              width: "100%",
              marginBottom: "1px"
            }}
          >
            {questions[current].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                style={{
                  padding: "12px 18px",
                  fontSize: "1rem",
                  background: "#fff",
                  color: "#0e0e0eff",
                  fontWeight: "bold",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  boxShadow: "0 2px 8px #0002",
                  marginBottom: "12px",
                  transition: "0.2s ease"
                }}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div style={{ width: "100%", textAlign: "center" }}>
          <h2 style={{ marginBottom: "0.8rem" }}>
            Your Score: {score} / {questions.length}
          </h2>
          <button
            onClick={restartQuiz}
            className="form-btn"
            style={{
              marginTop: "1rem",
              background: "#00aaff",
              color: "#fff",
              padding: "10px 18px",
              border: "none",
              borderRadius: "6px",
              fontSize: "1rem",
              cursor: "pointer"
            }}
          >
            Restart Quiz
          </button>
        </div>
      )}

      {showCongrats && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: '#fff',
            padding: '2rem 2.5rem',
            borderRadius: '1rem',
            textAlign: 'center',
            maxWidth: '90%',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
          }}>
            <h2 style={{ color: '#0ca423', marginBottom: '1rem' }}>
              🎉 Congratulations!
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#333' }}>
              You scored full marks and earned a reward!
            </p>
            <button
              onClick={restartQuiz}
              style={{
                background: '#00aaff',
                color: '#fff',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              Claim & Restart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TechQuizGame;
