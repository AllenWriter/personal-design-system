import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../lib/cn.js";

export interface LampHeaderProps {
  children: ReactNode;
  className?: string;
}

/** A section header under a lamp: two cones of light meet over the title on a dark band. */
export function LampHeader({ children, className }: LampHeaderProps) {
  const cone = (from: "left" | "right") => (
    <motion.div
      initial={{ opacity: 0.4, width: "12rem" }}
      whileInView={{ opacity: 1, width: "26rem" }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn("absolute top-0 h-48", from === "left" ? "right-1/2" : "left-1/2")}
      style={{
        background: `conic-gradient(from ${from === "left" ? "70deg" : "290deg"} at ${from === "left" ? "right" : "left"} top, ${
          from === "left" ? "var(--fx-sun), transparent, transparent" : "transparent, transparent, var(--fx-sun)"
        })`,
        maskImage: `linear-gradient(to bottom, black 20%, transparent)`,
      }}
    />
  );
  return (
    <div className={cn("dark relative isolate flex min-h-[26rem] flex-col items-center overflow-hidden bg-background text-foreground", className)}>
      <div className="relative mt-24 flex h-48 w-full items-start justify-center">
        {cone("left")}
        {cone("right")}
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "22rem" }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 z-10 h-0.5 rounded-full bg-fx-sun shadow-[0_0_24px_6px_var(--fx-sun)]"
        />
        <div className="absolute top-0 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-fx-sun/30 blur-3xl" />
      </div>
      <div className="relative z-20 -mt-28 px-6 pb-16 text-center">{children}</div>
    </div>
  );
}
