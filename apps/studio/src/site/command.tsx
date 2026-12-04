import { cn } from "@astrafoundry/design";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, CornerDownLeft, Languages, LayoutGrid, Moon, Palette, Search, Shapes, Sun } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ENTRIES, GROUPS } from "../docs/registry.js";
import { go } from "./hash.js";
import { useLang } from "./i18n.js";
import { applyPalette, CHOICES, setTheme, useDark } from "./theme.js";

/** Canvas boards are asked for by event; a board asked for before the canvas exists waits here. */
export const BOARD_EVENT = "jds:board";
let pendingBoard: string | null = null;
export function takePendingBoard() { const p = pendingBoard; pendingBoard = null; return p; }
function openBoard(id: string) {
  if (location.hash.slice(1) === "canvas") dispatchEvent(new CustomEvent(BOARD_EVENT, { detail: id }));
  else { pendingBoard = id; go("canvas"); }
}

function toSection(id: string) {
  if (location.hash.slice(1) === "canvas") { go(id); return; }
  const el = document.getElementById(id);
  if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState(null, "", `#${id}`); }
  else go(id);
}

interface Item { id: string; group: string; label: string; hint?: string; keys: string; icon: ReactNode; run: () => void }

/** ⌘K opens it from anywhere; the header's search button too. */
export function useCommandHotkey(setOpen: (f: (o: boolean) => boolean) => void) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "/" && !/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName)) { e.preventDefault(); setOpen(() => true); }
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, [setOpen]);
}

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, pick, lang, setLang } = useLang();
  const dark = useDark();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [boards, setBoards] = useState<{ id: string; name: string; note?: string }[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQ(""); setIdx(0);
    requestAnimationFrame(() => input.current?.focus());
    import("../canvas/boards.js").then((m) => setBoards(m.boardsFor(t).map((b) => ({ id: b.id, name: b.name, note: b.note }))));
  }, [open, t]);

  const items = useMemo<Item[]>(() => {
    const G = { page: t("Pages", "页面"), part: t("Components", "组件"), board: t("Canvas boards", "画布"), act: t("Settings", "设置") };
    const out: Item[] = [
      { id: "p-docs", group: G.page, label: t("Docs", "文档"), keys: "docs 文档 home", icon: <BookOpen />, run: () => { go("docs"); scrollTo({ top: 0 }); } },
      { id: "p-canvas", group: G.page, label: t("Canvas", "画布"), keys: "canvas 画布 boards", icon: <LayoutGrid />, run: () => go("canvas") },
      { id: "p-story", group: G.page, label: t("About this collection", "这套收藏的来历"), keys: "about story 来历 故事", icon: <ArrowRight />, run: () => toSection("story") },
      { id: "p-install", group: G.page, label: t("Install", "安装"), keys: "install 安装 pnpm", icon: <ArrowRight />, run: () => toSection("install") },
    ];
    for (const e of ENTRIES) {
      const g = GROUPS.find((x) => x.id === e.group);
      out.push({ id: `c-${e.id}`, group: G.part, label: pick(e.name), hint: g ? pick(g.name) : undefined, keys: `${e.name[0]} ${e.name[1]} ${e.id} ${g?.name.join(" ") ?? ""}`, icon: <Shapes />, run: () => toSection(e.id) });
    }
    for (const b of boards) out.push({ id: `b-${b.id}`, group: G.board, label: b.name, hint: b.note, keys: `${b.name} ${b.note ?? ""} ${b.id}`, icon: <LayoutGrid />, run: () => openBoard(b.id) });
    out.push(
      { id: "a-theme", group: G.act, label: dark ? t("Switch to light", "切换到亮色") : t("Switch to dark", "切换到暗色"), keys: "theme dark light 主题 暗色 亮色", icon: dark ? <Sun /> : <Moon />, run: () => setTheme(!dark) },
      { id: "a-lang", group: G.act, label: lang === "zh" ? "Switch to English" : "切换到中文", keys: "language lang english 中文 语言", icon: <Languages />, run: () => setLang(lang === "zh" ? "en" : "zh") },
    );
    for (const c of CHOICES)
      out.push({ id: `a-pal-${c.id}`, group: G.act, label: `${t("Palette", "主题色")}: ${pick(c.name)}`, keys: `palette 主题色 色系 ${c.id} ${c.name.join(" ")}`, icon: <Palette />, run: () => applyPalette(c.id) });
    return out;
  }, [t, pick, boards, dark, lang, setLang]);

  const shown = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items.filter((i) => !i.id.startsWith("c-") || ["c-globe", "c-text-generate", "c-market-board", "c-stat-tile"].includes(i.id) || false).slice(0, 40);
    return items.filter((i) => { const h = `${i.label} ${i.hint ?? ""} ${i.keys}`.toLowerCase(); return words.every((w) => h.includes(w)); });
  }, [items, q]);

  useEffect(() => { setIdx(0); }, [q]);
  useEffect(() => { list.current?.querySelector(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" }); }, [idx]);

  const run = (i: Item | undefined) => { if (!i) return; onClose(); setTimeout(i.run, 0); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, shown.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); run(shown[idx]); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  let last = "";
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-[100] flex items-start justify-center bg-background/60 px-3 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}
          onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
          <motion.div role="dialog" aria-modal aria-label={t("Search", "搜索")} onKeyDown={onKey}
            initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex max-h-[min(34rem,76vh)] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-border bg-popover text-popover-foreground shadow-4">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="size-[18px] shrink-0 text-muted-foreground" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} role="combobox" aria-expanded aria-controls="cmd-list"
                aria-activedescendant={shown[idx] ? `cmd-${shown[idx].id}` : undefined}
                placeholder={t("Search parts, boards, settings…", "搜索组件、画布、设置…")}
                className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground" />
              <kbd className="hidden rounded-md border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:block">esc</kbd>
            </div>
            <div ref={list} id="cmd-list" role="listbox" className="min-h-0 flex-1 overflow-y-auto p-2 scrollbar-hide">
              {shown.length === 0 ? <div className="px-3 py-10 text-center text-sm text-muted-foreground">{t("Nothing kept by that name yet.", "还没收藏这个名字的东西。")}</div> : null}
              {shown.map((it, i) => {
                const head = it.group !== last ? (last = it.group) : null;
                return (
                  <div key={it.id}>
                    {head ? <div className="px-3 pb-1 pt-3 text-xs font-medium text-muted-foreground first:pt-1">{head}</div> : null}
                    <button id={`cmd-${it.id}`} data-i={i} role="option" aria-selected={i === idx} onPointerMove={() => idx !== i && setIdx(i)} onClick={() => run(it)}
                      className={cn("flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm outline-none [&_svg]:size-4 [&_svg]:shrink-0", i === idx ? "bg-flat-face-pressed text-foreground" : "text-foreground/90")}>
                      <span className="text-muted-foreground">{it.icon}</span>
                      <span className="min-w-0 flex-1 truncate">{it.label}</span>
                      {it.hint ? <span className="hidden max-w-[45%] truncate text-xs text-muted-foreground sm:block">{it.hint}</span> : null}
                      {i === idx ? <CornerDownLeft className="text-muted-foreground" /> : null}
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="hidden items-center gap-4 border-t border-border px-4 py-2.5 text-[11px] text-muted-foreground sm:flex">
              <span><kbd className="font-mono">↑↓</kbd> {t("move", "选择")}</span>
              <span><kbd className="font-mono">↵</kbd> {t("open", "打开")}</span>
              <span className="ml-auto">{t(`${ENTRIES.length} parts · ${boards.length || 9} boards`, `${ENTRIES.length} 个组件 · ${boards.length || 9} 块画布`)}</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
