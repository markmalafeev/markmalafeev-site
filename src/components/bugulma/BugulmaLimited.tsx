import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import rusalka from "../../assets/bugulma/limited/rusalka.png";
import leshy from "../../assets/bugulma/limited/leshy.png";

export default function BugulmaLimited() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          03
        </span>

        <div className="gin-section-header">
          <h2>
            {language === "ru"
              ? "Лимитированная серия"
              : "Limited Edition"}
          </h2>

          <p>
            {language === "ru"
              ? "Имиджевый лимитированный выпуск, созданный в коллаборации с художником www.sofiaeyre.ru . Визуальные образы основаны на персонажах татарской мифологии и по-новому раскрывают характер бренда."
              : "A limited-edition image-building release created in collaboration with the artist www.sofiaeyre.ru. The visual concepts are based on characters from Tatar mythology and offer a fresh interpretation of the brand’s identity."}
          </p>

          <p>
            {language === "ru"
              ? "Серия стала инструментом омоложения коммуникации «БУГУЛЬМЫ» и позволила сохранить связь с природной тематикой и историческим наследием продукта."
              : "The series helped rejuvenate BUGULMA’s communication while preserving its connection to nature and the product’s historical heritage."}
          </p>
        </div>

        <div className="bottle-grid">

          <article className="bottle-card">
            <img
              src={rusalka}
              alt={
                language === "ru"
                  ? "Бугульма Русалка"
                  : "Bugulma Su Anasy"
              }
            />

            <h3>
              Су Анасы
            </h3>

            <p>
              {language === "ru"
                ? "Лимитированная серия Су Анасы"
                : "Su Anasy limited edition"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={leshy}
              alt={
                language === "ru"
                  ? "Бугульма Леший"
                  : "Bugulma Shurale"
              }
            />

            <h3>
              Шурале
            </h3>

            <p>
              {language === "ru"
                ? "Лимитированная серия Шурале"
                : "Shurale limited edition"}
            </p>
          </article>

        </div>

      </div>
    </section>
  );
}