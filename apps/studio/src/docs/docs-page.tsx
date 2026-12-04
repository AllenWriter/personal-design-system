import { cn } from "@astrafoundry/design";
import { MovingBorder, ParticleField, StatTile, TextGenerate, TickerStrip, priceSeries } from "@astrafoundry/fx";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Header } from "../site/header.js";
import { go } from "../site/hash.js";
import { Globe } from "../site/three-lazy.js";
import { highlight } from "./highlight.js";
import { ENTRIES, GROUPS, type Entry } from "./registry.js";
import { useLang } from "../site/i18n.js";
import { usePalette } from "../site/theme.js";
import { content } from "../site/content.js";

function CopyButton({ text, className }: { text: string; className?: string }) {
  const [done, setDone] = useState(false);
  const { t } = useLang();
  return (
    <button
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1400); } catch { /* the viewer refused */ }
      }}
      className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {done ? t("Copied", "已复制") : t("Copy", "复制")}
    </button>
  );
}

function Code({ code }: { code: string }) {
  return (
    <div className="relative rounded-2xl border border-border bg-card">
      <CopyButton text={code} className="absolute right-2 top-2" />
      <pre className="code overflow-x-auto p-4 pr-20"><code dangerouslySetInnerHTML={{ __html: highlight(code) }} /></pre>
    </div>
  );
}

function Section({ e }: { e: Entry }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const { t, pick, lang } = useLang();
  const c = content(lang);
  const h = e.height ?? 280;
  return (
    <section id={e.id} className="scroll-mt-20 border-t border-border py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-3xl font-medium tracking-tight">{pick(e.name)}</h3>
        <span className="text-xs text-muted-foreground">{pick(e.origin)}</span>
      </div>
      <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">{pick(e.summary)}</p>
      <div className="mt-5 flex items-center justify-between">
        <div role="tablist" className="inline-flex rounded-full border border-border bg-card p-0.5">
          {(["preview", "code"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className="h-8 rounded-full px-3 text-sm capitalize text-muted-foreground outline-none aria-selected:bg-flat-face-pressed aria-selected:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {k === "preview" ? t("Preview", "预览") : t("Code", "代码")}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3">
        {tab === "preview" ? (
          <div className={cn(e.dark && "dark", "overflow-hidden rounded-3xl border border-border bg-background bg-dot-grid text-foreground")}>
            <div className={cn("flex w-full items-center justify-center", h === "auto" ? "p-6" : "p-4")} style={h === "auto" ? undefined : { height: h }}>
              {e.demo({ t, c })}
            </div>
          </div>
        ) : (
          <Code code={e.code} />
        )}
      </div>
      {e.props?.length ? (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="text-xs text-muted-foreground"><tr><th className="py-2 pr-4 font-medium">{t("Prop", "属性")}</th><th className="py-2 pr-4 font-medium">{t("Type", "类型")}</th><th className="py-2 pr-4 font-medium">{t("Default", "默认值")}</th><th className="py-2 font-medium">{t("Does", "说明")}</th></tr></thead>
            <tbody>
              {e.props.map((p) => (
                <tr key={p.name} className="border-t border-border align-top">
                  <td className="py-2 pr-4 font-mono text-[12.5px]">{p.name}</td>
                  <td className="py-2 pr-4 font-mono text-[12.5px] text-fx-sky">{p.type}</td>
                  <td className="py-2 pr-4 font-mono text-[12.5px] text-muted-foreground">{p.def ?? "—"}</td>
                  <td className="py-2 text-muted-foreground">{pick(p.desc)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

function Hero() {
  const { t } = useLang();
  // Amber is the first palette; its globe has always sat on a night card.
  const night = usePalette() === "amber";
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"><ParticleField density={6} /></div>
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-14 lg:grid-cols-[1fr_1.05fr] lg:py-20">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-fx-sun" /> {t(`A personal collection · ${ENTRIES.length} parts`, `个人收藏 · ${ENTRIES.length} 个组件`)}
          </div>
          <TextGenerate as="h1" className="font-display text-[clamp(2.6rem,6vw,4.6rem)] font-medium leading-[1.02] tracking-tight" text={t("The parts I keep, so nothing is built twice.", "收藏好的界面零件，不必再造第二次。")} highlight={[t("keep", "收藏")]} />
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {t("Jens' Design System is a personal collection: pointer light, editorial blocks, market widgets from Money New and a few 3D scenes, kept on Sunbeam's tokens. It is part of my infrastructure, the layer a new product starts from.",
              "Jens' Design System 是一份个人收藏：指针光效、编辑排版区块、来自 Money New 的行情组件，还有几个 3D 场景，都建在 Sunbeam 的设计令牌上。它是我基础设施的一部分，每个新产品都从这一层开始。")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MovingBorder onClick={() => go("canvas")}>{t("Open the canvas", "打开画布")} <ArrowRight className="size-4" /></MovingBorder>
            <button onClick={() => document.getElementById("install")?.scrollIntoView({ behavior: "smooth" })}
              className="h-11 rounded-full px-5 text-sm text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {t("Install", "安装")}
            </button>
          </div>
        </div>
        <div className="relative">
          <div className={cn(night && "dark", "relative aspect-[5/4] overflow-hidden rounded-stage border border-border bg-background")}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--fx-sun)_18%,transparent),transparent_60%)]" />
            <Globe />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4"><TickerStrip symbols={["AAPL", "NVDA", "TSLA", "MSFT", "AMZN", "GOOGL"]} sparkline={false} /></div>
          </div>
          <StatTile className="absolute -bottom-6 -left-4 hidden w-64 shadow-4 sm:flex" label={t("Portfolio", "投资组合")} value="$48,210.74" change={0.0182} series={priceSeries("pf", 40, 46000)} />
        </div>
      </div>
    </section>
  );
}

function Story() {
  const { t } = useLang();
  const steps = [
    { n: "01", h: t("Collected", "收集"), b: t("It began as a folder of things rebuilt for every project: a ticker, a candle chart, a poster for an issue, a card that catches the light. Each time a little different, never quite finished.", "起初只是一个文件夹，装着每个项目都要重做一遍的东西：行情条、K 线图、期刊海报、一张会反光的卡片。每次都略有不同，也从没真正做完。") },
    { n: "02", h: t("Abstracted", "抽象"), b: t("Money New turned the folder into parts. Its board model, widgets and landing page became components with props and tokens, rather than copies pasted between repos.", "Money New 把这个文件夹变成了零件。它的画布模型、行情组件和落地页被抽成带属性、读令牌的组件，不再是在仓库之间复制粘贴的副本。") },
    { n: "03", h: t("Kept as infrastructure", "沉淀为基建"), b: t("Now it sits under new work like plumbing: Sunbeam's tokens below, four palettes and two languages on top, and a canvas that proves the parts still compose.", "现在它像水电一样铺在新项目下面：底下是 Sunbeam 的设计令牌，上面是四套主题色和两种语言，再用一块画布证明这些零件依然能拼在一起。") },
  ];
  const facts = [
    [String(ENTRIES.length), t("parts", "个组件")],
    ["4", t("palettes", "套主题色")],
    ["2", t("languages", "种语言")],
    ["9", t("canvas boards", "块画板")],
  ];
  return (
    <section id="story" className="scroll-mt-20 border-b border-border py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <div className="font-mono text-xs text-muted-foreground">{t("About this collection", "关于这份收藏")}</div>
          <h2 className="mt-3 text-balance font-display text-4xl font-medium tracking-tight">{t("Not a product. A shelf I build from.", "不是产品，是我取材的货架。")}</h2>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border">
            {facts.map(([v, l]) => (
              <div key={l} className="bg-card p-4"><dt className="text-xs text-muted-foreground">{l}</dt><dd className="mt-1 font-display text-3xl tabular-nums">{v}</dd></div>
            ))}
          </dl>
        </div>
        <ol className="space-y-8">
          {steps.map((s) => (
            <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-4">
              <span className="font-mono text-sm text-fx-sun">{s.n}</span>
              <div><h3 className="font-display text-2xl font-medium">{s.h}</h3><p className="mt-2 max-w-xl text-pretty leading-relaxed text-muted-foreground">{s.b}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DocsPage({ section }: { section: string }) {
  useEffect(() => {
    if (!section || section === "docs") return;
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ block: "start" });
  }, [section]);
  const [active, setActive] = useState("");
  const { t, pick } = useLang();
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-20% 0px -70% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <div className="min-h-dvh">
      <Header view="docs" className="sticky top-0 z-40" />
      <Hero />
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-20 max-h-[calc(100dvh-6rem)] space-y-6 overflow-y-auto py-10 text-sm scrollbar-hide" aria-label={t("Components", "组件")}>
            <a href="#story" className="block text-muted-foreground hover:text-foreground">{t("About", "来历")}</a>
            <a href="#install" className="block text-muted-foreground hover:text-foreground">{t("Install", "安装")}</a>
            {GROUPS.map((g) => (
              <div key={g.id}>
                <div className="mb-2 font-medium text-foreground">{pick(g.name)}</div>
                <ul className="space-y-0.5 border-l border-border">
                  {ENTRIES.filter((e) => e.group === g.id).map((e) => (
                    <li key={e.id}>
                      <a href={`#${e.id}`} className={cn("-ml-px block border-l py-1 pl-3 transition-colors", active === e.id ? "border-fx-sun text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>{pick(e.name)}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <button onClick={() => go("canvas")} className="block text-left text-muted-foreground hover:text-foreground">{t("Canvas →", "画布 →")}</button>
          </nav>
        </aside>
        <main className="min-w-0 pb-24">
          <Story />
          <section id="install" className="scroll-mt-20 py-12">
            <h2 className="font-display text-4xl font-medium tracking-tight">{t("Install", "安装")}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">{t("Jens' Design System is a workspace package beside Sunbeam. Import its stylesheet after Sunbeam's; 3D scenes come from their own entry so pages without them never load Three.js.", "Jens' Design System 是与 Sunbeam 并列的工作区包。在 Sunbeam 的样式表之后引入它的样式；3D 场景有独立入口，不用 3D 的页面不会加载 Three.js。")}</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <Code code={`pnpm add @astrafoundry/design @astrafoundry/fx motion
// for the 3D assets
pnpm add three @react-three/fiber @react-three/drei`} />
              <Code code={`@import "tailwindcss";
@import "@astrafoundry/design/styles.css";
@import "@astrafoundry/fx/styles.css";`} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GROUPS.map((g) => (
                <a key={g.id} href={`#${ENTRIES.find((e) => e.group === g.id)!.id}`} className="rounded-3xl border border-border bg-card p-5 transition-shadow hover:shadow-3">
                  <div className="font-display text-xl">{pick(g.name)}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{pick(g.blurb)}</p>
                  <div className="mt-4 font-mono text-xs text-muted-foreground">{ENTRIES.filter((e) => e.group === g.id).length} {t("parts", "个组件")}</div>
                </a>
              ))}
            </div>
          </section>
          {GROUPS.map((g) => (
            <div key={g.id}>
              <h2 className="pb-2 pt-10 font-display text-4xl font-medium tracking-tight">{pick(g.name)}</h2>
              <p className="text-muted-foreground">{pick(g.blurb)}</p>
              {ENTRIES.filter((e) => e.group === g.id).map((e) => <Section key={e.id} e={e} />)}
            </div>
          ))}
          <p className="border-t border-border pt-8 text-xs leading-relaxed text-muted-foreground">
            {t("Effects marked “after Aceternity” and blocks marked “after React Bits Pro” are our own code, written from the idea of the named component, not copied from it. Finance parts are abstracted from Money New. Sample posts, quotes and prices are made up for the demos.",
              "标注“参考 Aceternity”的特效和标注“参考 React Bits Pro”的区块都是自己写的代码，只借鉴了对应组件的思路，没有复制源码。金融组件抽象自 Money New。示例文章、引语和价格均为演示虚构。")}
            <br />
            {t("A personal collection, kept as infrastructure. Not a product, no support promised; take what is useful.", "个人收藏，作为基础设施维护。不是产品，也不承诺支持；有用的尽管拿去。")}
          </p>
        </main>
      </div>
    </div>
  );
}
