"use client";

import { useEffect, useState } from "react";

interface Dot {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const colors = [
  "rgba(79, 124, 255, 0.15)",
  "rgba(99, 148, 255, 0.12)",
  "rgba(147, 180, 255, 0.1)",
  "rgba(59, 130, 246, 0.08)",
];

export default function MatrixRain() {
  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    setDots(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 8 + 4,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 15,
        color: colors[Math.floor(Math.random() * colors.length)],
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {dots.map((dot) => (
        <div
          key={dot.id}
          className="floating-dot"
          style={{
            left: `${dot.x}%`,
            width: dot.size,
            height: dot.size,
            backgroundColor: dot.color,
            animationDuration: `${dot.duration}s`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
