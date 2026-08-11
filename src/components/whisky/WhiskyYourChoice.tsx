import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import choice3 from "../../assets/whisky/yourchoice/choice_3.png";
import choice5 from "../../assets/whisky/yourchoice/choice_5.png";
import apple from "../../assets/whisky/yourchoice/choice_apple.png";
import grain from "../../assets/whisky/yourchoice/choice_grain.png";
import spiced from "../../assets/whisky/yourchoice/choice_spiced.png";

export default function WhiskyYourChoice() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          04
        </span>

        <div className="gin-section-header">

          <h2>
            YOUR CHOICE
          </h2>

          <p>
            {language === "ru"
              ? "Первый бренд компании в категории виски (висковый напиток). Именно с него началось развитие собственного вискового портфеля и дальнейшее расширение категории."
              : "The company’s first brand in the whisky category (whisky-based drink). It marked the beginning of the company’s own whisky portfolio and the further development of the category."}
          </p>

          <p>
            {language === "ru"
              ? "За время существования бренд развивался, расширял ассортимент и получил полностью обновлённую визуальную идентичность."
              : "Over time, the brand evolved, expanded its product range and received a complete visual identity redesign."}
          </p>

        </div>

        <div className="bottle-grid">

          <article className="bottle-card">

            <img
              src={choice3}
              alt="Your Choice 3"
            />

            <h3>
              Choice 3
            </h3>

            <p>
              {language === "ru"
                ? "Три цикла выдержки"
                : "Three maturation cycles"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={choice5}
              alt="Your Choice 5"
            />

            <h3>
              Choice 5
            </h3>

            <p>
              {language === "ru"
                ? "Пять циклов выдержки"
                : "Five maturation cycles"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={apple}
              alt="Your Choice Apple"
            />

            <h3>
              Apple
            </h3>

            <p>
              {language === "ru"
                ? "Яблочная версия"
                : "Apple variant"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={spiced}
              alt="Your Choice Spiced"
            />

            <h3>
              Spiced
            </h3>

            <p>
              {language === "ru"
                ? "Пряная версия"
                : "Spiced variant"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={grain}
              alt="Your Choice Grain Whisky"
            />

            <h3>
              Grain Whisky
            </h3>

            <p>
              {language === "ru"
                ? "Зерновой виски"
                : "Grain whisky"}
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
              {language === "ru" ? "РЕДИЗАЙН" : "REDESIGN"}
            </span>

            <span className="about-card-title">
              2025
            </span>

            <p>
              {language === "ru"
                ? "Полное обновление дизайна бренда с сохранением узнаваемости, улучшением визуального восприятия и актуализацией бренд-платформы."
                : "A complete brand redesign that preserved recognition, improved visual perception and updated the brand platform."}
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}