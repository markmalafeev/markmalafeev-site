import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import smoky from "../../assets/whisky/smoky/smoky.png";

export default function WhiskySmoky() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          03
        </span>

        <div className="gin-section-header">

          <h2>
            SMOKY PEAKS
          </h2>

          <p>
            {language === "ru"
              ? "Бренд разработан для ценителей классического шотландского стиля виски. В основе концепции — выдержка с использованием кавказского дуба, благодаря которому напиток приобретает характерные дымные и древесные оттенки."
              : "The brand was developed for consumers who appreciate the classic Scottish whisky style. The concept is built around maturation using Caucasian oak, which gives the whisky its distinctive smoky and woody notes."}
          </p>

          <p>
            {language === "ru"
              ? "Центральным символом бренда стал топор — образ силы, характера и тяжёлого труда, отражающий философию продукта и его брутальное позиционирование."
              : "The axe became the brand’s central symbol — representing strength, character and hard work, while reflecting the product philosophy and its bold positioning."}
          </p>

        </div>

        <div className="endless-image">

          <img
            src={smoky}
            alt="Smoky Peaks"
          />

        </div>

      </div>
    </section>
  );
}