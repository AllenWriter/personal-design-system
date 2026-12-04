import { Html, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Group } from "three";
import { cn } from "../lib/cn.js";
import { Stage } from "./stage.js";
import { useThemeColors } from "./use-theme-color.js";

export interface Holding { symbol: string; weight: number; change: number }

export const SAMPLE_HOLDINGS: Holding[] = [
  { symbol: "AAPL", weight: 0.22, change: 0.034 },
  { symbol: "NVDA", weight: 0.18, change: 0.081 },
  { symbol: "MSFT", weight: 0.15, change: 0.012 },
  { symbol: "GOOGL", weight: 0.11, change: -0.021 },
  { symbol: "AMZN", weight: 0.1, change: 0.019 },
  { symbol: "TSLA", weight: 0.08, change: -0.064 },
  { symbol: "BRK.B", weight: 0.09, change: 0.006 },
  { symbol: "KO", weight: 0.07, change: -0.004 },
];

function Bars({ data, pal }: { data: Holding[]; pal: { up: string; down: string; hover: string } }) {
  const g = useRef<Group>(null);
  const [hover, setHover] = useState<number | null>(null);
  useFrame(({ clock }) => { if (g.current) g.current.rotation.y = Math.sin(clock.elapsedTime * 0.25) * 0.35 - 0.5; });
  const cols = 4;
  return (
    <group ref={g} position={[0, -0.9, 0]}>
      {data.map((d, i) => {
        const h = 0.3 + d.weight * 6;
        const x = (i % cols) * 0.75 - ((cols - 1) * 0.75) / 2;
        const z = Math.floor(i / cols) * 0.75 - 0.375;
        const color = d.change >= 0 ? pal.up : pal.down;
        return (
          <group key={d.symbol} position={[x, h / 2, z]}>
            <RoundedBox args={[0.5, h, 0.5]} radius={0.06} smoothness={4}
              onPointerOver={(e) => { e.stopPropagation(); setHover(i); }} onPointerOut={() => setHover(null)}>
              <meshPhysicalMaterial color={hover === i ? pal.hover : color} roughness={0.25} clearcoat={0.8} />
            </RoundedBox>
            {hover === i ? (
              <Html position={[0, h / 2 + 0.25, 0]} center distanceFactor={6}>
                <div style={{ font: "500 12px var(--font-stack-mono)", whiteSpace: "nowrap", padding: "4px 8px", borderRadius: 8, background: "var(--popover)", color: "var(--popover-foreground)", border: "1px solid var(--border)" }}>
                  {d.symbol} {(d.weight * 100).toFixed(0)}% · {d.change >= 0 ? "+" : "−"}{Math.abs(d.change * 100).toFixed(1)}%
                </div>
              </Html>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}

/** Holdings as glazed blocks: height is weight, color is today's move. Hover a block for its numbers. */
export function PortfolioBars({ className, data = SAMPLE_HOLDINGS }: { className?: string; data?: Holding[] }) {
  const [ref, pal] = useThemeColors({ up: "--fx-3d-up", down: "--fx-3d-down", hover: "--fx-3d-hover" }, "#888888");
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
    <Stage camera={{ position: [3.6, 2.8, 4.8], fov: 38 }} shadowY={-0.9}>
      <Bars data={data} pal={pal} />
    </Stage>
    </div>
  );
}
