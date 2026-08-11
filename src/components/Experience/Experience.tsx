import "./Experience.css";

import { useLanguage } from "../../context/LanguageContext";

const career = [
  {
    ru: "Маркетолог-аналитик",
    en: "Marketing Analyst",
  },
  {
    ru: "Помощник заместителя генерального директора по стратегии",
    en: "Assistant to the Deputy CEO for Strategy",
  },
  {
    ru: "Руководитель направления по расширению ассортиментного портфеля",
    en: "Portfolio Expansion Lead",
  },
  {
    ru: "Бренд-менеджер",
    en: "Brand Manager",
  },
  {
    ru: "Старший бренд-менеджер",
    en: "Senior Brand Manager",
  },
];

export default function Experience() {
  const { language } = useLanguage();

  return (
    <section className="experience" id="experience">
      <div className="container">

        <div className="section-head">
          <span>
            {language === "ru" ? "ОПЫТ" : "EXPERIENCE"}
          </span>

          <h2>
            {language === "ru"
              ? "Профессиональный путь"
              : "Career Path"}
          </h2>
        </div>

        <div className="experience-card">

          <div className="experience-header">

            <div>
              <h3>
                {language === "ru"
                  ? "АО «Татспиртпром»"
                  : "Tatspirtprom JSC"}
              </h3>

              <p>2015 — 2026</p>
            </div>

            <div className="experience-years">
              {language === "ru"
                ? "11 лет"
                : "11 years"}
            </div>

          </div>

          <div className="timeline">

            {career.map((item, index) => (
              <div
                className="timeline-item"
                key={item.ru}
              >

                <div className="timeline-dot"></div>

                <div className="timeline-content">

                  <h4>
                    {language === "ru"
                      ? item.ru
                      : item.en}
                  </h4>

                  {index !== career.length - 1 && (
                    <div className="timeline-line"></div>
                  )}

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}