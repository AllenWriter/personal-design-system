import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../lib/cn.js";

export interface LiquidGlassProps {
  children?: ReactNode;
  className?: string;
  /** Corner radius in px; a capsule when it is half the height or more. */
  radius?: number;
  /** Frost under the glass, in px. */
  blur?: number;
  /** How far the rim bends what is behind it, in px. Chromium only; 0 turns it off. */
  refraction?: number;
  /** Width of the bending rim, in px. */
  bezel?: number;
  /** Split the colours a little at the rim, like a real lens. */
  dispersion?: boolean;
  style?: CSSProperties;
}

/**
 * The rim of a rounded rectangle as a displacement map: red and green carry how
 * far, and which way, each pixel near the edge looks inward. The centre stays flat.
 */
function rimMap(w: number, h: number, radius: number, bezel: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const r = Math.min(radius, h / 2, w / 2);
  const hx = w / 2, hy = h / 2;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hx, py = y + 0.5 - hy;
      const qx = Math.abs(px) - (hx - r), qy = Math.abs(py) - (hy - r);
      let nx: number, ny: number, depth: number;
      if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy) || 1;
        nx = (qx / l) * Math.sign(px); ny = (qy / l) * Math.sign(py);
        depth = r - l;
      } else if (qx > qy) { nx = Math.sign(px); ny = 0; depth = r - qx; }
      else { nx = 0; ny = Math.sign(py); depth = r - qy; }
      const t = Math.max(0, Math.min(1, depth / bezel));
      const m = depth < 0 ? 0 : (1 - t) * (1 - t);
      const i = (y * w + x) * 4;
      img.data[i] = Math.round(128 - 127 * m * nx);
      img.data[i + 1] = Math.round(128 - 127 * m * ny);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

/** Keep one colour channel of a displaced copy; the three are screened back together. */
const KEEP = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
] as const;

/** Chromium is the one engine that takes an SVG filter in backdrop-filter. */
const refracts = () => typeof navigator !== "undefined" && /Chrome\//.test(navigator.userAgent) && !/Firefox\//.test(navigator.userAgent);

/**
 * A pane of liquid glass: frosted, saturated, lit along its rim and, in
 * Chromium, bending the page at its edge. Elsewhere it falls back to blur and
 * light alone. Put it behind content as a layer; it never clips its children.
 */
export function LiquidGlass({ children, className, radius = 999, blur = 10, refraction = 28, bezel = 18, dispersion = true, style }: LiquidGlassProps) {
  const id = `fxg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [map, setMap] = useState<string | null>(null);
  const live = refraction > 0 && refracts();

  useEffect(() => {
    if (!live || !box.current) return;
    const el = box.current;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
        if (w > 0 && h > 0) setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
      });
    });
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [live]);

  useEffect(() => {
    if (!size) return;
    setMap(rimMap(size.w, size.h, radius, bezel));
  }, [size, radius, bezel]);

  const r = `${radius}px`;
  const backdrop = live && map
    ? `url(#${id}) saturate(1.7) brightness(1.03)`
    : `blur(${blur * 1.6}px) saturate(1.8) brightness(1.03)`;
  const channel = (k: 0 | 1 | 2, s: number) => (
    <>
      <feDisplacementMap in="frost" in2="map" scale={s} xChannelSelector="R" yChannelSelector="G" result={`d${k}`} />
      <feColorMatrix in={`d${k}`} type="matrix" result={`c${k}`}
        values={KEEP[k]} />
    </>
  );

  return (
    <div ref={box} className={cn("pointer-events-none absolute inset-0", className)} style={{ borderRadius: r, ...style }} aria-hidden>
      {live && map && size ? (
        <svg width="0" height="0" className="absolute">
          <filter id={id} x="0" y="0" width={size.w} height={size.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={blur * 0.6} result="frost" />
            <feImage href={map} x="0" y="0" width={size.w} height={size.h} preserveAspectRatio="none" result="map" />
            {dispersion ? (
              <>
                {channel(0, refraction)}
                {channel(1, refraction * 1.06)}
                {channel(2, refraction * 1.12)}
                <feBlend in="c0" in2="c1" mode="screen" result="c01" />
                <feBlend in="c01" in2="c2" mode="screen" />
              </>
            ) : (
              <feDisplacementMap in="frost" in2="map" scale={refraction} xChannelSelector="R" yChannelSelector="G" />
            )}
          </filter>
        </svg>
      ) : null}
      <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: r, backdropFilter: backdrop, WebkitBackdropFilter: backdrop }} />
      <div className="absolute inset-0 transition-[background-color] duration-500" style={{ borderRadius: r, backgroundColor: "var(--fx-glass-tint)" }} />
      <div className="absolute inset-0" style={{ borderRadius: r, background: "var(--fx-glass-sheen)" }} />
      <div className="absolute inset-0 transition-shadow duration-500" style={{ borderRadius: r, boxShadow: "var(--fx-glass-rim), var(--fx-glass-shadow)" }} />
      {children}
    </div>
  );
}
