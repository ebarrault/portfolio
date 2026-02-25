import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";

export function About() {
  const { theme } = useTheme();
  const { t, tHtml } = useI18n();
  const titleClass =
    theme === "dark" ? "title-gradient-dark" : "title-gradient-light";

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-900 relative show-pattern"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            id="about-title"
            className={`text-5xl md:text-6xl font-bold mb-4 ${titleClass} transition-all duration-500`}
          >
            {t("about.title")}
          </h2>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 rounded-full transition-all duration-500" />
        </div>
        <div className="md:flex md:items-center md:gap-16 max-w-5xl mx-auto">
          <div className="md:w-1/3 text-center mb-12 md:mb-0">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 rounded-full blur-2xl opacity-50 animate-pulse transition-all duration-500" />
              <img
                src="/images/BARRAULT_Erwan.jpg"
                alt="Photo de profil"
                className="relative w-64 h-64 mx-auto rounded-full shadow-2xl object-cover border-4 border-white dark:border-slate-800"
              />
            </div>
          </div>
          <div className="md:w-2/3 text-lg leading-relaxed space-y-6 text-mode-adaptive">
            <p
              className="text-xl"
              dangerouslySetInnerHTML={{ __html: tHtml("about.paragraph1") }}
            />
            <p
              dangerouslySetInnerHTML={{ __html: tHtml("about.paragraph2") }}
            />
            <p
              dangerouslySetInnerHTML={{ __html: tHtml("about.paragraph3") }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
