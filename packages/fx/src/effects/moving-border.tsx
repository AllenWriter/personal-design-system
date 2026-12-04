import type { ButtonHTMLAttributes } from "react";
import { cn } from "../lib/cn.js";

export interface MovingBorderProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Seconds for one lap of light. */
  duration?: number;
}

/** A pill whose edge carries a running spark of light. */
export function MovingBorder({ duration = 3, className, children, ...rest }: MovingBorderProps) {
  return (
    <button
      className={cn(
        "group/mb relative isolate inline-flex h-11 items-center justify-center overflow-hidden rounded-full p-px",
        "text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden
        className="fx-motion absolute left-1/2 top-1/2 -z-10 aspect-square w-[max(200%,12rem)] -translate-x-1/2 -translate-y-1/2"
      >
        <span
          className="block h-full w-full"
          style={{
            animation: `fx-spin ${duration}s linear infinite`,
            background:
              "conic-gradient(from 0deg, transparent 0 70%, var(--fx-ember) 82%, var(--fx-sun) 92%, transparent 100%)",
          }}
        />
      </span>
      <span aria-hidden className="absolute inset-0 -z-20 rounded-full bg-border" />
      <span className="inline-flex h-full items-center gap-2 rounded-full bg-background/95 px-5 backdrop-blur transition-colors group-hover/mb:bg-background/80">
        {children}
      </span>
    </button>
  );
}
