import { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import useBuilderStore from "./store/useBuilderStore";

function App() {
  const { mode, theme } = useBuilderStore((state) => state.siteConfig);
  const colors = theme[mode];

  // This hook grabs the colors and forces them into the global HTML root
  // every time the mode or the theme colors change.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--theme-text", colors.text);
    root.style.setProperty("--theme-bg", colors.background);
    root.style.setProperty("--theme-primary", colors.primary);
    root.style.setProperty("--theme-secondary", colors.secondary);
    root.style.setProperty("--theme-accent", colors.accent);
  }, [colors]);

  return (
    // We removed the inline style={} from here. Tailwind will now grab the colors from the root!
    <div className="flex h-screen w-screen overflow-hidden bg-site-bg text-site-text font-sans transition-colors duration-500">
      <Sidebar />
      <Canvas />
    </div>
  );
}

export default App;
