import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StartScreen({ setQuizConfig }) {
  const navigate = useNavigate();
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState("easy");

  const handleStart = () => {
    setQuizConfig({ numQuestions, difficulty });
    navigate("/quiz");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-8">🎯 Welcome to the Quiz</h1>

      <div className="bg-gray-800 p-6 rounded-lg w-full max-w-sm space-y-4">
        <div>
          <label className="block mb-2">Number of Questions:</label>
          <input
            type="number"
            min="1"
            max="20"
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            className="w-full px-3 py-2 rounded text-black"
          />
        </div>

        <div>
          <label className="block mb-2">Difficulty:</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-3 py-2 rounded text-black"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <button
          onClick={handleStart}
          className="w-full px-4 py-2 bg-yellow-400 text-black rounded font-bold hover:bg-yellow-500"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}
