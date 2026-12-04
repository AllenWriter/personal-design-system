import { cn } from "../lib/cn.js";
import { CoverArt } from "./cover-art.js";
import type { Post } from "./data.js";
import { useFxText } from "../lib/locale.js";

/** A post with its generated cover, tag, title, excerpt and byline. */
export function PostCard({ post, className, size = "md" }: { post: Post; className?: string; size?: "md" | "lg" }) {
  const t = useFxText();
  return (
    <a href={`#${post.slug}`} onClick={(e) => e.preventDefault()} className={cn("group/post flex flex-col gap-3 rounded-tile outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}>
      <div className={cn("overflow-hidden rounded-3xl border border-border", size === "lg" ? "aspect-[16/9]" : "aspect-[4/3]")}>
        <CoverArt seed={post.slug} label={post.title} className="transition-transform duration-700 ease-out group-hover/post:scale-[1.04]" />
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="rounded-full bg-flat-face px-2 py-0.5 font-medium text-foreground">{post.tag}</span>
        <span>{post.date}</span>
        <span aria-hidden>·</span>
        <span>{t.minRead(post.minutes)}</span>
      </div>
      <h3 className={cn("text-balance font-display font-medium leading-tight tracking-tight text-foreground", size === "lg" ? "text-3xl" : "text-lg")}>{post.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <div className="text-sm text-foreground">{post.author}</div>
    </a>
  );
}
