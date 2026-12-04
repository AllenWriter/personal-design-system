import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Delta } from "./delta.js";
import { Sparkline } from "./sparkline.js";

export interface StatTileProps {
  label: ReactNode;
  value: ReactNode;
  change?: number;
  series?: number[];
  footnote?: ReactNode;
  className?: string;
}

/** A label, a large value, its latest change and the line that got it there. */
export function StatTile({ label, value, change, series, footnote, className }: StatTileProps) {
  return (
    <div className={cn("flex flex-col gap-3 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>{label}</span>
        {change !== undefined ? <Delta value={change} /> : null}
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className="font-display text-3xl font-medium tabular-nums tracking-tight text-foreground">{value}</div>
        {series ? <Sparkline data={series} width={96} height={34} /> : null}
      </div>
      {footnote ? <div className="text-xs text-muted-foreground">{footnote}</div> : null}
    </div>
  );
}
