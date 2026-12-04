import { useId, useMemo } from "react";
import { cn } from "../lib/cn.js";
import { seeded } from "../lib/random.js";

export interface BeamsProps {
  className?: string;
  /** Number of beams. */
  count?: number;
  seed?: number;
}

/** Light running along a fan of curves. SVG paths with an animated dash. */
export function Beams({ className, count = 14, seed = 7 }: BeamsProps) {
  const id = useId().replace(/:/g, "");
  const paths = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, (_, i) => {
      const o = i * 22 - count * 6;
      return {
        d: `M${-380 + o} ${-189 - i * 8}C${-380 + o} ${-189 - i * 8} ${-312 + o} ${216 - i * 8} ${152 + o} ${343 - i * 8}C${616 + o} ${470 - i * 8} ${684 + o} ${875 - i * 8} ${684 + o} ${875 - i * 8}`,
        dur: 6 + r() * 8,
        delay: -r() * 10,
      };
    });
  }, [count, seed]);
  return (
    <svg
      aria-hidden
      className={cn("fx-motion pointer-events-none absolute inset-0 h-full w-full", className)}
      viewBox="0 0 696 316"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--fx-sun)" stopOpacity="0" />
          <stop offset="0.4" stopColor="var(--fx-sun)" />
          <stop offset="0.7" stopColor="var(--fx-ember)" />
          <stop offset="1" stopColor="var(--fx-rose)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((p, i) => (
        <path key={`b${i}`} d={p.d} stroke="var(--border)" strokeWidth="0.6" />
      ))}
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          pathLength={1}
          stroke={`url(#${id}-g)`}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="0.12 0.88"
          style={{ animation: `fx-beam ${p.dur}s linear ${p.delay}s infinite` }}
        />
      ))}
    </svg>
  );
}
