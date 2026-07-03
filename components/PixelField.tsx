"use client";

import { motion, useReducedMotion } from "framer-motion";

/* Floating rounded squares echoing the pixel motif of the logo. */
const squares = [
  { size: 52, x: "8%", y: "18%", delay: 0, tone: "bg-indigo-600/20" },
  { size: 26, x: "16%", y: "58%", delay: 1.2, tone: "bg-indigo-900/30" },
  { size: 72, x: "5%", y: "76%", delay: 0.6, tone: "bg-indigo-600/10" },
  { size: 18, x: "26%", y: "30%", delay: 2.1, tone: "bg-indigo-400/20" },
  { size: 40, x: "84%", y: "22%", delay: 0.9, tone: "bg-indigo-600/15" },
  { size: 24, x: "91%", y: "48%", delay: 1.7, tone: "bg-indigo-400/15" },
  { size: 60, x: "88%", y: "70%", delay: 0.3, tone: "bg-indigo-900/25" },
  { size: 14, x: "76%", y: "84%", delay: 2.4, tone: "bg-indigo-600/25" },
];

export default function PixelField() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {squares.map((s, i) => (
        <motion.span
          key={i}
          className={`absolute rounded-xl ${s.tone}`}
          style={{ width: s.size, height: s.size, left: s.x, top: s.y }}
          animate={
            reduce
              ? undefined
              : { y: [0, -18, 0], rotate: [0, 6, 0], opacity: [0.7, 1, 0.7] }
          }
          transition={{
            duration: 7 + i,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
