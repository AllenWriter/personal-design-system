import { lazy, Suspense, type ComponentProps } from "react";

const mod = () => import("@astrafoundry/fx/three");
const LGlobe = lazy(() => mod().then((m) => ({ default: m.Globe })));
const LOrb = lazy(() => mod().then((m) => ({ default: m.CeramicOrb })));
const LCoins = lazy(() => mod().then((m) => ({ default: m.CoinStack })));
const LBars = lazy(() => mod().then((m) => ({ default: m.PortfolioBars })));

function Loading() {
  return <div className="grid h-full w-full place-items-center font-mono text-xs text-muted-foreground">Loading 3D…</div>;
}

/** 3D assets load as their own chunk, the first time one is shown. */
export const Globe = (p: ComponentProps<typeof LGlobe>) => <Suspense fallback={<Loading />}><LGlobe {...p} /></Suspense>;
export const CeramicOrb = (p: ComponentProps<typeof LOrb>) => <Suspense fallback={<Loading />}><LOrb {...p} /></Suspense>;
export const CoinStack = (p: ComponentProps<typeof LCoins>) => <Suspense fallback={<Loading />}><LCoins {...p} /></Suspense>;
export const PortfolioBars = (p: ComponentProps<typeof LBars>) => <Suspense fallback={<Loading />}><LBars {...p} /></Suspense>;
