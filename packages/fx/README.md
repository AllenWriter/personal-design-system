# Jens' Design System

`@astrafoundry/fx`: effects, editorial blocks, finance parts and 3D assets on the Sunbeam design system. Every part reads Sunbeam's semantic tokens, so it follows light and dark, and every loop stops under `prefers-reduced-motion`.

```bash
pnpm add @astrafoundry/design @astrafoundry/fx motion
pnpm add three @react-three/fiber @react-three/drei   # only for ./three
```

```css
@import "tailwindcss";
@import "@astrafoundry/design/styles.css";
@import "@astrafoundry/fx/styles.css";
```

| Group | Parts | Idea from |
| --- | --- | --- |
| Effects | TiltCard, SpotlightCard, GlowBorder, Aurora, Beams, MovingBorder, TextGenerate, LampHeader, Meteors, BentoGrid, QuoteMarquee, ParticleField | Aceternity UI (re-written, not copied); ParticleField is an HTML canvas 2D original |
| Editorial blocks | ArticleRail, FeaturedIndex, PostCard, CoverArt, Changelog, JournalPoster | React Bits Pro blog blocks 13, 12, 1, 8, 9 (layouts only) |
| Finance | TickerStrip, Sparkline, Delta, StatTile, CandleChart, Keyboard, SplitLogo, AnchorPills, Faq, CtaBand | Abstracted from moneynew.net |
| Money New app | MarketBoard, StockCard, StockChartWidget, MarketOverview, Watchlist, NewsFeed, TextWidget, BoardSidebar, stableIcon | The app's CanvasConfig board model (12-column widget grid) and sidebar, from the money-new repository |
| 3D (`@astrafoundry/fx/three`) | Globe, CeramicOrb, CoinStack, PortfolioBars, Stage | Three.js + React Three Fiber; lit by in-scene Lightformers, no HDR downloads |

3D scenes mount only near the viewport and size from layout (`offsetSize`), so they stay sharp inside a CSS-scaled design canvas.

The docs and the design canvas live in [`apps/studio`](../../apps/studio): `pnpm --filter studio dev`.
