import { useMemo, useState } from "react";
import { cn } from "../lib/cn.js";
import { seeded } from "../lib/random.js";

export interface Candle { o: number; h: number; l: number; c: number }

/** Deterministic daily candles for a symbol. */
export function candles(symbol: string, n = 40, start = 180): Candle[] {
  const r = seeded(symbol + "c");
  let p = start;
  return Array.from({ length: n }, () => {
    const o = p;
    const c = o * (1 + (r() - 0.47) * 0.05);
    const h = Math.max(o, c) * (1 + r() * 0.015);
    const l = Math.min(o, c) * (1 - r() * 0.015);
    p = c;
    return { o, h, l, c };
  });
}

export interface CandleChartProps {
  data: Candle[];
  className?: string;
  height?: number;
  /** Moving average window drawn over the candles; 0 hides it. */
  average?: number;
}

/** A candlestick chart with a moving average and a crosshair readout. Sizes to its box with a viewBox. */
export function CandleChart({ data, className, height = 260, average = 7 }: CandleChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = height, padR = 44, padY = 14;
  const { min, max, ma } = useMemo(() => {
    const min = Math.min(...data.map((d) => d.l)), max = Math.max(...data.map((d) => d.h));
    const ma = data.map((_, i) => {
      if (!average || i < average - 1) return null;
      const s = data.slice(i - average + 1, i + 1);
      return s.reduce((a, d) => a + d.c, 0) / average;
    });
    return { min, max, ma };
  }, [data, average]);
  const step = (W - padR) / data.length;
  const y = (v: number) => padY + (1 - (v - min) / (max - min)) * (H - padY * 2);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => min + (max - min) * t);
  const cur = hover ?? data.length - 1;
  const d = data[cur]!;
  const maPath = ma
    .map((v, i) => (v === null ? "" : `${ma[i - 1] == null ? "M" : "L"}${(i * step + step / 2).toFixed(1)} ${y(v).toFixed(1)}`))
    .join("");
  return (
    <div className={cn("relative", className)}>
      <div className="pointer-events-none absolute left-3 top-2 z-10 flex gap-3 font-mono text-[11px] tabular-nums text-muted-foreground">
        <span>O <b className="font-medium text-foreground">{d.o.toFixed(2)}</b></span>
        <span>H <b className="font-medium text-foreground">{d.h.toFixed(2)}</b></span>
        <span>L <b className="font-medium text-foreground">{d.l.toFixed(2)}</b></span>
        <span>C <b className={cn("font-medium", d.c >= d.o ? "text-fx-up" : "text-fx-down")}>{d.c.toFixed(2)}</b></span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const i = Math.floor((((e.clientX - r.left) / r.width) * W) / step);
          setHover(i >= 0 && i < data.length ? i : null);
        }}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label="Candlestick chart"
      >
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1="0" x2={W - padR} y1={y(t)} y2={y(t)} stroke="var(--border)" strokeDasharray="2 4" />
            <text x={W - padR + 6} y={y(t) + 3} fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-stack-mono)">
              {t.toFixed(0)}
            </text>
          </g>
        ))}
        {data.map((c, i) => {
          const up = c.c >= c.o;
          const x = i * step + step / 2;
          const col = up ? "var(--fx-up)" : "var(--fx-down)";
          return (
            <g key={i} opacity={hover === null || hover === i ? 1 : 0.55}>
              <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} stroke={col} strokeWidth="1" />
              <rect x={x - step * 0.32} width={step * 0.64} y={y(Math.max(c.o, c.c))} height={Math.max(1, Math.abs(y(c.o) - y(c.c)))} fill={up ? col : col} rx="1" fillOpacity={up ? 0.9 : 1} />
            </g>
          );
        })}
        {average ? <path d={maPath} fill="none" stroke="var(--fx-sun)" strokeWidth="1.6" /> : null}
        {hover !== null ? (
          <line x1={hover * step + step / 2} x2={hover * step + step / 2} y1="0" y2={H} stroke="var(--foreground)" strokeOpacity="0.25" />
        ) : null}
      </svg>
    </div>
  );
}
