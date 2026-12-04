import { useEffect, useRef, useState } from "react";

const WATCH = { attributes: true, attributeFilter: ["class", "style", "data-palette", "lang"] };

/**
 * CSS color variables read at an element, as `rgb(...)` strings that
 * Three.js can parse. Re-reads when the page's theme or palette changes, so
 * scenes take the palette's colors (and a `.dark` around them).
 */
export function useThemeColors<K extends string>(vars: Record<K, string>, fallback: string) {
  const ref = useRef<HTMLDivElement>(null);
  const key = Object.values(vars).join("|");
  const [colors, setColors] = useState(() => Object.fromEntries(Object.keys(vars).map((k) => [k, fallback])) as Record<K, string>);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none";
    host.appendChild(probe);
    const read = () => {
      const out = {} as Record<K, string>;
      for (const [k, v] of Object.entries(vars) as [K, string][]) {
        probe.style.color = `var(${v}, ${fallback})`;
        out[k] = getComputedStyle(probe).color || fallback;
      }
      setColors((prev) => (Object.keys(out).every((k) => prev[k as K] === out[k as K]) ? prev : out));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, WATCH);
    return () => { mo.disconnect(); probe.remove(); };
  }, [key, fallback]); // eslint-disable-line react-hooks/exhaustive-deps
  return [ref, colors] as const;
}

/** One CSS color variable; see useThemeColors. */
export function useThemeColor(variable: string, fallback: string) {
  const [ref, c] = useThemeColors({ c: variable }, fallback);
  return [ref, c.c] as const;
}
