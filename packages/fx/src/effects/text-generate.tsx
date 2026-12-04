import { cn } from "../lib/cn.js";

export interface TextGenerateProps {
  text: string;
  className?: string;
  /** Seconds between words. */
  stagger?: number;
  /** Seconds for each word to settle. */
  duration?: number;
  /** Words in this list are drawn in the accent ink. */
  highlight?: string[];
  as?: "h1" | "h2" | "h3" | "p";
}

/**
 * Words arrive one after another, out of a blur. Pure CSS keyframes, so the
 * text is in the DOM and readable from the first frame, and reduced motion
 * shows it at once. Replays whenever `text` changes.
 */
export function TextGenerate({ text, className, stagger = 0.07, duration = 0.6, highlight = [], as: Tag = "p" }: TextGenerateProps) {
  const words = text.split(" ");
  return (
    <Tag key={text} className={cn("fx-motion text-balance", className)}>
      {words.map((w, i) => (
        <span
          key={i}
          className={cn("inline-block", highlight.includes(w.replace(/[.,!?]/g, "")) && "text-fx-ember")}
          style={{ animation: `fx-word ${duration}s cubic-bezier(0.22,1,0.36,1) ${i * stagger}s both` }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
