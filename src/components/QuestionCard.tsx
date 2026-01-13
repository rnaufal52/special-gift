"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, AlertCircle } from "lucide-react";

interface QuestionCardProps {
  question: {
    id: number;
    question: string;
    placeholder: string;
    hint?: string;
    inputType?: string;
  };
  onAnswer: (answer: string) => void;
  isWrong: boolean;
}

export default function QuestionCard({ question, onAnswer, isWrong }: QuestionCardProps) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim()) {
      onAnswer(answer);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pink-100"
        >
          <div className="text-center mb-6">
            <span className="inline-block px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm font-medium mb-3">
              Pertanyaan #{question.id}
            </span>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{question.question}</h2>
            {question.hint && (
              <p className="text-gray-500 text-sm italic">Psst: {question.hint}</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="relative">
            <div className="relative">
              <input
                type={question.inputType || "text"}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder={question.placeholder}
                className={`w-full px-5 py-4 pr-12 rounded-xl bg-gray-50 border-2 outline-none transition-all duration-200 ${
                  isWrong
                    ? "border-red-400 bg-red-50 text-red-900 placeholder:text-red-300"
                    : "border-gray-100 focus:border-pink-400 focus:bg-white"
                }`}
                autoFocus
              />
              <button
                type="submit"
                disabled={!answer.trim()}
                className="absolute right-2 top-2 p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
            
            <AnimatePresence>
              {isWrong && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute -bottom-6 left-0 flex items-center gap-1 text-red-500 text-sm font-medium"
                >
                  <AlertCircle size={14} />
                  <span>Jawaban salah sayang, coba lagi ya!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
