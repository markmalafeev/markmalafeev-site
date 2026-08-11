import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function SojuResults() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          06
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru"
              ? "Коммерческие результаты"
              : "Commercial Results"}
          </h2>

          <p>
            {language === "ru"
              ? "Итоги развития бренда KUMIHO по результатам 6 месяцев 2025–2026 годов."
              : "Results of KUMIHO brand development based on six-month performance in 2025–2026."}
          </p>

        </div>

        <div className="results-grid">

          <article className="result-card">

            <div className="result-value">
              +84%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Продажи бренда"
                : "Brand Sales"}
            </div>

            <p>
              {language === "ru" ? (
                <>
                  Рост продаж
                  <br />
                  2025 → 2026
                </>
              ) : (
                <>
                  Sales growth
                  <br />
                  2025 → 2026
                </>
              )}
            </p>

          </article>

          <article className="result-card">

            <div className="result-value">
              +80%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Рост категории"
                : "Category Growth"}
            </div>

            <p>
              {language === "ru" ? (
                <>
                  Рост прибыли
                  <br />
                  2025 → 2026
                </>
              ) : (
                <>
                  Profit growth
                  <br />
                  2025 → 2026
                </>
              )}
            </p>

          </article>

          <article className="result-card">

            <div className="result-value">
              +102%
            </div>

            <div className="result-title">
              {language === "ru"
                ? "Маржинальная прибыль"
                : "Margin Profit"}
            </div>

            <p>
              {language === "ru" ? (
                <>
                  Рост объёма
                  <br />
                  2025 → 2026
                </>
              ) : (
                <>
                  Volume growth
                  <br />
                  2025 → 2026
                </>
              )}
            </p>

          </article>

        </div>

        <div className="results-list">

          <div>
            {language === "ru"
              ? "Создание бренда KUMIHO с нуля"
              : "Building the KUMIHO brand from scratch"}
          </div>

          <div>
            {language === "ru"
              ? "Запуск трёх продуктовых линеек"
              : "Launch of three product lines"}
          </div>

          <div>
            {language === "ru"
              ? "Формирование портфеля из 11 SKU"
              : "Development of an 11-SKU portfolio"}
          </div>

          <div>
            {language === "ru"
              ? "Коллаборация с сетью ресторанов \"HOT POT\""
              : "Collaboration with the HOT POT restaurant chain"}
          </div>

          <div>
            {language === "ru"
              ? "Вывод бренда в новую быстрорастущую категорию"
              : "Launch of the brand in a new fast-growing category"}
          </div>

        </div>

      </div>
    </section>
  );
}