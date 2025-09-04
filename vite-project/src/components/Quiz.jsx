import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import localQuestions from "../data/questions.json";

export default function Quiz({
  quizConfig,
  questions,
  setQuestions,
  answers,
  setAnswers,
  score,
  setScore,
}) {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const { numQuestions, difficulty } = quizConfig;

  // ✅ Load questions
  useEffect(() => {
    async function loadQuestions() {
      try {
        const res = await fetch(
          `https://opentdb.com/api.php?amount=${numQuestions}&difficulty=${difficulty}&type=multiple`
        );
        const data = await res.json();

        const apiQs = data.results.map((q) => ({
          question: decodeHTML(q.question),
          correct_answer: decodeHTML(q.correct_answer),
          options: shuffle([
            ...q.incorrect_answers.map((a) => decodeHTML(a)),
            decodeHTML(q.correct_answer),
          ]),
        }));

        const localQs = localQuestions.map((q) => ({
          ...q,
          options: shuffle([...q.incorrect_answers, q.correct_answer]),
        }));

        const combined = [...localQs, ...apiQs]
          .sort(() => Math.random() - 0.5)
          .slice(0, numQuestions);

        setQuestions(combined);
      } catch (err) {
        console.error("Error fetching questions", err);

        const localQs = localQuestions.map((q) => ({
          ...q,
          options: shuffle([...q.incorrect_answers, q.correct_answer]),
        }));
        setQuestions(localQs.slice(0, numQuestions));
      }
    }

    loadQuestions();
  }, [numQuestions, difficulty, setQuestions]);

  // ✅ Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleAnswer = (ans) => {
    const newAnswers = [...answers];
    const prevAnswer = newAnswers[current];

    newAnswers[current] = ans;
    setAnswers(newAnswers);

    if (ans === questions[current].correct_answer && prevAnswer !== ans) {
      setScore((prev) => prev + 1);
    }
    if (prevAnswer === questions[current].correct_answer && ans !== prevAnswer) {
      setScore((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!answers[current]) {
      alert("⚠️ Please select an answer before moving on!");
      return;
    }
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setTimeLeft(30);
    } else {
      navigate("/results", { state: { questions, answers, score } });
    }
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  if (!questions.length) return <p className="p-6 text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h2 className="text-xl font-bold mb-2">
        Question {current + 1} / {questions.length}
      </h2>
      <p className="mb-4">⏳ Time left: {timeLeft}s</p>

      <div className="bg-gray-800 p-6 rounded-lg w-full max-w-xl">
        <h3 className="text-lg font-bold mb-4">{questions[current].question}</h3>
        <div className="space-y-2">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className={`w-full px-4 py-2 rounded ${
                answers[current] === opt
                  ? "bg-yellow-400 text-black"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={handlePrev}
          disabled={current === 0}
          className="px-4 py-2 bg-gray-500 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          className="px-4 py-2 bg-indigo-600 rounded"
        >
          {current === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}

// Helpers
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
