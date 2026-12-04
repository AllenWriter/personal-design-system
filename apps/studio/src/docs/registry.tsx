import { Button } from "@astrafoundry/design";
import {
  AnchorPills, ArticleRail, Aurora, BentoCard, BentoGrid, Beams, BoardSidebar, CandleChart, Changelog, CoverArt, CtaBand,
  Faq, FeaturedIndex, GlowBorder, JournalPoster, Keyboard, LampHeader, MarketBoard, MarketOverview, Meteors, MovingBorder,
  NewsFeed, ParticleField, PostCard, QuoteMarquee, Sparkline, SplitLogo, SpotlightCard, StatTile, StockCard, TextGenerate,
  TickerStrip, TiltCard, TiltLayer, Watchlist, candles, priceSeries,
} from "@astrafoundry/fx";
import { ArrowRight, NotebookPen, Sparkles } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { content } from "../site/content.js";
import { useLang, type L, type T } from "../site/i18n.js";
import { CardStack, CeramicOrb, CoinStack, GlassOrb, Globe, IridescentKnot, PortfolioBars, VolSurface } from "../site/three-lazy.js";

export type Group = "effects" | "editorial" | "finance" | "app" | "three";
export interface Prop { name: string; type: string; def?: string; desc: L }
export interface DemoCtx { t: T; c: ReturnType<typeof content> }
export interface Entry {
  id: string;
  name: L;
  group: Group;
  /** Where the idea came from. Code here is our own. */
  origin: L;
  summary: L;
  demo: (x: DemoCtx) => ReactNode;
  code: string;
  props?: Prop[];
  /** Preview height in px; "auto" lets the demo size it. */
  height?: number | "auto";
  dark?: boolean;
}

function Anchors() {
  const { t } = useLang();
  const items = [t("Overview", "概览"), t("Features", "功能"), t("Benefits", "价值"), t("Philosophy", "理念")];
  const [v, setV] = useState(1);
  return <AnchorPills items={items} value={items[v]!} onChange={(x) => setV(items.indexOf(x))} />;
}
function Article() {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement>(null);
  return (
    <div ref={root} className="h-[460px] w-full overflow-y-auto rounded-2xl bg-background p-8">
      <ArticleRail scrollRoot={root} title={t("How Money New was built", "Money New 是怎样做出来的")} dek={t("A board of charts and notes, made in six weeks by vibe coding.", "一块由图表和笔记组成的画布，用六周 Vibe Coding 做成。")} byline={t("Mira Chen · 17 min read", "Mira Chen · 17 分钟阅读")} sections={content(lang).article} />
    </div>
  );
}
function Sidebar() {
  const { lang } = useLang();
  const [boards, setBoards] = useState(content(lang).boards);
  const [sel, setSel] = useState("b-tech");
  return (
    <div className="h-[380px] overflow-hidden rounded-2xl border border-border">
      <BoardSidebar boards={boards} selected={sel} onSelect={setSel}
        onCreate={(name) => { const id = `b-${Date.now()}`; setBoards((b) => [...b, { id, name }]); setSel(id); }}
        onDelete={(id) => setBoards((b) => b.filter((x) => x.id !== id))} />
    </div>
  );
}

export const ENTRIES: Entry[] = [
  // ——— Effects ———
  {
    id: "tilt-card", name: ["Tilt card", "3D 倾斜卡片"], group: "effects", origin: ["After Aceternity · 3D Card Effect", "参考 Aceternity · 3D Card Effect"],
    summary: ["A card that tilts toward the pointer in real 3D, with a moving glare. Wrap any part in TiltLayer and it lifts off the face on hover.", "卡片在真实 3D 空间里朝指针倾斜，并带有跟随的高光。用 TiltLayer 包裹任意部分，悬停时它会从卡面上浮起。"],
    demo: ({ t }) => (
      <TiltCard className="w-80 p-6">
        <TiltLayer depth={30}><div className="text-sm text-muted-foreground">{t("NVDA · Thesis", "NVDA · 投资逻辑")}</div></TiltLayer>
        <TiltLayer depth={60}><h4 className="mt-1 font-display text-2xl font-medium">{t("Compute is the new oil", "算力是新的石油")}</h4></TiltLayer>
        <TiltLayer depth={90} className="mt-4 overflow-hidden rounded-2xl border border-border"><div className="aspect-[16/10]"><CoverArt seed="nvda-thesis" kind="sun" /></div></TiltLayer>
        <TiltLayer depth={45} className="mt-4 flex items-center justify-between text-sm"><span>{t("Rewrite 3 of 3", "第 3 次改写")}</span><span className="text-fx-up">+8.1%</span></TiltLayer>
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
      { name: "max", type: "number", def: "12", desc: ["Largest tilt in degrees.", "最大倾斜角度（度）。"] },
      { name: "perspective", type: "number", def: "900", desc: ["CSS perspective in px; lower is more dramatic.", "CSS 透视距离（px），越小越夸张。"] },
      { name: "TiltLayer.depth", type: "number", def: "40", desc: ["How far a layer lifts toward the viewer on hover, in px.", "悬停时该层向观者浮起的距离（px）。"] },
      { name: "TiltLayer.rotate", type: "number", def: "0", desc: ["Extra turn on hover, in degrees.", "悬停时额外旋转的角度。"] },
    ],
  },
  {
    id: "spotlight-card", name: ["Spotlight card", "聚光卡片"], group: "effects", origin: ["After Aceternity · Card Spotlight", "参考 Aceternity · Card Spotlight"],
    summary: ["The pointer carries a pool of light across the face and a brighter one along the edge. Writes CSS variables; nothing re-renders.", "指针在卡面上投下一片柔光，在边缘留下更亮的一道。只写 CSS 变量，不触发重渲染。"],
    demo: ({ t }) => (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        <SpotlightCard><NotebookPen className="size-5 text-muted-foreground" /><h4 className="mt-6 font-display text-xl">{t("Record. Review. Refine.", "记录、复盘、修正")}</h4><p className="mt-1 text-sm text-muted-foreground">{t("Every note keeps each rewrite of your thesis.", "每条笔记都保留你每一次改写。")}</p></SpotlightCard>
        <SpotlightCard color="var(--fx-sky)"><Sparkles className="size-5 text-muted-foreground" /><h4 className="mt-6 font-display text-xl">{t("Data-driven decisions", "数据驱动决策")}</h4><p className="mt-1 text-sm text-muted-foreground">{t("Let the chart argue with your mood.", "让图表和情绪辩论。")}</p></SpotlightCard>
      </div>
    ),
    code: `<SpotlightCard radius={320} color="var(--fx-sky)">
  <h4>Data-driven decisions</h4>
</SpotlightCard>`,
    props: [
      { name: "radius", type: "number", def: "320", desc: ["Radius of the light in px.", "光斑半径（px）。"] },
      { name: "color", type: "string", def: "var(--fx-sun)", desc: ["Any CSS color.", "任意 CSS 颜色。"] },
    ],
  },
  {
    id: "glow-border", name: ["Glow border", "发光边框"], group: "effects", origin: ["After Aceternity · Glowing Effect", "参考 Aceternity · Glowing Effect"],
    summary: ["The edge nearest the pointer lights up. A conic gradient turns to face the pointer, eased, and is masked to the border ring.", "离指针最近的边缘会亮起。锥形渐变缓动地转向指针，并被遮罩到边框环上。"],
    demo: ({ t }) => (
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
        {[t("Feeds", "资讯订阅"), t("Video reviews", "视频复盘"), t("AI analysis", "AI 分析")].map((x, i) => (
          <GlowBorder key={x} className="p-5"><div className="font-mono text-xs text-muted-foreground">Pro · 0{i + 1}</div><div className="mt-8 font-display text-lg">{x}</div></GlowBorder>
        ))}
      </div>
    ),
    code: `<GlowBorder spread={60} proximity={80} className="p-5">
  Video reviews
</GlowBorder>`,
    props: [
      { name: "spread", type: "number", def: "60", desc: ["Width of the lit arc in degrees.", "亮起弧段的角度宽度。"] },
      { name: "proximity", type: "number", def: "80", desc: ["How far outside the card the pointer still lights it, in px.", "指针在卡片外多远仍能点亮它（px）。"] },
      { name: "borderWidth", type: "number", def: "1.5", desc: ["Ring width in px.", "边框环宽度（px）。"] },
    ],
  },
  {
    id: "aurora", name: ["Aurora", "极光背景"], group: "effects", origin: ["After Aceternity · Aurora Background", "参考 Aceternity · Aurora Background"],
    summary: ["Slow bands of light behind a section, in the theme's green, red and blue. CSS only; it stops for reduced motion.", "区块背后缓慢流动的光带，使用主题的绿、红、蓝。纯 CSS，开启减少动态效果时会停止。"],
    height: 360,
    demo: ({ t }) => (
      <Aurora className="grid h-full w-full place-items-center rounded-2xl">
        <div className="text-center"><div className="font-display text-5xl font-medium tracking-tight">{t("See. Think. Trade.", "看见、思考、交易")}</div><p className="mt-2 text-muted-foreground">{t("Light that moves, slowly.", "缓慢流动的光。")}</p></div>
      </Aurora>
    ),
    code: `<Aurora className="min-h-[60vh]">
  <h1>See. Think. Trade.</h1>
</Aurora>`,
  },
  {
    id: "beams", name: ["Beams", "光束"], group: "effects", origin: ["After Aceternity · Background Beams", "参考 Aceternity · Background Beams"],
    summary: ["Light runs along a fan of curves. SVG paths with a normalised dash, so the speed is the same on every curve.", "光沿着一组扇形曲线奔跑。SVG 路径使用归一化虚线，所以每条曲线上的速度一致。"],
    height: 320, dark: true,
    demo: ({ t }) => (
      <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-2xl bg-background">
        <Beams />
        <div className="relative text-center font-display text-4xl font-medium tracking-tight">{t("Signals, not noise", "要信号，不要噪音")}</div>
      </div>
    ),
    code: `<section className="relative overflow-hidden">
  <Beams count={14} />
  <h2>Signals, not noise</h2>
</section>`,
    props: [
      { name: "count", type: "number", def: "14", desc: ["Number of beams.", "光束数量。"] },
      { name: "seed", type: "number", def: "7", desc: ["Changes the timing of the light.", "改变光的节奏。"] },
    ],
  },
  {
    id: "moving-border", name: ["Moving border", "流光边框按钮"], group: "effects", origin: ["After Aceternity · Moving Border", "参考 Aceternity · Moving Border"],
    summary: ["A pill whose edge carries a running spark. Use it once per page, for the action that matters.", "边缘有一道光在奔跑的胶囊按钮。每页只用一次，留给最重要的操作。"],
    demo: ({ t }) => (
      <div className="flex flex-wrap items-center gap-3">
        <MovingBorder>{t("Start free trial", "开始免费试用")} <ArrowRight className="size-4" /></MovingBorder>
        <Button variant="secondary">{t("Read the docs", "阅读文档")}</Button>
      </div>
    ),
    code: `<MovingBorder duration={3}>
  Start free trial
</MovingBorder>`,
    props: [{ name: "duration", type: "number", def: "3", desc: ["Seconds for one lap of light.", "光跑完一圈的秒数。"] }],
  },
  {
    id: "text-generate", name: ["Text generate", "逐词浮现"], group: "effects", origin: ["After Aceternity · Text Generate Effect", "参考 Aceternity · Text Generate Effect"],
    summary: ["Words arrive one after another out of a blur. Pure CSS, so the text is readable from the first frame. Highlight words by name.", "文字从模糊中逐个浮现。纯 CSS 实现，第一帧就能读到文字。可以按词高亮。"],
    demo: ({ t }) => <TextGenerate as="h3" className="max-w-xl text-center font-display text-4xl font-medium leading-tight tracking-tight" text={t("Turn data into insight, and insight into better reasons.", "把数据变成洞察，再把洞察变成更好的理由。")} highlight={[t("insight", "洞察")]} />,
    code: `<TextGenerate
  as="h1"
  text="Turn data into insight, and insight into better reasons."
  highlight={["insight"]}
/>`,
    props: [
      { name: "text", type: "string", desc: ["The text. Latin arrives word by word, CJK character by character.", "文字。英文逐词浮现，中文逐字浮现，高亮词保持整体。"] },
      { name: "stagger", type: "number", def: "0.07", desc: ["Seconds between words.", "词与词之间的间隔秒数。"] },
      { name: "highlight", type: "string[]", def: "[]", desc: ["Words drawn in the accent ink.", "用强调色绘制的词。"] },
      { name: "as", type: '"h1" | "h2" | "h3" | "p"', def: '"p"', desc: ["The element.", "渲染的元素。"] },
    ],
  },
  {
    id: "lamp", name: ["Lamp header", "灯光标题"], group: "effects", origin: ["After Aceternity · Lamp Section Header", "参考 Aceternity · Lamp Section Header"],
    summary: ["Two cones of light meet over a title on a dark band. The lamp opens as the section scrolls in.", "两道光锥在深色横幅的标题上方交汇。区块滚入视野时灯光展开。"],
    height: "auto",
    demo: ({ t }) => (
      <LampHeader className="w-full rounded-2xl">
        <h3 className="font-display text-4xl font-medium tracking-tight">{t("Options, drawn.", "画出来的期权。")}</h3>
        <p className="mt-2 text-muted-foreground">{t("Drag the strike. Watch theta sag.", "拖动行权价，看 theta 慢慢下垂。")}</p>
      </LampHeader>
    ),
    code: `<LampHeader>
  <h2>Options, drawn.</h2>
</LampHeader>`,
  },
  {
    id: "meteors", name: ["Meteors", "流星"], group: "effects", origin: ["After Aceternity · Meteors", "参考 Aceternity · Meteors"],
    summary: ["Streaks fall across a dark card now and then. Place inside any relative, overflow-hidden parent.", "流星不时划过深色卡片。放进任意 relative 且 overflow-hidden 的容器即可。"],
    height: 300, dark: true,
    demo: ({ t }) => (
      <div className="relative h-56 w-80 overflow-hidden rounded-tile border border-border bg-card p-6">
        <Meteors count={18} />
        <div className="relative"><div className="font-mono text-xs text-muted-foreground">{t("After hours", "盘后")}</div><div className="mt-24 font-display text-2xl">{t("Markets closed. Ideas open.", "市场休市，思考不休。")}</div></div>
      </div>
    ),
    code: `<div className="relative overflow-hidden">
  <Meteors count={18} />
</div>`,
  },
  {
    id: "particle-field", name: ["Particle field", "粒子场"], group: "effects", origin: ["Original · HTML canvas 2D", "原创 · HTML Canvas 2D"],
    summary: ["A field of dots drawn on an HTML canvas. They drift home and scatter from the pointer. Sized from layout, so it stays sharp inside a zoomed design canvas.", "用 HTML Canvas 绘制的点阵。点会漂回原位，并被指针推开。尺寸取自布局，所以在缩放的设计画布里依然清晰。"],
    height: 300,
    demo: () => <div className="h-full w-full overflow-hidden rounded-2xl"><ParticleField /></div>,
    code: `<div className="h-72">
  <ParticleField density={9} reach={90} />
</div>`,
    props: [
      { name: "density", type: "number", def: "9", desc: ["Dots per 10,000 square px.", "每一万平方像素的点数。"] },
      { name: "reach", type: "number", def: "90", desc: ["Radius the pointer pushes, in px.", "指针推开的半径（px）。"] },
      { name: "color", type: "string", desc: ["Dot color; defaults to the text color.", "点的颜色，默认为文字颜色。"] },
    ],
  },
  {
    id: "bento", name: ["Bento grid", "便当格布局"], group: "effects", origin: ["After Aceternity · Bento Grid; layout from Money New", "参考 Aceternity · Bento Grid；布局源自 Money New"],
    summary: ["A dense grid of feature cards. Each card takes a visual (an illustration, a live part, a 3D scene), a title and a line.", "紧凑的功能卡片网格。每张卡片包含一个视觉（插画、实时组件或 3D 场景）、标题和一句说明。"],
    height: "auto",
    demo: ({ t }) => (
      <BentoGrid className="w-full">
        <BentoCard className="md:col-span-2" title={t("Data-driven decisions", "数据驱动决策")} description={t("Let the chart guide the judgment, not the mood.", "让图表引导判断，而不是情绪。")} visual={<div className="grid h-full place-items-center p-4"><Keyboard className="w-full max-w-md" /></div>} />
        <BentoCard title={t("Record. Review. Refine.", "记录、复盘、修正")} description={t("Each rewrite of a thesis is kept.", "每一次改写都被保留。")} visual={<CoverArt seed="refine" kind="grid" />} />
        <BentoCard title={t("Delayed by design", "刻意的延迟")} description={t("Fifteen minutes late, made for review.", "晚十五分钟，为复盘而生。")} visual={<div className="grid h-full place-items-center"><Sparkline data={priceSeries("SPY", 40)} width={220} height={70} /></div>} />
        <BentoCard className="md:col-span-2" title={t("Scale with Pro", "升级 Pro")} description={t("Feeds, video reviews and AI analysis.", "资讯订阅、视频复盘和 AI 分析。")} visual={<CoverArt seed="pro-plan" kind="stripes" />} />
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
    id: "quote-marquee", name: ["Quote marquee", "无限滚动引言"], group: "effects", origin: ["After Aceternity · Infinite Moving Cards", "参考 Aceternity · Infinite Moving Cards"],
    summary: ["Quote cards on an endless belt that pauses on hover. The second copy of the row is hidden from screen readers.", "引言卡片在无尽的传送带上滚动，悬停时暂停。第二份副本对读屏软件隐藏。"],
    height: "auto",
    demo: ({ c }) => <div className="w-full space-y-2"><QuoteMarquee items={c.quotes} /><QuoteMarquee items={c.quotes} reverse duration={48} /></div>,
    code: `<QuoteMarquee items={quotes} duration={40} />
<QuoteMarquee items={quotes} reverse />`,
  },

  // ——— Editorial ———
  {
    id: "article-rail", name: ["Article with progress rail", "带进度目录的文章"], group: "editorial", origin: ["After React Bits Pro · blog-13", "参考 React Bits Pro · blog-13"],
    summary: ["A long article beside a sticky contents rail. Each entry fills as its section is read and the one in view is lit. Scroll inside the preview.", "长文章旁边是吸附的目录栏。读到哪一节，对应条目就填满进度，当前所在的一节会高亮。可以在预览里滚动试试。"],
    height: "auto", demo: () => <Article />,
    code: `<ArticleRail
  title="How Money New was built"
  byline="Mira Chen · 17 min read"
  sections={[{ id: "board", title: "A board, not a feed", body: ["…"] }]}
/>`,
    props: [
      { name: "sections", type: "ArticleSection[]", desc: ["id, title and paragraphs of each section.", "每一节的 id、标题和段落。"] },
      { name: "scrollRoot", type: "RefObject<HTMLElement>", def: "window", desc: ["The element that scrolls.", "负责滚动的元素。"] },
    ],
  },
  {
    id: "featured-index", name: ["Featured index", "精选与文章索引"], group: "editorial", origin: ["After React Bits Pro · blog-12", "参考 React Bits Pro · blog-12"],
    summary: ["A featured story above an index of every post, filtered by topic. Rows animate in and out as the filter changes.", "精选文章在上，下方是可按主题筛选的全部文章。切换筛选时行会动画进出。"],
    height: "auto", demo: ({ c, t }) => <div className="w-full rounded-2xl bg-background p-6"><FeaturedIndex posts={c.posts} title={t("Journal", "期刊")} /></div>,
    code: `<FeaturedIndex posts={posts} title="Journal" />`,
  },
  {
    id: "post-card", name: ["Post card & cover art", "文章卡片与生成封面"], group: "editorial", origin: ["After React Bits Pro · blog-1", "参考 React Bits Pro · blog-1"],
    summary: ["Covers are generated from the post's slug: no image files, so they never break and always belong together.", "封面由文章 slug 生成：没有图片文件，所以永远不会失效，风格也始终统一。"],
    height: "auto",
    demo: ({ c }) => <div className="grid w-full gap-6 sm:grid-cols-3">{c.posts.slice(1, 4).map((p) => <PostCard key={p.slug} post={p} />)}</div>,
    code: `<PostCard post={post} />
<CoverArt seed="my-post-slug" kind="orbits" />`,
    props: [
      { name: "CoverArt.seed", type: "string", desc: ["Same seed, same picture.", "相同的种子，相同的画面。"] },
      { name: "CoverArt.kind", type: '"orbits" | "stripes" | "grid" | "sun"', desc: ["Picked from the seed when left out.", "不传时由种子决定。"] },
    ],
  },
  {
    id: "changelog", name: ["Changelog", "更新日志"], group: "editorial", origin: ["After React Bits Pro · blog-8", "参考 React Bits Pro · blog-8"],
    summary: ["Releases on a timeline, narrowed live by a search box and by kind.", "时间线上的版本记录，可以用搜索框和类型实时筛选。"],
    height: "auto", demo: ({ c }) => <div className="w-full max-w-xl"><Changelog releases={c.releases} /></div>,
    code: `<Changelog releases={releases} />`,
  },
  {
    id: "journal-poster", name: ["Journal poster", "期刊海报"], group: "editorial", origin: ["After React Bits Pro · blog-9", "参考 React Bits Pro · blog-9"],
    summary: ["A journal teaser set like a printed poster: issue number, a huge title, the contents and one picture.", "像印刷海报一样排版的期刊预告：期号、巨大的标题、目录和一张图。"],
    height: "auto",
    demo: ({ t }) => <JournalPoster className="w-full" issue="07" title={t("The Quiet Quarter", "安静的季度")} lines={[t("Reading a 13F in a weekend", "一个周末读懂 13F"), t("Theta, drawn", "画出来的 Theta"), t("Why late data is fine", "为什么延迟数据没关系")]} />,
    code: `<JournalPoster issue="07" title="The Quiet Quarter" lines={contents} />`,
  },

  // ——— Finance ———
  {
    id: "ticker", name: ["Ticker strip", "行情滚动条"], group: "finance", origin: ["From Money New · hero ticker", "源自 Money New · 首屏行情条"],
    summary: ["Each symbol with its price, change and a small line, on a belt that pauses on hover.", "每个代码带价格、涨跌和一条小走势线，在传送带上滚动，悬停暂停。"],
    height: "auto", demo: () => <TickerStrip className="w-full" symbols={["AAPL", "TSLA", "NVDA", "MSFT", "GOOGL", "AMZN", "META", "BRK.B"]} />,
    code: `<TickerStrip symbols={["AAPL", "TSLA", "NVDA"]} />`,
    props: [
      { name: "symbols", type: "(string | TickerItem)[]", desc: ["Symbols, or symbol with price and change.", "代码，或带价格与涨跌的对象。"] },
      { name: "duration", type: "number", def: "36", desc: ["Seconds per pass; 0 keeps it still.", "滚动一轮的秒数；0 表示静止。"] },
    ],
  },
  {
    id: "stat-tile", name: ["Stat tile & sparkline", "指标卡与迷你走势"], group: "finance", origin: ["From Money New · dashboard", "源自 Money New · 仪表盘"],
    summary: ["A label, a large value, its latest change and the line that got it there. Up is green and down is red in both themes.", "标签、大号数值、最新涨跌和它一路走来的曲线。两种主题下都是涨绿跌红。"],
    height: "auto",
    demo: ({ t }) => (
      <div className="grid w-full gap-3 sm:grid-cols-3">
        <StatTile label={t("Portfolio", "持仓市值")} value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} footnote={t("15 min delayed", "延迟 15 分钟")} />
        <StatTile label={t("Day P&L", "当日盈亏")} value="+$862" change={0.0121} series={priceSeries("pl", 40)} />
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
    id: "candle-chart", name: ["Candle chart", "K 线图"], group: "finance", origin: ["From Money New · stock board", "源自 Money New · 股票画布"],
    summary: ["Candles with a moving average and a crosshair readout of open, high, low and close.", "带均线的 K 线图，十字光标读出开、高、低、收。"],
    height: "auto", demo: () => <div className="w-full rounded-2xl border border-border bg-card p-3"><CandleChart data={candles("NVDA", 48)} /></div>,
    code: `<CandleChart data={candles("NVDA", 48)} average={7} />`,
  },
  {
    id: "keyboard", name: ["Keyboard", "键盘插画"], group: "finance", origin: ["From Money New · bento keyboard", "源自 Money New · 便当格键盘"],
    summary: ["Raised keycaps that press themselves to spell a word. Decoration: hidden from screen readers.", "凸起的键帽会自己按下，拼出一个词。纯装饰，对读屏软件隐藏。"],
    demo: () => <Keyboard className="w-full max-w-lg" typing="BUY NVDA" />,
    code: `<Keyboard typing="BUY NVDA" />`,
  },
  {
    id: "split-logo", name: ["Split logo", "拼合 Logo"], group: "finance", origin: ["From Money New · logo-split strip", "源自 Money New · Logo 拼合条"],
    summary: ["A wordmark that flies in from scattered parts and settles when it scrolls into view.", "滚入视野时，字标从散落的部件飞入并归位。"],
    demo: () => <SplitLogo word="MONEYNEW" className="text-5xl" />,
    code: `<SplitLogo word="MONEYNEW" />`,
  },
  {
    id: "anchor-pills", name: ["Anchor pills", "锚点胶囊"], group: "finance", origin: ["From Money New · section strip", "源自 Money New · 分区导航"],
    summary: ["The in-page section switcher. The lit pill slides to the choice; it is a real tab list.", "页内分区切换器。高亮胶囊会滑到所选项，语义上是真正的标签列表。"],
    demo: () => <Anchors />,
    code: `<AnchorPills items={["Overview", "Features"]} value={v} onChange={setV} />`,
  },
  {
    id: "faq", name: ["FAQ", "常见问题"], group: "finance", origin: ["From Money New · FAQ", "源自 Money New · FAQ"],
    summary: ["Questions that open one at a time.", "一次只展开一个的问答列表。"],
    height: "auto", demo: ({ c }) => <Faq className="w-full max-w-xl" items={c.faq} />,
    code: `<Faq items={[{ q: "Is it free?", a: "During the beta, yes." }]} />`,
  },
  {
    id: "cta-band", name: ["CTA band", "行动号召横幅"], group: "finance", origin: ["From Money New · closing CTA", "源自 Money New · 结尾 CTA"],
    summary: ["A headline, one line of why and one action, over running beams.", "一个标题、一句理由、一个操作，背景是奔跑的光束。"],
    height: "auto",
    demo: ({ t }) => <CtaBand className="w-full" title={t("Start your investment journey", "开启你的投资之旅")} body={t("Visualise markets, record insights and build better reasons.", "看见市场，记录洞察，建立更好的理由。")} action={<MovingBorder>{t("Free trial", "免费试用")}</MovingBorder>} />,
    code: `<CtaBand
  title="Start your investment journey"
  action={<MovingBorder>Free trial</MovingBorder>}
/>`,
  },

  // ——— Money New app ———
  {
    id: "market-board", name: ["Market board", "行情画布"], group: "app", origin: ["From the Money New app · CanvasConfig", "源自 Money New 应用 · CanvasConfig"],
    summary: ["Renders a saved Money New board as is: a 12-column grid where each widget sits at its x, y, w, h, with the app's own config field names. Change the config and the board follows.", "原样渲染一块已保存的 Money New 画布：12 列网格，每个组件按 x、y、w、h 摆放，配置字段与应用一致。改配置，画布随之变化。"],
    height: "auto", demo: ({ c }) => <div className="w-full rounded-2xl bg-background p-4"><MarketBoard config={c.board} rowHeight={76} /></div>,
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
      { name: "config", type: "BoardConfig", desc: ["metadata, layout (grid_columns, gap) and components.", "metadata、layout（grid_columns、gap）和 components。"] },
      { name: "rowHeight", type: "number", def: "84", desc: ["Height of one grid row in px.", "每一行网格的高度（px）。"] },
      { name: "components[].type", type: '"stock_card" | "stock_chart" | "market_overview" | "watchlist" | "news_feed" | "text_widget"', desc: ["The widget.", "组件类型。"] },
    ],
  },
  {
    id: "stock-card", name: ["Stock card", "股票卡片"], group: "app", origin: ["From the Money New app · stock_card widget", "源自 Money New 应用 · stock_card 组件"],
    summary: ["One symbol, compact (price and change) or detailed (with its line and a 1D / 1W / 1M / 1Y switch).", "单个股票，紧凑模式（价格与涨跌）或详细模式（带走势线和 1D / 1W / 1M / 1Y 切换）。"],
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
    id: "market-overview", name: ["Market overview", "市场概览"], group: "app", origin: ["From the Money New app · market_overview widget", "源自 Money New 应用 · market_overview 组件"],
    summary: ["The indices across the top of a board, each with its line and change.", "画布顶部的指数条，每个都带走势线和涨跌。"],
    demo: () => <MarketOverview className="w-full" config={{ indices: ["SPY", "QQQ", "DIA", "IWM"] }} />,
    code: `<MarketOverview config={{ indices: ["SPY", "QQQ", "DIA"] }} />`,
  },
  {
    id: "watchlist", name: ["Watchlist & news", "自选股与新闻"], group: "app", origin: ["From the Money New app · watchlist and news_feed widgets", "源自 Money New 应用 · watchlist 与 news_feed 组件"],
    summary: ["A watchlist that sorts by symbol or by change, beside a feed of headlines. Headlines here are samples.", "可按代码或涨跌排序的自选股，旁边是新闻流。这里的标题都是示例。"],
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
    id: "board-sidebar", name: ["Board sidebar", "画布侧边栏"], group: "app", origin: ["From the Money New app · Sidebar", "源自 Money New 应用 · Sidebar"],
    summary: ["The list of a user's boards: a dashed New board row, an icon per board chosen from its id with DJB2 so it never changes, delete on hover (never the last one) and a collapse to icons. Try adding one.", "用户的画布列表：虚线的新建画布按钮；每块画布的图标由其 id 经 DJB2 哈希选出，永不改变；悬停可删除（最后一块不能删）；可收起为图标栏。试着新建一块。"],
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
    id: "globe", name: ["Market globe", "市场地球"], group: "three", origin: ["After Aceternity · GitHub Globe; Three.js", "参考 Aceternity · GitHub Globe；Three.js"],
    summary: ["A dotted Earth: continents drawn from Natural Earth land data, eleven exchanges pulsing and trades arcing between them. Blue on white by day, light blue on navy by night.", "点阵地球：大陆轮廓来自 Natural Earth 陆地数据，十一个交易所在脉动，交易以弧线在它们之间飞行。白天是白底蓝点，夜间是深蓝底浅蓝点。"],
    height: 420, demo: () => <div className="h-full w-full"><Globe /></div>,
    code: `import { Globe } from "@astrafoundry/fx/three";

<div className="h-[420px]">
  <Globe speed={0.08} />
</div>`,
    props: [
      { name: "speed", type: "number", def: "0.08", desc: ["Turns per second, in radians.", "每秒旋转的弧度。"] },
      { name: "dots", type: "number", def: "26000", desc: ["Lattice points tried over the sphere; about 29% land on a continent and are drawn.", "在球面上取样的点数，约 29% 落在陆地上并被绘制。"] },
      { name: "tone", type: '"dark" | "light"', desc: ["Colors for a dark or light page. Leave out to follow the nearest .dark.", "按深色或浅色页面配色。不传则跟随最近的 .dark。"] },
    ],
  },
  {
    id: "ceramic-orb", name: ["Ceramic orb", "陶瓷流体球"], group: "three", origin: ["Original · after oyn's Ceramic material", "原创 · 参考 oyn 的 Ceramic 材质"],
    summary: ["A glazed blob that breathes: clearcoat over a deep blue body, lit by studio panels built in the scene (no HDR files to fetch).", "会呼吸的釉面流体：深蓝色主体上覆一层清漆，由场景内搭建的影棚灯板照亮（无需下载 HDR）。"],
    height: 380, demo: () => <div className="h-full w-full"><CeramicOrb /></div>,
    code: `<CeramicOrb color="#1d4ed8" distort={0.38} />`,
    props: [
      { name: "color", type: "string", def: "palette accent", desc: ["Glaze color; leave out to follow the palette.", "釉色，不传则跟随主题色。"] },
      { name: "distort", type: "number", def: "0.38", desc: ["0 is a sphere; 0.6 is liquid.", "0 为正球，0.6 接近液体。"] },
    ],
  },
  {
    id: "coin-stack", name: ["Coin stack", "金币堆"], group: "three", origin: ["Original · Money New's mark of a gain", "原创 · Money New 的收益象征"],
    summary: ["A stack of gold coins with one spinning above it. Physical metal under the studio light.", "一叠金币，上方还有一枚在旋转。影棚光下的物理金属材质。"],
    height: 380, demo: () => <div className="h-full w-full"><CoinStack /></div>,
    code: `<CoinStack count={6} />`,
  },
  {
    id: "portfolio-bars", name: ["Portfolio blocks", "3D 持仓柱"], group: "three", origin: ["Original · from Money New's templates", "原创 · 源自 Money New 的模板"],
    summary: ["Holdings as glazed blocks: height is weight and color is today's move. Hover a block for its numbers.", "以釉面方块展示持仓：高度是权重，颜色是今日涨跌。悬停查看数字。"],
    height: 400, demo: () => <div className="h-full w-full"><PortfolioBars /></div>,
    code: `<PortfolioBars data={[{ symbol: "AAPL", weight: 0.22, change: 0.034 }]} />`,
  },
  {
    id: "glass-orb", name: ["Glass orb", "玻璃折射"], group: "three", origin: ["Three.js · drei MeshTransmissionMaterial", "Three.js · drei MeshTransmissionMaterial"],
    summary: ["Refracting glass with chromatic aberration over a turning ring of the accent, green and red. Leans toward the pointer.", "带色散的折射玻璃，背后是强调色、绿、红组成的旋转光环，会朝指针方向倾斜。"],
    height: 420, demo: () => <div className="h-full w-full"><GlassOrb /></div>,
    code: `import { GlassOrb } from "@astrafoundry/fx/three";

<GlassOrb shape="knot" />`,
    props: [{ name: "shape", type: '"knot" | "sphere" | "torus"', def: '"knot"', desc: ["The glass body.", "玻璃的形状。"] }],
  },
  {
    id: "iridescent-knot", name: ["Iridescent knot", "虹彩扭结"], group: "three", origin: ["Three.js · MeshPhysicalMaterial", "Three.js · MeshPhysicalMaterial"],
    summary: ["Metal under a thin film whose color turns with the view angle, tinted by the palette's accent.", "金属覆一层薄膜，颜色随视角流转，底色取主题强调色。"],
    height: 380, demo: () => <div className="h-full w-full"><IridescentKnot /></div>,
    code: `<IridescentKnot p={2} q={3} />`,
    props: [
      { name: "p", type: "number", def: "2", desc: ["Times the knot winds around its axis.", "绕轴缠绕的次数。"] },
      { name: "q", type: "number", def: "3", desc: ["Times it winds through its hole.", "穿过中心孔的次数。"] },
    ],
  },
  {
    id: "card-stack", name: ["Quote card stack", "行情卡片堆"], group: "three", origin: ["Three.js · CanvasTexture + RoundedBox", "Three.js · CanvasTexture + RoundedBox"],
    summary: ["Clearcoat cards whose faces are drawn live with a price line in the accent. Hover to fan them out.", "清漆质感的卡片，卡面实时绘制价格曲线，颜色跟随强调色。悬停展开。"],
    height: 360, demo: () => <div className="h-full w-full"><CardStack /></div>,
    code: `<CardStack symbols={["NVDA", "AAPL", "TSLA", "MSFT"]} />`,
    props: [{ name: "symbols", type: "string[]", def: "4 symbols", desc: ["One card per symbol, front to back.", "每个代码一张卡，从前到后。"] }],
  },
  {
    id: "vol-surface", name: ["Volatility surface", "波动率曲面"], group: "three", origin: ["Three.js · vertex colors", "Three.js · 顶点着色"],
    summary: ["Implied volatility by strike and expiry: the smile, the downside skew and how both flatten with time.", "按行权价和到期日展开的隐含波动率：微笑、下行偏斜，以及二者如何随时间变平。"],
    height: 400, demo: () => <div className="h-full w-full"><VolSurface /></div>,
    code: `<VolSurface live />`,
    props: [{ name: "live", type: "boolean", def: "true", desc: ["Let the surface breathe.", "让曲面缓慢起伏。"] }],
  },
];

export const GROUPS: { id: Group; name: L; blurb: L }[] = [
  { id: "effects", name: ["Effects", "效果"], blurb: ["Light, depth and motion that follow the pointer.", "跟随指针的光、深度与动效。"] },
  { id: "editorial", name: ["Editorial blocks", "编辑区块"], blurb: ["Blog and article layouts for a product's journal.", "为产品期刊准备的博客与文章版式。"] },
  { id: "finance", name: ["Finance", "金融组件"], blurb: ["Parts abstracted from the Money New site.", "从 Money New 官网抽象出的组件。"] },
  { id: "app", name: ["Money New app", "Money New 应用"], blurb: ["The board model and widgets of the Money New app.", "Money New 应用的画布模型与组件。"] },
  { id: "three", name: ["3D assets", "3D 资产"], blurb: ["Three.js scenes that load on demand.", "按需加载的 Three.js 场景。"] },
];
