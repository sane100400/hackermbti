"use client";

import { motion } from "framer-motion";
import type { HackerType } from "@/data/results";
import type { HackerTypeKey } from "@/data/questions";
import { hackerTypes, getRanking } from "@/data/results";
import MatrixRain from "@/components/MatrixRain";

interface Props {
  result: HackerType;
  scores: Record<HackerTypeKey, number>;
  isLatent: boolean;
  resultId: string;
}

export default function SharedResultView({ result, scores, isLatent, resultId }: Props) {
  const ranking = getRanking(scores);

  const displayName = isLatent ? result.latentName : result.name;
  const displayAlias = isLatent ? result.latentAlias : result.alias;
  const displayTagline = isLatent ? result.latentTagline : result.tagline;
  const displayDescription = isLatent ? result.latentDescription : result.description;
  const displayTraits = isLatent ? result.latentTraits : result.traits;
  const displayStrengths = isLatent ? result.latentStrengths : result.strengths;
  const displayBlindspot = isLatent ? result.latentBlindspot : result.blindspot;
  const displayGrowthTip = isLatent ? result.latentGrowthTip : result.growthTip;
  const displayQuote = isLatent ? result.latentQuote : result.quote;

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/result/${resultId}`
    : "";

  const shareText = `나의 해커 MBTI는 ${result.emoji} "${displayName}" (${displayAlias})!\n"${displayQuote}"\n\n나도 테스트 해보기:`;

  const handleShare = async () => {
    const fullText = shareText + " " + shareUrl;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `해커 MBTI: ${result.emoji} ${displayName}`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch { /* cancelled */ }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(fullText);
        alert("클립보드에 복사됨!");
        return;
      } catch { /* not allowed */ }
    }

    const textarea = document.createElement("textarea");
    textarea.value = fullText;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    alert("클립보드에 복사됨!");
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center py-8 px-2">
      <MatrixRain />
      <div className="relative z-10 w-full max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto px-4 space-y-4"
        >
          {/* Header */}
          <div className="glass-card rounded-3xl p-6 text-center space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[#4F7CFF]/40 text-xs"
            >
              분석 완료
            </motion.p>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="text-6xl"
            >
              {result.emoji}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-1"
            >
              {isLatent && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 mb-2">
                  잠재 유형
                </span>
              )}
              <h1 className="text-3xl font-bold" style={{ color: result.color }}>
                {displayName}
              </h1>
              <p className="text-sm text-[#64748b]">{displayAlias}</p>
              <p className="text-xs text-[#94a3b8] mt-2">
                &quot;{displayTagline}&quot;
              </p>
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="h-px mx-auto bg-[#e2e8f0]"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-sm text-[#475569] leading-relaxed"
            >
              {displayDescription}
            </motion.p>
          </div>

          {/* Traits & Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-card rounded-3xl p-5 space-y-4"
          >
            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] mb-2">특성</h3>
              <div className="flex flex-wrap gap-2">
                {displayTraits.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{ background: `${result.color}12`, color: result.color }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#94a3b8] mb-2">
                {isLatent ? "숨은 강점" : "강점"}
              </h3>
              <ul className="space-y-1.5">
                {displayStrengths.map((s, i) => (
                  <li key={i} className="text-sm text-[#475569] flex gap-2">
                    <span style={{ color: result.color }}>+</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Blindspot & Growth */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass-card rounded-3xl p-5 space-y-4"
          >
            <div>
              <h3 className="text-xs font-semibold text-[#F97316]/70 mb-1">주의할 점</h3>
              <p className="text-sm text-[#475569]">{displayBlindspot}</p>
            </div>
            <div className="border-t border-[#f1f5f9] pt-3">
              <h3 className="text-xs font-semibold text-[#10B981]/80 mb-1">
                {isLatent ? "첫 걸음 팁" : "성장 팁"}
              </h3>
              <p className="text-sm text-[#475569]">{displayGrowthTip}</p>
            </div>
          </motion.div>

          {/* Score breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="glass-card rounded-3xl p-5"
          >
            <h3 className="text-xs font-semibold text-[#94a3b8] mb-3">유형 점수</h3>
            <div className="space-y-2.5">
              {ranking.map((key, i) => {
                const type = hackerTypes[key];
                const score = scores[key];
                const topScore = scores[ranking[0]];
                const pct = topScore > 0 ? (score / topScore) * 100 : 0;
                const isTop = i === 0;
                return (
                  <div key={key} className="flex items-center gap-2 text-xs">
                    <span className="w-5 text-center">{type.emoji}</span>
                    <span
                      className="w-16 text-right font-medium"
                      style={{ color: isTop ? type.color : "#94a3b8" }}
                    >
                      {type.name}
                    </span>
                    <div className="flex-1 h-2 bg-[#f1f5f9] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 1.1 + i * 0.08, duration: 0.5 }}
                        className="h-full rounded-full"
                        style={{ background: isTop ? type.color : `${type.color}40` }}
                      />
                    </div>
                    <span className={`w-8 text-right ${isTop ? "text-[#1e293b] font-semibold" : "text-[#cbd5e1]"}`}>
                      {score}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="glass-card rounded-3xl p-5 text-center"
          >
            <p className="text-sm italic leading-relaxed font-medium" style={{ color: result.color }}>
              &quot;{displayQuote}&quot;
            </p>
          </motion.div>

          {/* Basis */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="text-center px-4"
          >
            <p className="text-[10px] text-[#94a3b8] leading-relaxed">
              근거: {result.basis}
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="space-y-3 pb-8"
          >
            <button
              onClick={handleShare}
              className="w-full py-3.5 rounded-2xl font-bold transition-all active:scale-[0.98] text-white"
              style={{ background: result.color }}
            >
              결과 공유하기
            </button>
            <a
              href="/"
              className="block w-full py-3.5 rounded-2xl font-bold text-center bg-[#4F7CFF] text-white hover:bg-[#3b6bef] active:scale-[0.98] transition-all"
            >
              나도 테스트 해보기
            </a>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
