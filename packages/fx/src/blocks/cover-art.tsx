import { useMemo } from "react";
import { cn } from "../lib/cn.js";
import { seeded } from "../lib/random.js";

/** The house palette and a second one follow the page palette (--fx-cover-*); three are fixed. */
const PALETTES = [
  ["var(--fx-cover-1)", "var(--fx-cover-2)", "var(--fx-cover-3)", "var(--fx-cover-4)"],
  ["#9ad7ff", "#2f6df6", "#0e1420", "#eef4ff"],
  ["#ffb4c2", "#e2456b", "#1a1013", "#fff1f3"],
  ["#b8f5d0", "#1f9d6a", "#0d1812", "#effaf3"],
  ["var(--fx-cover-5)", "var(--fx-cover-6)", "var(--fx-cover-7)", "var(--fx-cover-8)"],
];

export interface CoverArtProps {
  seed: string;
  className?: string;
  /** "orbits" | "stripes" | "grid" | "sun"; picked from the seed when left out. */
  kind?: "orbits" | "stripes" | "grid" | "sun";
  label?: string;
}

/**
 * A generated cover for a post, made from its title. No image files, so
 * covers never break and always match each other.
 */
export function CoverArt({ seed, className, kind, label }: CoverArtProps) {
  const art = useMemo(() => {
    const r = seeded(seed);
    const pal = PALETTES[Math.floor(r() * PALETTES.length)]!;
    const k = kind ?? (["orbits", "stripes", "grid", "sun"] as const)[Math.floor(r() * 4)]!;
    const shapes: React.ReactNode[] = [];
    if (k === "orbits") {
      for (let i = 0; i < 7; i++)
        shapes.push(<circle key={i} cx={260 + r() * 80} cy={150 + r() * 40} r={30 + i * 26} fill="none" style={{ stroke: i % 2 ? pal[0] : pal[1] }} strokeWidth={1 + r() * 3} opacity={0.9 - i * 0.08} />);
      shapes.push(<circle key="p" cx={300} cy={160} r={22} style={{ fill: pal[0] }} />);
    } else if (k === "stripes") {
      for (let i = 0; i < 14; i++)
        shapes.push(<rect key={i} x={-40 + i * 34} y={-60} width={14 + r() * 12} height={460} style={{ fill: i % 3 ? pal[1] : pal[0] }} opacity={0.35 + r() * 0.65} transform="rotate(24 200 150)" />);
    } else if (k === "grid") {
      for (let x = 0; x < 10; x++)
        for (let y = 0; y < 6; y++) {
          const v = r();
          shapes.push(<rect key={`${x}-${y}`} x={x * 40 + 4} y={y * 50 + 4} width={32} height={42} rx={v > 0.7 ? 16 : 4} style={{ fill: v > 0.82 ? pal[0] : v > 0.6 ? pal[1] : "transparent", stroke: pal[3] }} strokeOpacity={0.12} />);
        }
    } else {
      shapes.push(<circle key="s" cx={200} cy={210} r={120} style={{ fill: pal[0] }} />);
      for (let i = 0; i < 8; i++) shapes.push(<rect key={i} x={0} y={180 + i * 16} width={400} height={7 - i * 0.6} style={{ fill: pal[2] }} />);
      shapes.push(<rect key="h" x={0} y={300} width={400} height={20} style={{ fill: pal[1] }} opacity={0.6} />);
    }
    return { pal, shapes };
  }, [seed, kind]);
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={cn("block h-full w-full", className)} role="img" aria-label={label ?? "Cover"}>
      <rect width="400" height="300" style={{ fill: art.pal[2] }} />
      {art.shapes}
      <filter id="fx-grain"><feTurbulence baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.08 0" /></filter>
      <rect width="400" height="300" filter="url(#fx-grain)" />
    </svg>
  );
}
