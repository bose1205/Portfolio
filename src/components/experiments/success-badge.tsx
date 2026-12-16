"use client";

import { useState } from "react";
import { motion } from "motion/react";

const SPRING = { type: "spring", stiffness: 260, damping: 22 } as const;

/** Success badge: a glossy green sphere whose light slowly orbits, a fixed check, and two flat halos. Click to replay. */
export function SuccessBadge() {
  const [run, setRun] = useState(0);

  return (
    <button
      key={run}
      type="button"
      aria-label="Success"
      onClick={() => setRun((r) => r + 1)}
      className="relative flex size-40 cursor-pointer items-center justify-center rounded-full outline-none"
    >
      {/* Halo layers: flat tints of the badge colour, fading outwards */}
      <motion.span
        aria-hidden
        className="absolute size-40 rounded-full bg-[#dff0d9]"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING, delay: 0.12 }}
      />
      <motion.span
        aria-hidden
        className="absolute size-[118px] rounded-full bg-[#b0e0a4]"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...SPRING, delay: 0.06 }}
      />

      {/* Sphere */}
      <motion.span
        className="relative size-20 overflow-hidden rounded-full"
        style={{
          background: "radial-gradient(circle at 50% 22%, #6cc34a 0%, #4ea634 48%, #2f7c23 100%)",
          boxShadow: "0 8px 14px -6px rgba(35,100,25,0.45)",
        }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={SPRING}
      >
        {/* Light catching the surface: two soft highlights that slowly orbit */}
        <span aria-hidden className="badge-orbit absolute inset-0">
          <span className="absolute top-[42%] left-[14%] size-6 -translate-y-1/2 rounded-full bg-white/45 blur-[7px]" />
          <span className="absolute top-[58%] right-[14%] size-6 -translate-y-1/2 rounded-full bg-white/35 blur-[7px]" />
        </span>
        {/* Fixed shading: darker underside and a soft top sheen give the ball its volume */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 8%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 40%), linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(10,60,10,0.28) 100%)",
            boxShadow: "inset 0 -3px 6px rgba(10,60,10,0.25)",
          }}
        />
        {/* Check: not part of the rotating layer */}
        <svg viewBox="0 0 24 24" fill="none" className="absolute inset-0 m-auto size-10 drop-shadow-[0_1px_1px_rgba(10,60,10,0.4)]">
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
