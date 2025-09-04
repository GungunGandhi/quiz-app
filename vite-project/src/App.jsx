import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import StartScreen from "./components/StartScreen.jsx";
import Quiz from "./components/Quiz.jsx";
import Results from "./components/Results.jsx";
import HighScores from "./components/HighScores.jsx";

export default function App() {
  const [quizConfig, setQuizConfig] = useState({ numQuestions: 5, difficulty: "easy" });
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [highScores, setHighScores] = useState(
    JSON.parse(localStorage.getItem("highScores")) || []
  );

  return (
    <Routes>
      <Route
        path="/"
        element={<StartScreen setQuizConfig={setQuizConfig} />}
      />
      <Route
        path="/quiz"
        element={
          <Quiz
            quizConfig={quizConfig}
            questions={questions}
            setQuestions={setQuestions}
            answers={answers}
            setAnswers={setAnswers}
            score={score}
            setScore={setScore}
          />
        }
      />
      <Route
        path="/results"
        element={
          <Results
            questions={questions}
            answers={answers}
            score={score}
            setHighScores={setHighScores}
          />
        }
      />
      <Route
        path="/highscores"
        element={<HighScores scores={highScores} setHighScores={setHighScores} />}
      />
    </Routes>
  );
}
