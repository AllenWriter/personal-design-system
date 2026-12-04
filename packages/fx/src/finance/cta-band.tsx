import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Beams } from "../effects/beams.js";

export interface CtaBandProps {
  title: ReactNode;
  body?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/** The closing band: a headline, one line of why, one action, over running beams. */
export function CtaBand({ title, body, action, className }: CtaBandProps) {
  return (
    <section className={cn("dark relative isolate overflow-hidden rounded-stage bg-background px-8 py-16 text-center text-foreground", className)}>
      <Beams className="-z-10 opacity-80" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--background)_75%)]" />
      <h2 className="mx-auto max-w-2xl text-balance font-display text-4xl font-medium leading-[1.05] tracking-tight">{title}</h2>
      {body ? <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">{body}</p> : null}
      {action ? <div className="mt-8 flex justify-center gap-3">{action}</div> : null}
    </section>
  );
}
