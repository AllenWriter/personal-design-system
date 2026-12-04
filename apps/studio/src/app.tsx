import { lazy, Suspense, useEffect } from "react";
import { DocsPage } from "./docs/docs-page.js";
import { useHash } from "./site/hash.js";
import { useLang } from "./site/i18n.js";

const LabPage = lazy(() => import("./lab/lab-page.js").then((m) => ({ default: m.LabPage })));
const CanvasPage = lazy(() => import("./canvas/canvas-page.js").then((m) => ({ default: m.CanvasPage })));

export function App() {
  const hash = useHash();
  const view = hash === "canvas" ? "canvas" : hash === "lab" ? "lab" : "docs";
  const { t } = useLang();
  useEffect(() => {
    document.title = `Jens' Design System · ${view === "canvas" ? t("Canvas", "画布") : view === "lab" ? t("3D Lab", "3D 实验室") : t("Docs", "文档")}`;
  }, [view, t]);
  if (view === "canvas")
    return (
      <Suspense fallback={<div className="grid h-dvh place-items-center text-sm text-muted-foreground">{t("Opening the canvas…", "正在打开画布…")}</div>}>
        <CanvasPage />
      </Suspense>
    );
  if (view === "lab")
    return (
      <Suspense fallback={<div className="grid h-dvh place-items-center text-sm text-muted-foreground">{t("Opening the lab…", "正在打开 3D 实验室…")}</div>}>
        <LabPage />
      </Suspense>
    );
  return <DocsPage section={hash} />;
}
