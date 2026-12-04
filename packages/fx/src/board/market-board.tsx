import { cn } from "../lib/cn.js";
import type { BoardConfig, BoardWidget } from "./types.js";
import { MarketOverview, NewsFeed, StockCard, StockChartWidget, TextWidget, Watchlist } from "./widgets.js";

function Widget({ w }: { w: BoardWidget }) {
  switch (w.type) {
    case "stock_card": return <StockCard config={w.config} />;
    case "stock_chart": return <StockChartWidget config={w.config} />;
    case "market_overview": return <MarketOverview config={w.config} />;
    case "watchlist": return <Watchlist config={w.config} />;
    case "news_feed": return <NewsFeed config={w.config} />;
    case "text_widget": return <TextWidget config={w.config} />;
  }
}

export interface MarketBoardProps {
  config: BoardConfig;
  /** Height of one grid row in px. */
  rowHeight?: number;
  className?: string;
}

/**
 * Renders a Money New board config: a grid of `grid_columns` columns where each
 * widget sits at its x, y, w, h. Widget configs use the app's field names.
 */
export function MarketBoard({ config, rowHeight = 84, className }: MarketBoardProps) {
  const { grid_columns, gap } = config.layout;
  return (
    <div
      className={cn("grid", className)}
      style={{ gridTemplateColumns: `repeat(${grid_columns}, minmax(0, 1fr))`, gridAutoRows: rowHeight, gap }}
    >
      {config.components.map((w) => (
        <div key={w.id} className="min-h-0 min-w-0" style={{ gridColumn: `${w.position.x + 1} / span ${w.position.w}`, gridRow: `${w.position.y + 1} / span ${w.position.h}` }}>
          <Widget w={w} />
        </div>
      ))}
    </div>
  );
}
