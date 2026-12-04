import { Button } from "@astrafoundry/design";
import {
  AnchorPills, ArticleRail, Aurora, BentoCard, BentoGrid, Beams, CandleChart, Changelog, CoverArt, CtaBand, Faq,
  FeaturedIndex, GlowBorder, JournalPoster, Keyboard, LampHeader, Meteors, MovingBorder, ParticleField, PostCard,
  QuoteMarquee, SAMPLE_POSTS, SAMPLE_BOARD, MarketBoard, BoardSidebar, StockCard, Watchlist, NewsFeed, MarketOverview, Sparkline, SplitLogo, SpotlightCard, StatTile, TextGenerate, TickerStrip, TiltCard,
  TiltLayer, candles, priceSeries,
} from "@astrafoundry/fx";
import { ArrowRight, NotebookPen, Sparkles } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { ARTICLE, FAQ, QUOTES } from "../site/content.js";
import { CeramicOrb, CoinStack, Globe, PortfolioBars } from "../site/three-lazy.js";

export type Group = "Effects" | "Editorial blocks" | "Finance" | "Money New app" | "3D assets";
export interface Prop { name: string; type: string; def?: string; desc: string }
export interface Entry {
  id: string;
  name: string;
  group: Group;
  /** Where the idea came from. Code here is our own. */
  origin: string;
  summary: string;
  demo: () => ReactNode;
  code: string;
  props?: Prop[];
  /** Preview height in px; "auto" lets the demo size it. */
  height?: number | "auto";
  dark?: boolean;
}

function Anchors() {
  const [v, setV] = useState("Features");
  return <AnchorPills items={["Overview", "Features", "Benefits", "Philosophy"]} value={v} onChange={setV} />;
}
function Sidebar() {
  const [boards, setBoards] = useState([{ id: "b-tech", name: "Tech watch" }, { id: "b-div", name: "Dividend income" }, { id: "b-ev", name: "EV supply chain" }, { id: "b-macro", name: "Macro & rates" }]);
  const [sel, setSel] = useState("b-tech");
  return (
    <div className="h-[380px] overflow-hidden rounded-2xl border border-border">
      <BoardSidebar boards={boards} selected={sel} onSelect={setSel}
        onCreate={(name) => { const id = `b-${Date.now()}`; setBoards((b) => [...b, { id, name }]); setSel(id); }}
        onDelete={(id) => setBoards((b) => b.filter((x) => x.id !== id))} />
    </div>
  );
}
function Article() {
  const root = useRef<HTMLDivElement>(null);
  return (
    <div ref={root} className="h-[460px] w-full overflow-y-auto rounded-2xl bg-background p-8">
      <ArticleRail scrollRoot={root} title="How Money New was built" dek="A board of charts and notes, made in six weeks by vibe coding." byline="Mira Chen · 17 min read" sections={ARTICLE} />
    </div>
  );
}

export const ENTRIES: Entry[] = [
  // ——— Effects ———
  {
    id: "tilt-card", name: "Tilt card", group: "Effects", origin: "After Aceternity · 3D Card Effect",
    summary: "A card that tilts toward the pointer in real 3D, with a moving glare. Wrap any part in TiltLayer and it lifts off the face on hover.",
    demo: () => (
      <TiltCard className="w-80 p-6">
        <TiltLayer depth={30}><div className="text-sm text-muted-foreground">NVDA · Thesis</div></TiltLayer>
        <TiltLayer depth={60}><h4 className="mt-1 font-display text-2xl font-medium">Compute is the new oil</h4></TiltLayer>
        <TiltLayer depth={90} className="mt-4 overflow-hidden rounded-2xl border border-border"><div className="aspect-[16/10]"><CoverArt seed="nvda-thesis" kind="sun" /></div></TiltLayer>
        <TiltLayer depth={45} className="mt-4 flex items-center justify-between text-sm"><span>Rewrite 3 of 3</span><span className="text-fx-up">+8.1%</span></TiltLayer>
      </TiltCard>
    ),
    code: `import { TiltCard, TiltLayer } from "@astrafoundry/fx";

<TiltCard className="w-80 p-6">
  <TiltLayer depth={60}>
    <h4>Compute is the new oil</h4>
  </TiltLayer>
  <TiltLayer depth={90}>
    <CoverArt seed="nvda-thesis" />
  </TiltLayer>
</TiltCard>`,
    props: [
      { name: "max", type: "number", def: "12", desc: "Largest tilt in degrees." },
      { name: "perspective", type: "number", def: "900", desc: "CSS perspective in px; lower is more dramatic." },
      { name: "TiltLayer.depth", type: "number", def: "40", desc: "How far a layer lifts toward the viewer on hover, in px." },
      { name: "TiltLayer.rotate", type: "number", def: "0", desc: "Extra turn on hover, in degrees." },
    ],
  },
  {
    id: "spotlight-card", name: "Spotlight card", group: "Effects", origin: "After Aceternity · Card Spotlight",
    summary: "The pointer carries a pool of light across the face and a brighter one along the edge. Writes CSS variables; nothing re-renders.",
    demo: () => (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        <SpotlightCard><NotebookPen className="size-5 text-muted-foreground" /><h4 className="mt-6 font-display text-xl">Record. Review. Refine.</h4><p className="mt-1 text-sm text-muted-foreground">Every note keeps each rewrite of your thesis.</p></SpotlightCard>
        <SpotlightCard color="var(--fx-sky)"><Sparkles className="size-5 text-muted-foreground" /><h4 className="mt-6 font-display text-xl">Data-driven decisions</h4><p className="mt-1 text-sm text-muted-foreground">Let the chart argue with your mood.</p></SpotlightCard>
      </div>
    ),
    code: `<SpotlightCard radius={320} color="var(--fx-sky)">
  <h4>Data-driven decisions</h4>
</SpotlightCard>`,
    props: [
      { name: "radius", type: "number", def: "320", desc: "Radius of the light in px." },
      { name: "color", type: "string", def: "var(--fx-sun)", desc: "Any CSS color." },
    ],
  },
  {
    id: "glow-border", name: "Glow border", group: "Effects", origin: "After Aceternity · Glowing Effect",
    summary: "The edge nearest the pointer lights up. A conic gradient turns to face the pointer, eased, and is masked to the border ring.",
    demo: () => (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
        {["Feeds", "Video reviews", "AI analysis"].map((t, i) => (
          <GlowBorder key={t} className="p-5"><div className="font-mono text-xs text-muted-foreground">Pro · 0{i + 1}</div><div className="mt-8 font-display text-lg">{t}</div></GlowBorder>
        ))}
      </div>
    ),
    code: `<GlowBorder spread={60} proximity={80} className="p-5">
  Video reviews
</GlowBorder>`,
    props: [
      { name: "spread", type: "number", def: "60", desc: "Width of the lit arc in degrees." },
      { name: "proximity", type: "number", def: "80", desc: "How far outside the card the pointer still lights it, in px." },
      { name: "borderWidth", type: "number", def: "1.5", desc: "Ring width in px." },
    ],
  },
  {
    id: "aurora", name: "Aurora", group: "Effects", origin: "After Aceternity · Aurora Background",
    summary: "Slow bands of warm light behind a section, in Sunbeam's yellow, ember, sky and rose. CSS only; it stops for reduced motion.",
    height: 360,
    demo: () => (
      <Aurora className="grid h-full w-full place-items-center rounded-2xl">
        <div className="text-center"><div className="font-display text-5xl font-medium tracking-tight">See. Think. Trade.</div><p className="mt-2 text-muted-foreground">Light that moves, slowly.</p></div>
      </Aurora>
    ),
    code: `<Aurora className="min-h-[60vh]">
  <h1>See. Think. Trade.</h1>
</Aurora>`,
  },
  {
    id: "beams", name: "Beams", group: "Effects", origin: "After Aceternity · Background Beams",
    summary: "Light runs along a fan of curves. SVG paths with a normalised dash, so the speed is the same on every curve.",
    height: 320, dark: true,
    demo: () => (
      <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-2xl bg-background">
        <Beams />
        <div className="relative text-center font-display text-4xl font-medium tracking-tight">Signals, not noise</div>
      </div>
    ),
    code: `<section className="relative overflow-hidden">
  <Beams count={14} />
  <h2>Signals, not noise</h2>
</section>`,
    props: [
      { name: "count", type: "number", def: "14", desc: "Number of beams." },
      { name: "seed", type: "number", def: "7", desc: "Changes the timing of the light." },
    ],
  },
  {
    id: "moving-border", name: "Moving border", group: "Effects", origin: "After Aceternity · Moving Border",
    summary: "A pill whose edge carries a running spark. Use it once per page, for the action that matters.",
    demo: () => (
      <div className="flex flex-wrap items-center gap-3">
        <MovingBorder>Start free trial <ArrowRight className="size-4" /></MovingBorder>
        <Button variant="secondary">Read the docs</Button>
      </div>
    ),
    code: `<MovingBorder duration={3}>
  Start free trial
</MovingBorder>`,
    props: [{ name: "duration", type: "number", def: "3", desc: "Seconds for one lap of light." }],
  },
  {
    id: "text-generate", name: "Text generate", group: "Effects", origin: "After Aceternity · Text Generate Effect",
    summary: "Words arrive one after another out of a blur, the first time the text scrolls into view. Highlight words by name.",
    demo: () => <TextGenerate as="h3" className="max-w-xl text-center font-display text-4xl font-medium leading-tight tracking-tight" text="Turn data into insight, and insight into better reasons." highlight={["insight"]} />,
    code: `<TextGenerate
  as="h1"
  text="Turn data into insight, and insight into better reasons."
  highlight={["insight"]}
/>`,
    props: [
      { name: "text", type: "string", desc: "The words." },
      { name: "stagger", type: "number", def: "0.07", desc: "Seconds between words." },
      { name: "highlight", type: "string[]", def: "[]", desc: "Words drawn in ember ink." },
      { name: "as", type: '"h1" | "h2" | "h3" | "p"', def: '"p"', desc: "The element." },
    ],
  },
  {
    id: "lamp", name: "Lamp header", group: "Effects", origin: "After Aceternity · Lamp Section Header",
    summary: "Two cones of light meet over a title on a dark band. The lamp opens as the section scrolls in.",
    height: "auto",
    demo: () => (
      <LampHeader className="w-full rounded-2xl">
        <h3 className="font-display text-4xl font-medium tracking-tight">Options, drawn.</h3>
        <p className="mt-2 text-muted-foreground">Drag the strike. Watch theta sag.</p>
      </LampHeader>
    ),
    code: `<LampHeader>
  <h2>Options, drawn.</h2>
</LampHeader>`,
  },
  {
    id: "meteors", name: "Meteors", group: "Effects", origin: "After Aceternity · Meteors",
    summary: "Streaks fall across a dark card now and then. Place inside any relative, overflow-hidden parent.",
    height: 300, dark: true,
    demo: () => (
      <div className="relative h-56 w-80 overflow-hidden rounded-tile border border-border bg-card p-6">
        <Meteors count={18} />
        <div className="relative"><div className="font-mono text-xs text-muted-foreground">After hours</div><div className="mt-24 font-display text-2xl">Markets closed. Ideas open.</div></div>
      </div>
    ),
    code: `<div className="relative overflow-hidden">
  <Meteors count={18} />
</div>`,
  },
  {
    id: "particle-field", name: "Particle field", group: "Effects", origin: "Original · HTML canvas 2D",
    summary: "A field of dots drawn on an HTML canvas. They drift home and scatter from the pointer. Sized from layout, so it stays sharp inside a zoomed design canvas.",
    height: 300,
    demo: () => <div className="h-full w-full overflow-hidden rounded-2xl"><ParticleField /></div>,
    code: `<div className="h-72">
  <ParticleField density={9} reach={90} />
</div>`,
    props: [
      { name: "density", type: "number", def: "9", desc: "Dots per 10,000 square px." },
      { name: "reach", type: "number", def: "90", desc: "Radius the pointer pushes, in px." },
      { name: "color", type: "string", desc: "Dot color; defaults to the text color." },
    ],
  },
  {
    id: "bento", name: "Bento grid", group: "Effects", origin: "After Aceternity · Bento Grid; layout from Money New",
    summary: "A dense grid of feature cards. Each card takes a visual (an illustration, a live part, a 3D scene), a title and a line.",
    height: "auto",
    demo: () => (
      <BentoGrid className="w-full">
        <BentoCard className="md:col-span-2" title="Data-driven decisions" description="Let the chart guide the judgment, not the mood." visual={<div className="grid h-full place-items-center p-4"><Keyboard className="w-full max-w-md" /></div>} />
        <BentoCard title="Record. Review. Refine." description="Each rewrite of a thesis is kept." visual={<CoverArt seed="refine" kind="grid" />} />
        <BentoCard title="Delayed by design" description="Fifteen minutes late, made for review." visual={<div className="grid h-full place-items-center"><Sparkline data={priceSeries("SPY", 40)} width={220} height={70} /></div>} />
        <BentoCard className="md:col-span-2" title="Scale with Pro" description="Feeds, video reviews and AI analysis." visual={<CoverArt seed="pro-plan" kind="stripes" />} />
      </BentoGrid>
    ),
    code: `<BentoGrid>
  <BentoCard
    className="md:col-span-2"
    title="Data-driven decisions"
    description="Let the chart guide the judgment."
    visual={<Keyboard />}
  />
</BentoGrid>`,
  },
  {
    id: "quote-marquee", name: "Quote marquee", group: "Effects", origin: "After Aceternity · Infinite Moving Cards",
    summary: "Quote cards on an endless belt that pauses on hover. The second copy of the row is hidden from screen readers.",
    height: "auto",
    demo: () => <div className="w-full space-y-2"><QuoteMarquee items={QUOTES} /><QuoteMarquee items={QUOTES} reverse duration={48} /></div>,
    code: `<QuoteMarquee items={quotes} duration={40} />
<QuoteMarquee items={quotes} reverse />`,
  },

  // ——— Editorial blocks ———
  {
    id: "article-rail", name: "Article with progress rail", group: "Editorial blocks", origin: "After React Bits Pro · blog-13",
    summary: "A long article beside a sticky contents rail. Each entry fills as its section is read and the one in view is lit. Scroll inside the preview.",
    height: "auto", demo: () => <Article />,
    code: `<ArticleRail
  title="How Money New was built"
  byline="Mira Chen · 17 min read"
  sections={[{ id: "board", title: "A board, not a feed", body: ["…"] }]}
/>`,
    props: [
      { name: "sections", type: "ArticleSection[]", desc: "id, title and paragraphs of each section." },
      { name: "scrollRoot", type: "RefObject<HTMLElement>", def: "window", desc: "The element that scrolls." },
    ],
  },
  {
    id: "featured-index", name: "Featured index", group: "Editorial blocks", origin: "After React Bits Pro · blog-12",
    summary: "A featured story above an index of every post, filtered by topic. Rows animate in and out as the filter changes.",
    height: "auto", demo: () => <div className="w-full rounded-2xl bg-background p-6"><FeaturedIndex /></div>,
    code: `<FeaturedIndex posts={posts} title="Journal" />`,
  },
  {
    id: "post-card", name: "Post card & cover art", group: "Editorial blocks", origin: "After React Bits Pro · blog-1",
    summary: "Covers are generated from the post's slug: no image files, so they never break and always belong together.",
    height: "auto",
    demo: () => <div className="grid w-full gap-6 sm:grid-cols-3">{SAMPLE_POSTS.slice(1, 4).map((p) => <PostCard key={p.slug} post={p} />)}</div>,
    code: `<PostCard post={post} />
<CoverArt seed="my-post-slug" kind="orbits" />`,
    props: [
      { name: "CoverArt.seed", type: "string", desc: "Same seed, same picture." },
      { name: "CoverArt.kind", type: '"orbits" | "stripes" | "grid" | "sun"', desc: "Picked from the seed when left out." },
    ],
  },
  {
    id: "changelog", name: "Changelog", group: "Editorial blocks", origin: "After React Bits Pro · blog-8",
    summary: "Releases on a timeline, narrowed live by a search box and by kind.",
    height: "auto", demo: () => <div className="w-full max-w-xl"><Changelog /></div>,
    code: `<Changelog releases={releases} />`,
  },
  {
    id: "journal-poster", name: "Journal poster", group: "Editorial blocks", origin: "After React Bits Pro · blog-9",
    summary: "A journal teaser set like a printed poster: issue number, a huge title, the contents and one picture.",
    height: "auto",
    demo: () => <JournalPoster className="w-full" issue="07" title="The Quiet Quarter" lines={["Reading a 13F in a weekend", "Theta, drawn", "Why late data is fine"]} />,
    code: `<JournalPoster issue="07" title="The Quiet Quarter" lines={contents} />`,
  },

  // ——— Finance ———
  {
    id: "ticker", name: "Ticker strip", group: "Finance", origin: "From Money New · hero ticker",
    summary: "Each symbol with its price, change and a small line, on a belt that pauses on hover.",
    height: "auto", demo: () => <TickerStrip className="w-full" symbols={["AAPL", "TSLA", "NVDA", "MSFT", "GOOGL", "AMZN", "META", "BRK.B"]} />,
    code: `<TickerStrip symbols={["AAPL", "TSLA", "NVDA"]} />`,
    props: [
      { name: "symbols", type: "(string | TickerItem)[]", desc: "Symbols, or symbol with price and change." },
      { name: "duration", type: "number", def: "36", desc: "Seconds per pass; 0 keeps it still." },
    ],
  },
  {
    id: "stat-tile", name: "Stat tile & sparkline", group: "Finance", origin: "From Money New · dashboard",
    summary: "A label, a large value, its latest change and the line that got it there. Up is green and down is red in both themes.",
    height: "auto",
    demo: () => (
      <div className="grid w-full gap-3 sm:grid-cols-3">
        <StatTile label="Portfolio" value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} footnote="15 min delayed" />
        <StatTile label="Day P&L" value="+$862" change={0.0121} series={priceSeries("pl", 40)} />
        <StatTile label="TSLA" value="241.06" change={-0.0412} series={priceSeries("TSLAx", 40, 260, 0.03).reverse()} />
      </div>
    ),
    code: `<StatTile
  label="Portfolio"
  value="$48,210"
  change={0.0182}
  series={prices}
/>`,
  },
  {
    id: "candle-chart", name: "Candle chart", group: "Finance", origin: "From Money New · stock board",
    summary: "Candles with a moving average and a crosshair readout of open, high, low and close.",
    height: "auto", demo: () => <div className="w-full rounded-2xl border border-border bg-card p-3"><CandleChart data={candles("NVDA", 48)} /></div>,
    code: `<CandleChart data={candles("NVDA", 48)} average={7} />`,
  },
  {
    id: "keyboard", name: "Keyboard", group: "Finance", origin: "From Money New · bento keyboard",
    summary: "Raised keycaps that press themselves to spell a word. Decoration: hidden from screen readers.",
    demo: () => <Keyboard className="w-full max-w-lg" typing="BUY NVDA" />,
    code: `<Keyboard typing="BUY NVDA" />`,
  },
  {
    id: "split-logo", name: "Split logo", group: "Finance", origin: "From Money New · logo-split strip",
    summary: "A wordmark that flies in from scattered parts and settles when it scrolls into view.",
    demo: () => <SplitLogo word="MONEYNEW" className="text-5xl" />,
    code: `<SplitLogo word="MONEYNEW" />`,
  },
  {
    id: "anchor-pills", name: "Anchor pills", group: "Finance", origin: "From Money New · section strip",
    summary: "The in-page section switcher. The lit pill slides to the choice; it is a real tab list.",
    demo: () => <Anchors />,
    code: `<AnchorPills items={["Overview", "Features"]} value={v} onChange={setV} />`,
  },
  {
    id: "faq", name: "FAQ", group: "Finance", origin: "From Money New · FAQ",
    summary: "Questions that open one at a time.",
    height: "auto", demo: () => <Faq className="w-full max-w-xl" items={FAQ} />,
    code: `<Faq items={[{ q: "Is it free?", a: "During the beta, yes." }]} />`,
  },
  {
    id: "cta-band", name: "CTA band", group: "Finance", origin: "From Money New · closing CTA",
    summary: "A headline, one line of why and one action, over running beams.",
    height: "auto",
    demo: () => <CtaBand className="w-full" title="Start your investment journey" body="Visualise markets, record insights and build better reasons." action={<MovingBorder>Free trial</MovingBorder>} />,
    code: `<CtaBand
  title="Start your investment journey"
  action={<MovingBorder>Free trial</MovingBorder>}
/>`,
  },

  // ——— Money New app ———
  {
    id: "market-board", name: "Market board", group: "Money New app", origin: "From the Money New app · CanvasConfig",
    summary: "Renders a saved Money New board as is: a 12-column grid where each widget sits at its x, y, w, h, with the app's own config field names. Change the config and the board follows.",
    height: "auto", demo: () => <div className="w-full rounded-2xl bg-background p-4"><MarketBoard config={SAMPLE_BOARD} rowHeight={76} /></div>,
    code: `import { MarketBoard } from "@astrafoundry/fx";

const board = {
  metadata: { name: "Tech watch", version: "1.0.0" },
  layout: { grid_columns: 12, grid_rows: 8, gap: 12 },
  components: [
    { id: "tsla", type: "stock_card",
      position: { x: 0, y: 0, w: 4, h: 2 },
      config: { symbol: "TSLA", display_mode: "detailed", show_chart: true } },
  ],
};

<MarketBoard config={board} rowHeight={84} />`,
    props: [
      { name: "config", type: "BoardConfig", desc: "metadata, layout (grid_columns, gap) and components." },
      { name: "rowHeight", type: "number", def: "84", desc: "Height of one grid row in px." },
      { name: "components[].type", type: '"stock_card" | "stock_chart" | "market_overview" | "watchlist" | "news_feed" | "text_widget"', desc: "The widget." },
    ],
  },
  {
    id: "stock-card", name: "Stock card", group: "Money New app", origin: "From the Money New app · stock_card widget",
    summary: "One symbol, compact (price and change) or detailed (with its line and a 1D / 1W / 1M / 1Y switch).",
    demo: () => (
      <div className="grid w-full max-w-2xl grid-cols-[1.4fr_1fr] gap-3">
        <div className="h-48"><StockCard config={{ symbol: "TSLA", display_mode: "detailed", show_chart: true, chart_period: "1D" }} /></div>
        <div className="grid gap-3"><div className="h-[5.6rem]"><StockCard config={{ symbol: "AAPL", display_mode: "compact" }} /></div><div className="h-[5.6rem]"><StockCard config={{ symbol: "MSFT", display_mode: "compact" }} /></div></div>
      </div>
    ),
    code: `<StockCard config={{ symbol: "TSLA", display_mode: "detailed", chart_period: "1D" }} />
<StockCard config={{ symbol: "AAPL", display_mode: "compact" }} />`,
  },
  {
    id: "market-overview", name: "Market overview", group: "Money New app", origin: "From the Money New app · market_overview widget",
    summary: "The indices across the top of a board, each with its line and change.",
    demo: () => <MarketOverview className="w-full" config={{ indices: ["SPY", "QQQ", "DIA", "IWM"] }} />,
    code: `<MarketOverview config={{ indices: ["SPY", "QQQ", "DIA"] }} />`,
  },
  {
    id: "watchlist", name: "Watchlist & news", group: "Money New app", origin: "From the Money New app · watchlist and news_feed widgets",
    summary: "A watchlist that sorts by symbol or by change, beside a feed of headlines. Headlines here are samples.",
    height: 340,
    demo: () => (
      <div className="grid h-full w-full max-w-3xl grid-cols-2 gap-3">
        <Watchlist config={{ symbols: ["GOOGL", "AMZN", "META", "AMD", "BRK.B", "KO"], sortBy: "change" }} />
        <NewsFeed config={{ sources: ["Reuters", "Bloomberg"], max_items: 4 }} />
      </div>
    ),
    code: `<Watchlist config={{ symbols: ["GOOGL", "AMZN"], sortBy: "change" }} />
<NewsFeed config={{ sources: ["Reuters"], max_items: 4 }} />`,
  },
  {
    id: "board-sidebar", name: "Board sidebar", group: "Money New app", origin: "From the Money New app · Sidebar",
    summary: "The list of a user's boards: a dashed New board row, an icon per board chosen from its id with DJB2 so it never changes, delete on hover (never the last one) and a collapse to icons. Try adding one.",
    height: "auto", demo: () => <Sidebar />,
    code: `<BoardSidebar
  boards={boards}
  selected={id}
  onSelect={setId}
  onCreate={(name) => add(name)}
  onDelete={(id) => remove(id)}
/>`,
  },

  // ——— 3D ———
  {
    id: "globe", name: "Market globe", group: "3D assets", origin: "After Aceternity · GitHub Globe; Three.js",
    summary: "A dotted globe with eleven exchanges pulsing and trades arcing between them. Arcs are a custom shader; the rim light is a back-face fresnel.",
    height: 420, dark: true, demo: () => <div className="h-full w-full"><Globe /></div>,
    code: `import { Globe } from "@astrafoundry/fx/three";

<div className="h-[420px]">
  <Globe speed={0.08} />
</div>`,
    props: [
      { name: "speed", type: "number", def: "0.08", desc: "Turns per second, in radians." },
      { name: "dots", type: "number", def: "4200", desc: "Dots on the sphere." },
    ],
  },
  {
    id: "ceramic-orb", name: "Ceramic orb", group: "3D assets", origin: "Original · after oyn's Ceramic material",
    summary: "A glazed blob that breathes: clearcoat over a warm body, lit by studio panels built in the scene (no HDR files to fetch).",
    height: 380, demo: () => <div className="h-full w-full"><CeramicOrb /></div>,
    code: `<CeramicOrb color="#ffd21f" distort={0.38} />`,
    props: [
      { name: "color", type: "string", def: "#ffd21f", desc: "Body color." },
      { name: "distort", type: "number", def: "0.38", desc: "0 is a sphere; 0.6 is liquid." },
    ],
  },
  {
    id: "coin-stack", name: "Coin stack", group: "3D assets", origin: "Original · Money New's mark of a gain",
    summary: "A stack of gold coins with one spinning above it. Physical metal under the studio light.",
    height: 380, demo: () => <div className="h-full w-full"><CoinStack /></div>,
    code: `<CoinStack count={6} />`,
  },
  {
    id: "portfolio-bars", name: "Portfolio blocks", group: "3D assets", origin: "Original · from Money New's templates",
    summary: "Holdings as glazed blocks: height is weight and color is today's move. Hover a block for its numbers.",
    height: 400, demo: () => <div className="h-full w-full"><PortfolioBars /></div>,
    code: `<PortfolioBars data={[{ symbol: "AAPL", weight: 0.22, change: 0.034 }]} />`,
  },
];

export const GROUPS: { name: Group; blurb: string }[] = [
  { name: "Effects", blurb: "Light, depth and motion that follow the pointer." },
  { name: "Editorial blocks", blurb: "Blog and article layouts for a product's journal." },
  { name: "Finance", blurb: "Parts abstracted from the Money New site." },
  { name: "Money New app", blurb: "The board model and widgets of the Money New app." },
  { name: "3D assets", blurb: "Three.js scenes that load on demand." },
];
