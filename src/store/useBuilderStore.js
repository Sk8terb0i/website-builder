import { create } from "zustand";

const useBuilderStore = create((set) => ({
  // The global state of the user's website
  siteConfig: {
    siteName: "My New Website",
    language: "en",
    pages: {
      home: [
        // We will push objects here when a user adds a section!
        // Example: { id: 1, type: 'HeroA', props: { title: 'Hello' } }
      ],
      about: [],
    },
  },

  // Actions to modify the state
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
