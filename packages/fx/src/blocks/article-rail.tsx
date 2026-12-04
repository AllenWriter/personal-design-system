import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/cn.js";
import { useFxText } from "../lib/locale.js";

export interface ArticleSection { id: string; title: string; body: string[] }

export interface ArticleRailProps {
  title: string;
  dek?: string;
  byline?: string;
  sections: ArticleSection[];
  className?: string;
  /** The element that scrolls. Defaults to the window. */
  scrollRoot?: React.RefObject<HTMLElement | null>;
}

/**
 * A long article beside a sticky contents rail. Each entry fills as its
 * section is read, and the one in view is lit. Click an entry to jump.
 */
export function ArticleRail({ title, dek, byline, sections, className, scrollRoot }: ArticleRailProps) {
  const t = useFxText();
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [progress, setProgress] = useState<number[]>(() => sections.map(() => 0));
  useEffect(() => {
    const root = scrollRoot?.current ?? null;
    const target: HTMLElement | Window = root ?? window;
    const update = () => {
      const view = root ? root.getBoundingClientRect() : { top: 0, height: innerHeight };
      const line = view.top + view.height * 0.35;
      setProgress(
        refs.current.map((el) => {
          if (!el) return 0;
          const r = el.getBoundingClientRect();
          return Math.min(1, Math.max(0, (line - r.top) / (r.height || 1)));
        }),
      );
    };
    update();
    target.addEventListener("scroll", update, { passive: true });
    return () => target.removeEventListener("scroll", update);
  }, [scrollRoot, sections]);
  const active = progress.findIndex((p) => p > 0 && p < 1);
  return (
    <article className={cn("grid gap-10 md:grid-cols-[13rem_minmax(0,1fr)]", className)}>
      <nav aria-label={t.contents} className="hidden md:block">
        <ol className="sticky top-6 space-y-1">
          {sections.map((s, i) => (
            <li key={s.id}>
              <button
                onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className={cn("group/toc w-full rounded-lg px-2 py-1.5 text-left text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                <span className="block truncate">{s.title}</span>
                <span className="mt-1.5 block h-0.5 overflow-hidden rounded-full bg-border">
                  <span className="block h-full origin-left rounded-full bg-fx-sun transition-transform duration-150" style={{ transform: `scaleX(${progress[i] ?? 0})` }} />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div className="max-w-[42rem]">
        <header className="mb-10 space-y-3">
          <h1 className="text-balance font-display text-5xl font-medium leading-[1.04] tracking-tight">{title}</h1>
          {dek ? <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{dek}</p> : null}
          {byline ? <p className="text-sm text-muted-foreground">{byline}</p> : null}
        </header>
        {sections.map((s, i) => (
          <section key={s.id} ref={(el) => { refs.current[i] = el; }} className="scroll-mt-6 pb-8">
            <h2 className="mb-3 font-display text-2xl font-medium tracking-tight">{s.title}</h2>
            {s.body.map((p, j) => (
              <p key={j} className="mb-4 text-[17px] leading-[1.7] text-foreground/85">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
