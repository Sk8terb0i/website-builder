import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import useBuilderStore from "./store/useBuilderStore";

function App() {
  const { mode, theme } = useBuilderStore((state) => state.siteConfig);

  // Select the colors based on the current mode
  const colors = theme[mode];

  const dynamicThemeStyles = {
    "--theme-text": colors.text,
    "--theme-bg": colors.background,
    "--theme-primary": colors.primary,
    "--theme-secondary": colors.secondary,
    "--theme-accent": colors.accent,
  };

  return (
    <div
      className="flex h-screen w-screen overflow-hidden bg-site-bg text-site-text font-sans transition-colors duration-500"
      style={dynamicThemeStyles}
    >
      <Sidebar />
      <Canvas />
    </div>
  );
}

export default App;
