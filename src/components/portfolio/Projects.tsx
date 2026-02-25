import { useEffect, useRef } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";

export function Projects() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const titleClass =
    theme === "dark" ? "title-gradient-dark" : "title-gradient-light";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-slate-900 relative show-pattern"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2
            id="projects-title"
            className={`text-5xl md:text-6xl font-bold mb-4 ${titleClass} transition-all duration-500`}
          >
            {t("projects.title")}
          </h2>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 rounded-full mt-4 transition-all duration-500" />
        </div>
        <div className="max-w-2xl mx-auto">
          <div
            ref={ref}
            className="tech-section tech-card-bg tech-card-border-light tech-card-border-dark p-8 rounded-2xl text-center"
          >
            <h3 className="text-2xl font-bold text-mode-adaptive mb-4">
              {t("projects.bookInProgress.name")}
            </h3>
            <p className="text-mode-adaptive mb-6">
              {t("projects.bookInProgress.description")}
            </p>
            <a
              href="https://v2.book-in-progress.com/about"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-submit inline-block px-8 py-3 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              {t("projects.bookInProgress.viewProject")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
