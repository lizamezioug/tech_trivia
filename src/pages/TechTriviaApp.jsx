import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Questions statiques extraites du PDF
const triviaQuestions = {
  "Culture": [
    {
      id: 1,
      question: "According to a famous joke, why do programmers prefer dark mode?",
      correctAnswer: "Because light attracts bugs",
      options: ["It's easier on the eyes", "It's cooler and trendy", "To save electricity"],
      funFact: ""
    },
    {
      id: 2,
      question: "What language is known to be a language that everyone hates even though it can easily get them a Lamborghini?",
      correctAnswer: "PHP",
      options: ["Java", "C#", "Cobol"],
      funFact: ""
    },
    {
      id: 7,
      question: "What was the first computer bug?",
      correctAnswer: "A real moth stuck in a relay",
      options: ["A software typo", "A cosmic ray flipping a bit", "A dislodged transistor"],
      funFact: ""
    },
    {
      id: 8,
      question: "Why did the bug report get ignored?",
      correctAnswer: "It wasn’t a “feature”",
      options: ["It wasn’t reproducible”", "It didn’t have enough details", "It didn’t stand out in the backlog"],
      funFact: ""
    },

  ],
  "Web": [
    {
      id: 11,
      question: "Why is JavaScript actually called 'JavaScript'?",
      correctAnswer: "It was renamed for marketing reasons to ride Java's popularity",
      options: ["It was originally meant to run Java code inside HTML", "It was written entirely while drinking coffee", "JavaScript is short for 'JavaScriptification Protocol'"],
      funFact: ""
    },
    {
      id: 12,
      question: "Which HTTP status code is intentionally a joke?",
      correctAnswer: "418 — I'm a teapot",
      options: ["409 — Conflict", "430 — Request Header Too Large", "510 — Not Extended"],
      funFact: ""
    },
    {
      id: 13,
      question: "Which is true about the Early Web's first 'search engines'?",
      correctAnswer: "They worked by email: you sent a query and got a reply hours later",
      options: ["They crawled only academic pages", "They classified sites manually", "They were distributed peer-to-peer"],
      funFact: ""
    },
    {
      id: 14,
      question: "What was the world's first website about?",
      correctAnswer: "A how-to on building websites",
      options: ["Cat pictures", "Online shopping", "A virtual museum gallery"],
      funFact: "The first website literally explained how to make a website"
    },

  ],
  "Mobile": [
    {
      id: 17,
      question: "Which phone OS was open-source from the start?",
      correctAnswer: "Android",
      options: ["iOS", "Windows Phone", "BlackBerry OS"],
      funFact: "How the Android project started"
    },
    {
      id: 18,
      question: "What was the first mobile game to become a global hit?",
      correctAnswer: "Snake",
      options: ["Angry Birds", "Candy Crush", "Tetris"],
      funFact: "The Nokia Snake (1997) became the first addictive mobile game worldwide"
    }
  ],
  "Cyber Security": [
    {
      id: 19,
      question: "What is a cyber weapon?",
      correctAnswer: "A digital capability designed by a state to disrupt or damage another nation's systems",
      options: ["A tool used to hack everyday social-media accounts", "A program that only steals passwords", "A normal computer virus with no specific target"],
      funFact: "Explain stuxnet"
    },
    {
      id: 20,
      question: "Which countries were behind the most complex cyber weapon to this day?",
      correctAnswer: "United States and Israel",
      options: ["United Kingdom and France", "Russia and China", "North Korea and Iran"],
      funFact: ""
    },
    {
      id: 21,
      question: "Which of these passwords was found to be the most used in 2024?",
      correctAnswer: "123456",
      options: ["qwerty", "password123", "111111"],
      funFact: "Explain the importance of a strong password or just a password manager"
    },
    {
      id: 22,
      question: "What weak password became publicly associated with the SolarWinds security incident?",
      correctAnswer: "solarwinds123",
      options: ["admin", "password123", "orion2020"],
      funFact: "Explain what the attack did and who did it"
    }
  ],
  "Dad Jokes": [
    {
      id: 23,
      question: "Why did the computer get glasses?",
      correctAnswer: "It couldn't C#",
      options: ["It lost its focus", "It had screen glare", "Too much exposure to LEDs"],
      funFact: ""
    },
    {
      id: 24,
      question: "Why do Git users hate these kinds of jokes?",
      correctAnswer: "They don't git it",
      options: ["They didn't commit to laughing", "They couldn't branch out to that kind of humor", "They refuse to pull any jokes anyway"],
      funFact: ""
    },
    
    {
      id: 29,
      question: "Why did the developer go broke?",
      correctAnswer: "He used up all his cache",
      options: ["He lost his inheritance", "He couldn't fork any funds", "He kept committing to bad investments"],
      funFact: ""
    }
  ]
};

// Fonction pour mélanger les options
function shuffleOptions(correctAnswer, otherOptions) {
  const allOptions = [correctAnswer, ...otherOptions];
  for (let i = allOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allOptions[i], allOptions[j]] = [allOptions[j], allOptions[i]];
  }
  return {
    shuffledOptions: allOptions,
    correctIndex: allOptions.indexOf(correctAnswer)
  };
}

export default function TechTriviaApp() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [animateQuestion, setAnimateQuestion] = useState(false);
  const [animateOptions, setAnimateOptions] = useState([]);
  const [shuffledData, setShuffledData] = useState(null);

  const categories = Object.keys(triviaQuestions);
  const currentQuestions = selectedCategory ? triviaQuestions[selectedCategory] || [] : [];
  const currentQuestion = currentQuestions[currentQuestionIndex];

  // Set initial category
  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0]);
    }
  }, []);

  // Mélanger les options quand la question change
  useEffect(() => {
    if (currentQuestion) {
      const { shuffledOptions, correctIndex } = shuffleOptions(
        currentQuestion.correctAnswer,
        currentQuestion.options
      );
      setShuffledData({ shuffledOptions, correctIndex });
    }
  }, [currentQuestion]);

  // Animate question entrance avec délai entre questions
  useEffect(() => {
    setAnimateQuestion(false);
    setAnimateOptions([]);
    setShowAnswer(false);
    
    // Délai avant d'afficher la nouvelle question
    const questionTimer = setTimeout(() => {
      setAnimateQuestion(true);
      // Animate options one by one with delay
      [0, 1, 2, 3].forEach((idx) => {
        setTimeout(() => {
          setAnimateOptions(prev => [...prev, idx]);
        }, idx * 300);
      });
    }, 500);

    return () => clearTimeout(questionTimer);
  }, [currentQuestionIndex, selectedCategory]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  if (!shuffledData) return null;

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: 'url(/assets/background.png)' }}
    >
      <Navbar 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />

      <div className="container mx-auto px-4 py-12">
        {currentQuestions.length === 0 ? (
          <div className="text-center text-white text-2xl bg-slate-900/60 backdrop-blur-sm p-8 rounded-xl border-2 border-[#D4AF37]">
            No questions in this category yet.
          </div>
        ) : (
          <div className={`max-w-2xl mx-auto bg-white/95 p-8 rounded-2xl shadow-2xl border-2 border-[#D4AF37] transition-all duration-700 ${
            animateQuestion ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="flex justify-between mb-6 text-slate-900">
              <div className="text-lg font-bold">
                Question {currentQuestionIndex + 1} / {currentQuestions.length}
              </div>
              <div className="text-lg font-bold text-[#D4AF37]">
                {selectedCategory}
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-8 text-slate-900">{currentQuestion.question}</h3>

            <div className="space-y-3">
              {shuffledData.shuffledOptions.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => setShowAnswer(true)}
                  disabled={showAnswer}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-500 ${
                    animateOptions.includes(idx) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  } ${
                    showAnswer
                      ? idx === shuffledData.correctIndex
                        ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-slate-900 transform scale-105 font-bold shadow-2xl border-2 border-[#B8941C]'
                        : 'bg-slate-200 text-slate-600'
                      : 'bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 hover:border-[#D4AF37]'
                  }`}
                  style={{ transitionDelay: `${idx * 300}ms` }}
                >
                  <span className="font-bold text-lg">{String.fromCharCode(65 + idx)}.</span> {option}
                  {showAnswer && idx === shuffledData.correctIndex && (
                    <Check className="inline ml-2 animate-bounce" size={20} />
                  )}
                </button>
              ))}
            </div>

            {showAnswer && currentQuestion.funFact && (
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-900 to-slate-800 text-white rounded-xl border-2 border-[#D4AF37] animate-fadeIn">
                <span className="text-2xl">💡</span> <span className="font-semibold">{currentQuestion.funFact}</span>
              </div>
            )}

            <div className="flex justify-between mt-8 gap-4">
              <button
                onClick={previousQuestion}
                disabled={currentQuestionIndex === 0}
                className="px-6 py-3 rounded-xl bg-slate-700 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-600 transition-all flex items-center gap-2 font-semibold border-2 border-slate-600"
              >
                <ChevronLeft size={20} /> Previous
              </button>
              {!showAnswer && (
                <button 
                  onClick={() => setShowAnswer(true)} 
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:from-[#C5A028] hover:to-[#B8941C] transition-all font-bold text-slate-900 shadow-lg border-2 border-[#B8941C]"
                >
                  Show Answer
                </button>
              )}
              <button
                onClick={nextQuestion}
                disabled={currentQuestionIndex === currentQuestions.length - 1}
                className="px-6 py-3 rounded-xl bg-slate-700 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-600 transition-all flex items-center gap-2 font-semibold border-2 border-slate-600"
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-in;
        }
      `}</style>
    </div>
  );
}