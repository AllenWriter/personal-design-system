import { Header } from "../site/header.js";
import { useBoards } from "./boards.js";
import { DesignCanvas } from "./engine.js";

export function CanvasPage() {
  const boards = useBoards();
  return (
    <div className="relative h-dvh overflow-hidden">
      <div className="h-full"><DesignCanvas boards={boards} /></div>
      <Header view="canvas" className="absolute inset-x-0 top-0" />
    </div>
  );
}
