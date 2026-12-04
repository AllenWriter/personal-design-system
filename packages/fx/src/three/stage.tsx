import { Canvas, type CanvasProps } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { useThemeColors } from "./use-theme-color.js";

export interface StageProps {
  children: ReactNode;
  className?: string;
  camera?: CanvasProps["camera"];
  /** Draw a soft contact shadow under the subject at this height. */
  shadowY?: number | false;
  /** Studio light made in the scene (no HDR files to fetch). */
  studio?: boolean;
}

/**
 * The frame every Jens' Design System scene sits in: transparent, lit by in-scene
 * light panels, and mounted only once it nears the viewport. Sizes come from
 * layout (offsetSize), so a scene stays sharp inside a scaled design canvas.
 */
export function Stage({ children, className, camera = { position: [0, 0, 5], fov: 40 }, shadowY = -1.4, studio = true }: StageProps) {
  const [box, light] = useThemeColors({ a: "--fx-3d-light-1", b: "--fx-3d-light-2", c: "--fx-3d-light-3", d: "--fx-3d-light-4" }, "#ffffff");
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e && setLive(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className={cn("relative h-full w-full", className)}>
      {live ? (
        <Canvas camera={camera} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} resize={{ offsetSize: true }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 5, 4]} intensity={1.2} />
          {studio ? (
            <Environment key={`${light.a}${light.b}${light.c}${light.d}`} resolution={256} frames={1} environmentIntensity={1.4}>
              {/* Studio panels in the palette's light (--fx-3d-light-*). */}
              <Lightformer form="rect" intensity={3} position={[0, 4, -2]} scale={[8, 2, 1]} color={light.a} />
              <Lightformer form="rect" intensity={2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color={light.b} />
              <Lightformer form="rect" intensity={1.5} position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color={light.c} />
              <Lightformer form="ring" intensity={2} position={[0, -3, 3]} scale={3} color={light.d} />
            </Environment>
          ) : null}
          {shadowY !== false ? <ContactShadows position={[0, shadowY, 0]} opacity={0.35} scale={8} blur={2.6} far={3} /> : null}
          {children}
        </Canvas>
      ) : null}
    </div>
  );
}
