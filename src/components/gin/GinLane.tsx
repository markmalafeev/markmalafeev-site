import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import traditional from "../../assets/gin/jinlane/traditional.png";
import tropic from "../../assets/gin/jinlane/tropic.png";

export default function GinLane() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          06
        </span>

        <div className="gin-section-header">

          <h2>
            JIN LANE
          </h2>

          <p>
            {language === "ru"
              ? "Второй бренд джина, запущенный в 2024 году. Название фонетически отсылает к знаменитой английской гравюре XVIII века «Улица Джина», а дизайн подчёркивает натуральность продукта."
              : "The second gin brand, launched in 2024. The name phonetically refers to the famous 18th-century English engraving “Gin Lane”, while the design emphasizes the product’s natural character."}
          </p>

          <p>
            {language === "ru"
              ? "JIN LANE — эксклюзивная торговая марка сети «МАГНИТ», разработанная и запущенная совместно с партнёрами. Цель проекта — занять сегмент первой цены, расширить сотрудничество с сетью и закрыть производство всей категории джина для федерального ритейлера."
              : "JIN LANE is an exclusive private-label brand for MAGNIT, developed and launched together with the retail partner. The project aimed to enter the entry-price segment, expand cooperation with the chain and cover the retailer’s full gin category production needs."}
          </p>

        </div>

        <div className="about-grid">

          <article className="about-card">

            <h3>
              {language === "ru" ? "Моя роль" : "My Role"}
            </h3>

            <p>
              {language === "ru"
                ? "Полный цикл разработки: анализ рынка, концепция, нейминг, позиционирование, дизайн упаковки, дегустационная комиссия и вывод бренда на рынок"
                : "End-to-end development: market analysis, concept development, naming, positioning, packaging design, tasting panel coordination and market launch"}
            </p>

          </article>

          <article className="about-card">

            <h3>
              {language === "ru" ? "Развитие" : "Development"}
            </h3>

            <p>
              {language === "ru"
                ? "Запуск второго вкуса, подготовка рестайлинга, совместное развитие бренда с торговой сетью «МАГНИТ»"
                : "Launch of a second flavor, preparation of a restyling project and joint brand development with MAGNIT"}
            </p>

          </article>

          <article className="about-card">

            <h3>
              {language === "ru" ? "Результат" : "Result"}
            </h3>

            <p>
              {language === "ru"
                ? "По итогам 2025 года JIN LANE стала самой быстрорастущей собственной торговой маркой в категории"
                : "By the end of 2025, JIN LANE became the fastest-growing private-label brand in the category"}
            </p>

          </article>

          <article className="about-card">

            <h3>
              {language === "ru" ? "Портфель" : "Portfolio"}
            </h3>

            <p>
              2 SKU
            </p>

          </article>

        </div>

        <div className="bottle-grid">

          <article className="bottle-card">

            <img
              src={traditional}
              alt="Traditional"
            />

            <h3>
              Traditional
            </h3>

          </article>

          <article className="bottle-card">

            <img
              src={tropic}
              alt="Tropic"
            />

            <h3>
              Tropic
            </h3>

          </article>

        </div>

      </div>
    </section>
  );
}