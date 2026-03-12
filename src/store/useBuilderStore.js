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
    pages: { home: [], about: [] }, // Pages hold arrays of sections
  },

  // UI State (Not saved to Firebase)
  isSaving: false,
  activePage: "home", // Tracks which page is currently on the canvas

  // --- ACTIONS ---
  setMode: (mode) =>
    set((state) => ({ siteConfig: { ...state.siteConfig, mode } })),

  setActivePage: (pageId) => set({ activePage: pageId }),

  // Page Management
  addPage: (pageName) =>
    set((state) => {
      // Format the name to be a clean ID (e.g., "Contact Us" -> "contact-us")
      const pageId = pageName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-");
      if (!pageId || state.siteConfig.pages[pageId]) return state; // Prevent empty or duplicate pages

      return {
        siteConfig: {
          ...state.siteConfig,
          pages: { ...state.siteConfig.pages, [pageId]: [] },
        },
        activePage: pageId, // Automatically switch to the new page
      };
    }),

  removePage: (pageId) =>
    set((state) => {
      if (pageId === "home") return state; // Protect the home page from deletion

      const newPages = { ...state.siteConfig.pages };
      delete newPages[pageId];

      return {
        siteConfig: { ...state.siteConfig, pages: newPages },
        // If they deleted the page they were looking at, bounce them back to home
        activePage: state.activePage === pageId ? "home" : state.activePage,
      };
    }),

  updateTheme: (mode, newColors) =>
    set((state) => {
      const updatedTheme = { ...state.siteConfig.theme };
      updatedTheme[mode] = { ...updatedTheme[mode], ...newColors };
      if (mode === "light")
        updatedTheme.dark = generateDarkMode(updatedTheme.light);
      return { siteConfig: { ...state.siteConfig, theme: updatedTheme } };
    }),

  resetTheme: () =>
    set((state) => ({
      siteConfig: {
        ...state.siteConfig,
        theme: JSON.parse(JSON.stringify(defaultTheme)),
      },
    })),
  saveProject: async () => {
    /* ... Keep your existing save logic ... */
  },
  addSection: (pageName, sectionData) => {
    /* ... Keep existing ... */
  },
}));

export default useBuilderStore;
