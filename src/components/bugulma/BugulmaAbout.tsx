import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function BugulmaAbout() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container narrow">

        <span className="section-number">
          01
        </span>

        <div className="gin-section-header">
          <h2>
            {language === "ru" ? "О бренде" : "About the Brand"}
          </h2>

          <p>
            {language === "ru"
              ? "«БУГУЛЬМА» — федеральный бренд бальзамов, история которого начинается в 1998 году. Благодаря узнаваемому вкусу, натуральному составу и многолетнему доверию покупателей бренд занимает лидирующую позиции в своей категории."
              : "BUGULMA is a nationwide balsam brand with a history dating back to 1998. Thanks to its distinctive taste, natural ingredients and long-standing consumer trust, the brand holds a leading position in its category."}
          </p>

          <p>
            {language === "ru"
              ? "Моей задачей стало омоложение аудитории, развитие ассортиментного портфеля, запуск новых продуктовых направлений и повышение коммерческой эффективности бренда без потери его исторической ценности."
              : "My objective was to rejuvenate the audience, expand the product portfolio, launch new product directions and improve the brand’s commercial performance without losing its historical value."}
          </p>
        </div>

        <div className="about-grid">

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "История" : "History"}
            </span>

            <span className="about-card-value">
              1998
            </span>

            <p>
              {language === "ru"
                ? "Более 27 лет на рынке"
                : "Over 27 years on the market"}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Портфель" : "Portfolio"}
            </span>

            <span className="about-card-value">
              11
            </span>

            <p>
              {language === "ru"
                ? "SKU в основном и премиальном сегменте"
                : "SKUs across core and premium segments"}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Категория" : "Category"}
            </span>

            <span className="about-card-title">
              №1
            </span>

            <p>
              {language === "ru"
                ? "Лидер российского рынка бальзамов"
                : "Leader of the Russian balsam market"}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Цель" : "Goal"}
            </span>

            <span className="about-card-title">
              {language === "ru" ? "Развитие" : "Growth"}
            </span>

            <p>
              {language === "ru"
                ? "Омоложение аудитории и рост прибыльности бренда"
                : "Audience rejuvenation and brand profitability growth"}
            </p>
          </div>

          <div
            className="about-card"
            style={{
              gridColumn: "1 / -1",
            }}
          >
            <span className="about-card-label">
              {language === "ru" ? "Награды" : "Awards"}
            </span>

            <span className="about-card-value">
              16
            </span>

            <p>
              {language === "ru"
                ? "Наград отраслевых дегустационных конкурсов"
                : "Awards from industry tasting competitions"}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}