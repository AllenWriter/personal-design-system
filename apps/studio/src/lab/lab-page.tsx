import { cn } from "@astrafoundry/design";
import { useState, type ReactNode } from "react";
import { Header } from "../site/header.js";
import { useLang } from "../site/i18n.js";
import { CardStack, CeramicOrb, CoinStack, GlassOrb, Globe, IridescentKnot, PortfolioBars, VolSurface } from "../site/three-lazy.js";

function Seg<T extends string>({ items, value, onChange }: { items: { v: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" className="inline-flex rounded-full border border-border bg-card/80 p-0.5 backdrop-blur">
      {items.map((it) => (
        <button key={it.v} aria-pressed={value === it.v} onClick={() => onChange(it.v)}
          className="h-7 rounded-full px-3 text-xs text-muted-foreground outline-none aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring">
          {it.label}
        </button>
      ))}
    </div>
  );
}

function Tile({ title, body, tag, children, control, className, dark }: { title: string; body: string; tag: string; children: ReactNode; control?: ReactNode; className?: string; dark?: boolean }) {
  return (
    <article className={cn(dark && "dark", "group relative isolate flex min-h-[26rem] flex-col overflow-hidden rounded-stage border border-border bg-card text-foreground", className)}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_45%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-dot-grid opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]" />
      <div className="relative min-h-0 flex-1">{children}</div>
      <footer className="flex flex-wrap items-end justify-between gap-3 border-t border-border bg-card/70 p-5 backdrop-blur-xl">
        <div className="min-w-0 max-w-md">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{tag}</div>
          <h3 className="mt-1 font-display text-2xl font-medium tracking-tight">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{body}</p>
        </div>
        {control}
      </footer>
    </article>
  );
}

export function LabPage() {
  const { t } = useLang();
  const [shape, setShape] = useState<"knot" | "sphere" | "torus">("knot");
  const [knot, setKnot] = useState<"23" | "35" | "27">("23");
  const [live, setLive] = useState<"on" | "off">("on");
  return (
    <div className="min-h-dvh">
      <Header view="lab" className="sticky top-0 z-40" />

      <section className="relative isolate overflow-hidden border-b border-border">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_70%_50%,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_70%)]" />
        <div className="mx-auto grid max-w-[1240px] items-center gap-6 px-5 py-10 lg:grid-cols-[1fr_1.2fr] lg:py-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" /> {t("WebGL · Three.js · React Three Fiber", "WebGL · Three.js · React Three Fiber")}
            </div>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.4rem)] font-medium leading-[1.02] tracking-tight">
              {t("Materials you", "看得见")}<span className="text-primary">{t(" can touch.", "质感")}</span>{t("", "的 3D。")}
            </h1>
            <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              {t("Glass that bends what is behind it, metal with a thin-film sheen, clearcoat cards and a volatility surface. Every scene takes its accent from the palette you pick in the header.",
                "会折射背后画面的玻璃、带薄膜虹彩的金属、清漆卡片和波动率曲面。每个场景的强调色都取自右上角选的主题色。")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Seg value={shape} onChange={setShape} items={[{ v: "knot", label: t("Knot", "扭结") }, { v: "sphere", label: t("Sphere", "球体") }, { v: "torus", label: t("Torus", "圆环") }]} />
              <span className="text-xs text-muted-foreground">{t("Move the pointer over the glass", "把指针移到玻璃上")}</span>
            </div>
          </div>
          <div className="relative h-[26rem] lg:h-[34rem]"><GlassOrb shape={shape} /></div>
        </div>
      </section>

      <main className="mx-auto max-w-[1240px] px-5 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl font-medium tracking-tight">{t("Scenes", "场景")}</h2>
            <p className="mt-1 text-muted-foreground">{t("Each tile is a live canvas, mounted when it scrolls near.", "每个卡片都是实时渲染的画布，滚动到附近时才加载。")}</p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">@astrafoundry/fx/three</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Tile className="lg:col-span-3" tag={t("Physical · iridescence", "物理材质 · 虹彩")} title={t("Iridescent knot", "虹彩扭结")}
            body={t("Metal under a thin film whose color turns with the angle.", "金属表面覆一层薄膜，颜色随角度流转。")}
            control={<Seg value={knot} onChange={setKnot} items={[{ v: "23", label: "2·3" }, { v: "35", label: "3·5" }, { v: "27", label: "2·7" }]} />}>
            <IridescentKnot p={Number(knot[0])} q={Number(knot[1])} key={knot} />
          </Tile>
          <Tile className="lg:col-span-3" tag={t("Canvas texture · clearcoat", "画布贴图 · 清漆")} title={t("Quote card stack", "行情卡片堆")}
            body={t("Faces drawn live in the accent. Hover to fan them out.", "卡面实时绘制，跟随强调色。悬停展开。")}>
            <CardStack />
          </Tile>
          <Tile className="lg:col-span-4" tag={t("Geometry · vertex colors", "几何 · 顶点着色")} title={t("Volatility surface", "波动率曲面")}
            body={t("Implied volatility by strike and expiry: the smile, the skew, the flattening.", "按行权价和到期日展开的隐含波动率：微笑、偏斜，以及随时间变平。")}
            control={<Seg value={live} onChange={setLive} items={[{ v: "on", label: t("Breathing", "呼吸") }, { v: "off", label: t("Still", "静止") }]} />}>
            <VolSurface live={live === "on"} />
          </Tile>
          <Tile className="lg:col-span-2" tag={t("Distortion · clearcoat", "形变 · 清漆")} title={t("Ceramic orb", "陶瓷球")}
            body={t("A glazed blob that breathes.", "一团会呼吸的釉面。")}>
            <CeramicOrb />
          </Tile>
          <Tile className="lg:col-span-2" tag={t("Instancing · metal", "实例化 · 金属")} title={t("Coin stack", "硬币堆")} body={t("Gold, stacked and turning.", "叠起来旋转的金币。")}>
            <CoinStack />
          </Tile>
          <Tile className="lg:col-span-2" tag={t("Data · hover", "数据 · 悬停")} title={t("Portfolio bars", "持仓柱体")} body={t("Height is weight, color is today.", "高度是权重，颜色是当日涨跌。")}>
            <PortfolioBars />
          </Tile>
          <Tile className="lg:col-span-2" dark tag={t("Points · shader arcs", "点云 · 着色器弧线")} title={t("Market globe", "市场地球")} body={t("Continents in dots, trades in arcs.", "点阵大陆，弧线交易。")}>
            <Globe />
          </Tile>
        </div>
      </main>
    </div>
  );
}
