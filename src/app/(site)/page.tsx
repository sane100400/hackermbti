"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MatrixRain from "@/components/MatrixRain";
import PersonalInfoForm from "@/components/PersonalInfoForm";
import QuestionCard from "@/components/QuestionCard";
import { questions } from "@/data/questions";
import type { HackerTypeKey } from "@/data/questions";
import { hackerTypes, calculateType } from "@/data/results";

type Stage = "landing" | "personal" | "survey" | "loading";

const emptyScores = (): Record<HackerTypeKey, number> => ({
  explorer: 0, diver: 0, experimenter: 0, architect: 0, pragmatist: 0, connector: 0,
});

export default function Home() {
  const [stage, setStage] = useState<Stage>("landing");
  const [personalInfo, setPersonalInfo] = useState<{ name: string; studentId: string } | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<HackerTypeKey, number>>(emptyScores());
  const [latentCount, setLatentCount] = useState(0);

  const goBack = () => {
    if (stage === "personal") setStage("landing");
    else if (stage === "survey" && currentQ > 0) setCurrentQ(currentQ - 1);
    else if (stage === "survey" && currentQ === 0) setStage("personal");
  };

  const canGoBack = stage === "personal" || stage === "survey";

  const handleAnswer = async (choiceIndex: number) => {
    const q = questions[currentQ];
    const choice = q.choices[choiceIndex];
    const weights = choice.weights;

    const newScores = { ...scores };
    for (const [type, weight] of Object.entries(weights)) {
      newScores[type as HackerTypeKey] += weight;
    }
    setScores(newScores);

    const newLatentCount = latentCount + (choice.mode === "latent" ? 1 : 0);
    setLatentCount(newLatentCount);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setStage("loading");
      const result = calculateType(newScores, newLatentCount);

      // 서버에 결과 저장 후 결과 페이지로 이동
      try {
        const res = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: personalInfo?.name,
            studentId: personalInfo?.studentId,
            resultType: result.type,
            isLatent: result.isLatent,
            scores: newScores,
          }),
        });
        const data = await res.json();
        if (data.id) {
          setTimeout(() => { window.location.href = `/result/${data.id}`; }, 2200);
          return;
        }
      } catch { /* 저장 실패 시 아래 fallback */ }

      // fallback: 저장 실패 시 상태 초기화하여 다시 시도할 수 있도록
      setTimeout(() => {
        setStage("landing");
        setCurrentQ(0);
        setScores(emptyScores());
        setLatentCount(0);
      }, 2200);
    }
  };

  const handleRetry = () => {
    setStage("landing");
    setCurrentQ(0);
    setScores(emptyScores());
    setLatentCount(0);
    setPersonalInfo(null);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center py-8 px-2">
      <MatrixRain />

      <div className="relative z-10 w-full max-w-md mx-auto">
        {canGoBack && (
          <button
            onClick={goBack}
            className="mb-3 ml-4 flex items-center gap-1 text-[#94a3b8] text-xs hover:text-[#4F7CFF] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            이전
          </button>
        )}

        <AnimatePresence mode="wait">
          {stage === "landing" && (
            <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} className="text-center px-6 space-y-7">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-3">
                <motion.h1 initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="text-4xl font-bold tracking-tight text-[#4F7CFF]">
                  HACKER MBTI
                </motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-[#64748b] text-sm leading-relaxed max-w-xs mx-auto">
                  나는 어떻게 배우고, 어떻게 문제를 풀고,<br />어떻게 성장하는 사람일까?
                </motion.p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }} className="grid grid-cols-3 gap-2">
                {Object.values(hackerTypes).map((t) => (
                  <div key={t.key} className="glass-card rounded-2xl p-3 text-center space-y-1">
                    <div className="text-2xl">{t.emoji}</div>
                    <div className="text-xs font-semibold" style={{ color: t.color }}>{t.name}</div>
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="glass-card rounded-2xl p-4 text-left text-xs text-[#64748b] space-y-1">
                <p>20개의 상황에서 <strong className="text-[#4F7CFF]">넷 중 하나</strong>를 고릅니다.</p>
                <p>정답은 없습니다. 직감으로 골라주세요.</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="space-y-3">
                <button onClick={() => setStage("personal")} className="w-full py-4 rounded-2xl font-bold text-lg bg-[#4F7CFF] text-white hover:bg-[#3b6bef] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-[#4F7CFF]/20">
                  시작하기
                </button>
                <p className="text-[#94a3b8] text-xs">20문항 · 약 3분</p>
              </motion.div>
            </motion.div>
          )}

          {stage === "personal" && (
            <motion.div key="personal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }}>
              <PersonalInfoForm onSubmit={(info) => { setPersonalInfo(info); setStage("survey"); }} />
            </motion.div>
          )}

          {stage === "survey" && (
            <motion.div key="survey" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <QuestionCard question={questions[currentQ]} current={currentQ + 1} total={questions.length} onAnswer={handleAnswer} />
            </motion.div>
          )}

          {stage === "loading" && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center px-6 space-y-8">
              <div className="flex justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div key={i} className="w-3 h-3 rounded-full bg-[#4F7CFF]" animate={{ y: [0, -12, 0], opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                ))}
              </div>
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#4F7CFF]">분석 중...</h2>
                <p className="text-sm text-[#94a3b8]">응답 패턴을 분석하고 있어요</p>
                <div className="w-48 h-1.5 bg-[#4F7CFF]/10 rounded-full mx-auto overflow-hidden">
                  <div className="h-full loading-shimmer rounded-full" />
                </div>
              </div>
            </motion.div>
          )}

          {/* 결과는 /result/[id] 페이지에서 표시 */}
        </AnimatePresence>
      </div>
    </main>
  );
}
