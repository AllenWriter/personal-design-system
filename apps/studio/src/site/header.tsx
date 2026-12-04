import { cn } from "@astrafoundry/design";
import { LiquidGlass } from "@astrafoundry/fx";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CommandMenu, useCommandHotkey } from "./command.js";
import { PaletteButton, ThemeButton } from "./theme.js";
import { go } from "./hash.js";
import { Wordmark } from "./logo.js";
import { LangButton, useLang } from "./i18n.js";

const REPO = "https://github.com/AllenWriter/personal-design-system";
const mac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-[17px]" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** Lightness (0 dark … 1 light) of a computed CSS colour, or null when it is mostly see-through. */
function lightness(c: string): number | null {
  const n = c.match(/-?[\d.]+%?/g)?.map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v)));
  if (!n || n.length < 3) return null;
  const alpha = c.includes("/") || c.startsWith("rgba") ? n[n.length - 1]! : 1;
  if (alpha < 0.5) return null;
  if (c.startsWith("oklab") || c.startsWith("oklch")) return n[0]!;
  if (c.startsWith("lab") || c.startsWith("lch")) return n[0]! / 100;
  const [r, g, bl] = c.startsWith("color(") ? n.slice(0, 3) : n.slice(0, 3).map((v) => v / 255);
  const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return Math.cbrt(0.2126 * lin(r!) + 0.7152 * lin(g!) + 0.0722 * lin(bl!)); // ≈ OKLab L
}

/** The first solid background under a point, read from the element there and its ancestors. */
function backdropAt(x: number, y: number, skip: Element): number | null {
  const hit = document.elementsFromPoint(x, y).find((e) => !skip.contains(e) && !e.contains(skip));
  for (let e: Element | null = hit ?? null; e; e = e.parentElement) {
    const l = lightness(getComputedStyle(e).backgroundColor);
    if (l !== null) return l;
  }
  return null;
}

/**
 * Past the first few pixels the capsule narrows. Like Apple's glass it reads
 * what it floats over: only when most of it sits on dark does it turn dark,
 * and it waits for most of it to be light again before turning back.
 */
function useGlassState(ref: React.RefObject<HTMLElement | null>) {
  const [st, set] = useState({ scrolled: false, overDark: false });
  useEffect(() => {
    let raf = 0;
    let wasDark = false;
    const read = () => {
      raf = 0;
      const el = ref.current;
      let overDark = false;
      if (el && !document.documentElement.classList.contains("dark")) {
        const r = el.getBoundingClientRect();
        const y = r.top + r.height / 2;
        let dark = 0, n = 0;
        for (let i = 0; i < 9; i++) {
          const l = backdropAt(r.left + r.width * (0.06 + i * 0.11), y, el);
          if (l === null) continue;
          n++;
          if (l < 0.5) dark++;
        }
        const share = n ? dark / n : 0;
        overDark = wasDark ? share > 0.4 : share >= 0.7;
      }
      wasDark = overDark;
      const scrolled = scrollY > 8;
      set((s) => (s.scrolled === scrolled && s.overDark === overDark ? s : { scrolled, overDark }));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    // The canvas pans without scrolling the page; look again as it moves.
    addEventListener("wheel", on, { passive: true });
    addEventListener("pointerup", on);
    const tick = setInterval(read, 500);
    const mo = new MutationObserver(on);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-palette"] });
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); removeEventListener("wheel", on); removeEventListener("pointerup", on); clearInterval(tick); mo.disconnect(); cancelAnimationFrame(raf); };
  }, [ref]);
  return st;
}

export function Header({ view, className }: { view: "docs" | "canvas"; className?: string }) {
  const { t } = useLang();
  const bar = useRef<HTMLElement>(null);
  const { scrolled, overDark } = useGlassState(bar);
  const solid = view === "canvas" || scrolled;
  const [cmd, setCmd] = useState(false);
  useCommandHotkey(setCmd);
  const close = useCallback(() => setCmd(false), []);

  const tab = (id: "docs" | "canvas", label: React.ReactNode) => (
    <button
      onClick={() => { if (view === id) scrollTo({ top: 0, behavior: "smooth" }); else go(id); }}
      aria-current={view === id ? "page" : undefined}
      className="relative h-8 whitespace-nowrap rounded-full px-3 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:px-4"
    >
      {view === id ? <motion.span layoutId="hdr-tab" className="absolute inset-0 rounded-full bg-background/85 shadow-1 dark:bg-foreground/15" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
      <span className="relative">{label}</span>
    </button>
  );

  return (
    <>
      <div className={cn("pointer-events-none z-40 px-2 pt-2 sm:px-4 sm:pt-3", className)}>
        <header
          ref={bar}
          className={cn(
            overDark && "dark",
            "text-foreground transition-colors duration-500 [&_a]:transition-colors [&_a]:duration-500 [&_button]:transition-colors [&_button]:duration-500",
            "pointer-events-auto relative mx-auto grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 pl-3 pr-1.5 transition-[max-width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:gap-3 sm:pl-4 sm:pr-2",
            solid ? "max-w-[1000px]" : "max-w-[1240px]",
          )}
        >
          <LiquidGlass radius={28} blur={16} />
          <div className="relative flex min-w-0 items-center gap-2.5">
            <button onClick={() => go("docs")} className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Jens' Design System home">
              <Wordmark />
            </button>
            <a href={`${REPO}/commits/feat/sunbeam-fx`} target="_blank" rel="noreferrer" title={t("Changelog", "更新记录")}
              className="hidden rounded-full border border-foreground/10 px-2 py-0.5 font-mono text-[11px] leading-4 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground lg:inline-block">
              v0.1
            </a>
          </div>

          <nav aria-label={t("Views", "视图")} className="relative flex items-center gap-0.5 rounded-full bg-foreground/[0.06] p-0.5">
            {tab("docs", t("Docs", "文档"))}
            {tab("canvas", t("Canvas", "画布"))}
          </nav>

          <div className="relative flex items-center justify-end gap-0.5 sm:gap-1">
            <button onClick={() => setCmd(true)} aria-label={t("Search", "搜索")} aria-keyshortcuts="Meta+K Control+K"
              className="group grid size-9 place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring lg:flex lg:h-9 lg:w-52 lg:items-center lg:gap-2 lg:bg-foreground/[0.05] lg:px-3 lg:hover:bg-foreground/[0.08] xl:w-60">
              <Search className="size-[17px] shrink-0" />
              <span className="hidden flex-1 text-left text-sm lg:block">{t("Search parts…", "搜索组件…")}</span>
              <kbd className="hidden rounded-md bg-background/70 px-1.5 font-mono text-[11px] leading-5 text-muted-foreground shadow-1 lg:block">{mac ? "⌘K" : "Ctrl K"}</kbd>
            </button>
            <span aria-hidden className="mx-1 hidden h-5 w-px bg-foreground/10 lg:block" />
            <LangButton />
            <PaletteButton />
            <ThemeButton />
            <a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"
              className="hidden size-9 place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:grid sm:size-10">
              <GitHubIcon />
            </a>
          </div>
        </header>
      </div>
      <CommandMenu open={cmd} onClose={close} />
    </>
  );
}
