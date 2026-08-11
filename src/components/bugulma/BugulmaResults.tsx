import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function BugulmaResults() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          05
        </span>

        <div className="gin-section-header">
          <h2>
            {language === "ru"
              ? "Коммерческие результаты"
              : "Commercial Results"}
          </h2>

          <p>
            {language === "ru"
              ? "Последовательное развитие бренда позволило не только расширить ассортимент, но и укрепить рыночные позиции, увеличить прибыльность и сохранить лидерство в категории."
              : "Consistent brand development not only expanded the portfolio, but also strengthened market position, increased profitability and maintained category leadership."}
          </p>
        </div>

        <div className="results-grid">

          <div className="result-card">
            <div className="result-value">
              +11%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Рост продаж"
                : "Sales Growth"}
            </div>

            <p>
              {language === "ru"
                ? "Несмотря на снижение рынка категории 2024 → 2025"
                : "Despite a declining category market 2024 → 2025"}
            </p>
          </div>

          <div className="result-card">
            <div className="result-value">
              +140%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Рост маржинальной прибыли"
                : "Margin Profit Growth"}
            </div>

            <p>
              {language === "ru"
                ? "За счёт развития портфеля и оптимизации продукта 2024 → 2025"
                : "Driven by portfolio development and product optimization 2024 → 2025"}
            </p>
          </div>

          <div className="result-card">
            <div className="result-value">
              45%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Доля рынка"
                : "Market Share"}
            </div>

            <p>
              {language === "ru"
                ? "Лидер российского рынка бальзамов 2025"
                : "Leader of the Russian balsam market in 2025"}
            </p>
          </div>

        </div>

        <div className="results-list">

          <div>
            {language === "ru"
              ? "Запуск линейки PREMIUM EDITION"
              : "Launch of the PREMIUM EDITION range"}
          </div>

          <div>
            {language === "ru"
              ? "Расширение ассортимента новыми вкусами"
              : "Portfolio expansion with new flavors"}
          </div>

          <div>
            {language === "ru"
              ? "Выход лимитированной серии"
              : "Launch of a limited-edition series"}
          </div>

          <div>
            {language === "ru"
              ? "Рост эффективности бренда на падающем рынке"
              : "Improved brand performance in a declining market"}
          </div>

        </div>

      </div>
    </section>
  );
}