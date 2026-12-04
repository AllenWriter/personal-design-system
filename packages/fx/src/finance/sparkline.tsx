import { useId } from "react";
import { cn } from "../lib/cn.js";

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
  /** Fill under the line. */
  area?: boolean;
}

/** A tiny line of prices. Green when the last value is above the first, red when below. */
export function Sparkline({ data, width = 120, height = 36, className, area = true }: SparklineProps) {
  const id = useId().replace(/:/g, "");
  const min = Math.min(...data), max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * width, height - 2 - ((v - min) / span) * (height - 4)]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
  const up = data[data.length - 1]! >= data[0]!;
  const c = up ? "var(--fx-up)" : "var(--fx-down)";
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className={cn("overflow-visible", className)} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c} stopOpacity="0.28" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      {area ? <path d={`${line}L${width} ${height}L0 ${height}Z`} fill={`url(#${id})`} /> : null}
      <path d={line} fill="none" stroke={c} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={pts[pts.length - 1]![0]} cy={pts[pts.length - 1]![1]} r="2.4" fill={c} />
    </svg>
  );
}
