import { Activity, BarChart3, CandlestickChart, ChartLine, ChartPie, Gauge, LayoutDashboard, Radar, RadioTower, TrendingUp, type LucideIcon } from "lucide-react";

const ICONS: LucideIcon[] = [ChartLine, BarChart3, ChartPie, TrendingUp, LayoutDashboard, CandlestickChart, Activity, RadioTower, Radar, Gauge];

/** DJB2: the same id always gives the same number, in every session. */
export function djb2(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return h >>> 0;
}

/** A board's icon, picked from its id so it never changes (Money New's canvas icons). */
export function stableIcon(id: string): LucideIcon {
  return ICONS[djb2(id) % ICONS.length]!;
}
