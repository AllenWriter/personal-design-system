import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { cn } from "../lib/cn.js";
import { CoverArt } from "./cover-art.js";
import { SAMPLE_POSTS, type Post } from "./data.js";
import { useFxText } from "../lib/locale.js";

export interface FeaturedIndexProps {
  posts?: Post[];
  className?: string;
  title?: string;
}

/** A featured story above an index of every post, filtered by topic. */
export function FeaturedIndex({ posts = SAMPLE_POSTS, className, title = "Journal" }: FeaturedIndexProps) {
  const tx = useFxText();
  const [tag, setTag] = useState("All");
  const [feature, ...rest] = posts;
  const tags = useMemo(() => ["All", ...new Set(rest.map((p) => p.tag))], [rest]);
  const shown = rest.filter((p) => tag === "All" || p.tag === tag);
  if (!feature) return null;
  return (
    <section className={cn("space-y-10", className)}>
      <div className="grid items-end gap-8 md:grid-cols-[1.25fr_1fr]">
        <div className="aspect-[16/10] overflow-hidden rounded-tile border border-border">
          <CoverArt seed={feature.slug} kind="sun" label={feature.title} />
        </div>
        <div className="space-y-4 pb-2">
          <div className="text-sm text-muted-foreground">{title} · {tx.featured}</div>
          <h2 className="text-balance font-display text-4xl font-medium leading-[1.05] tracking-tight">{feature.title}</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{feature.excerpt}</p>
          <div className="text-sm">{feature.author} · {feature.date} · {tx.minRead(feature.minutes)}</div>
        </div>
      </div>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <h3 className="font-display text-xl font-medium">{tx.everyPost}</h3>
          <div className="flex flex-wrap gap-1">
            {tags.map((t) => (
              <button key={t} onClick={() => setTag(t)} aria-pressed={tag === t}
                className="h-8 rounded-full px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-flat-face aria-pressed:bg-foreground aria-pressed:text-background focus-visible:ring-2 focus-visible:ring-ring">
                {t === "All" ? tx.all : t}
              </button>
            ))}
          </div>
        </div>
        <ul>
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p) => (
              <motion.li key={p.slug} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
                className="group/row grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-border py-3">
                <div className="aspect-[4/3] overflow-hidden rounded-lg"><CoverArt seed={p.slug} label={p.title} /></div>
                <div className="min-w-0">
                  <div className="truncate font-medium transition-colors group-hover/row:text-fx-ember">{p.title}</div>
                  <div className="truncate text-sm text-muted-foreground">{p.excerpt}</div>
                </div>
                <div className="text-right text-xs text-muted-foreground"><div>{p.tag}</div><div>{p.date}</div></div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
