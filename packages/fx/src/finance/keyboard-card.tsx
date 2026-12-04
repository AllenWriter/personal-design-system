import { useEffect, useState } from "react";
import { cn } from "../lib/cn.js";

const ROWS = [
  ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "delete"],
  ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "\\"],
  ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", "return"],
  ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "shift"],
  ["fn", "control", "option", "command", "", "command", "◀", "▲▼", "▶"],
];
const WIDE: Record<string, number> = { delete: 1.6, tab: 1.5, "\\": 1.1, caps: 1.8, return: 1.8, shift: 2.3, command: 1.4, "": 5, control: 1.2, option: 1.2 };

export interface KeyboardProps {
  /** Keys typed in a loop, one after another. */
  typing?: string;
  className?: string;
}

/** Money New's keyboard illustration: raised keycaps that press themselves to spell a word. */
export function Keyboard({ typing = "BUY NVDA", className }: KeyboardProps) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % (typing.length + 4)), 260);
    return () => clearInterval(t);
  }, [typing]);
  const ch = typing[i] === " " ? "" : typing[i];
  return (
    <div className={cn("select-none space-y-1 rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_6%,var(--card))] p-2", className)} aria-hidden>
      {ROWS.map((row, r) => (
        <div key={r} className="flex gap-1">
          {row.map((k, j) => {
            const down = ch !== undefined && (k === ch || (ch === "" && k === "" && typing[i] === " "));
            return (
              <span
                key={j}
                style={{ flex: WIDE[k] ?? 1 }}
                className={cn(
                  "grid h-7 min-w-0 place-items-center rounded-md text-[9px] font-medium transition-all duration-150",
                  "border border-[color-mix(in_oklab,var(--foreground)_10%,transparent)] bg-card text-muted-foreground",
                  "shadow-[0_1px_0_color-mix(in_oklab,var(--foreground)_14%,transparent),inset_0_1px_0_rgb(255_255_255/0.5)]",
                  down && "translate-y-px bg-fx-sun text-[var(--fx-on-sun)] shadow-none",
                )}
              >
                {k}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
