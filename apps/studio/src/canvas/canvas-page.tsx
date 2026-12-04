import { Header } from "../site/header.js";
import { useBoards } from "./boards.js";
import { DesignCanvas } from "./engine.js";

export function CanvasPage() {
  const boards = useBoards();
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Header view="canvas" className="shrink-0" />
      <div className="min-h-0 flex-1"><DesignCanvas boards={boards} /></div>
    </div>
  );
}
