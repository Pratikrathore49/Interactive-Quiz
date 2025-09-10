
import './App.css'

import React, { useEffect, useState, useRef } from "react";

const SAMPLE_QUESTIONS = [
  {
    id: 1,
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: 3,
    explanation: "JavaScript runs in browsers; other languages need runtimes or transpilation."
  },
  {
    id: 2,
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Control Style Sheets"],
    answer: 1,
    explanation: "CSS stands for Cascading Style Sheets."
  },
  {
    id: 3,
    question: "Which one is a React Hook?",
    options: ["setState", "useEffect", "render", "componentDidMount"],
    answer: 1,
    explanation: "useEffect is a hook for side effects."
  },
  {
    id: 4,
    question: "What's the correct HTML element for the largest heading?",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    answer: 2,
    explanation: "<h1> defines the largest HTML heading."
  }
];

export default function App() {
  const questions = SAMPLE_QUESTIONS;
  const TOTAL_TIME = 25;

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [answered, setAnswered] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setSelected(null);
    setAnswered(false);
    setTimeLeft(TOTAL_TIME);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [index]);

  function handleTimeout() {
    setAnswered(true);
    setSelected(null);
    setTimeout(() => {
      goNext();
    }, 1500);
  }

  function selectOption(i) {
    if (answered) return;
    setSelected(i);
    setAnswered(true);

    const q = questions[index];
    if (i === q.answer) {
      setScore(s => s + 1);
    }

    if (timerRef.current) clearInterval(timerRef.current);
    setTimeout(() => {
      goNext();
    }, 1200);
  }

  function goNext() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setShowResult(true);
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setTimeLeft(TOTAL_TIME);
    setAnswered(false);
  }

  if (showResult) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6">
        <div className="bg-white shadow-xl rounded-2xl p-6 max-w-2xl w-full">
          <h2 className="text-2xl font-bold mb-2">Quiz Complete</h2>
          <p className="text-4xl font-bold mb-1">{score} / {questions.length}</p>
          <p className="text-gray-500 mb-4">{Math.round((score / questions.length) * 100)}% correct</p>
          <button onClick={restart} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Restart</button>
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3">Review</h3>
            {questions.map((q, idx) => (
              <div key={q.id} className="border rounded-lg p-3 mb-3 bg-gray-50">
                <div className="font-semibold">{idx + 1}. {q.question}</div>
                <div className="mt-1">Answer: <span className="font-medium">{q.options[q.answer]}</span></div>
                {q.explanation && <div className="text-gray-500 text-sm mt-1">{q.explanation}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const q = questions[index];
  const progress = Math.round(((index) / questions.length) * 100);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-2xl w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 mr-4">
            <div className="w-full bg-indigo-100 rounded-full h-2 mb-1">
              <div className="bg-indigo-600 h-2 rounded-full" style={{width: `${progress}%`}}></div>
            </div>
            <div className="text-sm text-gray-500">Question {index + 1} of {questions.length}</div>
          </div>
          <div className="font-semibold text-gray-600">⏱ {timeLeft}s</div>
        </div>

        <h3 className="text-lg font-bold mb-4">{q.question}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.answer;
            const isSelected = selected === i;
            let classes = "flex items-center gap-3 px-3 py-2 border rounded-lg text-left transition-all";
            if (answered) {
              if (isCorrect) classes += " border-green-500 bg-green-50";
              else if (isSelected && !isCorrect) classes += " border-red-500 bg-red-50";
              else classes += " opacity-70";
            } else {
              classes += " hover:shadow-md hover:-translate-y-0.5";
            }

            return (
              <button
                key={i}
                className={classes}
                onClick={() => selectOption(i)}
                disabled={answered}
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 font-bold">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="text-gray-600">Score: <span className="font-semibold">{score}</span></div>
          <div className="space-x-2">
            <button onClick={() => { setShowResult(true); if (timerRef.current) clearInterval(timerRef.current); }} className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50">Finish</button>
            <button onClick={goNext} disabled={!answered} className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 hover:bg-indigo-700">Skip/Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
