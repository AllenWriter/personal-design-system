import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";

/** A dense grid for feature cards. Children choose their span with `className`. */
export function BentoGrid({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid auto-rows-[minmax(14rem,auto)] grid-cols-1 gap-3 md:grid-cols-3", className)} {...rest} />;
}

export interface BentoCardProps {
  title: ReactNode;
  description?: ReactNode;
  /** The picture: an illustration, a live component or a 3D scene. */
  visual?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

export function BentoCard({ title, description, visual, icon, className }: BentoCardProps) {
  return (
    <div
      className={cn(
        "group/bento relative flex flex-col justify-between overflow-hidden rounded-tile border border-border bg-card p-5",
        "transition-shadow duration-300 hover:shadow-3",
        className,
      )}
    >
      {visual ? <div className="relative -mx-5 -mt-5 mb-4 min-h-32 flex-1 overflow-hidden">{visual}</div> : null}
      <div className="transition-transform duration-300 ease-out group-hover/bento:translate-x-1">
        {icon ? <div className="mb-2 text-muted-foreground">{icon}</div> : null}
        <h3 className="font-display text-lg font-medium leading-tight text-foreground">{title}</h3>
        {description ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
    </div>
  );
}
