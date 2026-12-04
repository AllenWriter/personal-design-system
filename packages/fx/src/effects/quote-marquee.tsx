import { cn } from "../lib/cn.js";

export interface Quote {
  quote: string;
  name: string;
  title: string;
}

export interface QuoteMarqueeProps {
  items: Quote[];
  /** Seconds for one full pass. */
  duration?: number;
  reverse?: boolean;
  className?: string;
}

/** Quote cards on an endless belt. It pauses while hovered; edges fade out. */
export function QuoteMarquee({ items, duration = 40, reverse, className }: QuoteMarqueeProps) {
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 animate-marquee gap-[var(--gap)] py-2 group-hover/mq:[animation-play-state:paused]"
      style={{ animationDirection: reverse ? "reverse" : "normal" }}
    >
      {items.map((q, i) => (
        <li key={i} className="w-[22rem] max-w-[80vw] shrink-0 rounded-3xl border border-border bg-card p-5">
          <blockquote className="text-[15px] leading-relaxed text-foreground">“{q.quote}”</blockquote>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-fx-sun/80 font-display text-sm" style={{ color: "var(--fx-on-sun)" }}>
              {q.name.slice(0, 1)}
            </span>
            <div className="text-sm leading-tight">
              <div className="font-medium">{q.name}</div>
              <div className="text-muted-foreground">{q.title}</div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn("fx-motion group/mq flex overflow-hidden [--gap:0.75rem]", className)}
      style={{ ["--duration" as string]: `${duration}s`, maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}
    >
      {row()}
      {row(true)}
    </div>
  );
}
