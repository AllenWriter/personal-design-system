import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/cn.js";
import { stableIcon } from "./stable-icon.js";
import { useFxText } from "../lib/locale.js";

export interface BoardItem { id: string; name: string }

export interface BoardSidebarProps {
  boards: BoardItem[];
  selected?: string;
  onSelect?: (id: string) => void;
  onCreate?: (name: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

/**
 * Money New's board list: a dashed “New board” row, boards with icons that
 * never change, delete on hover (never the last board) and a collapse to icons.
 */
export function BoardSidebar({ boards, selected, onSelect, onCreate, onDelete, className }: BoardSidebarProps) {
  const t = useFxText();
  const [collapsed, setCollapsed] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const row = "flex w-full items-center gap-3 rounded-xl text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <aside className={cn("flex h-full flex-col border-r border-border bg-background p-3 transition-[width] duration-300", collapsed ? "w-16" : "w-64", className)}>
      <button onClick={() => setDraft("")} title={t.newBoard}
        className={cn(row, "border border-dashed border-border px-3 py-2.5 text-muted-foreground hover:border-fx-sun hover:bg-flat-face-hover hover:text-foreground", collapsed && "justify-center px-0")}>
        <Plus className="size-4 shrink-0" />{collapsed ? null : <span className="truncate">{t.newBoard}</span>}
      </button>
      <AnimatePresence>
        {draft !== null && !collapsed ? (
          <motion.form initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"
            onSubmit={(e) => { e.preventDefault(); if (draft.trim()) onCreate?.(draft.trim()); setDraft(null); }}>
            <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => !draft && setDraft(null)} placeholder={t.boardPlaceholder}
              className="mt-2 h-10 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:ring-2 focus:ring-ring md:text-sm" />
          </motion.form>
        ) : null}
      </AnimatePresence>
      <ul className="mt-2 flex-1 space-y-0.5 overflow-y-auto">
        {boards.map((b) => {
          const Icon = stableIcon(b.id);
          const on = b.id === selected;
          return (
            <li key={b.id} className="group/board relative">
              <button onClick={() => onSelect?.(b.id)} title={collapsed ? b.name : undefined} aria-current={on ? "page" : undefined}
                className={cn(row, "px-3 py-2.5", collapsed && "justify-center px-0", on ? "bg-fx-sun/20 text-foreground" : "text-muted-foreground hover:bg-flat-face-hover hover:text-foreground")}>
                <Icon className={cn("size-4 shrink-0", on && "text-fx-ember")} />
                {collapsed ? null : <span className="truncate pr-6">{b.name}</span>}
              </button>
              {!collapsed && onDelete && boards.length > 1 ? (
                <button onClick={() => onDelete(b.id)} aria-label={t.remove(b.name)}
                  className="absolute right-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-fx-down opacity-0 outline-none hover:bg-fx-down/10 focus-visible:opacity-100 group-hover/board:opacity-100">
                  <Trash2 className="size-3.5" />
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
      <button onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? t.expand : t.collapse}
        className={cn(row, "mt-2 border-t border-border px-3 pt-3 text-muted-foreground hover:text-foreground", collapsed && "justify-center px-0")}>
        {collapsed ? <ChevronRight className="size-4" /> : <><ChevronLeft className="size-4" /><span>{t.collapse}</span></>}
      </button>
    </aside>
  );
}
