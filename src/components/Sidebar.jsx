import { useState } from "react";
import ThemeEditor from "./ThemeEditor";
import useBuilderStore from "../store/useBuilderStore";

export default function Sidebar() {
  const { siteConfig, activePage } = useBuilderStore();
  const setActivePage = useBuilderStore((state) => state.setActivePage);
  const addPage = useBuilderStore((state) => state.addPage);
  const removePage = useBuilderStore((state) => state.removePage);

  const [isAddingPage, setIsAddingPage] = useState(false);
  const [newPageName, setNewPageName] = useState("");

  const handleAddPage = (e) => {
    e.preventDefault();
    if (newPageName.trim()) {
      addPage(newPageName.trim());
      setNewPageName("");
      setIsAddingPage(false);
    }
  };

  // Extract page keys (e.g., ['home', 'about', 'contact'])
  const pages = Object.keys(siteConfig.pages);

  return (
    <aside className="w-72 bg-site-bg border-r border-site-text/5 flex flex-col h-full z-10">
      <div className="h-16 flex items-center px-8 border-b border-site-text/5">
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-site-text/80">
          Studio<span className="text-site-primary">.</span>
        </span>
      </div>

      <ThemeEditor />

      <div className="flex-1 px-8 py-8 space-y-12 overflow-y-auto">
        <section>
          <h4 className="text-[10px] font-bold text-site-text/30 uppercase tracking-widest mb-6">
            Sections
          </h4>
          <button className="text-xs font-medium text-site-primary hover:text-site-text transition-colors cursor-pointer flex items-center gap-2">
            <span className="text-lg">+</span> Add Section
          </button>
        </section>

        {/* --- PAGE MANAGEMENT --- */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-[10px] font-bold text-site-text/30 uppercase tracking-widest">
              Pages
            </h4>
            <button
              onClick={() => setIsAddingPage(!isAddingPage)}
              className="text-[10px] text-site-text/30 hover:text-site-primary cursor-pointer transition-colors"
            >
              {isAddingPage ? "Cancel" : "+ Add"}
            </button>
          </div>

          <ul className="space-y-2 text-xs font-medium">
            {pages.map((pageId) => (
              <li
                key={pageId}
                className={`group flex justify-between items-center py-1.5 px-2 -mx-2 rounded cursor-pointer transition-colors ${
                  activePage === pageId
                    ? "bg-site-text/5 text-site-text"
                    : "text-site-text/50 hover:text-site-text hover:bg-site-text/[0.02]"
                }`}
                onClick={() => setActivePage(pageId)}
              >
                <span className="capitalize">{pageId.replace("-", " ")}</span>

                {/* Delete button (hidden on 'home') */}
                {pageId !== "home" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents selecting the page when trying to delete it
                      removePage(pageId);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-site-text/30 hover:text-red-500 transition-all px-2"
                    title="Delete Page"
                  >
                    ×
                  </button>
                )}
              </li>
            ))}
          </ul>

          {/* New Page Input Form */}
          {isAddingPage && (
            <form onSubmit={handleAddPage} className="mt-3">
              <input
                type="text"
                autoFocus
                placeholder="Page name (e.g. Portfolio)"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                className="w-full bg-transparent border-b border-site-text/20 text-xs text-site-text py-1 outline-none focus:border-site-primary transition-colors placeholder:text-site-text/20"
              />
            </form>
          )}
        </section>
      </div>
    </aside>
  );
}
