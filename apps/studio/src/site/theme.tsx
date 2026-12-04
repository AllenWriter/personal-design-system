import { cn } from "@astrafoundry/design";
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

type PaletteId = "jens" | "sunbeam" | "hue";
interface Choice { id: PaletteId; hue?: number; name: readonly [string, string]; swatch: string[] }

const CHOICES: Choice[] = [
  { id: "jens", name: ["Blue & green", "蓝白 · 墨绿"], swatch: ["hsl(219 88% 52%)", "hsl(152 66% 44%)", "hsl(224 44% 6%)"] },
  { id: "sunbeam", name: ["Sunbeam amber", "Sunbeam 琥珀"], swatch: ["hsl(46 100% 52%)", "hsl(28 92% 54%)", "hsl(24 12% 9%)"] },
  { id: "hue", hue: 268, name: ["Violet", "紫罗兰"], swatch: [] },
  { id: "hue", hue: 186, name: ["Teal", "青碧"], swatch: [] },
  { id: "hue", hue: 342, name: ["Rose", "玫红"], swatch: [] },
  { id: "hue", hue: 22, name: ["Coral", "珊瑚橙"], swatch: [] },
];

function readPalette(): { id: PaletteId; hue: number } {
  const el = document.documentElement;
  const id = (el.dataset.palette as PaletteId | undefined) ?? "sunbeam";
  const hue = Number(el.style.getPropertyValue("--jds-hue")) || 268;
  return { id, hue };
}

function applyPalette(id: PaletteId, hue: number) {
  const el = document.documentElement;
  if (id === "sunbeam") delete el.dataset.palette; else el.dataset.palette = id;
  if (id === "hue") el.style.setProperty("--jds-hue", String(hue)); else el.style.removeProperty("--jds-hue");
  try { localStorage.setItem("jds-palette", id); localStorage.setItem("jds-hue", String(hue)); } catch {}
}

/** Palette menu: presets, plus a hue slider for any other accent. */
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
  const set = (id: PaletteId, hue = cur.hue) => { applyPalette(id, hue); setCur({ id, hue }); };
  return (
    <div ref={box} className="relative">
      <button aria-label={t("Palette", "主题色")} title={t("Palette", "主题色")} aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="grid size-9 place-items-center sm:size-10 rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-flat-face-pressed aria-expanded:text-foreground">
        <Palette className="size-[18px]" />
      </button>
      {open ? (
        <div role="dialog" aria-label={t("Palette", "主题色")}
          className="absolute right-0 top-12 z-50 w-72 rounded-3xl border border-border bg-popover p-3 text-popover-foreground shadow-4">
          <div className="px-1 pb-2 text-xs text-muted-foreground">{t("Palette · follows light and dark", "主题色 · 亮色暗色都适用")}</div>
          <ul className="space-y-0.5">
            {CHOICES.map((c) => {
              const on = c.id === cur.id && (c.id !== "hue" || c.hue === cur.hue);
              const sw = c.swatch.length ? c.swatch : [`hsl(${c.hue} 78% 52%)`, `hsl(${c.hue} 82% 70%)`, "hsl(224 44% 6%)"];
              return (
                <li key={c.id + (c.hue ?? "")}>
                  <button onClick={() => set(c.id, c.hue ?? cur.hue)} aria-pressed={on}
                    className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left text-sm outline-none hover:bg-flat-face-hover focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-flat-face-pressed">
                    <span className="flex -space-x-1.5">{sw.map((col, i) => <span key={i} className="size-5 rounded-full border-2 border-popover" style={{ background: col }} />)}</span>
                    <span className="flex-1">{pick(c.name)}</span>
                    {on ? <Check className="size-4 text-primary" /> : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 border-t border-border px-1 pt-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t("Custom hue", "自定义色相")}</span>
              <span className="font-mono tabular-nums">{cur.id === "hue" ? `${cur.hue}°` : "—"}</span>
            </div>
            <input type="range" min={0} max={359} value={cur.hue} aria-label={t("Accent hue", "强调色色相")}
              onChange={(e) => set("hue", Number(e.target.value))}
              className={cn("mt-2 h-3 w-full cursor-pointer appearance-none rounded-full",
                "[&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-2",
                "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-primary")}
              style={{ background: "linear-gradient(90deg, hsl(0 80% 55%), hsl(60 80% 50%), hsl(120 70% 45%), hsl(180 75% 45%), hsl(240 80% 60%), hsl(300 75% 55%), hsl(359 80% 55%))" }} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
