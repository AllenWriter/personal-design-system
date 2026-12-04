import { motion } from "motion/react";
import { useId } from "react";
import { cn } from "../lib/cn.js";

export interface AnchorPillsProps {
  items: string[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}

/** Money New's in-page section switcher. The lit pill slides to the choice. */
export function AnchorPills({ items, value, onChange, className }: AnchorPillsProps) {
  const id = useId();
  return (
    <div role="tablist" className={cn("inline-flex gap-1 rounded-full border border-border bg-card p-1", className)}>
      {items.map((it) => (
        <button
          key={it}
          role="tab"
          aria-selected={value === it}
          onClick={() => onChange(it)}
          className="relative h-9 rounded-full px-4 text-sm text-muted-foreground outline-none transition-colors aria-selected:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {value === it ? (
            <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-flat-face-pressed" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
          ) : null}
          <span className="relative">{it}</span>
        </button>
      ))}
    </div>
  );
}
