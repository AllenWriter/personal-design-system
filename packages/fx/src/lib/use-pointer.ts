import { useCallback, useRef } from "react";

/**
 * Writes the pointer's position inside an element to CSS variables on it:
 * --fx-x and --fx-y in px, --fx-px and --fx-py from 0 to 1. Nothing re-renders.
 */
export function usePointerVars<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onPointerMove = useCallback((e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const sx = el.offsetWidth / (r.width || 1);
    const sy = el.offsetHeight / (r.height || 1);
    const x = (e.clientX - r.left) * sx;
    const y = (e.clientY - r.top) * sy;
    el.style.setProperty("--fx-x", `${x}px`);
    el.style.setProperty("--fx-y", `${y}px`);
    el.style.setProperty("--fx-px", `${x / el.offsetWidth}`);
    el.style.setProperty("--fx-py", `${y / el.offsetHeight}`);
  }, []);
  return { ref, onPointerMove };
}
