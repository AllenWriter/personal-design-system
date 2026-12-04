import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn.js";

/** Slow bands of warm light behind a section. Pure CSS; it stops for reduced motion. */
export function Aurora({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-background", className)} {...rest}>
      <div aria-hidden className="absolute -inset-[10px] -z-10 opacity-60">
        <div className="fx-aurora absolute inset-0" />
      </div>
      {children}
    </div>
  );
}
