import { useMemo, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { priceSeries, seeded } from "../lib/random.js";
import { candles, CandleChart } from "../finance/candle-chart.js";
import { Delta } from "../finance/delta.js";
import { Sparkline } from "../finance/sparkline.js";
import { useFxText } from "../lib/locale.js";
import type { MarketOverviewConfig, NewsFeedConfig, StockCardConfig, StockChartConfig, TextWidgetConfig, WatchlistConfig } from "./types.js";

const PERIOD_LEN = { "1D": 39, "1W": 35, "1M": 30, "1Y": 52 } as const;
const base = (s: string) => 40 + (seeded(s)() * 360);

export function quote(symbol: string, period: keyof typeof PERIOD_LEN = "1D") {
  const series = priceSeries(symbol + period, PERIOD_LEN[period], base(symbol), period === "1Y" ? 0.04 : 0.012);
  const last = series[series.length - 1]!;
  return { series, last, change: last / series[0]! - 1 };
}

/** The frame every board widget sits in: a title row and a body. */
export function WidgetFrame({ title, aside, children, className }: { title?: ReactNode; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border border-border bg-card p-4", className)}>
      {title || aside ? (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm">
          <span className="truncate font-medium text-foreground">{title}</span>
          {aside}
        </div>
      ) : null}
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

/** One symbol: compact (price and change) or detailed (with a line and a period switch). */
export function StockCard({ config, className }: { config: StockCardConfig; className?: string }) {
  const [period, setPeriod] = useState(config.chart_period ?? "1D");
  const q = useMemo(() => quote(config.symbol, period), [config.symbol, period]);
  if (config.display_mode === "compact")
    return (
      <WidgetFrame className={className}>
        <div className="flex h-full flex-wrap content-center items-center justify-between gap-x-3 gap-y-1">
          <div className="min-w-0"><div className="font-mono text-sm font-semibold">{config.symbol}</div><div className="font-mono text-xs tabular-nums text-muted-foreground">{q.last.toFixed(2)}</div></div>
          <Delta value={q.change} />
        </div>
      </WidgetFrame>
    );
  return (
    <WidgetFrame className={className} title={<span className="font-mono">{config.symbol}</span>}
      aside={
        <div className="flex gap-0.5 rounded-full bg-flat-face p-0.5">
          {(["1D", "1W", "1M", "1Y"] as const).map((p) => (
            <button key={p} aria-pressed={period === p} onClick={() => setPeriod(p)}
              className="h-6 rounded-full px-2 font-mono text-[10px] text-muted-foreground outline-none aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-1 focus-visible:ring-2 focus-visible:ring-ring">{p}</button>
          ))}
        </div>
      }>
      <div className="flex h-full flex-col">
        <div className="flex items-baseline gap-3"><span className="font-display text-3xl tabular-nums">{q.last.toFixed(2)}</span><Delta value={q.change} /></div>
        {config.show_chart !== false ? <div className="mt-auto pt-2"><Sparkline data={q.series} width={300} height={64} className="h-auto w-full" /></div> : null}
      </div>
    </WidgetFrame>
  );
}

export function StockChartWidget({ config, className }: { config: StockChartConfig; className?: string }) {
  const sym = config.symbols[0] ?? "SPY";
  const q = useMemo(() => quote(sym, "1M"), [sym]);
  return (
    <WidgetFrame className={className} title={<span><span className="font-mono">{sym}</span> <span className="text-muted-foreground">· {config.timeframe ?? "1D"}</span></span>} aside={<Delta value={q.change} />}>
      {config.chart_type === "candlestick" ? (
        <CandleChart data={candles(sym, 44, base(sym))} height={config.height ?? 260} />
      ) : (
        <Sparkline data={q.series} width={600} height={config.height ?? 240} area={config.chart_type !== "line"} className="h-auto w-full" />
      )}
    </WidgetFrame>
  );
}

export function MarketOverview({ config, className }: { config: MarketOverviewConfig; className?: string }) {
  return (
    <div className={cn("grid h-full gap-2", config.display_mode === "vertical" ? "grid-cols-1" : "grid-flow-col auto-cols-fr", className)}>
      {config.indices.map((s) => {
        const q = quote(s);
        return (
          // The sparkline takes what room is left and steps aside when a tile is narrow.
          <div key={s} className="@container min-w-0 rounded-2xl border border-border bg-card px-4 py-2">
            <div className="flex h-full items-center gap-3">
              <div className="shrink-0"><div className="font-mono text-xs font-semibold">{s}</div><div className="font-mono text-xs tabular-nums text-muted-foreground">{q.last.toFixed(2)}</div></div>
              <div className="hidden min-w-0 flex-1 @[13rem]:block"><Sparkline data={q.series} width={120} height={22} area={false} className="h-[22px] w-full" /></div>
              <Delta value={q.change} className="ml-auto" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Watchlist({ config, className, title }: { config: WatchlistConfig; className?: string; title?: string }) {
  const t = useFxText();
  const [sortBy, setSortBy] = useState(config.sortBy ?? "symbol");
  const rows = useMemo(() => {
    const r = config.symbols.map((s) => ({ s, ...quote(s) }));
    return sortBy === "change" ? r.sort((a, b) => b.change - a.change) : r.sort((a, b) => a.s.localeCompare(b.s));
  }, [config.symbols, sortBy]);
  return (
    <WidgetFrame className={className} title={title ?? t.watchlist}
      aside={<button onClick={() => setSortBy(sortBy === "change" ? "symbol" : "change")} className="rounded-full px-2 py-0.5 text-xs text-muted-foreground outline-none hover:bg-flat-face-hover focus-visible:ring-2 focus-visible:ring-ring">{sortBy === "change" ? t.sortChange : t.sortAZ}</button>}>
      <ul className="@container h-full divide-y divide-border overflow-y-auto">
        {rows.map((r) => (
          <li key={r.s} className="flex items-center gap-2 py-2 @[18rem]:gap-3">
            <span className="w-12 shrink-0 font-mono text-sm font-medium">{r.s}</span>
            <span className="hidden min-w-0 flex-1 @[18rem]:block"><Sparkline data={r.series} width={90} height={22} area={false} className="h-[22px] w-full" /></span>
            <span className="ml-auto shrink-0 text-right font-mono text-xs tabular-nums">{r.last.toFixed(2)}</span>
            {config.showChange !== false ? <Delta value={r.change} className="w-[4.25rem] justify-end" /> : null}
          </li>
        ))}
      </ul>
    </WidgetFrame>
  );
}

export function NewsFeed({ config, className }: { config: NewsFeedConfig; className?: string }) {
  const t = useFxText();
  const src = config.sources?.length ? config.sources : ["Wire"];
  return (
    <WidgetFrame className={className} title={t.news} aside={<span className="text-xs text-muted-foreground">{t.sampleHeadlines}</span>}>
      <ul className="h-full space-y-3 overflow-y-auto">
        {t.headlines.slice(0, config.max_items ?? 5).map((h, i) => (
          <li key={h} className="group/news">
            <div className="text-[13px] font-medium leading-snug group-hover/news:text-fx-ember">{h}</div>
            <div className="mt-0.5 text-xs text-muted-foreground">{src[i % src.length]} · {t.minAgo(i * 12 + 4)}</div>
          </li>
        ))}
      </ul>
    </WidgetFrame>
  );
}

export function TextWidget({ config, className }: { config: TextWidgetConfig; className?: string }) {
  return (
    <WidgetFrame className={cn("bg-fx-sun/15", className)}>
      <p style={{ fontSize: config.fontSize, textAlign: config.textAlign }} className="h-full overflow-y-auto text-[15px] leading-relaxed scrollbar-hide">{config.content}</p>
    </WidgetFrame>
  );
}
