import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "../lib/cn.js";
import { priceSeries } from "../lib/random.js";
import { Stage } from "./stage.js";
import { useThemeColor } from "./use-theme-color.js";

export interface CardStackProps { className?: string; symbols?: string[] }

/** Draw one card face (symbol, price, change, line) to a texture. */
function face(symbol: string, accent: string, dark: boolean) {
  const W = 512, H = 320;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, dark ? "#0b1426" : "#ffffff");
  g.addColorStop(1, dark ? "#131f38" : "#eef4ff");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const s = priceSeries(symbol, 40, 100 + symbol.length * 37);
  const last = s[s.length - 1]!, ch = last / s[0]! - 1, up = ch >= 0;
  const ink = dark ? "#eef4ff" : "#0b1426";
  x.fillStyle = ink; x.font = "600 44px 'JetBrains Mono', ui-monospace, monospace"; x.fillText(symbol, 36, 70);
  x.font = "500 64px 'Fraunces', Georgia, serif"; x.fillText(last.toFixed(2), 36, 150);
  x.fillStyle = up ? "#22c27a" : "#f0435a"; x.font = "500 30px 'JetBrains Mono', ui-monospace, monospace";
  x.fillText(`${up ? "▲ +" : "▼ −"}${Math.abs(ch * 100).toFixed(2)}%`, 36, 196);
  const min = Math.min(...s), max = Math.max(...s);
  x.beginPath();
  s.forEach((v, i) => { const px = 36 + (i / (s.length - 1)) * (W - 72), py = H - 30 - ((v - min) / (max - min || 1)) * 80; if (i) x.lineTo(px, py); else x.moveTo(px, py); });
  x.strokeStyle = accent; x.lineWidth = 5; x.lineJoin = "round"; x.stroke();
  x.fillStyle = accent; x.fillRect(W - 96, 40, 60, 10);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function Card({ symbol, i, n, spread, accent, dark }: { symbol: string; i: number; n: number; spread: boolean; accent: string; dark: boolean }) {
  const g = useRef<THREE.Group>(null);
  const tex = useMemo(() => face(symbol, accent, dark), [symbol, accent, dark]);
  const k = i - (n - 1) / 2;
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = clock.elapsedTime;
    const tx = spread ? k * 1.25 : k * 0.18, ty = spread ? Math.abs(k) * -0.12 : k * -0.12, tz = spread ? -Math.abs(k) * 0.3 : k * -0.35;
    g.current.position.x = THREE.MathUtils.lerp(g.current.position.x, tx, 0.08);
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, ty + Math.sin(t * 1.1 + i) * 0.04, 0.08);
    g.current.position.z = THREE.MathUtils.lerp(g.current.position.z, tz, 0.08);
    g.current.rotation.z = THREE.MathUtils.lerp(g.current.rotation.z, spread ? -k * 0.12 : k * 0.04, 0.08);
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, spread ? -k * 0.15 : -0.35, 0.08);
    g.current.rotation.x = -0.12;
  });
  return (
    <group ref={g}>
      <RoundedBox args={[1.6, 1, 0.04]} radius={0.06} smoothness={6}>
        <meshPhysicalMaterial color={dark ? "#101a30" : "#f4f8ff"} roughness={0.35} metalness={0.1} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[1.5, 0.9375]} />
        <meshPhysicalMaterial map={tex} roughness={0.3} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

/** Quote cards in a stack; hover fans them out. Faces are drawn live, in the accent color. */
export function CardStack({ className, symbols = ["NVDA", "AAPL", "TSLA", "MSFT"] }: CardStackProps) {
  const [ref, accent] = useThemeColor("--primary", "#2f6fe0");
  const [, bg] = useThemeColor("--background", "#ffffff");
  const dark = useMemo(() => { const m = bg.match(/\d+/g); return m ? Number(m[0]) + Number(m[1]) + Number(m[2]) < 300 : false; }, [bg]);
  const [spread, setSpread] = useState(false);
  return (
    <div ref={ref} className={cn("relative h-full w-full", className)} onPointerEnter={() => setSpread(true)} onPointerLeave={() => setSpread(false)}>
      <Stage camera={{ position: [0, 0.3, 5.4], fov: 40 }} shadowY={-1}>
        {symbols.map((s, i) => <Card key={s} symbol={s} i={i} n={symbols.length} spread={spread} accent={accent} dark={dark} />)}
      </Stage>
    </div>
  );
}
