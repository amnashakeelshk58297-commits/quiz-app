"use client";

import { useState } from "react";

const questions = [
  {
    q: "Capital of Pakistan?",
    options: ["Lahore", "Islamabad", "Karachi"],
    answer: "Islamabad",
  },
  {
    q: "2 + 2 = ?",
    options: ["3", "4", "5"],
    answer: "4",
  },
  {
    q: "React is a?",
    options: ["Library", "Database", "Language"],
    answer: "Library",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option: string) => {
    if (option === questions[index].answer) {
      setScore(score + 1);
    }

    const next = index + 1;

    if (next < questions.length) {
      setIndex(next);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🧠 Quiz App</h1>

      {finished ? (
        <div>
          <h2>🎉 Quiz Finished</h2>
          <h3>Your Score: {score} / {questions.length}</h3>

          <button onClick={restart} style={{ padding: "10px" }}>
            Restart
          </button>
        </div>
      ) : (
        <div>
          <h2>{questions[index].q}</h2>

          {questions[index].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              style={{ display: "block", margin: "10px auto", padding: "10px" }}
            >
              {opt}
            </button>
          ))}

          <p>Question {index + 1} / {questions.length}</p>
        </div>
      )}
    </div>
  );
}