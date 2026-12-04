import { Button } from "@astrafoundry/design";
import {
  AnchorPills, ArticleRail, Aurora, BentoCard, BentoGrid, Beams, CandleChart, Changelog, CoverArt, CtaBand, Delta, Faq,
  FeaturedIndex, GlowBorder, JournalPoster, Keyboard, LampHeader, Meteors, MovingBorder, ParticleField, QuoteMarquee,
  Sparkline, SplitLogo, MarketBoard, BoardSidebar, SAMPLE_BOARD, SpotlightCard, StatTile, TextGenerate, TickerStrip, TiltCard, TiltLayer, candles, priceSeries,
} from "@astrafoundry/fx";
import { ArrowRight, Bell, BookOpen, ChartCandlestick, Home, LayoutGrid, NotebookPen, Search, Settings, Sparkles, Wallet } from "lucide-react";
import { useRef, useState } from "react";
import { ARTICLE, FAQ, QUOTES } from "../site/content.js";
import { CeramicOrb, CoinStack, Globe, PortfolioBars } from "../site/three-lazy.js";
import type { Board } from "./engine.js";

const SYMBOLS = ["AAPL", "TSLA", "NVDA", "MSFT", "GOOGL", "AMZN", "META", "BRK.B"];

function MnLogo() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap font-display text-xl">
      <span className="grid size-7 place-items-center rounded-lg bg-foreground text-sm font-semibold text-background">M</span>
      Money New
      <span className="rounded-full bg-fx-sun px-2 py-0.5 font-sans text-[11px] font-medium text-[var(--ink-900)]">Beta</span>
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
  const [pill, setPill] = useState("Features");
  return (
    <div className="bg-background">
      <nav className="flex h-16 items-center justify-between border-b border-border px-10">
        <MnLogo />
        <div className="flex items-center gap-7 text-sm text-muted-foreground">{["Docs", "Templates", "Blog", "Changelog"].map((l) => <span key={l} className="hover:text-foreground">{l}</span>)}</div>
        <div className="flex items-center gap-2"><span className="rounded-full border border-border px-2.5 py-1 font-mono text-xs">EN</span><Button size="sm">Free trial</Button></div>
      </nav>
      <Aurora className="px-10 pb-16 pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur"><span className="size-1.5 rounded-full bg-fx-up" /> In beta · see what changed</span>
          <TextGenerate as="h1" className="mt-6 font-display text-[88px] font-medium leading-[0.98] tracking-tight" text="See. Think. Smart. Trade." highlight={["Smart"]} />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Turn data into insight. Money New combines charts, notes and AI tools to help you see the market differently.</p>
          <div className="mt-8 flex justify-center gap-3"><MovingBorder>Get started <ArrowRight className="size-4" /></MovingBorder><Button variant="secondary" size="lg">Knowledge</Button></div>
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
                  <StatTile label="Portfolio" value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
                  <div className="rounded-3xl border border-border bg-background p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><NotebookPen className="size-3.5" /> Note · rewrite 3</div>
                    <p className="mt-2 text-sm leading-relaxed">Data-centre demand still outruns supply. Trim above 30× sales; add on a 20% drawdown.</p>
                  </div>
                </div>
              </div>
            </Window>
          </TiltCard>
        </div>
      </Aurora>
      <div className="flex justify-center py-6"><AnchorPills items={["Overview", "Features", "Benefits", "Philosophy"]} value={pill} onChange={setPill} /></div>
      <section className="px-10 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-2xl text-balance font-display text-5xl font-medium leading-[1.05] tracking-tight">Understand markets through data and cognition</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">A financial community that brings stock boards, notes and options learning together. Build your own decision system with data and AI.</p>
          <BentoGrid className="mt-10 auto-rows-[18rem]">
            <BentoCard className="md:col-span-2" title="Data-driven decisions" description="Visual charts show the trend. Let data guide the judgment, not emotion." visual={<div className="grid h-full place-items-center px-8 pt-6"><Keyboard className="w-full" typing="BUY NVDA" /></div>} />
            <BentoCard title="Record. Review. Refine." description="Document a thesis; keep every rewrite." visual={<CeramicOrb />} />
            <BentoCard title="Real-time visualisation" description="Fifteen minutes late, made for review." visual={<div className="flex h-full flex-col justify-center gap-2 px-6">{["SPY", "QQQ", "DIA"].map((s) => <div key={s} className="flex items-center justify-between font-mono text-xs"><span>{s}</span><Sparkline data={priceSeries(s, 36)} width={150} height={28} /></div>)}</div>} />
            <GlowBorder className="grid grid-cols-[1fr_1fr] overflow-hidden md:col-span-2">
              <div className="flex flex-col justify-between p-6"><div className="font-mono text-xs text-muted-foreground">Money New Pro</div><div><h3 className="font-display text-2xl font-medium">Scale with Pro</h3><p className="mt-1 text-sm text-muted-foreground">Feeds, video reviews, AI analysis and option cards. About $6.9–9.9 a month.</p><Button size="sm" variant="secondary" className="mt-4">Explore</Button></div></div>
              <CoinStack />
            </GlowBorder>
          </BentoGrid>
        </div>
      </section>
      <section className="border-y border-border py-14"><SplitLogo word="MONEYNEW" className="text-7xl" /></section>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-10 text-center"><h2 className="font-display text-5xl font-medium tracking-tight">Join the community</h2><p className="mt-3 text-muted-foreground">Share insights, learn from others and grow together as investors.</p></div>
        <div className="mt-10 space-y-2"><QuoteMarquee items={QUOTES} /><QuoteMarquee items={[...QUOTES].reverse()} reverse duration={52} /></div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Sample quotes for layout.</p>
      </section>
      <section className="mx-auto grid max-w-5xl grid-cols-[1fr_1.4fr] gap-10 px-10 py-14">
        <div><h2 className="font-display text-4xl font-medium tracking-tight">Frequently asked</h2><p className="mt-3 text-muted-foreground">Common questions about Money New.</p></div>
        <Faq items={FAQ} />
      </section>
      <div className="px-10 pb-10"><CtaBand title="Start your investment journey" body="Visualise markets, record insights and build a better decision system." action={<><MovingBorder>Free trial</MovingBorder></>} /></div>
      <footer className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-8 border-t border-border px-10 py-12 text-sm">
        <div><MnLogo /><p className="mt-3 text-muted-foreground">Built in public.</p></div>
        {[["Products", "Docs", "Components", "Templates"], ["Resources", "Privacy", "Terms", "Documentation"], ["Community", "Discord", "Twitter"], ["Company", "About"]].map(([h, ...ls]) => (
          <div key={h}><div className="font-medium">{h}</div><ul className="mt-3 space-y-2 text-muted-foreground">{ls.map((l) => <li key={l}>{l}</li>)}</ul></div>
        ))}
      </footer>
    </div>
  );
}

function GlobeHero() {
  return (
    <div className="relative grid h-full grid-cols-[1fr_1.1fr] items-center overflow-hidden bg-background px-16">
      <Beams className="opacity-60" />
      <Meteors count={12} />
      <div className="relative">
        <span className="font-mono text-xs text-muted-foreground">Money New · Markets</span>
        <h2 className="mt-4 font-display text-7xl font-medium leading-[1] tracking-tight">Eleven exchanges.<br /><span className="text-fx-sun">One board.</span></h2>
        <p className="mt-6 max-w-md text-lg text-muted-foreground">New York to Tokyo, on one canvas with your notes beside every chart.</p>
        <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
          {[["11", "exchanges"], ["4", "asset classes"], ["15 min", "delay, by design"]].map(([v, l]) => <div key={l}><div className="font-display text-3xl">{v}</div><div className="mt-1 text-sm text-muted-foreground">{l}</div></div>)}
        </div>
      </div>
      <div className="relative h-[760px]"><Globe /></div>
    </div>
  );
}

function Dashboard() {
  const rows = [["AAPL", 228.4], ["NVDA", 141.2], ["MSFT", 432.9], ["TSLA", 241.1], ["AMZN", 207.6]] as const;
  return (
    <div className="grid h-full grid-cols-[220px_1fr] bg-background">
      <aside className="flex flex-col gap-1 border-r border-border p-4 text-sm">
        <div className="mb-6 px-2"><MnLogo /></div>
        {[[Home, "Board"], [ChartCandlestick, "Markets"], [NotebookPen, "Notes"], [Wallet, "Portfolio"], [BookOpen, "Learn"], [Settings, "Settings"]].map(([I, l], i) => {
          const Icon = I as typeof Home;
          return <div key={l as string} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${i === 3 ? "bg-flat-face-pressed text-foreground" : "text-muted-foreground"}`}><Icon className="size-4" />{l as string}</div>;
        })}
        <div className="mt-auto rounded-2xl bg-fx-sun p-4 text-[var(--ink-900)]"><div className="font-display text-lg">Go Pro</div><p className="mt-1 text-xs opacity-80">Option cards and AI analysis.</p></div>
      </aside>
      <main className="min-w-0 space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div><h2 className="font-display text-3xl font-medium tracking-tight">Portfolio</h2><p className="text-sm text-muted-foreground">Quotes 15 minutes delayed · sample data</p></div>
          <div className="flex items-center gap-2"><div className="flex h-10 w-64 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm text-muted-foreground"><Search className="size-4" /> Search symbols</div><button className="grid size-10 place-items-center rounded-full border border-border"><Bell className="size-4" /></button></div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <StatTile label="Value" value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
          <StatTile label="Day P&L" value="+$862" change={0.0121} series={priceSeries("pl", 40)} />
          <StatTile label="Cash" value="$6,400" series={priceSeries("cash", 40, 100, 0.004)} />
          <StatTile label="Max drawdown" value="−8.4%" change={-0.084} series={priceSeries("dd", 40).reverse()} />
        </div>
        <div className="grid grid-cols-[1.5fr_1fr] gap-3">
          <div className="rounded-3xl border border-border bg-card p-4"><div className="flex items-baseline justify-between px-1"><span className="font-display text-xl">NVDA · Daily</span><Delta value={0.081} /></div><CandleChart data={candles("NVDA", 52)} height={300} /></div>
          <div className="relative rounded-3xl border border-border bg-card"><div className="absolute left-5 top-4 z-10"><div className="font-display text-xl">Allocation</div><div className="text-xs text-muted-foreground">Height is weight · color is today</div></div><PortfolioBars /></div>
        </div>
        <div className="grid grid-cols-[1.5fr_1fr] gap-3">
          <div className="rounded-3xl border border-border bg-card p-2">
            <table className="w-full text-sm"><thead className="text-xs text-muted-foreground"><tr><th className="p-3 text-left font-medium">Symbol</th><th className="p-3 text-right font-medium">Price</th><th className="p-3 text-right font-medium">Change</th><th className="p-3 text-right font-medium">30 days</th></tr></thead>
              <tbody>{rows.map(([s, p]) => { const ser = priceSeries(s + "d", 30, p); return <tr key={s} className="border-t border-border"><td className="p-3 font-mono font-medium">{s}</td><td className="p-3 text-right font-mono tabular-nums">{p.toFixed(2)}</td><td className="p-3 text-right"><Delta value={ser[29]! / ser[0]! - 1} /></td><td className="flex justify-end p-3"><Sparkline data={ser} width={110} height={26} /></td></tr>; })}</tbody></table>
          </div>
          <div className="max-h-[300px] overflow-hidden rounded-3xl border border-border bg-card p-5"><div className="mb-3 font-display text-xl">What's new</div><Changelog /></div>
        </div>
      </main>
    </div>
  );
}

function Journal() {
  return (
    <div className="space-y-12 bg-background p-12">
      <div className="flex items-center justify-between"><MnLogo /><div className="flex gap-6 text-sm text-muted-foreground"><span className="text-foreground">Journal</span><span>Changelog</span><span>Docs</span></div></div>
      <JournalPoster issue="07" title="The Quiet Quarter" lines={["Reading a 13F in a weekend", "Theta, drawn", "Why late data is fine", "Notes that compound"]} seed="quiet-quarter" />
      <FeaturedIndex />
    </div>
  );
}

function Reading() {
  const root = useRef<HTMLDivElement>(null);
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-8"><MnLogo /><span className="text-sm text-muted-foreground">Scroll inside to read · the rail follows</span></div>
      <div ref={root} className="min-h-0 flex-1 overflow-y-auto px-12 py-12">
        <div className="mx-auto mb-12 aspect-[21/8] max-w-5xl overflow-hidden rounded-tile"><CoverArt seed="vibe-coding-a-stock-tool" kind="sun" /></div>
        <div className="mx-auto max-w-5xl"><ArticleRail scrollRoot={root} title="How Money New was built by vibe coding" dek="A board of charts and notes, made in six weeks, and what each week taught." byline="Mira Chen · Nov 16 · 17 min read" sections={ARTICLE} /></div>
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
  return (
    <Phone>
      <div className="flex-1 space-y-4 overflow-hidden px-4 pb-2">
        <div className="flex items-center justify-between pt-1"><h3 className="font-display text-3xl">Watchlist</h3><Search className="size-5 text-muted-foreground" /></div>
        <StatTile label="Portfolio" value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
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
  return (
    <Phone dark>
      <div className="flex-1 overflow-hidden">
        <LampHeader className="min-h-[19rem]"><div className="font-mono text-xs text-muted-foreground">Money New Pro</div><h3 className="mt-2 font-display text-4xl font-medium tracking-tight">Options, drawn.</h3></LampHeader>
        <div className="-mt-6 space-y-2 px-4">
          {[["Option cards", "Drag the strike, watch the curve."], ["AI analysis", "A second opinion on any symbol."], ["Video reviews", "Your week, replayed."]].map(([t, d]) => (
            <GlowBorder key={t} proximity={200} className="flex items-center gap-3 p-4"><Sparkles className="size-5 text-fx-sun" /><div><div className="font-medium">{t}</div><div className="text-sm text-muted-foreground">{d}</div></div></GlowBorder>
          ))}
          <div className="pt-4 text-center"><MovingBorder className="w-full">Try Pro · $6.9 / month</MovingBorder></div>
        </div>
      </div>
    </Phone>
  );
}

function Specimens() {
  const [v, setV] = useState("Daily");
  const label = (t: string) => <div className="mb-3 font-mono text-[11px] text-muted-foreground">{t}</div>;
  return (
    <div className="grid grid-cols-2 gap-8 bg-background p-10">
      <div className="col-span-2"><h2 className="font-display text-4xl font-medium tracking-tight">Jens' Design System · specimens</h2><p className="text-muted-foreground">Every part on this canvas, alone.</p></div>
      <div>{label("Buttons · Sunbeam + MovingBorder")}<div className="flex flex-wrap gap-2"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button><MovingBorder>Moving border</MovingBorder></div></div>
      <div>{label("AnchorPills")}<AnchorPills items={["Daily", "Weekly", "Monthly"]} value={v} onChange={setV} /></div>
      <div className="col-span-2">{label("TickerStrip")}<TickerStrip symbols={SYMBOLS} /></div>
      <div>{label("SpotlightCard")}<SpotlightCard className="h-44"><div className="font-display text-xl">Hover me</div><p className="text-sm text-muted-foreground">Light follows the pointer.</p></SpotlightCard></div>
      <div>{label("GlowBorder")}<GlowBorder className="h-44 p-6"><div className="font-display text-xl">Come closer</div><p className="text-sm text-muted-foreground">The nearest edge lights.</p></GlowBorder></div>
      <div className="grid place-items-center">{label("TiltCard")}<TiltCard className="w-72 p-5"><TiltLayer depth={50}><div className="aspect-[4/3] overflow-hidden rounded-2xl"><CoverArt seed="specimen-tilt" kind="orbits" /></div></TiltLayer><TiltLayer depth={80}><div className="mt-3 font-display text-lg">Depth on hover</div></TiltLayer></TiltCard></div>
      <div>{label("Keyboard")}<Keyboard typing="HODL" /></div>
      <div className="col-span-2">{label("CoverArt · four kinds")}<div className="grid grid-cols-4 gap-3">{(["orbits", "stripes", "grid", "sun"] as const).map((k) => <div key={k} className="aspect-[4/3] overflow-hidden rounded-2xl"><CoverArt seed={`spec-${k}`} kind={k} /></div>)}</div></div>
      <div className="col-span-2 h-56 overflow-hidden rounded-3xl border border-border">{label("")}<ParticleField /></div>
    </div>
  );
}

function AppBoard() {
  const [boards, setBoards] = useState([{ id: "b-tech", name: "Tech watch" }, { id: "b-div", name: "Dividend income" }, { id: "b-ev", name: "EV supply chain" }, { id: "b-macro", name: "Macro & rates" }]);
  const [sel, setSel] = useState("b-tech");
  const name = boards.find((b) => b.id === sel)?.name ?? "";
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-5">
        <MnLogo />
        <div className="flex items-center gap-1 text-sm text-muted-foreground">{["Boards", "Notes", "Learn", "Explore"].map((l, i) => <span key={l} className={`rounded-xl px-3 py-1.5 ${i === 0 ? "bg-flat-face-pressed text-foreground" : ""}`}>{l}</span>)}</div>
        <span className="grid size-8 place-items-center rounded-full bg-fx-sun font-display text-sm text-[var(--ink-900)]">K</span>
      </div>
      <div className="flex min-h-0 flex-1">
        <BoardSidebar boards={boards} selected={sel} onSelect={setSel}
          onCreate={(n) => { const id = `b-${Date.now()}`; setBoards((b) => [...b, { id, name: n }]); setSel(id); }}
          onDelete={(id) => setBoards((b) => b.filter((x) => x.id !== id))} />
        <main className="min-w-0 flex-1 overflow-hidden p-5">
          <div className="mb-4 flex items-baseline justify-between"><h2 className="font-display text-3xl font-medium tracking-tight">{name}</h2><span className="text-xs text-muted-foreground">12-column board · quotes 15 min delayed · sample data</span></div>
          <MarketBoard config={SAMPLE_BOARD} rowHeight={78} />
        </main>
      </div>
    </div>
  );
}

export const BOARDS: Board[] = [
  { id: "landing", name: "Money New · Landing", note: "Rebuilt from moneynew.net", x: 0, y: 0, w: 1440, render: () => <Landing /> },
  { id: "globe", name: "Markets · 3D hero", note: "Globe, beams, meteors", x: 1680, y: 0, w: 1440, h: 860, dark: true, render: () => <GlobeHero /> },
  { id: "dashboard", name: "Portfolio · Dashboard", note: "Stats, candles, 3D blocks", x: 1680, y: 1100, w: 1440, h: 1000, render: () => <Dashboard /> },
  { id: "reading", name: "Journal · Article", note: "Progress rail, scrolls inside", x: 1680, y: 2340, w: 1440, h: 900, render: () => <Reading /> },
  { id: "watchlist", name: "Mobile · Watchlist", x: 3360, y: 0, w: 390, h: 844, render: () => <MobileWatchlist /> },
  { id: "pro", name: "Mobile · Pro", x: 3830, y: 0, w: 390, h: 844, dark: true, render: () => <MobilePro /> },
  { id: "journal", name: "Journal · Index", note: "Poster + filterable index", x: 3360, y: 1100, w: 1280, render: () => <Journal /> },
  { id: "app", name: "Money New · App board", note: "From the app’s CanvasConfig", x: 4880, y: 1660, w: 1440, h: 860, render: () => <AppBoard /> },
  { id: "specimens", name: "Specimens", note: "Every part, alone", x: 4880, y: 0, w: 1100, render: () => <Specimens /> },
];
