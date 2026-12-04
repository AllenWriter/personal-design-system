import { lazy, Suspense, useEffect } from "react";
import { DocsPage } from "./docs/docs-page.js";
import { useHash } from "./site/hash.js";

const CanvasPage = lazy(() => import("./canvas/canvas-page.js").then((m) => ({ default: m.CanvasPage })));

export function App() {
  const hash = useHash();
  const view = hash === "canvas" ? "canvas" : "docs";
  useEffect(() => {
    document.title = view === "canvas" ? "Jens' Design System · Canvas" : "Jens' Design System · Docs";
  }, [view]);
  if (view === "canvas")
    return (
      <Suspense fallback={<div className="grid h-dvh place-items-center text-sm text-muted-foreground">Opening the canvas…</div>}>
        <CanvasPage />
      </Suspense>
    );
  return <DocsPage section={hash} />;
}
