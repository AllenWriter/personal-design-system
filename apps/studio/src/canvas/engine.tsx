import { cn } from "@astrafoundry/design";
import { BOARD_EVENT, takePendingBoard } from "../site/command.js";
import { Hand, Layers, Maximize, Minus, MousePointer2, Plus, ScanSearch } from "lucide-react";
import { useLang } from "../site/i18n.js";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** The floating header sits over the top of the canvas. */
const TOP = 72;

export interface Board {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  /** Fixed height; leave out to let the content decide. */
  h?: number;
  dark?: boolean;
  note?: string;
  render: () => ReactNode;
}

interface View { x: number; y: number; z: number }
const MIN = 0.05, MAX = 4;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * An infinite canvas of artboards. Scroll to pan, pinch or ⌘/Ctrl-scroll to
 * zoom, drag the background (or hold Space, or press H) to move. Boards stay
 * live: everything inside them can be clicked, hovered and scrolled.
 */
export function DesignCanvas({ boards }: { boards: Board[] }) {
  const vp = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<string, HTMLDivElement>());
  const [view, setView] = useState<View>({ x: 0, y: 0, z: 0.2 });
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [tool, setTool] = useState<"move" | "hand">("move");
  const [space, setSpace] = useState(false);
  const [smooth, setSmooth] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [layers, setLayers] = useState(() => window.innerWidth >= 768);
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef(view);
  const { t } = useLang();
  viewRef.current = view;

  // Heights of auto-height boards, kept current.
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      const next: Record<string, number> = {};
      els.current.forEach((el, id) => { next[id] = el.offsetHeight; });
      setHeights(next);
    });
    els.current.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [boards]);
  const hOf = (b: Board) => b.h ?? heights[b.id] ?? 800;

  const animateTo = useCallback((v: View) => {
    setSmooth(true);
    setView(v);
    window.setTimeout(() => setSmooth(false), 520);
  }, []);

  const fitRect = useCallback((r: { x: number; y: number; w: number; h: number }, pad = 80) => {
    const el = vp.current;
    if (!el) return;
    const left = layers ? 248 : 0;
    const W = el.clientWidth - left, H = el.clientHeight - 64 - TOP;
    const z = clamp(Math.min((W - pad * 2) / r.w, (H - pad * 2) / r.h), MIN, 1);
    animateTo({ z, x: left + (W - r.w * z) / 2 - r.x * z, y: TOP + (H - r.h * z) / 2 - r.y * z });
  }, [animateTo, layers]);

  const bounds = useCallback(() => {
    const xs = boards.map((b) => b.x), ys = boards.map((b) => b.y);
    const x2 = boards.map((b) => b.x + b.w), y2 = boards.map((b) => b.y + hOf(b));
    const x = Math.min(...xs), y = Math.min(...ys);
    return { x, y, w: Math.max(...x2) - x, h: Math.max(...y2) - y };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boards, heights]);

  const fitAll = useCallback(() => fitRect(bounds(), 60), [fitRect, bounds]);
  const focus = useCallback((id: string) => {
    const b = boards.find((x) => x.id === id);
    if (!b) return;
    setSel(id);
    fitRect({ x: b.x, y: b.y, w: b.w, h: hOf(b) <= 1100 ? hOf(b) : b.w * 0.75 }, 48);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boards, fitRect, heights]);

  // First view: the whole spread, once heights are known.
  const fitted = useRef(false);
  useEffect(() => {
    if (fitted.current || Object.keys(heights).length < boards.filter((b) => !b.h).length) return;
    fitted.current = true;
    const r = bounds();
    const el = vp.current!;
    const left = layers ? 248 : 0;
    const W = el.clientWidth - left, H = el.clientHeight - 64 - TOP;
    const z = clamp(Math.min((W - 120) / r.w, (H - 120) / r.h), MIN, 1);
    setView({ z, x: left + (W - r.w * z) / 2 - r.x * z, y: TOP + (H - r.h * z) / 2 - r.y * z });
    const pending = takePendingBoard();
    if (pending) setTimeout(() => focus(pending), 120);
  }, [heights, boards, bounds, layers, focus]);

  // The command menu asks for a board by id.
  useEffect(() => {
    const on = (e: Event) => focus((e as CustomEvent<string>).detail);
    addEventListener(BOARD_EVENT, on);
    return () => removeEventListener(BOARD_EVENT, on);
  }, [focus]);

  const zoomAt = useCallback((factor: number, cx?: number, cy?: number) => {
    const el = vp.current!;
    const r = el.getBoundingClientRect();
    const px = cx ?? r.width / 2, py = cy ?? r.height / 2;
    setView((v) => {
      const z = clamp(v.z * factor, MIN, MAX);
      const k = z / v.z;
      return { z, x: px - (px - v.x) * k, y: py - (py - v.y) * k };
    });
  }, []);

  // Wheel: pan, or zoom with pinch / ⌘ / Ctrl. Non-passive so the page never scrolls.
  useEffect(() => {
    const el = vp.current!;
    const onWheel = (e: WheelEvent) => {
      // Let scrollable regions inside a board scroll, unless zooming.
      if (!(e.ctrlKey || e.metaKey)) {
        let n = e.target as HTMLElement | null;
        while (n && n !== el) {
          const s = getComputedStyle(n);
          if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight) {
            const atTop = n.scrollTop <= 0 && e.deltaY < 0;
            const atEnd = n.scrollTop + n.clientHeight >= n.scrollHeight - 1 && e.deltaY > 0;
            if (!atTop && !atEnd) return;
          }
          n = n.parentElement;
        }
      }
      e.preventDefault();
      const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
      else setView((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Keys: V move, H hand, Space hold to pan, ⇧1 fit, ⇧2 selection, +/− zoom, 0 to 100%.
  useEffect(() => {
    const typing = (e: KeyboardEvent) => /INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName);
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      if (e.code === "Space") { setSpace(true); e.preventDefault(); }
      else if (e.key === "v" || e.key === "V") setTool("move");
      else if (e.key === "h" || e.key === "H") setTool("hand");
      else if (e.shiftKey && e.code === "Digit1") fitAll();
      else if (e.shiftKey && e.code === "Digit2" && sel) focus(sel);
      else if (e.key === "=" || e.key === "+") zoomAt(1.25);
      else if (e.key === "-") zoomAt(0.8);
      else if (e.key === "0") { const el = vp.current!; zoomAt(1 / viewRef.current.z, el.clientWidth / 2, el.clientHeight / 2); }
      else if (e.key === "Escape") setSel(null);
    };
    const up = (e: KeyboardEvent) => { if (e.code === "Space") setSpace(false); };
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    return () => { removeEventListener("keydown", down); removeEventListener("keyup", up); };
  }, [fitAll, focus, sel, zoomAt]);

  const panning = tool === "hand" || space;
  const startPan = (e: React.PointerEvent) => {
    const bg = e.target === e.currentTarget || (e.target as HTMLElement).dataset.bg !== undefined;
    if (!(panning || e.button === 1 || bg)) return;
    if (bg && e.button === 0) setSel(null);
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY, v0 = viewRef.current;
    setDragging(true);
    const move = (ev: PointerEvent) => setView({ ...v0, x: v0.x + ev.clientX - sx, y: v0.y + ev.clientY - sy });
    const up = () => { setDragging(false); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
  };

  const b = bounds();
  const mm = { w: 200, h: 128 };
  const mk = Math.min(mm.w / b.w, mm.h / b.h);
  const el = vp.current;
  const vw = el ? el.clientWidth / view.z : 0, vh = el ? el.clientHeight / view.z : 0;

  return (
    <div
      ref={vp}
      onPointerDown={startPan}
      className={cn("relative h-full w-full touch-none select-none overflow-hidden bg-canvas", panning && (dragging ? "cursor-grabbing" : "cursor-grab"))}
      style={{
        backgroundImage: "radial-gradient(var(--canvas-dot) 1px, transparent 1px)",
        backgroundSize: `${20 * view.z}px ${20 * view.z}px`,
        backgroundPosition: `${view.x}px ${view.y}px`,
      }}
    >
      <div
        data-bg
        className="absolute left-0 top-0 origin-top-left"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.z})`, transition: smooth ? "transform 500ms cubic-bezier(0.22,1,0.36,1)" : undefined, willChange: "transform" }}
      >
        {boards.map((bd) => (
          <div key={bd.id} className="absolute" style={{ left: bd.x, top: bd.y, width: bd.w }}>
            <button
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setSel(bd.id)}
              onDoubleClick={() => focus(bd.id)}
              className={cn("absolute bottom-full left-0 flex origin-bottom-left items-baseline gap-2 whitespace-nowrap pb-2 text-left outline-none", sel === bd.id ? "text-fx-ember" : "text-muted-foreground hover:text-foreground")}
              style={{ transform: `scale(${1 / view.z})`, fontSize: 12, maxWidth: bd.w * view.z }}
            >
              <span className="min-w-0 truncate font-medium">{bd.name}</span>
              <span className="shrink-0 font-mono text-[11px] opacity-70">{bd.w}×{Math.round(hOf(bd))}</span>
            </button>
            <div
              ref={(n) => { if (n) els.current.set(bd.id, n); else els.current.delete(bd.id); }}
              className={cn(
                bd.dark && "dark",
                "relative overflow-hidden bg-background text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_40px_-12px_rgb(0_0_0/0.25)]",
                sel === bd.id && "outline outline-fx-ember",
                panning && "pointer-events-none",
              )}
              style={{ height: bd.h, outlineWidth: 2 / view.z }}
            >
              {bd.render()}
            </div>
          </div>
        ))}
      </div>

      {/* Layers */}
      {layers ? (
        <aside onPointerDown={(e) => e.stopPropagation()} onWheel={(e) => e.stopPropagation()} data-material="raised"
          className="absolute bottom-16 left-3 top-[80px] flex w-56 flex-col rounded-3xl border border-border bg-popover/95 p-2 text-popover-foreground shadow-4 backdrop-blur-xl">
          <div className="flex items-center justify-between px-2 py-1.5 text-xs text-muted-foreground"><span>{t("Artboards", "画板")}</span><span className="font-mono">{boards.length}</span></div>
          <ul className="flex-1 space-y-0.5 overflow-y-auto">
            {boards.map((bd) => (
              <li key={bd.id}>
                <button onClick={() => focus(bd.id)} className={cn("w-full rounded-xl px-2 py-2 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", sel === bd.id ? "bg-flat-face-pressed" : "hover:bg-flat-face-hover")}>
                  <div className="truncate text-sm">{bd.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{bd.note ?? `${bd.w}×${Math.round(hOf(bd))}`}</div>
                </button>
              </li>
            ))}
          </ul>
          <p className="px-2 pt-2 text-[11px] leading-snug text-muted-foreground">{t("Scroll to pan · ⌘/Ctrl + scroll or pinch to zoom · double-click a title to focus · Space drag to move", "滚动平移 · ⌘/Ctrl + 滚动或双指缩放 · 双击标题聚焦 · 按住空格拖动")}</p>
        </aside>
      ) : null}

      {/* Minimap */}
      <div onPointerDown={(e) => {
        e.stopPropagation();
        const r = e.currentTarget.getBoundingClientRect();
        const wx = b.x + (e.clientX - r.left - 8) / mk, wy = b.y + (e.clientY - r.top - 8) / mk;
        const el = vp.current!;
        animateTo({ ...view, x: el.clientWidth / 2 - wx * view.z, y: el.clientHeight / 2 - wy * view.z });
      }}
        className="absolute bottom-16 right-3 hidden rounded-2xl border border-border bg-popover/95 p-2 shadow-3 backdrop-blur-xl md:block" aria-label={t("Minimap", "小地图")}>
        <svg width={mm.w} height={mm.h} className="block">
          {boards.map((bd) => (
            <rect key={bd.id} x={(bd.x - b.x) * mk} y={(bd.y - b.y) * mk} width={bd.w * mk} height={hOf(bd) * mk} rx="1.5"
              fill={sel === bd.id ? "var(--fx-ember)" : bd.dark ? "var(--foreground)" : "var(--muted-foreground)"} opacity={sel === bd.id ? 0.55 : 0.3} />
          ))}
          <rect x={(-view.x / view.z - b.x) * mk} y={(-view.y / view.z - b.y) * mk} width={vw * mk} height={vh * mk} fill="none" stroke="var(--fx-sun)" strokeWidth="1.5" rx="2" />
        </svg>
      </div>

      {/* Toolbar */}
      <div onPointerDown={(e) => e.stopPropagation()} data-material="raised"
        className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-border bg-popover/95 p-1 text-popover-foreground shadow-4 backdrop-blur-xl">
        {[
          { on: tool === "move", icon: <MousePointer2 />, label: t("Move (V)", "移动 (V)"), act: () => setTool("move") },
          { on: tool === "hand", icon: <Hand />, label: t("Hand (H)", "抓手 (H)"), act: () => setTool("hand") },
        ].map((t) => (
          <button key={t.label} title={t.label} aria-label={t.label} aria-pressed={t.on} onClick={t.act}
            className="grid size-9 place-items-center rounded-full text-muted-foreground outline-none hover:bg-flat-face-hover aria-pressed:bg-foreground aria-pressed:text-background focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4">{t.icon}</button>
        ))}
        <span className="mx-1 h-5 w-px bg-border" />
        <button title={t("Zoom out (−)", "缩小 (−)")} aria-label={t("Zoom out", "缩小")} onClick={() => zoomAt(0.8)} className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-flat-face-hover [&_svg]:size-4"><Minus /></button>
        <button title={t("Zoom to 100% (0)", "缩放到 100% (0)")} onClick={() => { const el = vp.current!; zoomAt(1 / view.z, el.clientWidth / 2, el.clientHeight / 2); }} className="h-9 w-14 rounded-full font-mono text-xs tabular-nums hover:bg-flat-face-hover">{Math.round(view.z * 100)}%</button>
        <button title={t("Zoom in (+)", "放大 (+)")} aria-label={t("Zoom in", "放大")} onClick={() => zoomAt(1.25)} className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-flat-face-hover [&_svg]:size-4"><Plus /></button>
        <span className="mx-1 h-5 w-px bg-border" />
        <button title={t("Fit all (⇧1)", "显示全部 (⇧1)")} aria-label={t("Fit all", "显示全部")} onClick={fitAll} className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-flat-face-hover [&_svg]:size-4"><Maximize /></button>
        <button title={t("Zoom to selection (⇧2)", "缩放到选中 (⇧2)")} aria-label={t("Zoom to selection", "缩放到选中")} disabled={!sel} onClick={() => sel && focus(sel)} className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-flat-face-hover disabled:opacity-40 [&_svg]:size-4"><ScanSearch /></button>
        <button title={t("Artboards", "画板")} aria-label={t("Toggle artboards", "显示/隐藏画板列表")} aria-pressed={layers} onClick={() => setLayers((l) => !l)} className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-flat-face-hover aria-pressed:text-foreground [&_svg]:size-4"><Layers /></button>
      </div>
    </div>
  );
}
