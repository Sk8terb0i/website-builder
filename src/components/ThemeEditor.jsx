import { useState } from "react";
import useBuilderStore from "../store/useBuilderStore";

export default function ThemeEditor() {
  // Grab both 'mode' and 'theme' from the store
  const { mode, theme } = useBuilderStore((state) => state.siteConfig);
  const setMode = useBuilderStore((state) => state.setMode);
  const updateTheme = useBuilderStore((state) => state.updateTheme);

  const [isCollapsed, setIsCollapsed] = useState(true);

  // Only grab the 5 colors for the mode we are currently looking at!
  const currentColors = theme[mode];

  return (
    <div className="px-8 py-6 border-b border-site-text/5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[10px] font-bold text-site-text/30 uppercase tracking-widest">
          Theme
        </h3>

        <div className="flex items-center gap-4">
          {/* Toggle between Light and Dark mode */}
          <button
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
            className="text-[9px] font-bold uppercase tracking-widest text-site-primary hover:opacity-70 cursor-pointer transition-opacity"
          >
            {mode === "light" ? "Go Dark" : "Go Light"}
          </button>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-xs text-site-text/20 hover:text-site-primary cursor-pointer transition-colors"
          >
            {isCollapsed ? "+" : "−"}
          </button>
        </div>
      </div>

      <div
        className={`flex ${isCollapsed ? "flex-row gap-2" : "flex-col gap-4"} transition-all`}
      >
        {/* Loop through currentColors instead of the whole theme object */}
        {Object.entries(currentColors).map(([key, value]) => (
          <div
            key={key}
            className={`flex items-center ${isCollapsed ? "" : "justify-between"}`}
          >
            {!isCollapsed && (
              <span className="text-[10px] font-medium text-site-text/60 capitalize">
                {key}
              </span>
            )}
            <div className="relative w-4 h-4 rounded-full overflow-hidden border border-site-text/5 shadow-sm">
              <input
                type="color"
                value={value}
                /* Pass the mode so the store knows which one to update */
                onChange={(e) => updateTheme(mode, { [key]: e.target.value })}
                className="absolute inset-0 opacity-0 cursor-pointer scale-150"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ backgroundColor: value }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
