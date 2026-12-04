import { cn } from "@astrafoundry/design";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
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

/** Past the first few pixels the header gets its edge and frosted glass; at the top it sits on the page. */
function useScrolled() {
  const [s, set] = useState(false);
  useEffect(() => {
    const on = () => set(scrollY > 8);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return s;
}

export function Header({ view, className }: { view: "docs" | "canvas"; className?: string }) {
  const { t } = useLang();
  const scrolled = useScrolled();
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
      {view === id ? <motion.span layoutId="hdr-tab" className="absolute inset-0 rounded-full bg-background shadow-1 ring-1 ring-border" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
      <span className="relative">{label}</span>
    </button>
  );

  return (
    <>
      <header
        className={cn(
          "grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b px-3 transition-[background-color,border-color,box-shadow] duration-300 sm:gap-3 sm:px-5",
          solid ? "border-border bg-background/75 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent",
          className,
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button onClick={() => go("docs")} className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Jens' Design System home">
            <Wordmark />
          </button>
          <a href={`${REPO}/commits/feat/sunbeam-fx`} target="_blank" rel="noreferrer" title={t("Changelog", "更新记录")}
            className="hidden rounded-full border border-border px-2 py-0.5 font-mono text-[11px] leading-4 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground lg:inline-block">
            v0.1
          </a>
        </div>

        <nav aria-label={t("Views", "视图")} className="flex items-center gap-0.5 rounded-full bg-flat-face-pressed/70 p-0.5 ring-1 ring-border/60">
          {tab("docs", t("Docs", "文档"))}
          {tab("canvas", t("Canvas", "画布"))}
        </nav>

        <div className="flex items-center justify-end gap-0.5 sm:gap-1">
          <button onClick={() => setCmd(true)} aria-label={t("Search", "搜索")} aria-keyshortcuts="Meta+K Control+K"
            className="group grid size-9 place-items-center rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring lg:flex lg:h-9 lg:w-52 lg:items-center lg:gap-2 lg:border lg:border-border lg:bg-card/60 lg:px-3 lg:hover:bg-card xl:w-60">
            <Search className="size-[17px] shrink-0" />
            <span className="hidden flex-1 text-left text-sm lg:block">{t("Search parts…", "搜索组件…")}</span>
            <kbd className="hidden rounded-md border border-border bg-background px-1.5 font-mono text-[11px] leading-5 text-muted-foreground lg:block">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <span aria-hidden className="mx-1 hidden h-5 w-px bg-border lg:block" />
          <LangButton />
          <PaletteButton />
          <ThemeButton />
          <a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"
            className="hidden size-9 place-items-center rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:grid sm:size-10">
            <GitHubIcon />
          </a>
        </div>
      </header>
      <CommandMenu open={cmd} onClose={close} />
    </>
  );
}
