"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import { QUESTIONS } from "@/lib/constants";
import QuestionCard from "./QuestionCard";
import GiftReveal from "./GiftReveal";

export default function PuzzleGame() {
  const [gameState, setGameState] = useState<'LOCKED' | 'PLAYING' | 'WON'>('LOCKED');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isWrong, setIsWrong] = useState(false);

  const handleStart = () => {
    setGameState('PLAYING');
  };

  const handleAnswer = (answer: string) => {
    const correctDetails = QUESTIONS[currentQuestionIndex].answer.toLowerCase().trim();
    const userDetails = answer.toLowerCase().trim();

    // Simple flexible check: exact match or contains if longer
    if (userDetails === correctDetails || (correctDetails.length > 5 && userDetails.includes(correctDetails))) {
      setIsWrong(false);
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        setGameState('WON');
      }
    } else {
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 2000); // Reset error state after 2s
    }
  };

  if (gameState === 'WON') {
    return <GiftReveal />;
  }

  if (gameState === 'LOCKED') {
    return (
      <div className="text-center">
        <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
            className="inline-flex p-8 bg-white rounded-full shadow-2xl mb-8 text-pink-500 relative"
        >
            <Lock size={64} />
            <div className="absolute top-0 right-0 w-6 h-6 bg-red-500 rounded-full animate-ping" />
        </motion.div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Ada Hadiah Buat Kamu! 🎁</h1>
        <p className="text-gray-600 mb-8 max-w-sm mx-auto">
          Tapi dikunci... Jawab 3 pertanyaan dulu ya buat buka gemboknya. Gampang kok!
        </p>

        <button
            onClick={handleStart}
            className="px-8 py-3 bg-pink-500 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-pink-600 hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
            Buka Gembok 🔓
        </button>
      </div>
    );
  }

  // PLAYING state
  return (
    <div className="w-full">
      <div className="flex justify-center mb-8 gap-2">
        {QUESTIONS.map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx <= currentQuestionIndex ? "w-8 bg-pink-500" : "w-2 bg-pink-200"
            }`}
          />
        ))}
      </div>
      
      <QuestionCard 
        key={currentQuestionIndex}
        question={QUESTIONS[currentQuestionIndex]} 
        onAnswer={handleAnswer} 
        isWrong={isWrong}
      />
    </div>
  );
}
