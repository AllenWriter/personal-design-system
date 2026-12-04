/** A small seeded generator, so demos and covers draw the same picture every time. */
export function seeded(seed: number | string) {
  let h = typeof seed === "number" ? seed >>> 0 : 2166136261;
  if (typeof seed === "string") {
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random walk of closing prices, deterministic for a symbol. */
export function priceSeries(symbol: string, length = 48, start = 100, vol = 0.02) {
  const r = seeded(symbol);
  const out: number[] = [];
  let p = start;
  for (let i = 0; i < length; i++) {
    p *= 1 + (r() - 0.48) * vol * 2;
    out.push(Math.round(p * 100) / 100);
  }
  return out;
}
