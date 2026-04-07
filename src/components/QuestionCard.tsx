"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Question } from "@/data/questions";

interface Props {
  question: Question;
  current: number;
  total: number;
  onAnswer: (choiceIndex: number) => void;
}

export default function QuestionCard({ question, current, total, onAnswer }: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="max-w-lg mx-auto px-4"
      >
        {/* Progress */}
        <div className="mb-5">
          <div className="flex justify-between text-xs text-[#4F7CFF]/40 mb-2">
            <span>Q{String(current).padStart(2, "0")}</span>
            <span>{current} / {total}</span>
          </div>
          <div className="h-1.5 bg-[#4F7CFF]/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#4F7CFF] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(current / total) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Scenario */}
        <div className="glass-card rounded-3xl p-6 space-y-5">
          <div className="text-center">
            <h2 className="text-base font-semibold text-[#1e293b] leading-relaxed">
              {question.scenario}
            </h2>
          </div>

          {/* Choices */}
          <div className="space-y-2.5">
            {question.choices.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => onAnswer(idx)}
                className="w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-200 text-sm leading-relaxed bg-white border-[#e2e8f0] text-[#334155] hover:border-[#4F7CFF] hover:bg-[#4F7CFF]/5 active:scale-[0.98]"
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
