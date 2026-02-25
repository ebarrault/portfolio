import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";
import { NavLink } from "./NavLink";

const navItems = [
  { id: "home", key: "nav.home" },
  { id: "about", key: "nav.about" },
  { id: "skills", key: "nav.skills" },
  { id: "experience", key: "nav.experience" },
  { id: "projects", key: "nav.projects" },
  { id: "contact", key: "nav.contact" },
] as const;

export function Navbar() {
  const { toggleTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const closeMobile = () => setMobileOpen(false);
  const otherLocale = locale === "fr" ? "en" : "fr";

  return (
    <nav className="portfolio-nav fixed w-full glass shadow-lg z-50 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center relative">
        <NavLink
          to="#home"
          onNavigate={closeMobile}
          className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 font-bold text-2xl hover:scale-105 transition-transform duration-300 flex-shrink-0"
        >
          Erwan Barrault
        </NavLink>
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-6">
          {navItems.map(({ id, key }) => (
            <NavLink
              key={id}
              to={`#${id}`}
              className="text-mode-adaptive hover:text-orange-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium relative group"
            >
              {t(key)}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-600 dark:from-blue-500 dark:to-purple-500 group-hover:w-full transition-all duration-300" />
            </NavLink>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle-btn p-2 rounded-lg hover:opacity-90 transition-all duration-300"
            aria-label="Toggle theme"
          >
            <svg
              className="w-5 h-5 text-white block dark:hidden"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg
              className="w-5 h-5 text-white hidden dark:block"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-0.5 p-1.5 rounded hover:bg-white/20 transition-colors text-xl leading-none"
              aria-haspopup="true"
              aria-expanded={langOpen}
              aria-label="Choisir la langue"
            >
              <span>{locale === "fr" ? "🇫🇷" : "🇬🇧"}</span>
              <svg
                className="w-4 h-4 text-white opacity-80"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`absolute right-0 top-full mt-1 py-1 rounded-lg shadow-xl border border-white/10 min-w-[3.5rem] text-center z-50 lang-dropdown-bg ${
                langOpen ? "" : "hidden"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setLocale(otherLocale);
                  setLangOpen(false);
                }}
                className="w-full px-3 py-2 text-xl hover:bg-white/20 transition-colors rounded-lg"
                title={otherLocale === "fr" ? "Français" : "English"}
              >
                {otherLocale === "fr" ? "🇫🇷" : "🇬🇧"}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden focus:outline-none p-2 rounded-lg hover:bg-white/20 transition-colors duration-300 ml-1"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className={`md:hidden px-6 pb-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md ${mobileOpen ? "" : "hidden"}`}
      >
        {navItems.map(({ id, key }) => (
          <NavLink
            key={id}
            to={`#${id}`}
            onNavigate={closeMobile}
            className="block py-3 text-mode-adaptive hover:text-orange-600 dark:hover:text-blue-400 transition-colors duration-300 border-b border-gray-200 dark:border-gray-700"
          >
            {t(key)}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
