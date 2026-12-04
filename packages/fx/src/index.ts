// Effects: pointer light, depth and motion.
export { TiltCard, TiltLayer, type TiltCardProps, type TiltLayerProps } from "./effects/tilt-card.js";
export { SpotlightCard, type SpotlightCardProps } from "./effects/spotlight-card.js";
export { GlowBorder, type GlowBorderProps } from "./effects/glow-border.js";
export { Aurora } from "./effects/aurora.js";
export { Beams, type BeamsProps } from "./effects/beams.js";
export { MovingBorder, type MovingBorderProps } from "./effects/moving-border.js";
export { TextGenerate, type TextGenerateProps } from "./effects/text-generate.js";
export { LampHeader, type LampHeaderProps } from "./effects/lamp.js";
export { Meteors } from "./effects/meteors.js";
export { BentoGrid, BentoCard, type BentoCardProps } from "./effects/bento.js";
export { QuoteMarquee, type Quote, type QuoteMarqueeProps } from "./effects/quote-marquee.js";
export { ParticleField, type ParticleFieldProps } from "./effects/particle-field.js";
export { LiquidGlass, type LiquidGlassProps } from "./effects/liquid-glass.js";

// Editorial blocks.
export { CoverArt, type CoverArtProps } from "./blocks/cover-art.js";
export { PostCard } from "./blocks/post-card.js";
export { FeaturedIndex, type FeaturedIndexProps } from "./blocks/featured-index.js";
export { ArticleRail, type ArticleRailProps, type ArticleSection } from "./blocks/article-rail.js";
export { Changelog, SAMPLE_RELEASES, type Release } from "./blocks/changelog.js";
export { JournalPoster, type JournalPosterProps } from "./blocks/journal-poster.js";
export { SAMPLE_POSTS, type Post } from "./blocks/data.js";

// Finance parts, abstracted from Money New.
export { Sparkline, type SparklineProps } from "./finance/sparkline.js";
export { Delta } from "./finance/delta.js";
export { TickerStrip, type TickerItem, type TickerStripProps } from "./finance/ticker.js";
export { StatTile, type StatTileProps } from "./finance/stat-tile.js";
export { CandleChart, candles, type Candle, type CandleChartProps } from "./finance/candle-chart.js";
export { Keyboard, type KeyboardProps } from "./finance/keyboard-card.js";
export { SplitLogo, type SplitLogoProps } from "./finance/split-logo.js";
export { AnchorPills, type AnchorPillsProps } from "./finance/anchor-pills.js";
export { Faq, type FaqItem } from "./finance/faq.js";
export { CtaBand, type CtaBandProps } from "./finance/cta-band.js";

export { seeded, priceSeries } from "./lib/random.js";
export { usePointerVars } from "./lib/use-pointer.js";

// Boards, abstracted from the Money New app (its CanvasConfig model).
export { MarketBoard, type MarketBoardProps } from "./board/market-board.js";
export { BoardSidebar, type BoardItem, type BoardSidebarProps } from "./board/board-sidebar.js";
export { StockCard, StockChartWidget, MarketOverview, Watchlist, NewsFeed, TextWidget, WidgetFrame, quote } from "./board/widgets.js";
export { stableIcon, djb2 } from "./board/stable-icon.js";
export { SAMPLE_BOARD, type BoardConfig, type BoardWidget, type WidgetPosition, type StockCardConfig, type StockChartConfig, type MarketOverviewConfig, type WatchlistConfig, type NewsFeedConfig, type TextWidgetConfig } from "./board/types.js";

export { FxLocaleProvider, useFxText, type FxLocale, type FxText } from "./lib/locale.js";
