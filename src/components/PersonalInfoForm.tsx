"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  onSubmit: (info: { name: string; studentId: string }) => void;
}

export default function PersonalInfoForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");

  const canSubmit = name.trim().length >= 2 && studentId.trim().length >= 4;

  const handleSubmit = () => {
    if (canSubmit) {
      onSubmit({ name: name.trim(), studentId: studentId.trim() });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-lg mx-auto px-4"
    >
      <div className="glass-card rounded-3xl p-6 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-lg font-bold text-[#1e293b]">기본 정보</h2>
          <p className="text-xs text-[#94a3b8]">결과 확인을 위해 필요해요</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-1.5">이름</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="홍길동"
              className="w-full px-4 py-3 rounded-2xl border-2 border-[#e2e8f0] bg-white text-[#1e293b] text-sm outline-none focus:border-[#4F7CFF] transition-colors placeholder:text-[#cbd5e1]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748b] mb-1.5">학번</label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="20241234"
              className="w-full px-4 py-3 rounded-2xl border-2 border-[#e2e8f0] bg-white text-[#1e293b] text-sm outline-none focus:border-[#4F7CFF] transition-colors placeholder:text-[#cbd5e1]"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full py-3.5 rounded-2xl font-bold text-white bg-[#4F7CFF] hover:bg-[#3b6bef] active:scale-[0.98] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          다음
        </button>
      </div>
    </motion.div>
  );
}
