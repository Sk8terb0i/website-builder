import { useState } from "react";
import useBuilderStore from "../store/useBuilderStore";

export default function Canvas() {
  const [viewMode, setViewMode] = useState("desktop");
  const siteConfig = useBuilderStore((state) => state.siteConfig);
  const saveProject = useBuilderStore((state) => state.saveProject);
  const isSaving = useBuilderStore((state) => state.isSaving);

  const getCanvasWidth = () => {
    switch (viewMode) {
      case "mobile":
        return "max-w-[375px]";
      case "tablet":
        return "max-w-[768px]";
      default:
        return "max-w-5xl";
    }
  };

  return (
    <main className="flex-1 bg-site-text/[0.02] h-full overflow-y-auto flex flex-col items-center">
      {/* Utility Bar */}
      <div className="w-full h-16 px-8 flex justify-between items-center bg-site-bg border-b border-site-text/5">
        <div className="text-[10px] font-bold text-site-text/40 uppercase tracking-widest">
          Draft / <span className="text-site-text">Index</span>
        </div>

        <div className="flex gap-6">
          {["desktop", "tablet", "mobile"].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                viewMode === mode
                  ? "text-site-primary"
                  : "text-site-text/20 hover:text-site-text/50"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <button
          onClick={saveProject}
          disabled={isSaving}
          className="bg-site-primary text-site-bg px-5 py-2 text-[10px] font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-md disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save Project"}
        </button>
      </div>

      {/* The Page */}
      <div className="py-20 w-full flex justify-center">
        <div
          className={`${getCanvasWidth()} w-full bg-site-bg min-h-[70vh] shadow-[0_0_50px_rgba(0,0,0,0.02)] border border-site-text/5 transition-all duration-700 ease-in-out`}
        >
          {siteConfig.pages.home.length === 0 ? (
            <div className="flex items-center justify-center min-h-[70vh]">
              <p className="text-[11px] font-medium text-site-text/20 uppercase tracking-[0.4em]">
                Empty Canvas
              </p>
            </div>
          ) : (
            <div>{/* Sections will render here */}</div>
          )}
        </div>
      </div>
    </main>
  );
}
