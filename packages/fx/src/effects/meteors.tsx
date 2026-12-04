import { useMemo } from "react";
import { seeded } from "../lib/random.js";

/** Streaks that fall across a dark card now and then. Place inside a relative, overflow-hidden parent. */
export function Meteors({ count = 16, seed = 3 }: { count?: number; seed?: number }) {
  const list = useMemo(() => {
    const r = seeded(seed);
    return Array.from({ length: count }, () => ({
      left: `${Math.floor(r() * 120) - 10}%`,
      delay: `${(r() * 6).toFixed(2)}s`,
      dur: `${(3 + r() * 6).toFixed(2)}s`,
    }));
  }, [count, seed]);
  return (
    <div aria-hidden className="fx-motion pointer-events-none absolute inset-0">
      {list.map((m, i) => (
        <span
          key={i}
          className="absolute top-0 h-0.5 w-0.5 rounded-full bg-fx-sun shadow-[0_0_0_1px_rgb(255_255_255/0.1)] before:absolute before:top-1/2 before:h-px before:w-14 before:-translate-y-1/2 before:bg-gradient-to-r before:from-fx-sun before:to-transparent"
          style={{ left: m.left, animation: `fx-meteor ${m.dur} linear ${m.delay} infinite` }}
        />
      ))}
    </div>
  );
}
