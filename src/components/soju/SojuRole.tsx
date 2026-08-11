import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function SojuRole() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          02
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru" ? "Моя роль" : "My Role"}
          </h2>

          <p>
            {language === "ru"
              ? "KUMIHO — бренд, созданный с нуля для новой категории соджу. Проект охватывал полный цикл разработки: от анализа рынка и формирования концепции до коммерческого запуска и продвижения."
              : "KUMIHO is a brand created from scratch for the emerging soju category. The project covered the full development cycle — from market analysis and concept development to commercial launch and promotion."}
          </p>

        </div>

        <div className="about-grid">

          <article className="about-card">

            <h3>
              {language === "ru"
                ? "Разработка бренда"
                : "Brand Development"}
            </h3>

            <p>
              {language === "ru"
                ? "Полный цикл разработки: анализ рынка, концепция, нейминг, позиционирование, упаковка, дегустационная комиссия и вывод на рынок"
                : "End-to-end development: market analysis, concept, naming, positioning, packaging, tasting panel coordination and market launch"}
            </p>

          </article>

          <article className="about-card">

            <h3>
              {language === "ru"
                ? "Продуктовый портфель"
                : "Product Portfolio"}
            </h3>

            <p>
              {language === "ru"
                ? "Запуск трёх линеек: классическая, гастрономическая по корейским десертам и лимитированная газированная серия"
                : "Launch of three product lines: classic, a Korean dessert-inspired range and a limited sparkling series"}
            </p>

          </article>

          <article className="about-card">

            <h3>
              {language === "ru"
                ? "Маркетинг"
                : "Marketing"}
            </h3>

            <p>
              {language === "ru"
                ? "Разработка и запуск групповой упаковки, а также уникального промо-пака для бренда"
                : "Development and launch of multipack packaging and a unique promotional pack for the brand"}
            </p>

          </article>

          <article className="about-card">

            <h3>
              {language === "ru"
                ? "Партнёрство"
                : "Partnership"}
            </h3>

            <p>
              {language === "ru"
                ? "Коллаборация с крупнейшей сетью корейских ресторанов Татарстана — \"HOT POT\""
                : "Collaboration with HOT POT, the largest Korean restaurant chain in Tatarstan"}
            </p>

          </article>

        </div>

        <div className="role-block">

          <span className="role-label">
            {language === "ru" ? "СТРАТЕГИЯ" : "STRATEGY"}
          </span>

          <h3>
            {language === "ru"
              ? "Занять лидирующие позиции в новой для России категории соджу на этапе её стремительного роста."
              : "Establish a leading position in Russia’s emerging soju category during its rapid growth phase."}
          </h3>

          <div className="role-grid">

            <div className="role-item">
              {language === "ru"
                ? "Вывод нового бренда в быстрорастущую категорию корейского алкоголя"
                : "Launch of a new brand in the fast-growing Korean alcohol category"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Формирование полноценного портфеля из трёх продуктовых линеек"
                : "Building a complete portfolio across three product lines"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Фокус на федеральной сетевой рознице"
                : "Focus on nationwide retail chains"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Развитие бренда в тематическом сегменте HoReCa"
                : "Brand development in the themed HoReCa segment"}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}