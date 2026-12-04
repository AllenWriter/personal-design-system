import { cn } from "@astrafoundry/design";
import { MovingBorder, ParticleField, StatTile, TextGenerate, TickerStrip, priceSeries } from "@astrafoundry/fx";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Header } from "../site/header.js";
import { go } from "../site/hash.js";
import { Globe } from "../site/three-lazy.js";
import { highlight } from "./highlight.js";
import { ENTRIES, GROUPS, type Entry } from "./registry.js";

function CopyButton({ text, className }: { text: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1400); } catch { /* the viewer refused */ }
      }}
      className={cn("inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {done ? "Copied" : "Copy"}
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
  const h = e.height ?? 280;
  return (
    <section id={e.id} className="scroll-mt-20 border-t border-border py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-3xl font-medium tracking-tight">{e.name}</h3>
        <span className="text-xs text-muted-foreground">{e.origin}</span>
      </div>
      <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">{e.summary}</p>
      <div className="mt-5 flex items-center justify-between">
        <div role="tablist" className="inline-flex rounded-full border border-border bg-card p-0.5">
          {(["preview", "code"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className="h-8 rounded-full px-3 text-sm capitalize text-muted-foreground outline-none aria-selected:bg-flat-face-pressed aria-selected:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3">
        {tab === "preview" ? (
          <div className={cn(e.dark && "dark", "overflow-hidden rounded-3xl border border-border bg-background bg-dot-grid text-foreground")}>
            <div className={cn("flex w-full items-center justify-center", h === "auto" ? "p-6" : "p-4")} style={h === "auto" ? undefined : { height: h }}>
              {e.demo()}
            </div>
          </div>
        ) : (
          <Code code={e.code} />
        )}
      </div>
      {e.props?.length ? (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="text-xs text-muted-foreground"><tr><th className="py-2 pr-4 font-medium">Prop</th><th className="py-2 pr-4 font-medium">Type</th><th className="py-2 pr-4 font-medium">Default</th><th className="py-2 font-medium">Does</th></tr></thead>
            <tbody>
              {e.props.map((p) => (
                <tr key={p.name} className="border-t border-border align-top">
                  <td className="py-2 pr-4 font-mono text-[12.5px]">{p.name}</td>
                  <td className="py-2 pr-4 font-mono text-[12.5px] text-fx-sky">{p.type}</td>
                  <td className="py-2 pr-4 font-mono text-[12.5px] text-muted-foreground">{p.def ?? "—"}</td>
                  <td className="py-2 text-muted-foreground">{p.desc}</td>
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
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"><ParticleField density={6} /></div>
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-14 lg:grid-cols-[1fr_1.05fr] lg:py-20">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-fx-sun" /> Built on Sunbeam · {ENTRIES.length} components
          </div>
          <TextGenerate as="h1" className="font-display text-[clamp(2.6rem,6vw,4.6rem)] font-medium leading-[1.02] tracking-tight" text="A UI library with light in it." highlight={["light"]} />
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Sunbeam FX adds pointer light, depth, editorial blocks, finance parts from Money New and Three.js scenes to the Sunbeam design system. Every piece reads Sunbeam's tokens, so it works in light and dark.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MovingBorder onClick={() => go("canvas")}>Open the canvas <ArrowRight className="size-4" /></MovingBorder>
            <button onClick={() => document.getElementById("install")?.scrollIntoView({ behavior: "smooth" })}
              className="h-11 rounded-full px-5 text-sm text-muted-foreground outline-none hover:bg-flat-face-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              Install
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="dark relative aspect-[5/4] overflow-hidden rounded-stage border border-border bg-background">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklab,var(--fx-sun)_18%,transparent),transparent_60%)]" />
            <Globe />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4"><TickerStrip symbols={["AAPL", "NVDA", "TSLA", "MSFT", "AMZN", "GOOGL"]} sparkline={false} /></div>
          </div>
          <StatTile className="absolute -bottom-6 -left-4 hidden w-64 shadow-4 sm:flex" label="Portfolio" value="$48,210" change={0.0182} series={priceSeries("pf", 40, 46000)} />
        </div>
      </div>
    </section>
  );
}

export function DocsPage({ section }: { section: string }) {
  useEffect(() => {
    if (!section || section === "docs") return;
    const el = document.getElementById(section);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }, [section]);
  const [active, setActive] = useState("");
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
          <nav className="sticky top-20 max-h-[calc(100dvh-6rem)] space-y-6 overflow-y-auto py-10 text-sm scrollbar-hide" aria-label="Components">
            <a href="#install" className="block text-muted-foreground hover:text-foreground">Install</a>
            {GROUPS.map((g) => (
              <div key={g.name}>
                <div className="mb-2 font-medium text-foreground">{g.name}</div>
                <ul className="space-y-0.5 border-l border-border">
                  {ENTRIES.filter((e) => e.group === g.name).map((e) => (
                    <li key={e.id}>
                      <a href={`#${e.id}`} className={cn("-ml-px block border-l py-1 pl-3 transition-colors", active === e.id ? "border-fx-sun text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>{e.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <button onClick={() => go("canvas")} className="block text-left text-muted-foreground hover:text-foreground">Canvas →</button>
          </nav>
        </aside>
        <main className="min-w-0 pb-24">
          <section id="install" className="scroll-mt-20 py-12">
            <h2 className="font-display text-4xl font-medium tracking-tight">Install</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Sunbeam FX is a workspace package beside Sunbeam. Import its stylesheet after Sunbeam's; 3D scenes come from their own entry so pages without them never load Three.js.</p>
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
                <a key={g.name} href={`#${ENTRIES.find((e) => e.group === g.name)!.id}`} className="rounded-3xl border border-border bg-card p-5 transition-shadow hover:shadow-3">
                  <div className="font-display text-xl">{g.name}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{g.blurb}</p>
                  <div className="mt-4 font-mono text-xs text-muted-foreground">{ENTRIES.filter((e) => e.group === g.name).length} parts</div>
                </a>
              ))}
            </div>
          </section>
          {GROUPS.map((g) => (
            <div key={g.name}>
              <h2 className="pb-2 pt-10 font-display text-4xl font-medium tracking-tight">{g.name}</h2>
              <p className="text-muted-foreground">{g.blurb}</p>
              {ENTRIES.filter((e) => e.group === g.name).map((e) => <Section key={e.id} e={e} />)}
            </div>
          ))}
          <p className="border-t border-border pt-8 text-xs leading-relaxed text-muted-foreground">
            Effects marked “after Aceternity” and blocks marked “after React Bits Pro” are our own code, written from the idea of the named component, not copied from it. Finance parts are abstracted from Money New. Sample posts, quotes and prices are made up for the demos.
          </p>
        </main>
      </div>
    </div>
  );
}
