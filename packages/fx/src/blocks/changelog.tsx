import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/cn.js";
import { useFxText } from "../lib/locale.js";

export interface Release { version: string; date: string; kind: "New" | "Improved" | "Fixed"; title: string; notes: string[] }

export const SAMPLE_RELEASES: Release[] = [
  { version: "0.9.0", date: "Dec 1", kind: "New", title: "Option cards", notes: ["Drag a strike and watch the P&L curve redraw.", "Time decay plays back as an animation."] },
  { version: "0.8.2", date: "Nov 24", kind: "Improved", title: "Faster canvas", notes: ["Charts off screen stop drawing.", "Pan and zoom hold 120 fps on a large board."] },
  { version: "0.8.1", date: "Nov 20", kind: "Fixed", title: "Dark-mode candles", notes: ["Down candles kept their red at night.", "The crosshair readout no longer clips."] },
  { version: "0.8.0", date: "Nov 16", kind: "New", title: "Notes on the canvas", notes: ["Pin a note to any chart.", "Notes keep a history of every rewrite."] },
  { version: "0.7.0", date: "Nov 8", kind: "New", title: "Public beta", notes: ["Stocks, forex and crypto on one board.", "Quotes arrive fifteen minutes delayed."] },
];
const KIND: Record<Release["kind"], string> = {
  New: "bg-fx-sun text-[var(--fx-on-sun)]",
  Improved: "bg-fx-sky/20 text-fx-sky",
  Fixed: "bg-fx-leaf/20 text-fx-leaf",
};

/** Releases on a timeline, narrowed live by a search box and kind filters. */
export function Changelog({ releases = SAMPLE_RELEASES, className }: { releases?: Release[]; className?: string }) {
  const t = useFxText();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<Release["kind"] | "All">("All");
  const needle = q.trim().toLowerCase();
  const shown = releases.filter(
    (r) => (kind === "All" || r.kind === kind) && (!needle || [r.title, r.version, ...r.notes].join(" ").toLowerCase().includes(needle)),
  );
  return (
    <section className={cn("space-y-6", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-card px-4 focus-within:ring-2 focus-within:ring-ring">
          <Search className="size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchReleases} className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-sm" />
        </label>
        {(["All", "New", "Improved", "Fixed"] as const).map((k) => (
          <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}
            className="h-10 rounded-full px-3 text-sm text-muted-foreground outline-none hover:bg-flat-face aria-pressed:bg-flat-face-pressed aria-pressed:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
            {k === "All" ? t.all : t.kind[k]}
          </button>
        ))}
      </div>
      <ol className="relative space-y-6 border-l border-border pl-6">
        {shown.map((r) => (
          <li key={r.version} className="relative">
            <span className="absolute -left-[1.85rem] top-1.5 size-2.5 rounded-full border-2 border-background bg-fx-sun ring-1 ring-border" />
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono">v{r.version}</span><span>{r.date}</span>
              <span className={cn("rounded-full px-2 py-0.5 font-medium", KIND[r.kind])}>{t.kind[r.kind]}</span>
            </div>
            <h4 className="mt-1 font-display text-lg font-medium">{r.title}</h4>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm text-muted-foreground">
              {r.notes.map((n, i) => <li key={i}>{n}</li>)}
            </ul>
          </li>
        ))}
        {!shown.length ? <li className="text-sm text-muted-foreground">{t.noMatch(q)}</li> : null}
      </ol>
    </section>
  );
}
