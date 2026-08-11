import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function GinResults() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          07
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru"
              ? "Коммерческие результаты"
              : "Commercial Results"}
          </h2>

          <p>
            {language === "ru"
              ? "Итоги развития портфеля ROYAL RAVEN и JIN LANE по результатам 2025 года."
              : "Results of developing the ROYAL RAVEN and JIN LANE portfolio based on 2025 performance."}
          </p>

        </div>

        <div className="results-grid">

          <article className="result-card">

            <div className="result-value">
              +12%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Продажи портфеля"
                : "Portfolio Sales"}
            </div>

            <p>
              {language === "ru"
                ? "Рост продаж 2024 → 2025"
                : "Sales growth 2024 → 2025"}
            </p>

          </article>

          <article className="result-card">

            <div className="result-value">
              +8%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Рост категории"
                : "Category Growth"}
            </div>

            <p>
              {language === "ru"
                ? "Весь рынок джина 2024 → 2025"
                : "Total gin market growth 2024 → 2025"}
            </p>

          </article>

          <article className="result-card">

            <div className="result-value">
              +280%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Маржинальная прибыль"
                : "Margin Profit"}
            </div>

            <p>
              {language === "ru"
                ? "Рост прибыльности портфеля 2024 → 2025"
                : "Portfolio profitability growth 2024 → 2025"}
            </p>

          </article>

        </div>

        <div className="results-list">

          <div>
            {language === "ru"
              ? "Джиновый портфель — в ТОП-5 рынка РФ"
              : "Gin portfolio ranked in the TOP-5 of the Russian market"}
          </div>

          <div>
            {language === "ru"
              ? "Запуск бренда JIN LANE"
              : "Launch of the JIN LANE brand"}
          </div>

          <div>
            {language === "ru"
              ? "Сокращение дистрибуции в низкомаржинальных каналах"
              : "Reduced distribution in low-margin channels"}
          </div>

          <div>
            {language === "ru"
              ? "Существенная оптимизация себестоимости и ценового позиционирования"
              : "Significant optimization of product cost and price positioning"}
          </div>

          <div>
            {language === "ru"
              ? "Остановка производства низкооборачиваемых вкусов"
              : "Discontinued production of low-turnover flavors"}
          </div>

        </div>

      </div>
    </section>
  );
}