import { Check, Moon, Sun } from "lucide-react";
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

export function setTheme(dark: boolean) {
  const go = () => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("fx-theme", dark ? "dark" : "light"); } catch {}
  };
  const d = document as Document & { startViewTransition?: (f: () => void) => unknown };
  if (d.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(go); else go();
}

export function ThemeButton() {
  const dark = useDark();
  return (
    <button
      aria-label={dark ? "Switch to light" : "Switch to dark"}
      title={dark ? "Light" : "Dark"}
      onClick={() => setTheme(!dark)}
      className="grid size-9 place-items-center sm:size-10 rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

export type PaletteId = "amber" | "blue" | "green" | "fintech";
interface Choice { id: PaletteId; name: readonly [string, string]; note: readonly [string, string]; swatch: string[] }

export const CHOICES: Choice[] = [
  { id: "amber", name: ["Amber", "琥珀"], note: ["The first one. Warm paper, serif display.", "第一套。暖纸色，衬线标题。"], swatch: ["hsl(48 100% 50%)", "hsl(22 92% 56%)", "hsl(24 12% 9%)"] },
  { id: "blue", name: ["Blue · white · red", "蓝白红"], note: ["Cool ink, blue accent, red highlight.", "冷色墨，蓝色主色，红色点睛。"], swatch: ["hsl(219 88% 52%)", "hsl(214 70% 98%)", "hsl(354 82% 56%)"] },
  { id: "green", name: ["Ink green", "墨绿"], note: ["Cool ink with a deep green.", "冷色墨配深绿。"], swatch: ["hsl(158 62% 28%)", "hsl(154 52% 46%)", "hsl(224 44% 6%)"] },
  { id: "fintech", name: ["Fintech", "金融科技"], note: ["Monochrome, indigo signal, grotesk type.", "黑白灰，靛蓝信号色，无衬线。"], swatch: ["hsl(240 10% 4%)", "hsl(244 82% 60%)", "hsl(84 85% 55%)"] },
];

const readPalette = (): PaletteId => (document.documentElement.dataset.palette as PaletteId | undefined) ?? "amber";

export function applyPalette(id: PaletteId) {
  const el = document.documentElement;
  if (id === "amber") delete el.dataset.palette; else el.dataset.palette = id;
  try { localStorage.setItem("jds-palette", id); } catch {}
}

/** The palette in use; follows changes made anywhere on the page. */
export function usePalette() {
  const [p, setP] = useState(readPalette);
  useEffect(() => {
    const mo = new MutationObserver(() => setP(readPalette()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
    return () => mo.disconnect();
  }, []);
  return p;
}

/** Palette menu: amber, blue-white-red, ink green, fintech. */
export function PaletteButton() {
  const { t, pick } = useLang();
  const [open, setOpen] = useState(false);
  const cur = usePalette();
  const sw = CHOICES.find((c) => c.id === cur)!.swatch;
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
        <span className="relative size-[18px] rounded-full ring-1 ring-border" style={{ background: `conic-gradient(${sw[0]} 0 50%, ${sw[1]} 0 75%, ${sw[2]} 0)` }} />
      </button>
      {open ? (
        <div role="dialog" aria-label={t("Palette", "主题色")}
          className="absolute right-0 top-12 z-50 w-72 rounded-3xl border border-border bg-popover p-2 text-popover-foreground shadow-4">
          <div className="px-2 pb-1.5 pt-1 text-xs text-muted-foreground">{t("Palette · light and dark", "主题色 · 亮色暗色通用")}</div>
          <ul className="space-y-0.5">
            {CHOICES.map((c) => (
              <li key={c.id}>
                <button onClick={() => applyPalette(c.id)} aria-pressed={cur === c.id}
                  className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left text-sm outline-none hover:bg-flat-face-hover focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-flat-face-pressed">
                  <span className="flex -space-x-1.5">{c.swatch.map((col, i) => <span key={i} className="size-5 rounded-full border-2 border-popover shadow-1" style={{ background: col }} />)}</span>
                  <span className="min-w-0 flex-1"><span className="block">{pick(c.name)}</span><span className="block truncate text-xs text-muted-foreground">{pick(c.note)}</span></span>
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
