import { useState } from "react";
import useBuilderStore from "../store/useBuilderStore";

export default function Canvas() {
  const [viewMode, setViewMode] = useState("desktop");

  const siteConfig = useBuilderStore((state) => state.siteConfig);
  const activePage = useBuilderStore((state) => state.activePage);
  const saveProject = useBuilderStore((state) => state.saveProject);
  const isSaving = useBuilderStore((state) => state.isSaving);

  const currentPageData = siteConfig.pages[activePage] || [];

  const getDeviceStyles = () => {
    switch (viewMode) {
      case "mobile":
        return "w-[375px] min-h-[812px]";
      case "tablet":
        return "w-[768px] min-h-[1024px]";
      case "desktop":
      default:
        // w-full takes all horizontal space
        // aspect-video enforces a 16:9 ratio
        return "w-full aspect-video";
    }
  };

  return (
    <main className="flex-1 bg-site-text/[0.02] h-full overflow-y-auto flex flex-col items-center">
      {/* Utility Bar */}
      <div className="w-full h-16 px-8 flex justify-between items-center bg-site-bg border-b border-site-text/5 shrink-0 sticky top-0 z-20">
        <div className="text-[10px] font-bold text-site-text/40 uppercase tracking-widest flex items-center gap-2">
          Draft /{" "}
          <span className="text-site-text capitalize">
            {activePage.replace("-", " ")}
          </span>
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

      {/* The Page Container */}
      <div className="py-12 px-8 w-full flex justify-center pb-32">
        <div
          className={`${getDeviceStyles()} bg-site-bg shadow-[0_0_50px_rgba(0,0,0,0.03)] border border-site-text/5 transition-all duration-500 ease-in-out flex flex-col`}
        >
          {currentPageData.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4">
              <p className="text-[11px] font-medium text-site-text/20 uppercase tracking-[0.4em]">
                Empty Canvas
              </p>
              <p className="text-xs text-site-text/40">
                You are editing the{" "}
                <span className="font-bold capitalize">
                  {activePage.replace("-", " ")}
                </span>{" "}
                page.
              </p>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              {/* Sections will render stacked here */}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
