import { useEffect, useRef, type HTMLAttributes } from "react";
import { cn } from "../lib/cn.js";

export interface GlowBorderProps extends HTMLAttributes<HTMLDivElement> {
  /** Width of the lit arc, in degrees. */
  spread?: number;
  /** How far outside the card the pointer still lights it, in px. */
  proximity?: number;
  borderWidth?: number;
}

/**
 * An edge that lights up on the side nearest the pointer. A conic gradient
 * turns to face the pointer and is masked to the border ring.
 */
export function GlowBorder({ spread = 60, proximity = 80, borderWidth = 1.5, className, children, style, ...rest }: GlowBorderProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let angle = 0;
    let target = 0;
    let raf = 0;
    const tick = () => {
      const d = ((target - angle + 540) % 360) - 180;
      angle += d * 0.15;
      el.style.setProperty("--fx-a", `${angle}deg`);
      if (Math.abs(d) > 0.2) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const near =
        e.clientX > r.left - proximity && e.clientX < r.right + proximity &&
        e.clientY > r.top - proximity && e.clientY < r.bottom + proximity;
      el.style.setProperty("--fx-on", near ? "1" : "0");
      if (!near) return;
      target = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [proximity]);

  return (
    <div
      ref={ref}
      style={{ ...style, ["--fx-s" as string]: `${spread}deg`, ["--fx-bw" as string]: `${borderWidth}px` }}
      className={cn("relative rounded-tile border border-border bg-card text-card-foreground", className)}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--fx-on, 0)",
          padding: "var(--fx-bw)",
          background:
            "conic-gradient(from calc(var(--fx-a, 0deg) - var(--fx-s) / 2), transparent 0deg, var(--fx-sun) calc(var(--fx-s) * 0.3), var(--fx-ember) calc(var(--fx-s) * 0.5), var(--fx-rose) calc(var(--fx-s) * 0.7), transparent var(--fx-s))",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />
      {children}
    </div>
  );
}
