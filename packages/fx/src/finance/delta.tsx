import { cn } from "../lib/cn.js";

/** A signed change, colored and arrowed. `value` is a fraction: 0.0123 reads +1.23%. */
export function Delta({ value, className }: { value: number; className?: string }) {
  const up = value >= 0;
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap font-mono text-xs tabular-nums", up ? "text-fx-up" : "text-fx-down", className)}>
      <span aria-hidden>{up ? "▲" : "▼"}</span>
      {up ? "+" : "−"}
      {Math.abs(value * 100).toFixed(2)}%
    </span>
  );
}
