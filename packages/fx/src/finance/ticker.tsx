import { useMemo } from "react";
import { cn } from "../lib/cn.js";
import { priceSeries } from "../lib/random.js";
import { Delta } from "./delta.js";
import { Sparkline } from "./sparkline.js";

export interface TickerItem {
  symbol: string;
  price?: number;
  change?: number;
}

export interface TickerStripProps {
  symbols: (string | TickerItem)[];
  /** Seconds for one pass; 0 keeps the strip still. */
  duration?: number;
  className?: string;
  sparkline?: boolean;
}

/** Money New's symbol strip: each quote with its price, change and a small line, moving on a belt. */
export function TickerStrip({ symbols, duration = 36, className, sparkline = true }: TickerStripProps) {
  const items = useMemo(
    () =>
      symbols.map((s) => {
        const it = typeof s === "string" ? { symbol: s } : s;
        const series = priceSeries(it.symbol, 32, it.price ?? 80 + (it.symbol.charCodeAt(0) % 9) * 40);
        const last = series[series.length - 1]!;
        return { ...it, series, price: it.price ?? last, change: it.change ?? last / series[0]! - 1 };
      }),
    [symbols],
  );
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className={cn("flex shrink-0 gap-[var(--gap)]", duration ? "animate-marquee" : "")}>
      {items.map((it) => (
        <li key={it.symbol} className="flex shrink-0 items-center gap-3 rounded-full border border-border bg-card/70 py-1.5 pl-4 pr-3 backdrop-blur">
          <span className="font-mono text-xs font-semibold tracking-wide text-foreground">{it.symbol}</span>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">{it.price.toFixed(2)}</span>
          <Delta value={it.change} />
          {sparkline ? <Sparkline data={it.series} width={56} height={18} area={false} /> : null}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn("fx-motion flex overflow-hidden [--gap:0.5rem] hover:[&_ul]:[animation-play-state:paused]", className)}
      style={{ ["--duration" as string]: `${duration}s`, maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)" }}
    >
      {row()}
      {duration ? row(true) : null}
    </div>
  );
}
