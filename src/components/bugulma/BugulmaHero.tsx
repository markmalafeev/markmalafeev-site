import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import heroBottle from "../../assets/bugulma/hero/hero.png";

export default function BugulmaHero() {
  const { language } = useLanguage();

  return (
    <section className="gin-hero">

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

        <div className="whisky-hero-content">

          <div className="whisky-hero-text">

            <h1>
              БУГУЛЬМА
            </h1>

            <p className="gin-subtitle">
              {language === "ru"
                ? "Развитие бренда №1 в категории бальзамов"
                : "Developing the No. 1 Brand in the Balsam Category"}
            </p>

            <p className="gin-description">
              {language === "ru"
                ? "Развитие федерального бренда: расширение продуктовой линейки, запуск премиального направления, маркетинговые интеграции, повышение прибыльности и омоложение аудитории."
                : "Developing a nationwide brand through portfolio expansion, the launch of a premium line, marketing integrations, profitability growth and audience rejuvenation."}
            </p>

            <div className="gin-hero-meta">

              <div>

                <span>
                  {language === "ru" ? "ПЕРИОД" : "PERIOD"}
                </span>

                <strong>
                  2021–2026
                </strong>

              </div>

              <div>

                <span>
                  {language === "ru" ? "ПОРТФЕЛЬ" : "PORTFOLIO"}
                </span>

                <strong>
                  11 SKU
                </strong>

              </div>

              <div>

                <span>
                  {language === "ru" ? "КАТЕГОРИЯ" : "CATEGORY"}
                </span>

                <strong>
                  {language === "ru" ? "Бальзамы" : "Balsams"}
                </strong>

              </div>

            </div>

          </div>

          <div className="whisky-hero-image">

            <img
              src={heroBottle}
              alt={
                language === "ru"
                  ? "Бальзам Бугульма"
                  : "Bugulma balsam"
              }
              className="whisky-main"
            />

          </div>

        </div>

      </div>

    </section>
  );
}