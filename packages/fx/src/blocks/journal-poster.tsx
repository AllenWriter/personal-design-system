import { cn } from "../lib/cn.js";
import { CoverArt } from "./cover-art.js";
import { useFxText } from "../lib/locale.js";

export interface JournalPosterProps {
  issue: string;
  title: string;
  lines: string[];
  seed?: string;
  className?: string;
}

/** A journal teaser set like a printed poster: issue number, huge title, contents, one picture. */
export function JournalPoster({ issue, title, lines, seed = "poster", className }: JournalPosterProps) {
  const t = useFxText();
  return (
    <div className={cn("relative grid overflow-hidden rounded-tile bg-[var(--fx-poster-bg)] text-[var(--fx-poster-ink)] md:grid-cols-[1fr_1.1fr]", className)}>
      <div className="flex flex-col justify-between gap-8 p-8">
        <div className="flex items-baseline justify-between font-mono text-xs">
          <span>{t.masthead}</span>
          <span>{t.issue(issue)}</span>
        </div>
        <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-[0.9] tracking-tighter text-[var(--fx-poster-title)]">{title}</h2>
        <ol className="space-y-1 border-t border-current/30 pt-4 text-sm">
          {lines.map((l, i) => (
            <li key={i} className="flex justify-between gap-4"><span>{l}</span><span className="font-mono">{String(i * 6 + 4).padStart(2, "0")}</span></li>
          ))}
        </ol>
      </div>
      <div className="min-h-64"><CoverArt seed={seed} kind="orbits" label={title} /></div>
    </div>
  );
}
