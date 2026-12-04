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
  // Latin text arrives word by word. CJK text has no spaces, so it arrives
  // character by character, keeping each highlighted word whole.
  const cjk = /[\u3000-\u9fff\uff00-\uffef]/.test(text);
  const tokens: { s: string; hi: boolean; gap: boolean }[] = [];
  if (!cjk) {
    const words = text.split(" ");
    words.forEach((w, i) => tokens.push({ s: w, hi: highlight.includes(w.replace(/[.,!?]/g, "")), gap: i < words.length - 1 }));
  } else {
    const esc = highlight.filter(Boolean).map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const parts = esc.length ? text.split(new RegExp(`(${esc.join("|")})`)) : [text];
    for (const part of parts) {
      if (!part) continue;
      if (highlight.includes(part)) tokens.push({ s: part, hi: true, gap: false });
      else for (const ch of Array.from(part)) tokens.push({ s: ch, hi: false, gap: ch === " " });
    }
  }
  const step = cjk ? stagger * 0.5 : stagger;
  return (
    <Tag key={text} className={cn("fx-motion text-balance", className)}>
      {tokens.map((tk, i) => (
        <span
          key={i}
          className={cn("inline-block", tk.hi && "text-fx-ember")}
          style={{ animation: `fx-word ${duration}s cubic-bezier(0.22,1,0.36,1) ${i * step}s both` }}
        >
          {tk.s === " " ? "\u00a0" : tk.s}
          {!cjk && tk.gap ? "\u00a0" : ""}
        </span>
      ))}
    </Tag>
  );
}
