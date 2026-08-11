import { useLanguage } from "../../context/LanguageContext";

export default function About() {
  const { language } = useLanguage();

  return (
    <section className="gin-section" id="about">
      <div className="container narrow">

        <span className="section-number">
          {language === "ru" ? "ОБО МНЕ" : "ABOUT ME"}
        </span>

        <h2>
          {language === "ru" ? "Экспертиза" : "Expertise"}
        </h2>

        <p>
          {language === "ru"
            ? "Более 11 лет развиваю бренды и продуктовые портфели в FMCG — от анализа рынка и создания концепции до вывода продукта на рынок, масштабирования продаж и повышения коммерческой эффективности."
            : "For over 11 years, I have been developing FMCG brands and product portfolios — from market analysis and concept development to product launch, sales scaling and commercial performance improvement."}
        </p>

        <p>
          {language === "ru"
            ? "Специализируюсь на запуске новых продуктов, развитии существующих брендов, управлении ассортиментом, маркетинговых интеграциях и реализации проектов, объединяющих стратегию, креатив и бизнес-результат."
            : "I specialize in new product launches, brand development, portfolio management, marketing integrations and projects that combine strategy, creativity and measurable business results."}
        </p>

        <div className="about-grid">

          <div className="about-card">
            <h3>
              {language === "ru"
                ? "Бренд-менеджмент"
                : "Brand Management"}
            </h3>

            <p>
              {language === "ru"
                ? "Развитие федеральных брендов, управление портфелем и долгосрочной стратегией"
                : "Development of nationwide brands, portfolio management and long-term brand strategy"}
            </p>
          </div>

          <div className="about-card">
            <h3>
              {language === "ru"
                ? "Разработка продуктов"
                : "Product Development"}
            </h3>

            <p>
              {language === "ru"
                ? "Полный цикл создания продукта — от идеи до коммерческого запуска"
                : "End-to-end product development — from concept to commercial launch"}
            </p>
          </div>

          <div className="about-card">
            <h3>
              {language === "ru"
                ? "Маркетинговые стратегии"
                : "Marketing Strategy"}
            </h3>

            <p>
              {language === "ru"
                ? "Запуск продуктов, продвижение, маркетинговые интеграции и развитие брендов"
                : "Product launches, promotion, marketing integrations and brand development"}
            </p>
          </div>

          <div className="about-card">
            <h3>
              {language === "ru"
                ? "Кросс-функциональное управление"
                : "Cross-Functional Management"}
            </h3>

            <p>
              {language === "ru"
                ? "Координация работы R&D, производства, дизайна, продаж и внешних подрядчиков"
                : "Coordination across R&D, production, design, sales and external partners"}
            </p>
          </div>

          <div className="about-card">
            <h3>
              {language === "ru"
                ? "Образование"
                : "Education"}
            </h3>

            <p>
              {language === "ru" ? (
                <>
                  Казанский Федеральный Университет
                  <br />
                  Экономический факультет
                  <br />
                  2009–2014
                </>
              ) : (
                <>
                  Kazan Federal University
                  <br />
                  Faculty of Economics
                  <br />
                  2009–2014
                </>
              )}
            </p>
          </div>

          <div className="about-card">
            <h3>
              {language === "ru"
                ? "Повышение квалификации"
                : "Professional Development"}
            </h3>

            <p>
              {language === "ru" ? (
                <>
                  Управление проектами
                  <br />
                  2021
                </>
              ) : (
                <>
                  Project Management
                  <br />
                  2021
                </>
              )}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}