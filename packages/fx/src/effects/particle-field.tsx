import { useEffect, useRef } from "react";
import { cn } from "../lib/cn.js";
import { seeded } from "../lib/random.js";

export interface ParticleFieldProps {
  className?: string;
  /** Dots per 10,000 square px. */
  density?: number;
  /** Radius around the pointer that pushes dots away, in px. */
  reach?: number;
  color?: string;
}

/**
 * A field of dots drawn on an HTML canvas (2D context). Dots drift home and
 * scatter from the pointer. The canvas sizes itself from layout, not from
 * its on-screen box, so it stays sharp inside a zoomed design canvas.
 */
export function ParticleField({ className, density = 9, reach = 90, color }: ParticleFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    let pts: { hx: number; hy: number; x: number; y: number; vx: number; vy: number; s: number }[] = [];
    const ptr = { x: -9999, y: -9999 };
    const ink = () => color ?? getComputedStyle(canvas).color;
    const layout = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      const dpr = Math.min(2, devicePixelRatio);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = seeded(11);
      const n = Math.floor((w * h) / 10000 * density);
      pts = Array.from({ length: n }, () => {
        const x = r() * w, y = r() * h;
        return { hx: x, hy: y, x, y, vx: 0, vy: 0, s: 0.6 + r() * 1.4 };
      });
    };
    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink();
      for (const p of pts) {
        const dx = p.x - ptr.x, dy = p.y - ptr.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach * reach) {
          const f = (1 - Math.sqrt(d2) / reach) * 1.8;
          const d = Math.sqrt(d2) || 1;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        const wob = reduce ? 0 : Math.sin(t / 1400 + p.hx * 0.02) * 2;
        p.vx += (p.hx + wob - p.x) * 0.02;
        p.vy += (p.hy - p.y) * 0.02;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;
        const glow = Math.min(1, Math.hypot(p.vx, p.vy) / 3);
        ctx.globalAlpha = 0.35 + glow * 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.s + glow * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const sx = canvas.offsetWidth / (r.width || 1);
      ptr.x = (e.clientX - r.left) * sx;
      ptr.y = (e.clientY - r.top) * sx;
    };
    const leave = () => { ptr.x = ptr.y = -9999; };
    const ro = new ResizeObserver(layout);
    ro.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(frame);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [density, reach, color]);
  return <canvas ref={ref} aria-hidden className={cn("block h-full w-full text-foreground", className)} />;
}
