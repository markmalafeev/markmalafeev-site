import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function WhiskyResults() {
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
              ? "Итоги развития категории виски по результатам 2025 года."
              : "Results of developing the whisky category based on 2025 performance."}
          </p>

        </div>

        <div className="results-grid">

          <article className="result-card">

            <div className="result-value">
              +67%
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
              +9%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Рост категории"
                : "Category Growth"}
            </div>

            <p>
              {language === "ru"
                ? "Весь рынок виски 2024 → 2025"
                : "Total whisky market growth 2024 → 2025"}
            </p>

          </article>

          <article className="result-card">

            <div className="result-value">
              +360%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Маржинальная прибыль"
                : "Margin Profit"}
            </div>

            <p>
              {language === "ru"
                ? "Рост прибыльности категории 2024 → 2025"
                : "Category profitability growth 2024 → 2025"}
            </p>

          </article>

        </div>

        <div className="results-list">

          <div>
            {language === "ru"
              ? "Запуск трёх новых брендов: VOLGA VALLEY WHISKY, FIRE & WOOD и SMOKY PEAKS"
              : "Launch of three new brands: VOLGA VALLEY WHISKY, FIRE & WOOD and SMOKY PEAKS"}
          </div>

          <div>
            {language === "ru"
              ? "Комплексная оптимизация брендов YOUR CHOICE и GLEN RIVERS"
              : "Comprehensive optimization of YOUR CHOICE and GLEN RIVERS"}
          </div>

          <div>
            {language === "ru"
              ? "Смещение дистрибуции в федеральную сетевую розницу"
              : "Shift in distribution toward nationwide retail chains"}
          </div>

          <div>
            {language === "ru"
              ? "Две рабочие поездки в Шотландию и выбор поставщика дистиллята"
              : "Two business trips to Scotland and selection of a whisky distillate supplier"}
          </div>

          <div>
            {language === "ru"
              ? "Развитие одной из самых быстрорастущих категорий компании"
              : "Development of one of the company’s fastest-growing categories"}
          </div>

        </div>

      </div>
    </section>
  );
}