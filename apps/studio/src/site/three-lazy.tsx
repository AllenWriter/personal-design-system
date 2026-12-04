import { lazy, Suspense, type ComponentProps } from "react";

const mod = () => import("@astrafoundry/fx/three");
const LGlobe = lazy(() => mod().then((m) => ({ default: m.Globe })));
const LOrb = lazy(() => mod().then((m) => ({ default: m.CeramicOrb })));
const LCoins = lazy(() => mod().then((m) => ({ default: m.CoinStack })));
const LBars = lazy(() => mod().then((m) => ({ default: m.PortfolioBars })));
const LGlass = lazy(() => mod().then((m) => ({ default: m.GlassOrb })));
const LKnot = lazy(() => mod().then((m) => ({ default: m.IridescentKnot })));
const LCards = lazy(() => mod().then((m) => ({ default: m.CardStack })));
const LVol = lazy(() => mod().then((m) => ({ default: m.VolSurface })));

function Loading() {
  return <div className="grid h-full w-full place-items-center font-mono text-xs text-muted-foreground">Loading 3D…</div>;
}

/** 3D assets load as their own chunk, the first time one is shown. */
export const Globe = (p: ComponentProps<typeof LGlobe>) => <Suspense fallback={<Loading />}><LGlobe {...p} /></Suspense>;
export const CeramicOrb = (p: ComponentProps<typeof LOrb>) => <Suspense fallback={<Loading />}><LOrb {...p} /></Suspense>;
export const CoinStack = (p: ComponentProps<typeof LCoins>) => <Suspense fallback={<Loading />}><LCoins {...p} /></Suspense>;
export const PortfolioBars = (p: ComponentProps<typeof LBars>) => <Suspense fallback={<Loading />}><LBars {...p} /></Suspense>;
export const GlassOrb = (p: ComponentProps<typeof LGlass>) => <Suspense fallback={<Loading />}><LGlass {...p} /></Suspense>;
export const IridescentKnot = (p: ComponentProps<typeof LKnot>) => <Suspense fallback={<Loading />}><LKnot {...p} /></Suspense>;
export const CardStack = (p: ComponentProps<typeof LCards>) => <Suspense fallback={<Loading />}><LCards {...p} /></Suspense>;
export const VolSurface = (p: ComponentProps<typeof LVol>) => <Suspense fallback={<Loading />}><LVol {...p} /></Suspense>;
