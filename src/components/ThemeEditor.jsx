import { useState } from "react";
import useBuilderStore from "../store/useBuilderStore";

export default function ThemeEditor() {
  const { mode, theme } = useBuilderStore((state) => state.siteConfig);
  const setMode = useBuilderStore((state) => state.setMode);
  const updateTheme = useBuilderStore((state) => state.updateTheme);
  const resetTheme = useBuilderStore((state) => state.resetTheme);

  const [isCollapsed, setIsCollapsed] = useState(false);
  const currentColors = theme[mode];

  // Helper to ensure the toggle definitely fires
  const handleToggleMode = () => {
    const newMode = mode === "light" ? "dark" : "light";
    console.log("Switching mode to:", newMode); // Check your console!
    setMode(newMode);
  };

  return (
    <div className="px-8 py-6 border-b border-site-text/5 bg-site-bg">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[10px] font-bold text-site-text/30 uppercase tracking-widest">
          Theme
        </h3>

        <div className="flex items-center gap-4">
          {/* BULLETPROOF BUTTON TOGGLE */}
          <button
            onClick={handleToggleMode}
            title={`Switch to ${mode === "light" ? "Dark" : "Light"} Mode`}
            className="w-8 h-4 bg-site-text/20 rounded-full relative flex items-center cursor-pointer transition-colors hover:brightness-110"
          >
            <div
              className={`absolute w-4 h-4 rounded-full bg-site-bg shadow transition-all duration-300 ${
                mode === "dark"
                  ? "translate-x-4 bg-site-primary"
                  : "translate-x-0"
              }`}
            />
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
        className={`flex ${isCollapsed ? "flex-row gap-2" : "flex-col gap-4"} transition-all duration-300`}
      >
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

            <div className="flex items-center gap-3">
              {!isCollapsed && (
                <span className="text-[9px] font-mono text-site-text/30 uppercase tracking-tighter">
                  {value}
                </span>
              )}
              <div className="relative w-5 h-5 rounded-full overflow-hidden border border-site-text/20 shadow-sm transition-transform hover:scale-110">
                <input
                  type="color"
                  value={value}
                  onChange={(e) => updateTheme(mode, { [key]: e.target.value })}
                  className="absolute inset-0 opacity-0 cursor-pointer scale-150"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ backgroundColor: value }}
                />
              </div>
            </div>
          </div>
        ))}

        {!isCollapsed && (
          <button
            onClick={resetTheme}
            className="mt-2 text-[9px] font-bold text-site-text/30 hover:text-site-primary uppercase tracking-widest text-left transition-colors cursor-pointer"
          >
            Reset to Default
          </button>
        )}
      </div>
    </div>
  );
}
