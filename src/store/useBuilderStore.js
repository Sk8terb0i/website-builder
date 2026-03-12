import { create } from "zustand";
import tinycolor from "tinycolor2";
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

const generateDarkMode = (lightColors) => {
  const invertLightness = (hex) => {
    const color = tinycolor(hex).toHsl();
    color.l = 1 - color.l;
    return tinycolor(color).toHexString();
  };
  return {
    background: tinycolor(lightColors.text).darken(3).toHexString(),
    text: tinycolor(lightColors.background).darken(2).toHexString(),
    primary: invertLightness(lightColors.primary),
    secondary: invertLightness(lightColors.secondary),
    accent: invertLightness(lightColors.accent),
  };
};

const useBuilderStore = create((set, get) => ({
  // --- STATE ---
  siteConfig: {
    siteName: "My Studio Project",
    mode: "light",
    theme: JSON.parse(JSON.stringify(defaultTheme)),
    pages: { home: [], about: [] },
  },

  // UI State (Not saved to Firebase)
  isSaving: false,
  activePage: "home",

  // --- ACTIONS ---
  setMode: (mode) =>
    set((state) => ({ siteConfig: { ...state.siteConfig, mode } })),

  setActivePage: (pageId) => set({ activePage: pageId }),

  // Page Management
  addPage: (pageName) =>
    set((state) => {
      const pageId = pageName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-");

      if (!pageId || state.siteConfig.pages[pageId]) return state;

      return {
        siteConfig: {
          ...state.siteConfig,
          pages: { ...state.siteConfig.pages, [pageId]: [] },
        },
        activePage: pageId,
      };
    }),

  removePage: (pageId) =>
    set((state) => {
      if (pageId === "home") return state;

      const newPages = { ...state.siteConfig.pages };
      delete newPages[pageId];

      return {
        siteConfig: { ...state.siteConfig, pages: newPages },
        activePage: state.activePage === pageId ? "home" : state.activePage,
      };
    }),

  updateTheme: (mode, newColors) =>
    set((state) => {
      const updatedTheme = { ...state.siteConfig.theme };
      updatedTheme[mode] = { ...updatedTheme[mode], ...newColors };

      if (mode === "light") {
        updatedTheme.dark = generateDarkMode(updatedTheme.light);
      }

      return { siteConfig: { ...state.siteConfig, theme: updatedTheme } };
    }),

  resetTheme: () =>
    set((state) => ({
      siteConfig: {
        ...state.siteConfig,
        theme: JSON.parse(JSON.stringify(defaultTheme)),
      },
    })),

  // Firebase Save
  saveProject: async () => {
    console.log("Zustand: Save action triggered!");
    set({ isSaving: true });

    try {
      const currentConfig = get().siteConfig;
      const success = await saveProjectToFirebase("user_123", currentConfig);

      if (success) {
        alert("Awesome! Project saved successfully!");
      } else {
        alert("Uh oh, failed to save. Check the console.");
      }
    } catch (err) {
      console.error("Zustand Save Error:", err);
      alert("A critical error occurred while saving.");
    } finally {
      set({ isSaving: false });
    }
  },

  // Restored Section Management
  addSection: (pageName, sectionData) =>
    set((state) => ({
      siteConfig: {
        ...state.siteConfig,
        pages: {
          ...state.siteConfig.pages,
          [pageName]: [...state.siteConfig.pages[pageName], sectionData],
        },
      },
    })),

  updateSectionProps: (pageName, sectionId, newProps) =>
    set((state) => {
      const updatedPage = state.siteConfig.pages[pageName].map((section) =>
        section.id === sectionId
          ? { ...section, props: { ...section.props, ...newProps } }
          : section,
      );

      return {
        siteConfig: {
          ...state.siteConfig,
          pages: { ...state.siteConfig.pages, [pageName]: updatedPage },
        },
      };
    }),
}));

export default useBuilderStore;
