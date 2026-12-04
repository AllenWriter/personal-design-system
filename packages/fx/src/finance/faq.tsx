import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/cn.js";

export interface FaqItem { q: string; a: string }

/** Questions that open one at a time. */
export function Faq({ items, className, defaultOpen = 0 }: { items: FaqItem[]; className?: string; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className={cn("divide-y divide-border rounded-3xl border border-border bg-card", className)}>
      {items.map((it, i) => (
        <div key={i}>
          <button
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium outline-none focus-visible:bg-flat-face"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {it.q}
            <Plus className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-300", open === i && "rotate-45")} />
          </button>
          <AnimatePresence initial={false}>
            {open === i ? (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{it.a}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
