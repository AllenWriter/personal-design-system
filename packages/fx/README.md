# Jens' Design System

A personal collection, kept as infrastructure: the parts I would otherwise rebuild for every project, abstracted (largely from Money New) so new work starts from them. Not a product; take what is useful.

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

## Palettes

Set `data-palette` on `<html>`; every part, cover, poster and 3D scene follows, in light and dark.

| `data-palette` | Look |
| --- | --- |
| (none) | Amber, the first palette: Sunbeam's warm paper and amber, serif display |
| `blue` | Blue · white · red: cool ink, blue accent, red highlight |
| `green` | Ink green: cool ink with a deep green |
| `fintech` | Monochrome with an indigo signal; Inter Tight, Geist and Geist Mono; tighter radii |

Module colors are CSS variables (`--fx-cover-*`, `--fx-poster-*`, `--fx-3d-*`) in `styles.css`; set them to make your own palette.

| Group | Parts | Idea from |
| --- | --- | --- |
| Effects | TiltCard, SpotlightCard, GlowBorder, Aurora, Beams, MovingBorder, TextGenerate, LampHeader, Meteors, BentoGrid, QuoteMarquee, ParticleField, LiquidGlass | Aceternity UI (re-written, not copied); ParticleField is an HTML canvas 2D original; LiquidGlass after Apple's Liquid Glass (refraction in Chromium, frost elsewhere) |
| Editorial blocks | ArticleRail, FeaturedIndex, PostCard, CoverArt, Changelog, JournalPoster | React Bits Pro blog blocks 13, 12, 1, 8, 9 (layouts only) |
| Finance | TickerStrip, Sparkline, Delta, StatTile, CandleChart, Keyboard, SplitLogo, AnchorPills, Faq, CtaBand | Abstracted from moneynew.net |
| Money New app | MarketBoard, StockCard, StockChartWidget, MarketOverview, Watchlist, NewsFeed, TextWidget, BoardSidebar, stableIcon | The app's CanvasConfig board model (12-column widget grid) and sidebar, from the money-new repository |
| 3D (`@astrafoundry/fx/three`) | Globe, CeramicOrb, CoinStack, PortfolioBars, Stage | Three.js + React Three Fiber; lit by in-scene Lightformers, no HDR downloads |

3D scenes mount only near the viewport and size from layout (`offsetSize`), so they stay sharp inside a CSS-scaled design canvas.

The docs and the design canvas live in [`apps/studio`](../../apps/studio): `pnpm --filter studio dev`.
