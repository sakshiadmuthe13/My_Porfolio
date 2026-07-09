import { useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ theme, toggleTheme, activeId }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 mt-3">
        <div className="flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 backdrop-blur-xl bg-white/70 dark:bg-ink/60 border border-paper-line dark:border-ink-line shadow-sm">
          <button
            onClick={() => handleLinkClick("hero")}
            className="font-display font-semibold text-lg tracking-tight text-ink dark:text-paper"
            aria-label="Go to top"
          >
            <span className="text-teal-dark dark:text-teal">&lt;</span>SA
            <span className="text-teal-dark dark:text-teal">/&gt;</span>
          </button>

          <ul className="hidden lg:flex items-center gap-1 font-mono text-xs uppercase tracking-wider">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    activeId === link.id
                      ? "text-teal-dark dark:text-teal bg-teal/10"
                      : "text-slate-text hover:text-ink dark:hover:text-paper"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark and light mode"
              className="p-2 rounded-lg border border-paper-line dark:border-ink-line text-ink dark:text-paper hover:border-teal transition-colors"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg border border-paper-line dark:border-ink-line text-ink dark:text-paper"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden mt-2 rounded-2xl overflow-hidden backdrop-blur-xl bg-white/90 dark:bg-ink/90 border border-paper-line dark:border-ink-line shadow-sm">
            <ul className="flex flex-col p-2 font-mono text-sm uppercase tracking-wide">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                      activeId === link.id
                        ? "text-teal-dark dark:text-teal bg-teal/10"
                        : "text-slate-text hover:text-ink dark:hover:text-paper"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
