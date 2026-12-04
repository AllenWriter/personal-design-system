import { lazy, Suspense, useEffect } from "react";
import { DocsPage } from "./docs/docs-page.js";
import { useHash } from "./site/hash.js";
import { useLang } from "./site/i18n.js";

const CanvasPage = lazy(() => import("./canvas/canvas-page.js").then((m) => ({ default: m.CanvasPage })));

export function App() {
  const hash = useHash();
  const view = hash === "canvas" ? "canvas" : "docs";
  const { t } = useLang();
  useEffect(() => {
    document.title = `Jens' Design System · ${view === "canvas" ? t("Canvas", "画布") : t("Docs", "文档")}`;
  }, [view, t]);
  if (view === "canvas")
    return (
      <Suspense fallback={<div className="grid h-dvh place-items-center text-sm text-muted-foreground">{t("Opening the canvas…", "正在打开画布…")}</div>}>
        <CanvasPage />
      </Suspense>
    );
  return <DocsPage section={hash} />;
}
