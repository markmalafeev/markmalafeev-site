import "./SojuHero.css";

import { useLanguage } from "../../context/LanguageContext";

import sojuHero from "../../assets/soju/hero/soju.png";

export default function SojuHero() {
  const { language } = useLanguage();

  return (
    <section className="soju-hero">

      <div className="container">

        <a
          href="/#projects"
          className="back-link"
        >
          {language === "ru"
            ? "← Назад к проектам"
            : "← Back to Projects"}
        </a>

        <span className="gin-label">
          {language === "ru" ? "КЕЙС" : "CASE STUDY"}
        </span>

        <div className="soju-hero-content">

          <div className="soju-hero-text">

            <h1>
              {language === "ru" ? (
                <>
                  Создание
                  <br />
                  бренда KUMIHO
                </>
              ) : (
                <>
                  Building
                  <br />
                  the KUMIHO Brand
                </>
              )}
            </h1>

            <p className="gin-subtitle">
              CLASSIC • KOREAN DESSERTS
              <br />
              • SPARKLING SOJU
            </p>

            <p className="gin-description">
              {language === "ru"
                ? "Полный цикл создания бренда в новой категории соджу: исследование рынка, разработка концепции, создание дизайна, запуск трёх продуктовых линеек и вывод бренда на российский рынок."
                : "End-to-end creation of a brand in the new soju category: market research, concept development, design creation, launch of three product lines and market entry in Russia."}
            </p>

            <div className="gin-hero-meta">

              <div>

                <span>
                  {language === "ru" ? "ПЕРИОД" : "PERIOD"}
                </span>

                <strong>
                  2025–2026
                </strong>

              </div>

              <div>

                <span>
                  {language === "ru" ? "ЛИНЕЙКИ" : "RANGES"}
                </span>

                <strong>
                  3
                </strong>

              </div>

              <div>

                <span>
                  SKU
                </span>

                <strong>
                  11
                </strong>

              </div>

            </div>

          </div>

          <div className="soju-hero-image">

            <img
              src={sojuHero}
              alt="KUMIHO Soju"
              className="soju-main"
            />

          </div>

        </div>

      </div>

    </section>
  );
}