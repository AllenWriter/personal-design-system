import { motion } from "motion/react";
import { cn } from "../lib/cn.js";

export interface SplitLogoProps {
  /** The word to build. Each letter is one part. */
  word?: string;
  className?: string;
}

/** A wordmark that flies in from scattered parts and settles, Money New's split-logo strip. */
export function SplitLogo({ word = "MONEYNEW", className }: SplitLogoProps) {
  const letters = word.split("");
  return (
    <motion.div
      className={cn("flex items-center justify-center gap-[0.04em] font-display text-6xl font-semibold tracking-tight", className)}
      initial="apart"
      whileInView="together"
      viewport={{ once: false, amount: 0.6 }}
      aria-label={word}
    >
      {letters.map((l, i) => {
        const a = (i / letters.length) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            aria-hidden
            className="inline-grid place-items-center rounded-xl border border-border bg-card px-[0.12em] shadow-2"
            variants={{
              apart: { x: Math.cos(a) * 60, y: Math.sin(a) * 40, rotate: (i % 2 ? 1 : -1) * 18, opacity: 0.3, scale: 0.85 },
              together: { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 160, damping: 16, delay: i * 0.05 } },
            }}
          >
            {l}
          </motion.span>
        );
      })}
    </motion.div>
  );
}
