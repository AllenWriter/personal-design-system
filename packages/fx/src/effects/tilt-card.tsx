import { createContext, useContext, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "../lib/cn.js";

const Hover = createContext<MotionValue<number> | null>(null);

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Largest tilt in degrees. */
  max?: number;
  /** CSS perspective in px. Lower is more dramatic. */
  perspective?: number;
}

/**
 * A card that tilts toward the pointer in real 3D. Wrap parts in
 * `TiltLayer depth={…}` and they lift off the face as the card is hovered.
 */
export function TiltCard({ children, className, max = 12, perspective = 900 }: TiltCardProps) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useSpring(0, { stiffness: 200, damping: 22 });
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useTransform(
    [glareX, glareY, hover] as MotionValue[],
    ([x, y, h]) =>
      `radial-gradient(420px circle at ${x} ${y}, rgb(255 255 255 / ${0.22 * Number(h)}), transparent 60%)`,
  );

  return (
    <Hover.Provider value={hover}>
      <div style={{ perspective }} className="fx-motion">
        <motion.div
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            px.set((e.clientX - r.left) / r.width);
            py.set((e.clientY - r.top) / r.height);
          }}
          onPointerEnter={() => hover.set(1)}
          onPointerLeave={() => {
            hover.set(0);
            px.set(0.5);
            py.set(0.5);
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={cn(
            "relative rounded-tile border border-border bg-card text-card-foreground shadow-3",
            className,
          )}
        >
          {children}
          <motion.div
            aria-hidden
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        </motion.div>
      </div>
    </Hover.Provider>
  );
}

export interface TiltLayerProps {
  children: ReactNode;
  className?: string;
  /** How far the layer lifts toward the viewer on hover, in px. */
  depth?: number;
  /** Extra turn on hover, in degrees. */
  rotate?: number;
  as?: "div" | "span";
}

export function TiltLayer({ children, className, depth = 40, rotate = 0 }: TiltLayerProps) {
  const hover = useContext(Hover);
  const fallback = useMotionValue(0);
  const h = hover ?? fallback;
  const z = useTransform(h, [0, 1], [0, depth]);
  const rz = useTransform(h, [0, 1], [0, rotate]);
  return (
    <motion.div style={{ translateZ: z, rotateZ: rz, transformStyle: "preserve-3d" }} className={className}>
      {children}
    </motion.div>
  );
}
