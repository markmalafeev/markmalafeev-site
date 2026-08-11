import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import classic from "../../assets/soju/classic/classic.png";
import cactus from "../../assets/soju/classic/cactus.png";
import cherry from "../../assets/soju/classic/cherry.png";
import grapefruit from "../../assets/soju/classic/grapefruit.png";

export default function SojuClassic() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          03
        </span>

        <div className="gin-section-header">

          <h2>
            KUMIHO Classic
          </h2>

          <p>
            {language === "ru"
              ? "Стартовая линейка бренда, построенная вокруг самых популярных вкусов категории соджу. Именно с неё началось развитие бренда KUMIHO на российском рынке."
              : "The brand’s original range, built around some of the most popular flavors in the soju category. It marked the beginning of KUMIHO’s development in the Russian market."}
          </p>

        </div>

        <div className="bottle-grid">

          <article className="bottle-card">

            <img
              src={classic}
              alt="KUMIHO Classic"
            />

            <h3>
              Classic
            </h3>

            <p>
              {language === "ru"
                ? "Оригинальный вкус"
                : "Original flavor"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={cactus}
              alt="KUMIHO Cactus"
            />

            <h3>
              Cactus
            </h3>

            <p>
              {language === "ru"
                ? "Освежающий вкус кактуса"
                : "Refreshing cactus flavor"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={cherry}
              alt="KUMIHO Cherry"
            />

            <h3>
              Cherry
            </h3>

            <p>
              {language === "ru"
                ? "Сладкая вишня"
                : "Sweet cherry"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={grapefruit}
              alt="KUMIHO Grapefruit"
            />

            <h3>
              Grapefruit
            </h3>

            <p>
              {language === "ru"
                ? "Цитрусовая свежесть"
                : "Citrus freshness"}
            </p>

          </article>

        </div>

      </div>
    </section>
  );
}