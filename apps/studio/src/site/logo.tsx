import { cn } from "@astrafoundry/design";

/** Jens' Design System mark: a sun rising through three beams. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--foreground)" />
      <circle cx="16" cy="19" r="7" fill="var(--fx-sun)" />
      <path d="M5 19h22M7 23h18M10 27h12" stroke="var(--foreground)" strokeWidth="2" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)}>
      <Mark />
      <span className="hidden font-display text-xl leading-none tracking-[-0.01em] min-[480px]:inline">
        Jens' <span className="text-muted-foreground">Design System</span>
      </span>
    </span>
  );
}
