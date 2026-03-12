import { create } from "zustand";
import tinycolor from "tinycolor2"; // Import the color library
import { saveProjectToFirebase } from "../firebase";

const defaultTheme = {
  light: {
    text: "#110d19",
    background: "#f4f2f8",
    primary: "#765ba9",
    secondary: "#cebba2",
    accent: "#b4bf86",
  },
  dark: {
    text: "#ebe7f3",
    background: "#09070d",
    primary: "#7156a4",
    secondary: "#5e4a31",
    accent: "#6d783f",
  },
};

// --- THE MAGIC COLOR GENERATOR ---
const generateDarkMode = (lightColors) => {
  // Helper to keep Hue/Sat the same, but invert the Lightness across the 50% line
  const invertLightness = (hex) => {
    const color = tinycolor(hex).toHsl();
    color.l = 1 - color.l; // Inverts the lightness (e.g., 0.72 becomes 0.28)
    return tinycolor(color).toHexString();
  };

  return {
    // Background becomes the text color (slightly darkened for rich black)
    background: tinycolor(lightColors.text).darken(3).toHexString(),
    // Text becomes the background color (slightly darkened to avoid glowing white text)
    text: tinycolor(lightColors.background).darken(2).toHexString(),
    // Accents invert their lightness mathematically
    primary: invertLightness(lightColors.primary),
    secondary: invertLightness(lightColors.secondary),
    accent: invertLightness(lightColors.accent),
  };
};

const useBuilderStore = create((set, get) => ({
  siteConfig: {
    siteName: "My Studio Project",
    mode: "light",
    theme: JSON.parse(JSON.stringify(defaultTheme)),
    pages: { home: [], about: [] },
  },

  isSaving: false,

  setMode: (mode) =>
    set((state) => ({
      siteConfig: { ...state.siteConfig, mode },
    })),

  // --- UPDATED THEME FUNCTION ---
  updateTheme: (mode, newColors) =>
    set((state) => {
      const updatedTheme = { ...state.siteConfig.theme };

      // 1. Update the mode we are currently editing
      updatedTheme[mode] = { ...updatedTheme[mode], ...newColors };

      // 2. If we are editing Light mode, automatically recalculate Dark mode!
      if (mode === "light") {
        updatedTheme.dark = generateDarkMode(updatedTheme.light);
      }

      return {
        siteConfig: { ...state.siteConfig, theme: updatedTheme },
      };
    }),

  resetTheme: () =>
    set((state) => ({
      siteConfig: {
        ...state.siteConfig,
        theme: JSON.parse(JSON.stringify(defaultTheme)),
      },
    })),

  saveProject: async () => {
    set({ isSaving: true });

    try {
      const currentConfig = get().siteConfig;
      // We use a dummy ID "user_123" for now.
      const success = await saveProjectToFirebase("user_123", currentConfig);

      if (success) {
        alert("Project saved successfully!");
      } else {
        alert("Failed to save. Check your Firebase Security Rules or console.");
      }
    } catch (err) {
      console.error("Save action failed:", err);
    } finally {
      // This guarantees the button stops saying "Saving..." no matter what
      set({ isSaving: false });
    }
  },

  addSection: (pageName, sectionData /* ... keep existing ... */) =>
    set((state) => ({
      siteConfig: {
        ...state.siteConfig,
        pages: {
          ...state.siteConfig.pages,
          [pageName]: [...state.siteConfig.pages[pageName], sectionData],
        },
      },
    })),
}));

export default useBuilderStore;
