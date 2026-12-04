import { Check, Moon, Palette, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./i18n.js";

export function useDark() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    const mo = new MutationObserver(() => setDark(document.documentElement.classList.contains("dark")));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

export function ThemeButton() {
  const dark = useDark();
  return (
    <button
      aria-label={dark ? "Switch to light" : "Switch to dark"}
      title={dark ? "Light" : "Dark"}
      onClick={() => {
        const next = !dark;
        document.documentElement.classList.toggle("dark", next);
        try { localStorage.setItem("fx-theme", next ? "dark" : "light"); } catch {}
      }}
      className="grid size-9 place-items-center sm:size-10 rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

type PaletteId = "blue" | "green" | "amber";
interface Choice { id: PaletteId; name: readonly [string, string]; swatch: string[] }

const CHOICES: Choice[] = [
  { id: "blue", name: ["Blue · white · red", "蓝白红"], swatch: ["hsl(219 88% 52%)", "hsl(214 70% 98%)", "hsl(354 82% 56%)"] },
  { id: "green", name: ["Ink green", "墨绿"], swatch: ["hsl(158 62% 28%)", "hsl(154 52% 46%)", "hsl(224 44% 6%)"] },
  { id: "amber", name: ["Amber", "琥珀"], swatch: ["hsl(48 100% 50%)", "hsl(30 95% 55%)", "hsl(24 12% 9%)"] },
];

const readPalette = (): PaletteId => (document.documentElement.dataset.palette as PaletteId | undefined) ?? "amber";

function applyPalette(id: PaletteId) {
  const el = document.documentElement;
  if (id === "amber") delete el.dataset.palette; else el.dataset.palette = id;
  try { localStorage.setItem("jds-palette", id); } catch {}
}

/** Palette menu: blue-white-red, ink green or amber. */
export function PaletteButton() {
  const { t, pick } = useLang();
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(readPalette);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={box} className="relative">
      <button aria-label={t("Palette", "主题色")} title={t("Palette", "主题色")} aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="grid size-9 place-items-center rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-flat-face-pressed aria-expanded:text-foreground sm:size-10">
        <Palette className="size-[18px]" />
      </button>
      {open ? (
        <div role="dialog" aria-label={t("Palette", "主题色")}
          className="absolute right-0 top-12 z-50 w-64 rounded-3xl border border-border bg-popover p-2 text-popover-foreground shadow-4">
          <div className="px-2 pb-1.5 pt-1 text-xs text-muted-foreground">{t("Palette · light and dark", "主题色 · 亮色暗色通用")}</div>
          <ul className="space-y-0.5">
            {CHOICES.map((c) => (
              <li key={c.id}>
                <button onClick={() => { applyPalette(c.id); setCur(c.id); }} aria-pressed={cur === c.id}
                  className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left text-sm outline-none hover:bg-flat-face-hover focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-flat-face-pressed">
                  <span className="flex -space-x-1.5">{c.swatch.map((col, i) => <span key={i} className="size-5 rounded-full border-2 border-popover shadow-1" style={{ background: col }} />)}</span>
                  <span className="flex-1">{pick(c.name)}</span>
                  {cur === c.id ? <Check className="size-4 text-primary" /> : null}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
