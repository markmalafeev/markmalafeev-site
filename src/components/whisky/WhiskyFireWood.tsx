import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import original from "../../assets/whisky/firewood/fire_base.png";
import apple from "../../assets/whisky/firewood/fire_apple.png";
import cherry from "../../assets/whisky/firewood/fire_cherry.png";
import pear from "../../assets/whisky/firewood/fire_pear.png";
import spiced from "../../assets/whisky/firewood/fire_vanilla.png";

export default function WhiskyFireWood() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          02
        </span>

        <div className="gin-section-header">

          <h2>
            FIRE &amp; WOOD
          </h2>

          <p>
            {language === "ru"
              ? "FIRE & WOOD — современный бренд виски, вдохновлённый американской культурой бурбона. В основе продукта — собственная технология приготовления сусла «Красная схема» и выдержка с использованием дубовой щепы."
              : "FIRE & WOOD is a modern whisky brand inspired by American bourbon culture. The product is based on a proprietary wort preparation technology known as the “Red Scheme” and maturation using oak chips."}
          </p>

          <p>
            {language === "ru"
              ? "В рамках развития бренда была создана полноценная вкусовая линейка, ориентированная на современного потребителя и коктейльную культуру."
              : "As part of the brand’s development, a full flavored range was created for modern consumers and cocktail culture."}
          </p>

        </div>

        <div className="bottle-grid">

          <article className="bottle-card">

            <img
              src={original}
              alt="Fire & Wood Original"
            />

            <h3>
              Original
            </h3>

            <p>
              {language === "ru"
                ? "Классический американский стиль"
                : "Classic American style"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={apple}
              alt="Fire & Wood Apple"
            />

            <h3>
              Apple
            </h3>

            <p>
              {language === "ru"
                ? "Яблочный вкус"
                : "Apple flavor"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={cherry}
              alt="Fire & Wood Cherry"
            />

            <h3>
              Cherry
            </h3>

            <p>
              {language === "ru"
                ? "Вишнёвый вкус"
                : "Cherry flavor"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={pear}
              alt="Fire & Wood Pear"
            />

            <h3>
              Pear
            </h3>

            <p>
              {language === "ru"
                ? "Грушевый вкус"
                : "Pear flavor"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={spiced}
              alt="Fire & Wood Spiced"
            />

            <h3>
              Spiced
            </h3>

            <p>
              {language === "ru"
                ? "Пряный вкус"
                : "Spiced flavor"}
            </p>

          </article>

        </div>

      </div>
    </section>
  );
}