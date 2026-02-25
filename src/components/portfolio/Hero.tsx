import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";
import { NavLink } from "./NavLink";

export function Hero() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const bgClass = theme === "dark" ? "galaxy-bg-dark" : "galaxy-bg-light";

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-white relative overflow-hidden"
    >
      <div
        className={`absolute inset-0 ${bgClass} transition-all duration-500`}
      />
      <div className="absolute inset-0 bg-black/20 dark:bg-black/30 transition-opacity duration-500" />
      <div className="text-center relative z-10 px-6">
        <h1 className="text-6xl md:text-8xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-orange-200 to-amber-200 dark:from-white dark:via-blue-200 dark:to-purple-200 drop-shadow-2xl transition-all duration-500">
          Barrault Erwan
        </h1>
        <p className="text-2xl md:text-4xl mb-4 font-light opacity-90">
          {t("hero.subtitle")}
        </p>
        <p className="text-xl md:text-2xl mb-12 font-light opacity-80">
          {t("hero.subtitle2")}
        </p>
        <NavLink
          to="#contact"
          className="inline-block px-10 py-4 bg-white/20 dark:bg-white/10 backdrop-blur-md text-white rounded-full font-semibold shadow-xl hover:shadow-2xl hover:bg-white/30 dark:hover:bg-white/20 transform hover:-translate-y-2 transition-all duration-300 border border-white/30"
        >
          {t("hero.cta")}
        </NavLink>
      </div>
    </section>
  );
}
