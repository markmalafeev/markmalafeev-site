import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import glenOld from "../../assets/whisky/glenrivers/glen_old.jpg";
import glenNew from "../../assets/whisky/glenrivers/glen_new.png";

export default function WhiskyGlenRivers() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container narrow">

        <span className="section-number">
          05
        </span>

        <div className="gin-section-header">

          <h2>
            GLEN RIVERS
          </h2>

          <p>
            {language === "ru"
              ? "Первый бренд виски компании на основе шотландского вискового дистиллята. Проект объединил международное сотрудничество, импорт сырья, локальное производство и развитие бренда на российском рынке."
              : "The company’s first whisky brand based on Scottish whisky distillate. The project combined international cooperation, raw material imports, local production and brand development in the Russian market."}
          </p>

          <p>
            {language === "ru"
              ? "В 2024 году бренд получил полностью обновлённую визуальную идентичность, сохранив узнаваемость."
              : "In 2024, the brand received a complete visual identity redesign while preserving its recognition."}
          </p>

        </div>

        <div className="bottle-grid">

          <article className="bottle-card">

            <img
              src={glenOld}
              alt="Glen Rivers 2017"
            />

            <h3>
              {language === "ru" ? "Дизайн 2017" : "2017 Design"}
            </h3>

            <p>
              {language === "ru"
                ? "Запуск бренда"
                : "Brand launch"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={glenNew}
              alt="Glen Rivers 2024"
            />

            <h3>
              {language === "ru" ? "Редизайн 2024" : "2024 Redesign"}
            </h3>

            <p>
              {language === "ru"
                ? "Полное обновление визуальной идентичности"
                : "Complete visual identity update"}
            </p>

          </article>

        </div>

        <div className="about-grid">

          <div
            className="about-card"
            style={{
              gridColumn: "1 / -1",
            }}
          >

            <span className="about-card-label">
              {language === "ru"
                ? "Международный проект"
                : "International Project"}
            </span>

            <span className="about-card-title">
              {language === "ru" ? "Шотландия" : "Scotland"}
            </span>

            <p>
              {language === "ru"
                ? "Переговоры с шотландскими производителями, выбор поставщика дистиллята, запуск бренда и дальнейшее развитие продуктового портфеля"
                : "Negotiations with Scottish producers, selection of a distillate supplier, brand launch and further development of the product portfolio"}
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}