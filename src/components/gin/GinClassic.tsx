import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import dry from "../../assets/gin/classic/dry.png";
import pink from "../../assets/gin/classic/pink.png";
import orange from "../../assets/gin/classic/orange.png";
import purple from "../../assets/gin/classic/purple.png";

import classicMerch from "../../assets/gin/merch/classic_m.jpg";

export default function GinClassic() {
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
              ? "Классическая линейка"
              : "Classic Range"}
          </h2>

          <p>
            {language === "ru"
              ? "Стартовая линейка джинов ROYAL RAVEN. Она играет на поле классических джиновых атрибутов как во вкусе, так и в дизайне."
              : "The original ROYAL RAVEN range, built around classic gin cues in both flavor profile and visual identity."}
          </p>

          <p>
            {language === "ru"
              ? "В основе портфеля — классический сухой джин и три ароматизированных вкуса. Маркетинговая поддержка линейки также строилась на этом фундаменте."
              : "The portfolio is built around a classic dry gin and three flavored variants, with marketing support developed around the same core positioning."}
          </p>
        </div>

        <div className="bottle-grid">

          <article className="bottle-card">
            <img
              src={dry}
              alt="Royal Raven Dry Gin"
            />

            <h3>
              Dry Gin
            </h3>

            <p>
              {language === "ru"
                ? "Классический сухой джин"
                : "Classic dry gin"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={pink}
              alt="Royal Raven Pink Gin"
            />

            <h3>
              Pink Gin
            </h3>

            <p>
              {language === "ru"
                ? "Джин со вкусом клубники"
                : "Strawberry-flavored gin"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={orange}
              alt="Royal Raven Orange Gin"
            />

            <h3>
              Orange Gin
            </h3>

            <p>
              {language === "ru"
                ? "Джин со вкусом апельсина"
                : "Orange-flavored gin"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={purple}
              alt="Royal Raven Purple Gin"
            />

            <h3>
              Purple Gin
            </h3>

            <p>
              {language === "ru"
                ? "Джин со вкусом чёрной смородины"
                : "Blackcurrant-flavored gin"}
            </p>
          </article>

        </div>

        <div className="merch-image-wrap">
          <img
            src={classicMerch}
            alt={
              language === "ru"
                ? "Мерч и материалы классической линейки Royal Raven"
                : "Merchandise and materials for the Royal Raven classic range"
            }
            className="merch-image"
          />
        </div>

      </div>
    </section>
  );
}