import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Results({ setHighScores }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { questions, answers, score } = location.state || {
    questions: [],
    answers: [],
    score: 0,
  };

  useEffect(() => {
    if (questions.length > 0) {
      const newScore = {
        score: `${score}/${questions.length}`,
        date: new Date().toLocaleString(),
      };
      const existing = JSON.parse(localStorage.getItem("highScores")) || [];
      const updated = [...existing, newScore];
      localStorage.setItem("highScores", JSON.stringify(updated));
      setHighScores(updated);
    }
  }, [questions, score, setHighScores]);

  if (!questions.length) {
    return <p className="text-center p-6">⚠️ No results available.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">📊 Results</h1>
      <p className="mb-6 text-xl font-semibold">
        Your Score: {score} / {questions.length}
      </p>

      <div className="w-full max-w-2xl space-y-4 mb-8">
        {questions.map((q, i) => (
          <div key={i} className="p-4 border rounded bg-gray-800">
            <h3 className="font-semibold">{i + 1}. {q.question}</h3>
            <p><b>Your Answer:</b> {answers[i] || "❌ Not Answered"}</p>
            {answers[i] !== q.correct_answer && (
              <p className="text-green-400">✅ Correct: {q.correct_answer}</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-yellow-400 text-black rounded font-bold"
        >
          Restart Test
        </button>
        <button
          onClick={() => navigate("/highscores")}
          className="px-6 py-3 bg-indigo-600 rounded font-bold"
        >
          View High Scores
        </button>
      </div>
    </div>
  );
}

