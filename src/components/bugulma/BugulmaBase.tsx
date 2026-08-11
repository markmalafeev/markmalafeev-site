import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import classic from "../../assets/bugulma/base/classic.png";
import chakChak from "../../assets/bugulma/base/chak-chak.png";

export default function BugulmaBase() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          02
        </span>

        <div className="gin-section-header">
          <h2>
            {language === "ru"
              ? "Основная линейка"
              : "Core Range"}
          </h2>

          <p>
            {language === "ru"
              ? "В основе бренда — классический бальзам «БУГУЛЬМА», выпускаемый с 1998 года. Его рецептура объединяет 24 растительных ингредиента, собранных в несколько настоев."
              : "At the heart of the brand is the classic BUGULMA balsam, produced since 1998. Its recipe combines 24 botanical ingredients blended into several infusions."}
          </p>

          <p>
            {language === "ru"
              ? "В рамках развития ассортимента линейка была расширена новой позицией со вкусом чак-чака — от анализа рынка и разработки концепции до дегустационной комиссии и вывода продукта на рынок."
              : "As part of portfolio development, the range was expanded with a new Chak-Chak flavor — from market analysis and concept development to tasting panel coordination and product launch."}
          </p>
        </div>

        <div className="bottle-grid">

          <article className="bottle-card">
            <img
              src={classic}
              alt={
                language === "ru"
                  ? "Бальзам Бугульма"
                  : "Bugulma balsam"
              }
            />

            <h3>
              {language === "ru" ? "Классика" : "Classic"}
            </h3>

            <p>
              {language === "ru"
                ? "Классический травяной бальзам"
                : "Classic herbal balsam"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={chakChak}
              alt={
                language === "ru"
                  ? "Бальзам Бугульма Чак-Чак"
                  : "Bugulma Chak-Chak balsam"
              }
            />

            <h3>
              {language === "ru" ? "Чак-Чак" : "Chak-Chak"}
            </h3>

            <p>
              {language === "ru"
                ? "Бальзам со вкусом традиционного татарского десерта"
                : "Balsam inspired by the traditional Tatar dessert"}
            </p>
          </article>

        </div>

      </div>
    </section>
  );
}