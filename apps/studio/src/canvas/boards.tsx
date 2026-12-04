import { Button } from "@astrafoundry/design";
import {
  AnchorPills, ArticleRail, Aurora, BentoCard, BentoGrid, Beams, CandleChart, Changelog, CoverArt, CtaBand, Delta, Faq,
  FeaturedIndex, GlowBorder, JournalPoster, Keyboard, LampHeader, Meteors, MovingBorder, ParticleField, QuoteMarquee,
  Sparkline, SplitLogo, MarketBoard, BoardSidebar, SpotlightCard, StatTile, TextGenerate, TickerStrip, TiltCard, TiltLayer, candles, priceSeries,
} from "@astrafoundry/fx";
import { ArrowRight, Bell, BookOpen, ChartCandlestick, Home, LayoutGrid, NotebookPen, Search, Settings, Sparkles, Wallet } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { content } from "../site/content.js";
import { useLang, type T } from "../site/i18n.js";
import { CardStack, CeramicOrb, CoinStack, GlassOrb, Globe, IridescentKnot, PortfolioBars, VolSurface } from "../site/three-lazy.js";
import type { Board } from "./engine.js";

const SYMBOLS = ["AAPL", "TSLA", "NVDA", "MSFT", "GOOGL", "AMZN", "META", "BRK.B"];

function MnLogo() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap font-display text-xl">
      <span className="grid size-7 place-items-center rounded-lg bg-foreground text-sm font-semibold text-background">M</span>
      Money New
      <span className="rounded-full bg-fx-sun px-2 py-0.5 font-sans text-[11px] font-medium text-[var(--fx-on-sun)]">Beta</span>
    </span>
  );
}

function Window({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl border border-border bg-card shadow-4 ${className}`}>
      <div className="flex h-9 items-center gap-1.5 border-b border-border px-4">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}
        <span className="ml-3 font-mono text-[11px] text-muted-foreground">cloud.moneynew.net/board</span>
      </div>
      {children}
    </div>
  );
}

function Landing() {
  const { t, lang } = useLang();
  const c = content(lang);
  const [pill, setPill] = useState(1);
  const pills = [t("Overview", "概览"), t("Features", "功能"), t("Benefits", "优势"), t("Philosophy", "理念")];
  return (
    <div className="bg-background">
      <nav className="flex h-16 items-center justify-between border-b border-border px-10">
        <MnLogo />
        <div className="flex items-center gap-7 text-sm text-muted-foreground">{[t("Docs", "文档"), t("Templates", "模板"), t("Blog", "博客"), t("Changelog", "更新日志")].map((l) => <span key={l} className="hover:text-foreground">{l}</span>)}</div>
        <div className="flex items-center gap-2"><span className="rounded-full border border-border px-2.5 py-1 font-mono text-xs">{lang === "zh" ? "中" : "EN"}</span><Button size="sm">{t("Free trial", "免费试用")}</Button></div>
      </nav>
      <Aurora className="px-10 pb-16 pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur"><span className="size-1.5 rounded-full bg-fx-up" /> {t("In beta · see what changed", "公测中 · 查看更新")}</span>
          <TextGenerate as="h1" className="mt-6 font-display text-[88px] font-medium leading-[0.98] tracking-tight" text={t("See. Think. Smart. Trade.", "看见，思考，聪明交易。")} highlight={[t("Smart", "聪明")]} />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t("Turn data into insight. Money New combines charts, notes and AI tools to help you see the market differently.", "把数据变成洞察。Money New 把图表、笔记和 AI 工具放在一起，帮你换个角度看市场。")}</p>
          <div className="mt-8 flex justify-center gap-3"><MovingBorder>{t("Get started", "开始使用")} <ArrowRight className="size-4" /></MovingBorder><Button variant="secondary" size="lg">{t("Knowledge", "知识库")}</Button></div>
        </div>
        <TickerStrip className="mx-auto mt-12 max-w-5xl" symbols={SYMBOLS} />
        <div className="mx-auto mt-12 max-w-5xl">
          <TiltCard max={5} perspective={1600} className="rounded-[32px] border-0 bg-transparent shadow-none">
            <Window>
              <div className="grid grid-cols-[1.6fr_1fr] gap-3 p-4">
                <div className="rounded-2xl border border-border bg-background p-3">
                  <div className="flex items-baseline justify-between px-1 pb-1"><span className="font-display text-lg">NVDA</span><Delta value={0.081} /></div>
                  <CandleChart data={candles("NVDA", 44)} height={240} />
                </div>
                <div className="grid gap-3">
                  <StatTile label={t("Portfolio", "投资组合")} value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
                  <div className="rounded-3xl border border-border bg-background p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><NotebookPen className="size-3.5" /> {t("Note · rewrite 3", "笔记 · 第 3 次改写")}</div>
                    <p className="mt-2 text-sm leading-relaxed">{t("Data-centre demand still outruns supply. Trim above 30× sales; add on a 20% drawdown.", "数据中心需求仍然大于供给。市销率超过 30 倍时减仓，回撤 20% 时加仓。")}</p>
                  </div>
                </div>
              </div>
            </Window>
          </TiltCard>
        </div>
      </Aurora>
      <div className="flex justify-center py-6"><AnchorPills items={pills} value={pills[pill]!} onChange={(v) => setPill(pills.indexOf(v))} /></div>
      <section className="px-10 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-2xl text-balance font-display text-5xl font-medium leading-[1.05] tracking-tight">{t("Understand markets through data and cognition", "用数据和认知理解市场")}</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t("A financial community that brings stock boards, notes and options learning together. Build your own decision system with data and AI.", "一个把股票看板、笔记和期权学习放在一起的金融社区。用数据和 AI 搭建自己的决策系统。")}</p>
          <BentoGrid className="mt-10 auto-rows-[18rem]">
            <BentoCard className="md:col-span-2" title={t("Data-driven decisions", "数据驱动决策")} description={t("Visual charts show the trend. Let data guide the judgment, not emotion.", "可视化图表呈现趋势，让数据而不是情绪来引导判断。")} visual={<div className="grid h-full place-items-center px-8 pt-6"><Keyboard className="w-full" typing={t("BUY NVDA", "买入 NVDA")} /></div>} />
            <BentoCard title={t("Record. Review. Refine.", "记录，复盘，精进。")} description={t("Document a thesis; keep every rewrite.", "写下投资逻辑，保留每一次改写。")} visual={<CeramicOrb />} />
            <BentoCard title={t("Real-time visualisation", "实时可视化")} description={t("Fifteen minutes late, made for review.", "延迟 15 分钟，专为复盘设计。")} visual={<div className="flex h-full flex-col justify-center gap-2 px-6">{["SPY", "QQQ", "DIA"].map((s) => <div key={s} className="flex items-center justify-between font-mono text-xs"><span>{s}</span><Sparkline data={priceSeries(s, 36)} width={150} height={28} /></div>)}</div>} />
            <GlowBorder className="grid grid-cols-[1fr_1fr] overflow-hidden md:col-span-2">
              <div className="flex flex-col justify-between p-6"><div className="font-mono text-xs text-muted-foreground">Money New Pro</div><div><h3 className="font-display text-2xl font-medium">{t("Scale with Pro", "升级 Pro")}</h3><p className="mt-1 text-sm text-muted-foreground">{t("Feeds, video reviews, AI analysis and option cards. About $6.9–9.9 a month.", "资讯流、视频复盘、AI 分析和期权卡片。每月约 $6.9–9.9。")}</p><Button size="sm" variant="secondary" className="mt-4">{t("Explore", "了解更多")}</Button></div></div>
              <CoinStack />
            </GlowBorder>
          </BentoGrid>
        </div>
      </section>
      <section className="border-y border-border py-14"><SplitLogo word="MONEYNEW" className="text-7xl" /></section>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-10 text-center"><h2 className="font-display text-5xl font-medium tracking-tight">{t("Join the community", "加入社区")}</h2><p className="mt-3 text-muted-foreground">{t("Share insights, learn from others and grow together as investors.", "分享见解，互相学习，作为投资者一起成长。")}</p></div>
        <div className="mt-10 space-y-2"><QuoteMarquee items={c.quotes} /><QuoteMarquee items={[...c.quotes].reverse()} reverse duration={52} /></div>
        <p className="mt-3 text-center text-xs text-muted-foreground">{t("Sample quotes for layout.", "示例引语，仅用于排版。")}</p>
      </section>
      <section className="mx-auto grid max-w-5xl grid-cols-[1fr_1.4fr] gap-10 px-10 py-14">
        <div><h2 className="font-display text-4xl font-medium tracking-tight">{t("Frequently asked", "常见问题")}</h2><p className="mt-3 text-muted-foreground">{t("Common questions about Money New.", "关于 Money New 的常见问题。")}</p></div>
        <Faq items={c.faq} />
      </section>
      <div className="px-10 pb-10"><CtaBand title={t("Start your investment journey", "开启你的投资旅程")} body={t("Visualise markets, record insights and build a better decision system.", "可视化市场，记录洞察，搭建更好的决策系统。")} action={<><MovingBorder>{t("Free trial", "免费试用")}</MovingBorder></>} /></div>
      <footer className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-8 border-t border-border px-10 py-12 text-sm">
        <div><MnLogo /><p className="mt-3 text-muted-foreground">{t("Built in public.", "公开构建。")}</p></div>
        {(lang === "zh" ? [["产品", "文档", "组件", "模板"], ["资源", "隐私", "条款", "使用文档"], ["社区", "Discord", "Twitter"], ["公司", "关于"]] : [["Products", "Docs", "Components", "Templates"], ["Resources", "Privacy", "Terms", "Documentation"], ["Community", "Discord", "Twitter"], ["Company", "About"]]).map(([h, ...ls]) => (
          <div key={h}><div className="font-medium">{h}</div><ul className="mt-3 space-y-2 text-muted-foreground">{ls.map((l) => <li key={l}>{l}</li>)}</ul></div>
        ))}
      </footer>
    </div>
  );
}

function GlobeHero() {
  const { t, lang } = useLang();
  const c = content(lang);
  return (
    <div className="relative grid h-full grid-cols-[1fr_1.1fr] items-center overflow-hidden bg-background px-16">
      <Beams className="opacity-60" />
      <Meteors count={12} />
      <div className="relative">
        <span className="font-mono text-xs text-muted-foreground">{t("Money New · Markets", "Money New · 市场")}</span>
        <h2 className="mt-4 font-display text-7xl font-medium leading-[1] tracking-tight">{t("Eleven exchanges.", "十一家交易所，")}<br /><span className="text-fx-sun">{t("One board.", "一块看板。")}</span></h2>
        <p className="mt-6 max-w-md text-lg text-muted-foreground">{t("New York to Tokyo, on one canvas with your notes beside every chart.", "从纽约到东京，都在同一块画布上，每张图表旁边都有你的笔记。")}</p>
        <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
          {[["11", t("exchanges", "家交易所")], ["4", t("asset classes", "类资产")], [t("15 min", "15 分钟"), t("delay, by design", "有意为之的延迟")]].map(([v, l]) => <div key={l}><div className="font-display text-3xl">{v}</div><div className="mt-1 text-sm text-muted-foreground">{l}</div></div>)}
        </div>
      </div>
      <div className="relative h-[760px]"><Globe /></div>
    </div>
  );
}

function Dashboard() {
  const { t, lang } = useLang();
  const c = content(lang);
  const rows = [["AAPL", 228.4], ["NVDA", 141.2], ["MSFT", 432.9], ["TSLA", 241.1], ["AMZN", 207.6]] as const;
  return (
    <div className="grid h-full grid-cols-[220px_1fr] bg-background">
      <aside className="flex flex-col gap-1 border-r border-border p-4 text-sm">
        <div className="mb-6 px-2"><MnLogo /></div>
        {[[Home, t("Board", "看板")], [ChartCandlestick, t("Markets", "市场")], [NotebookPen, t("Notes", "笔记")], [Wallet, t("Portfolio", "投资组合")], [BookOpen, t("Learn", "学习")], [Settings, t("Settings", "设置")]].map(([I, l], i) => {
          const Icon = I as typeof Home;
          return <div key={l as string} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${i === 3 ? "bg-flat-face-pressed text-foreground" : "text-muted-foreground"}`}><Icon className="size-4" />{l as string}</div>;
        })}
        <div className="mt-auto rounded-2xl bg-fx-sun p-4 text-[var(--fx-on-sun)]"><div className="font-display text-lg">{t("Go Pro", "升级 Pro")}</div><p className="mt-1 text-xs opacity-80">{t("Option cards and AI analysis.", "期权卡片和 AI 分析。")}</p></div>
      </aside>
      <main className="min-w-0 space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div><h2 className="font-display text-3xl font-medium tracking-tight">{t("Portfolio", "投资组合")}</h2><p className="text-sm text-muted-foreground">{t("Quotes 15 minutes delayed · sample data", "行情延迟 15 分钟 · 示例数据")}</p></div>
          <div className="flex items-center gap-2"><div className="flex h-10 w-64 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm text-muted-foreground"><Search className="size-4" /> {t("Search symbols", "搜索代码")}</div><button className="grid size-10 place-items-center rounded-full border border-border"><Bell className="size-4" /></button></div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <StatTile label={t("Value", "总值")} value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
          <StatTile label={t("Day P&L", "当日盈亏")} value="+$862" change={0.0121} series={priceSeries("pl", 40)} />
          <StatTile label={t("Cash", "现金")} value="$6,400" series={priceSeries("cash", 40, 100, 0.004)} />
          <StatTile label={t("Max drawdown", "最大回撤")} value="−8.4%" change={-0.084} series={priceSeries("dd", 40).reverse()} />
        </div>
        <div className="grid grid-cols-[1.5fr_1fr] gap-3">
          <div className="rounded-3xl border border-border bg-card p-4"><div className="flex items-baseline justify-between px-1"><span className="font-display text-xl">{t("NVDA · Daily", "NVDA · 日线")}</span><Delta value={0.081} /></div><CandleChart data={candles("NVDA", 52)} height={300} /></div>
          <div className="relative rounded-3xl border border-border bg-card"><div className="absolute left-5 top-4 z-10"><div className="font-display text-xl">{t("Allocation", "持仓分布")}</div><div className="text-xs text-muted-foreground">{t("Height is weight · color is today", "高度是权重 · 颜色是当日涨跌")}</div></div><PortfolioBars /></div>
        </div>
        <div className="grid grid-cols-[1.5fr_1fr] gap-3">
          <div className="rounded-3xl border border-border bg-card p-2">
            <table className="w-full text-sm"><thead className="text-xs text-muted-foreground"><tr><th className="p-3 text-left font-medium">{t("Symbol", "代码")}</th><th className="p-3 text-right font-medium">{t("Price", "价格")}</th><th className="p-3 text-right font-medium">{t("Change", "涨跌")}</th><th className="p-3 text-right font-medium">{t("30 days", "30 天")}</th></tr></thead>
              <tbody>{rows.map(([s, p]) => { const ser = priceSeries(s + "d", 30, p); return <tr key={s} className="border-t border-border"><td className="p-3 font-mono font-medium">{s}</td><td className="p-3 text-right font-mono tabular-nums">{p.toFixed(2)}</td><td className="p-3 text-right"><Delta value={ser[29]! / ser[0]! - 1} /></td><td className="flex justify-end p-3"><Sparkline data={ser} width={110} height={26} /></td></tr>; })}</tbody></table>
          </div>
          <div className="max-h-[300px] overflow-hidden rounded-3xl border border-border bg-card p-5"><div className="mb-3 font-display text-xl">{t("What's new", "最近更新")}</div><Changelog releases={c.releases} /></div>
        </div>
      </main>
    </div>
  );
}

function Journal() {
  const { t, lang } = useLang();
  const c = content(lang);
  return (
    <div className="space-y-12 bg-background p-12">
      <div className="flex items-center justify-between"><MnLogo /><div className="flex gap-6 text-sm text-muted-foreground"><span className="text-foreground">{t("Journal", "期刊")}</span><span>{t("Changelog", "更新日志")}</span><span>{t("Docs", "文档")}</span></div></div>
      <JournalPoster issue="07" title={t("The Quiet Quarter", "安静的季度")} lines={lang === "zh" ? ["一个周末读懂 13F", "把 Theta 画出来", "为什么延迟数据也够用", "会复利的笔记"] : ["Reading a 13F in a weekend", "Theta, drawn", "Why late data is fine", "Notes that compound"]} seed="quiet-quarter" />
      <FeaturedIndex posts={c.posts} title={t("Journal", "期刊")} />
    </div>
  );
}

function Reading() {
  const { t, lang } = useLang();
  const c = content(lang);
  const root = useRef<HTMLDivElement>(null);
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-8"><MnLogo /><span className="text-sm text-muted-foreground">{t("Scroll inside to read · the rail follows", "在内部滚动阅读 · 目录跟随")}</span></div>
      <div ref={root} className="min-h-0 flex-1 overflow-y-auto px-12 py-12">
        <div className="mx-auto mb-12 aspect-[21/8] max-w-5xl overflow-hidden rounded-tile"><CoverArt seed="vibe-coding-a-stock-tool" kind="sun" /></div>
        <div className="mx-auto max-w-5xl"><ArticleRail scrollRoot={root} title={t("How Money New was built by vibe coding", "Money New 是怎样用 Vibe Coding 做出来的")} dek={t("A board of charts and notes, made in six weeks, and what each week taught.", "一块由图表和笔记组成的看板，六周做成，以及每一周学到的东西。")} byline={t("Mira Chen · Nov 16 · 17 min read", "Mira Chen · 11 月 16 日 · 17 分钟阅读")} sections={c.article} /></div>
      </div>
    </div>
  );
}

function Phone({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`${dark ? "dark " : ""}flex h-full flex-col bg-background text-foreground`}>
      <div className="flex h-11 shrink-0 items-center justify-between px-6 text-xs font-semibold"><span>9:41</span><span className="h-6 w-24 rounded-full bg-black" /><span>100%</span></div>
      {children}
    </div>
  );
}

function MobileWatchlist() {
  const { t, lang } = useLang();
  const c = content(lang);
  return (
    <Phone>
      <div className="flex-1 space-y-4 overflow-hidden px-4 pb-2">
        <div className="flex items-center justify-between pt-1"><h3 className="font-display text-3xl">{t("Watchlist", "自选股")}</h3><Search className="size-5 text-muted-foreground" /></div>
        <StatTile label={t("Portfolio", "投资组合")} value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
        <div className="rounded-3xl border border-border bg-card p-2"><CandleChart data={candles("AAPL", 26)} height={180} average={5} /></div>
        <ul className="divide-y divide-border rounded-3xl border border-border bg-card">
          {SYMBOLS.slice(0, 5).map((s) => { const ser = priceSeries(s, 30, 120); return <li key={s} className="flex items-center justify-between px-4 py-3"><div><div className="font-mono text-sm font-medium">{s}</div><div className="font-mono text-xs text-muted-foreground">{ser[29]!.toFixed(2)}</div></div><Sparkline data={ser} width={80} height={26} /><Delta value={ser[29]! / ser[0]! - 1} /></li>; })}
        </ul>
      </div>
      <div className="flex h-20 shrink-0 items-start justify-around border-t border-border pt-3 text-muted-foreground">{[Home, ChartCandlestick, NotebookPen, LayoutGrid].map((I, i) => <I key={i} className={`size-6 ${i === 1 ? "text-foreground" : ""}`} />)}</div>
    </Phone>
  );
}

function MobilePro() {
  const { t, lang } = useLang();
  const c = content(lang);
  return (
    <Phone dark>
      <div className="flex-1 overflow-hidden">
        <LampHeader className="min-h-[19rem]"><div className="font-mono text-xs text-muted-foreground">Money New Pro</div><h3 className="mt-2 font-display text-4xl font-medium tracking-tight">{t("Options, drawn.", "期权，画出来。")}</h3></LampHeader>
        <div className="-mt-6 space-y-2 px-4">
          {[[t("Option cards", "期权卡片"), t("Drag the strike, watch the curve.", "拖动行权价，看曲线变化。")], [t("AI analysis", "AI 分析"), t("A second opinion on any symbol.", "任何代码都能听听第二意见。")], [t("Video reviews", "视频复盘"), t("Your week, replayed.", "回放你的一周。")]].map(([k, d]) => (
            <GlowBorder key={k} proximity={200} className="flex items-center gap-3 p-4"><Sparkles className="size-5 text-fx-sun" /><div><div className="font-medium">{k}</div><div className="text-sm text-muted-foreground">{d}</div></div></GlowBorder>
          ))}
          <div className="pt-4 text-center"><MovingBorder className="w-full">{t("Try Pro · $6.9 / month", "试用 Pro · 每月 $6.9")}</MovingBorder></div>
        </div>
      </div>
    </Phone>
  );
}

function Specimens() {
  const { t, lang } = useLang();
  const c = content(lang);
  const [v, setV] = useState(0);
  const label = (s: string) => <div className="mb-3 font-mono text-[11px] text-muted-foreground">{s}</div>;
  const periods = [t("Daily", "日"), t("Weekly", "周"), t("Monthly", "月")];
  return (
    <div className="grid grid-cols-2 gap-8 bg-background p-10">
      <div className="col-span-2"><h2 className="font-display text-4xl font-medium tracking-tight">{t("Jens' Design System · specimens", "Jens' Design System · 组件样本")}</h2><p className="text-muted-foreground">{t("Every part on this canvas, alone.", "画布上的每个组件，单独陈列。")}</p></div>
      <div>{label("Buttons · Sunbeam + MovingBorder")}<div className="flex flex-wrap gap-2"><Button>{t("Primary", "主要")}</Button><Button variant="secondary">{t("Secondary", "次要")}</Button><Button variant="ghost">{t("Ghost", "幽灵")}</Button><MovingBorder>{t("Moving border", "流动边框")}</MovingBorder></div></div>
      <div>{label("AnchorPills")}<AnchorPills items={periods} value={periods[v]!} onChange={(x) => setV(periods.indexOf(x))} /></div>
      <div className="col-span-2">{label("TickerStrip")}<TickerStrip symbols={SYMBOLS} /></div>
      <div>{label("SpotlightCard")}<SpotlightCard className="h-44"><div className="font-display text-xl">{t("Hover me", "悬停试试")}</div><p className="text-sm text-muted-foreground">{t("Light follows the pointer.", "光跟着指针走。")}</p></SpotlightCard></div>
      <div>{label("GlowBorder")}<GlowBorder className="h-44 p-6"><div className="font-display text-xl">{t("Come closer", "靠近一点")}</div><p className="text-sm text-muted-foreground">{t("The nearest edge lights.", "最近的边缘会亮起。")}</p></GlowBorder></div>
      <div className="grid place-items-center">{label("TiltCard")}<TiltCard className="w-72 p-5"><TiltLayer depth={50}><div className="aspect-[4/3] overflow-hidden rounded-2xl"><CoverArt seed="specimen-tilt" kind="orbits" /></div></TiltLayer><TiltLayer depth={80}><div className="mt-3 font-display text-lg">{t("Depth on hover", "悬停出现景深")}</div></TiltLayer></TiltCard></div>
      <div>{label("Keyboard")}<Keyboard typing="HODL" /></div>
      <div className="col-span-2">{label(t("CoverArt · four kinds", "CoverArt · 四种样式"))}<div className="grid grid-cols-4 gap-3">{(["orbits", "stripes", "grid", "sun"] as const).map((k) => <div key={k} className="aspect-[4/3] overflow-hidden rounded-2xl"><CoverArt seed={`spec-${k}`} kind={k} /></div>)}</div></div>
      <div className="col-span-2 h-56 overflow-hidden rounded-3xl border border-border">{label("")}<ParticleField /></div>
    </div>
  );
}

function Materials() {
  const { t } = useLang();
  const cell = (title: string, sub: string, node: React.ReactNode) => (
    <div className="relative overflow-hidden rounded-[28px] border border-border bg-card">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_70%)]" />
      <div className="relative h-[330px]">{node}</div>
      <div className="relative border-t border-border px-5 py-3"><div className="font-display text-xl">{title}</div><div className="text-xs text-muted-foreground">{sub}</div></div>
    </div>
  );
  return (
    <div className="space-y-6 bg-background p-10">
      <div className="flex items-end justify-between"><div><div className="font-mono text-xs text-muted-foreground">{t("3D · materials", "3D · 材质")}</div><h2 className="mt-2 font-display text-5xl font-medium tracking-tight">{t("Materials you can touch.", "看得见质感的 3D。")}</h2></div><span className="font-mono text-xs text-muted-foreground">@astrafoundry/fx/three</span></div>
      <div className="grid grid-cols-2 gap-4">
        {cell(t("Glass", "玻璃"), t("Transmission, chromatic aberration", "透射、色散"), <GlassOrb />)}
        {cell(t("Iridescent metal", "虹彩金属"), t("Thin-film sheen over metal", "金属上的薄膜虹彩"), <IridescentKnot />)}
        {cell(t("Clearcoat cards", "清漆卡片"), t("Hover to fan out", "悬停展开"), <CardStack />)}
        {cell(t("Volatility surface", "波动率曲面"), t("Strike × expiry", "行权价 × 到期日"), <VolSurface />)}
      </div>
    </div>
  );
}

function AppBoard() {
  const { t, lang } = useLang();
  const c = content(lang);
  const [boards, setBoards] = useState(c.boards);
  const [seen, setSeen] = useState(lang);
  if (seen !== lang) { setSeen(lang); setBoards(c.boards); }
  const [sel, setSel] = useState("b-tech");
  const name = boards.find((b) => b.id === sel)?.name ?? "";
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-5">
        <MnLogo />
        <div className="flex items-center gap-1 text-sm text-muted-foreground">{[t("Boards", "看板"), t("Notes", "笔记"), t("Learn", "学习"), t("Explore", "探索")].map((l, i) => <span key={l} className={`rounded-xl px-3 py-1.5 ${i === 0 ? "bg-flat-face-pressed text-foreground" : ""}`}>{l}</span>)}</div>
        <span className="grid size-8 place-items-center rounded-full bg-fx-sun font-display text-sm text-[var(--fx-on-sun)]">K</span>
      </div>
      <div className="flex min-h-0 flex-1">
        <BoardSidebar boards={boards} selected={sel} onSelect={setSel}
          onCreate={(n) => { const id = `b-${Date.now()}`; setBoards((b) => [...b, { id, name: n }]); setSel(id); }}
          onDelete={(id) => setBoards((b) => b.filter((x) => x.id !== id))} />
        <main className="min-w-0 flex-1 overflow-hidden p-5">
          <div className="mb-4 flex items-baseline justify-between"><h2 className="font-display text-3xl font-medium tracking-tight">{name}</h2><span className="text-xs text-muted-foreground">{t("12-column board · quotes 15 min delayed · sample data", "12 列看板 · 行情延迟 15 分钟 · 示例数据")}</span></div>
          <MarketBoard config={c.board} rowHeight={78} />
        </main>
      </div>
    </div>
  );
}

export const boardsFor = (t: T): Board[] => [
  { id: "landing", name: t("Money New · Landing", "Money New · 落地页"), note: t("Rebuilt from moneynew.net", "依据 moneynew.net 重建"), x: 0, y: 0, w: 1440, render: () => <Landing /> },
  { id: "globe", name: t("Markets · 3D hero", "市场 · 3D 首屏"), note: t("Globe, beams, meteors", "地球、光束、流星"), x: 1680, y: 0, w: 1440, h: 860, dark: true, render: () => <GlobeHero /> },
  { id: "dashboard", name: t("Portfolio · Dashboard", "投资组合 · 仪表盘"), note: t("Stats, candles, 3D blocks", "指标、K 线、3D 柱体"), x: 1680, y: 1100, w: 1440, h: 1000, render: () => <Dashboard /> },
  { id: "reading", name: t("Journal · Article", "期刊 · 文章"), note: t("Progress rail, scrolls inside", "阅读进度条，内部滚动"), x: 1680, y: 2340, w: 1440, h: 900, render: () => <Reading /> },
  { id: "watchlist", name: t("Mobile · Watchlist", "移动端 · 自选股"), x: 3360, y: 0, w: 390, h: 844, render: () => <MobileWatchlist /> },
  { id: "pro", name: t("Mobile · Pro", "移动端 · Pro"), x: 3830, y: 0, w: 390, h: 844, dark: true, render: () => <MobilePro /> },
  { id: "journal", name: t("Journal · Index", "期刊 · 索引"), note: t("Poster + filterable index", "海报 + 可筛选索引"), x: 3360, y: 1100, w: 1280, render: () => <Journal /> },
  { id: "app", name: t("Money New · App board", "Money New · 应用看板"), note: t("From the app’s CanvasConfig", "来自应用的 CanvasConfig"), x: 4880, y: 1660, w: 1440, h: 860, render: () => <AppBoard /> },
  { id: "materials", name: t("3D · Materials", "3D · 材质"), note: t("Glass, metal, cards, surface", "玻璃、金属、卡片、曲面"), x: 6560, y: 0, w: 1200, dark: true, render: () => <Materials /> },
  { id: "specimens", name: t("Specimens", "组件样本"), note: t("Every part, alone", "每个组件，单独陈列"), x: 4880, y: 0, w: 1100, render: () => <Specimens /> },
];


export function useBoards(): Board[] {
  const { t } = useLang();
  return useMemo(() => boardsFor(t), [t]);
}
