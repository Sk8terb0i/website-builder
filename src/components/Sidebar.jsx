import ThemeEditor from "./ThemeEditor";

export default function Sidebar() {
  return (
    <aside className="w-72 bg-site-bg border-r border-site-text/5 flex flex-col h-full z-10">
      <div className="h-16 flex items-center px-8 border-b border-site-text/5">
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-site-text/80">
          Studio<span className="text-site-primary">.</span>
        </span>
      </div>

      <ThemeEditor />

      <div className="flex-1 px-8 py-8 space-y-12">
        <section>
          <h4 className="text-[10px] font-bold text-site-text/30 uppercase tracking-widest mb-6">
            Sections
          </h4>
          <button className="text-xs font-medium text-site-primary hover:text-site-text transition-colors cursor-pointer flex items-center gap-2">
            <span className="text-lg">+</span> Add Section
          </button>
        </section>

        <section>
          <h4 className="text-[10px] font-bold text-site-text/30 uppercase tracking-widest mb-4">
            Pages
          </h4>
          <ul className="space-y-3 text-xs font-medium text-site-text/60">
            <li className="text-site-text cursor-pointer italic">Home</li>
            <li className="hover:text-site-text cursor-pointer transition-colors">
              About
            </li>
            <li className="hover:text-site-text cursor-pointer transition-colors">
              Contact
            </li>
          </ul>
        </section>
      </div>
    </aside>
  );
}
