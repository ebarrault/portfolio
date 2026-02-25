import { useEffect, useRef } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";

const cardClass =
  "tech-section tech-card-bg tech-card-border-light tech-card-border-dark p-8 rounded-2xl flex flex-col items-center text-center gap-6";

function SectionCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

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
    <div ref={ref} className={cardClass}>
      {children}
    </div>
  );
}

export function Experience() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const titleClass =
    theme === "dark" ? "title-gradient-dark" : "title-gradient-light";

  return (
    <section
      id="experience"
      className="py-24 bg-white dark:bg-slate-900 relative show-pattern"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2
            id="experience-title"
            className={`text-5xl md:text-6xl font-bold mb-4 ${titleClass} transition-all duration-500`}
          >
            {t("experience.title")}
          </h2>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 rounded-full mt-4 transition-all duration-500" />
        </div>
        <div className="space-y-12 max-w-4xl mx-auto">
          <SectionCard>
            <div className="flex-shrink-0">
              <img
                src="/images/axione.svg"
                alt="Axione"
                className="max-h-24 w-auto max-w-[320px] object-contain sm:max-h-28 sm:max-w-[380px]"
              />
            </div>
            <div className="text-mode-adaptive">
              <p className="text-orange-600 dark:text-blue-400 font-medium mb-2">
                {t("experience.axione.period")}
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                {t("experience.axione.address")}
              </p>
              <p className="mb-3">{t("experience.axione.description")}</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                {t("experience.axione.tech")}
              </p>
            </div>
          </SectionCard>
          <SectionCard>
            <div className="flex-shrink-0">
              <img
                src="/images/milestone.svg"
                alt="Milestone"
                className="max-h-24 w-auto max-w-[320px] object-contain sm:max-h-28 sm:max-w-[380px]"
              />
            </div>
            <div className="text-mode-adaptive">
              <p className="text-orange-600 dark:text-blue-400 font-medium mb-2">
                {t("experience.milestone.period")}
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                {t("experience.milestone.address")}
              </p>
              <p className="mb-3">{t("experience.milestone.role")}</p>
              <p className="mb-3">{t("experience.milestone.projectLabel")}</p>
              <a
                href="https://v2.book-in-progress.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-orange-600 dark:text-blue-400 font-medium hover:underline transition-colors duration-300"
              >
                {t("experience.milestone.viewProject")}
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </SectionCard>
        </div>
      </div>
    </section>
  );
}
