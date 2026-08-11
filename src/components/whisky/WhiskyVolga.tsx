import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import volgaBase from "../../assets/whisky/volga/volga_base.png";
import volgaSingle from "../../assets/whisky/volga/volga_single.png";

export default function WhiskyVolga() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container narrow">

        <span className="section-number">
          01
        </span>

        <div className="gin-section-header">

          <h2>
            VOLGA VALLEY WHISKY
          </h2>

          <p>
            {language === "ru"
              ? "VOLGA VALLEY WHISKY — флагманский бренд виски компании, созданный как современная интерпретация классических мировых традиций производства виски."
              : "VOLGA VALLEY WHISKY is the company’s flagship whisky brand, created as a modern interpretation of classic global whisky-making traditions."}
          </p>

          <p>
            {language === "ru"
              ? "В рамках развития категории была разработана базовая позиция, а затем запущен лимитированный односолодовый виски Single Malt, усиливший премиальное позиционирование бренда."
              : "As the category developed, the core expression was created first, followed by a limited-edition Single Malt that strengthened the brand’s premium positioning."}
          </p>

        </div>

        <div className="about-grid">

          <div className="about-card">

            <span className="about-card-label">
              {language === "ru" ? "Запуск" : "Launch"}
            </span>

            <span className="about-card-title">
              {language === "ru" ? "Новый бренд" : "New Brand"}
            </span>

            <p>
              {language === "ru"
                ? "Полный цикл разработки: концепция, позиционирование, дизайн и вывод на рынок"
                : "End-to-end development: concept, positioning, design and market launch"}
            </p>

          </div>

          <div className="about-card">

            <span className="about-card-label">
              {language === "ru" ? "Развитие" : "Development"}
            </span>

            <span className="about-card-title">
              Single Malt
            </span>

            <p>
              {language === "ru"
                ? "Расширение линейки лимитированной премиальной позицией эксклюзивно для сети \"ПЕРЕКРЁСТОК\""
                : "Portfolio expansion with a limited premium expression developed exclusively for the PEREKRESTOK retail chain"}
            </p>

          </div>

        </div>

        <div className="bottle-grid">

          <article className="bottle-card">

            <img
              src={volgaBase}
              alt="Volga Valley Original"
            />

            <h3>
              Original
            </h3>

            <p>
              {language === "ru"
                ? "Купажированный виски, положивший начало бренду"
                : "Blended whisky that became the foundation of the brand"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={volgaSingle}
              alt="Volga Valley Single Malt"
            />

            <h3>
              Single Malt
            </h3>

            <p>
              {language === "ru"
                ? "Односолодовый виски — флагманская позиция линейки"
                : "Single malt whisky — the flagship expression of the range"}
            </p>

          </article>

        </div>

      </div>
    </section>
  );
}