import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import endless from "../../assets/gin/endless/endless.png";

export default function GinEndless() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          05
        </span>

        <div className="gin-section-header">

          <h2>
            Endless
          </h2>

          <p>
            {language === "ru"
              ? "Имиджевый лимитированный релиз, разработанный для усиления восприятия бренда и создания яркого инфоповода."
              : "A limited-edition image-building release created to strengthen brand perception and generate a distinctive communication opportunity."}
          </p>

          <p>
            {language === "ru"
              ? "Концепция вдохновлена символом ворона, который получил новое визуальное прочтение в сочетании с золотой клеткой. Эта позиция закрывает потребность премиального сегмента HoReCa, а также обеспечивает имиджевое присутствие в дорогих алко-бутиках."
              : "The concept reinterprets the raven symbol through a new visual expression combined with a golden cage. The product addresses the premium HoReCa segment while also strengthening the brand’s image presence in high-end alcohol boutiques."}
          </p>

        </div>

        <div className="endless-image">

          <img
            src={endless}
            alt="Royal Raven Endless"
          />

        </div>

      </div>
    </section>
  );
}