"use client";

import { useState } from "react";
import { motion } from "motion/react";

const GREEN = "52, 168, 104";
const SPRING = { type: "spring", stiffness: 260, damping: 22 } as const;

/** Success badge: a slowly rotating metallic disc with a fixed check, and two fading halos. Click to replay. */
export function SuccessBadge() {
  const [run, setRun] = useState(0);

  return (
    <button
      key={run}
      type="button"
      aria-label="Success"
      onClick={() => setRun((r) => r + 1)}
      className="relative flex size-36 cursor-pointer items-center justify-center rounded-full outline-none"
    >
      {/* Halo layers: the badge colour fading outwards */}
      <motion.span
        aria-hidden
        className="absolute size-[136px] rounded-full"
        style={{ background: `radial-gradient(circle, rgba(${GREEN},0.16) 0%, rgba(${GREEN},0.08) 60%, rgba(${GREEN},0.03) 100%)` }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING, delay: 0.12 }}
      />
      <motion.span
        aria-hidden
        className="absolute size-[104px] rounded-full"
        style={{ background: `radial-gradient(circle, rgba(${GREEN},0.3) 0%, rgba(${GREEN},0.18) 70%, rgba(${GREEN},0.1) 100%)` }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING, delay: 0.06 }}
      />

      {/* Metallic disc */}
      <motion.span
        className="relative size-[72px] overflow-hidden rounded-full"
        style={{
          boxShadow: `0 6px 14px -3px rgba(${GREEN},0.55), 0 1px 2px rgba(0,0,0,0.2)`,
        }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={SPRING}
      >
        {/* Rotating brushed-metal face (oversized so the corners never show while spinning) */}
        <span
          aria-hidden
          className="badge-metal absolute -inset-3 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, #2c9b5c, #8fe6b2, #2a8d52, #6fd197, #1f7a46, #a6efc3, #2f9a5d, #7bd9a0, #238449, #96e8b8, #2c9b5c)",
          }}
        />
        {/* Fixed lighting: top-left highlight, bottom-right falloff, rim bevel */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 38%, rgba(255,255,255,0) 60%), radial-gradient(circle at 70% 82%, rgba(0,40,18,0.38) 0%, rgba(0,40,18,0) 58%)",
            boxShadow: "inset 0 1.5px 1px rgba(255,255,255,0.65), inset 0 -2px 4px rgba(0,50,20,0.35), inset 0 0 0 0.5px rgba(0,60,25,0.35)",
          }}
        />
        {/* Check: not part of the rotating layer */}
        <svg viewBox="0 0 24 24" fill="none" className="absolute inset-0 m-auto size-9 drop-shadow-[0_1px_1px_rgba(0,50,20,0.45)]">
          <motion.path
            d="M20 6 9 17l-5-5"
            stroke="white"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
      </motion.span>
    </button>
  );
}
