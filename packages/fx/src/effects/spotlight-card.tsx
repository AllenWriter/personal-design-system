import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn.js";
import { usePointerVars } from "../lib/use-pointer.js";

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Radius of the light in px. */
  radius?: number;
  /** Any CSS color. Defaults to Sunbeam's yellow. */
  color?: string;
}

/** A card lit from the pointer: a soft pool of light on the face and a brighter one on the edge. */
export function SpotlightCard({ radius = 320, color = "var(--fx-sun)", className, children, style, ...rest }: SpotlightCardProps) {
  const { ref, onPointerMove } = usePointerVars<HTMLDivElement>();
  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      style={{ ...style, ["--fx-r" as string]: `${radius}px`, ["--fx-c" as string]: color }}
      className={cn(
        "group/spot relative isolate overflow-hidden rounded-tile bg-card p-6 text-card-foreground",
        "border border-border",
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(var(--fx-r) circle at var(--fx-x, 50%) var(--fx-y, 0%), color-mix(in oklab, var(--fx-c) 22%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          padding: 1,
          background:
            "radial-gradient(calc(var(--fx-r) * 0.6) circle at var(--fx-x, 50%) var(--fx-y, 0%), var(--fx-c), transparent 70%)",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />
      {children}
    </div>
  );
}
