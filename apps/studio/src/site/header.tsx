import { cn } from "@astrafoundry/design";
import { motion } from "motion/react";
import { PaletteButton, ThemeButton } from "./theme.js";
import { go } from "./hash.js";
import { Wordmark } from "./logo.js";
import { LangButton, useLang } from "./i18n.js";

export function Header({ view, className }: { view: "docs" | "canvas" | "lab"; className?: string }) {
  const { t } = useLang();
  const tab = (id: "docs" | "canvas" | "lab", label: React.ReactNode) => (
    <button
      onClick={() => go(id)}
      aria-current={view === id ? "page" : undefined}
      className="relative h-9 whitespace-nowrap rounded-full px-3 text-sm sm:px-4 text-muted-foreground outline-none transition-colors aria-[current=page]:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {view === id ? <motion.span layoutId="hdr-tab" className="absolute inset-0 rounded-full bg-flat-face-pressed" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
      <span className="relative">{label}</span>
    </button>
  );
  return (
    <header className={cn("flex h-14 items-center justify-between gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl", className)}>
      <button onClick={() => go("docs")} className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Jens' Design System home">
        <Wordmark />
      </button>
      <nav className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
        {tab("docs", t("Docs", "文档"))}
        {tab("canvas", t("Canvas", "画布"))}
        {tab("lab", <><span className="sm:hidden">3D</span><span className="hidden sm:inline">{t("3D Lab", "3D 实验室")}</span></>)}
      </nav>
      <div className="flex items-center sm:gap-1">
        <span className="hidden font-mono text-xs text-muted-foreground sm:inline">v0.1.0</span>
        <LangButton />
        <PaletteButton />
        <ThemeButton />
      </div>
    </header>
  );
}
