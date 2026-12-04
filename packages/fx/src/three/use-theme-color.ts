import { useEffect, useRef, useState } from "react";

/**
 * A CSS color variable read at an element, as `rgb(...)` that Three.js can
 * parse. Re-reads when the page's theme, palette or hue changes, so a scene
 * takes the accent the person picked.
 */
export function useThemeColor(variable: string, fallback: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState(fallback);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const probe = document.createElement("span");
    probe.style.cssText = `position:absolute;visibility:hidden;color:var(${variable}, ${fallback})`;
    host.appendChild(probe);
    const read = () => setColor(getComputedStyle(probe).color || fallback);
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-palette"] });
    return () => { mo.disconnect(); probe.remove(); };
  }, [variable, fallback]);
  return [ref, color] as const;
}
