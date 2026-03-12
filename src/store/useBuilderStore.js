import { create } from "zustand";

const useBuilderStore = create((set) => ({
  // The global state of the user's website
  siteConfig: {
    siteName: "My New Website",
    mode: "light", // 'light' or 'dark'
    theme: {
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
    },
    pages: {
      home: [],
      about: [],
    },
  },

  // Actions to modify the state
  updateTheme: (newColors) =>
    set((state) => ({
      siteConfig: {
        ...state.siteConfig,
        theme: { ...state.siteConfig.theme, ...newColors },
      },
    })),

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
          pages: {
            ...state.siteConfig.pages,
            [pageName]: updatedPage,
          },
        },
      };
    }),
}));

export default useBuilderStore;
