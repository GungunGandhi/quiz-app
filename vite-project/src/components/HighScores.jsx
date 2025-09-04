import React from "react";
import { useNavigate } from "react-router-dom";

export default function HighScores({ scores, setHighScores }) {
  const navigate = useNavigate();

  const resetScores = () => {
    localStorage.removeItem("highScores");
    setHighScores([]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">🏆 High Scores</h1>

      <div className="w-full max-w-md space-y-2 mb-6">
        {scores.length === 0 && <p>No high scores yet!</p>}
        {scores.map((s, i) => (
          <div key={i} className="p-3 border rounded bg-gray-700 flex justify-between">
            <span>{i + 1}. {s.score}</span>
            <span>{s.date}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-yellow-400 text-black rounded font-bold"
        >
          Back to Start
        </button>
        <button
          onClick={resetScores}
          className="px-6 py-3 bg-red-500 text-white rounded font-bold"
        >
          Reset Scores
        </button>
      </div>
    </div>
  );
}
