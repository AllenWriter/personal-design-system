/**
 * The board model of the Money New app (cloud.moneynew.net): a board is a
 * 12-column grid of widgets, each with a grid position and its own config.
 * Field names follow the app's CanvasConfig so a saved board renders as is.
 */
export interface WidgetPosition { x: number; y: number; w: number; h: number }

export interface StockCardConfig {
  symbol: string;
  display_mode: "compact" | "detailed";
  show_chart?: boolean;
  chart_period?: "1D" | "1W" | "1M" | "1Y";
}
export interface StockChartConfig {
  symbols: string[];
  chart_type: "line" | "candlestick" | "area";
  timeframe?: string;
  height?: number;
}
export interface MarketOverviewConfig { indices: string[]; display_mode?: "horizontal" | "vertical" }
export interface WatchlistConfig { symbols: string[]; sortBy?: "symbol" | "change"; showChange?: boolean }
export interface NewsFeedConfig { sources?: string[]; max_items?: number }
export interface TextWidgetConfig { content: string; fontSize?: number; textAlign?: "left" | "center" | "right" }

export type BoardWidget =
  | { id: string; type: "stock_card"; position: WidgetPosition; config: StockCardConfig }
  | { id: string; type: "stock_chart"; position: WidgetPosition; config: StockChartConfig }
  | { id: string; type: "market_overview"; position: WidgetPosition; config: MarketOverviewConfig }
  | { id: string; type: "watchlist"; position: WidgetPosition; config: WatchlistConfig }
  | { id: string; type: "news_feed"; position: WidgetPosition; config: NewsFeedConfig }
  | { id: string; type: "text_widget"; position: WidgetPosition; config: TextWidgetConfig };

export interface BoardConfig {
  metadata: { name: string; description?: string; version: string };
  layout: { grid_columns: number; grid_rows: number; gap: number };
  components: BoardWidget[];
}

/** A board like the one the app makes for a new user, filled out. Sample data. */
export const SAMPLE_BOARD: BoardConfig = {
  metadata: { name: "Tech watch", description: "Stock monitoring board", version: "1.0.0" },
  layout: { grid_columns: 12, grid_rows: 8, gap: 12 },
  components: [
    { id: "overview", type: "market_overview", position: { x: 0, y: 0, w: 12, h: 1 }, config: { indices: ["SPY", "QQQ", "DIA", "IWM"] } },
    { id: "tsla", type: "stock_card", position: { x: 0, y: 1, w: 4, h: 2 }, config: { symbol: "TSLA", display_mode: "detailed", show_chart: true, chart_period: "1D" } },
    { id: "chart", type: "stock_chart", position: { x: 4, y: 1, w: 8, h: 4 }, config: { symbols: ["NVDA"], chart_type: "candlestick", timeframe: "1D" } },
    { id: "aapl", type: "stock_card", position: { x: 0, y: 3, w: 2, h: 1 }, config: { symbol: "AAPL", display_mode: "compact" } },
    { id: "msft", type: "stock_card", position: { x: 2, y: 3, w: 2, h: 1 }, config: { symbol: "MSFT", display_mode: "compact" } },
    { id: "note", type: "text_widget", position: { x: 0, y: 4, w: 4, h: 1 }, config: { content: "Trim NVDA above 30× sales. Add on a 20% drawdown." } },
    { id: "watch", type: "watchlist", position: { x: 0, y: 5, w: 5, h: 3 }, config: { symbols: ["GOOGL", "AMZN", "META", "AMD", "BRK.B", "KO"], sortBy: "change", showChange: true } },
    { id: "news", type: "news_feed", position: { x: 5, y: 5, w: 7, h: 3 }, config: { sources: ["Reuters", "Bloomberg"], max_items: 4 } },
  ],
};
