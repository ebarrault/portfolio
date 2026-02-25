import { useEffect, useRef } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";
import {
  skillsLanguages,
  skillsFrontend,
  skillsBackend,
  skillsDatabase,
  skillsTools,
} from "./skillsData";

const cardClass =
  "tech-card tech-card-bg tech-card-border-light tech-card-border-dark p-6 rounded-2xl text-center";

function TechCard({
  name,
  img,
  index,
  whiteInDark,
}: {
  name: string;
  img: string;
  index: number;
  whiteInDark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = document.getElementById("skills");
    if (!parent) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cards = parent.querySelectorAll(".tech-card");
          cards.forEach((card, i) => {
            (card as HTMLElement).style.setProperty(
              "--card-delay",
              `${i * 0.06}s`
            );
            card.classList.add("visible");
          });
          observer.disconnect();
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cardClass} style={{ transitionDelay: `${index * 0.06}s` }}>
      <img
        src={img}
        alt={name}
        className={`w-16 h-16 mx-auto mb-4 ${whiteInDark ? "tech-logo-white-in-dark" : ""}`}
      />
      <p className="font-semibold">{name}</p>
    </div>
  );
}

function SkillSubsection({
  titleKey,
  descKey,
  items,
}: {
  titleKey: string;
  descKey: string;
  items: { name: string; img: string; whiteInDark?: boolean }[];
}) {
  const { t } = useI18n();
  return (
    <div className="tech-section mb-24">
      <div className="text-center mb-12">
        <p className="text-2xl font-semibold text-mode-adaptive mb-4">
          {t(titleKey)}
        </p>
        <p className="text-lg text-mode-adaptive max-w-2xl mx-auto transition-colors duration-300">
          {t(descKey)}
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {items.map((item, i) => (
          <TechCard
            key={item.name}
            name={item.name}
            img={item.img}
            index={i}
            whiteInDark={item.whiteInDark}
          />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const titleClass =
    theme === "dark" ? "title-gradient-dark" : "title-gradient-light";

  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-slate-900 relative show-pattern"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2
            id="skills-title"
            className={`text-5xl md:text-6xl font-bold mb-4 ${titleClass} transition-all duration-500`}
          >
            {t("skills.title")}
          </h2>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 rounded-full mt-4 transition-all duration-500" />
        </div>
        <SkillSubsection
          titleKey="skills.languages.title"
          descKey="skills.languages.description"
          items={skillsLanguages}
        />
        <SkillSubsection
          titleKey="skills.frontend.title"
          descKey="skills.frontend.description"
          items={skillsFrontend}
        />
        <SkillSubsection
          titleKey="skills.backend.title"
          descKey="skills.backend.description"
          items={skillsBackend}
        />
        <SkillSubsection
          titleKey="skills.database.title"
          descKey="skills.database.description"
          items={skillsDatabase}
        />
        <SkillSubsection
          titleKey="skills.tools.title"
          descKey="skills.tools.description"
          items={skillsTools}
        />
      </div>
    </section>
  );
}
