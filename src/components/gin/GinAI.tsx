import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import cucumber from "../../assets/gin/ai/cucumber-melissa.png";
import english from "../../assets/gin/ai/english-garden.png";
import tropic from "../../assets/gin/ai/tropic-gin.png";

import aiMerch from "../../assets/gin/merch/ai_m.jpg";

export default function GinAI() {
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
              ? "ИИ-линейка"
              : "AI Range"}
          </h2>

          <p>
            {language === "ru"
              ? "Расширение портфеля джинами для прогрессивной аудитории: три уникальных вкуса и неканоничный дизайн."
              : "Portfolio expansion targeting a progressive audience: three distinctive flavors and an unconventional visual identity."}
          </p>

          <p>
            {language === "ru"
              ? "В 2023 году ROYAL RAVEN первым на алкогольном рынке СНГ использовал хайп вокруг искусственного интеллекта. Этикетки и рекламные тексты для линейки были созданы с помощью Midjourney и ChatGPT."
              : "In 2023, ROYAL RAVEN became the first alcohol brand in the CIS market to leverage the growing interest in artificial intelligence. The labels and advertising copy for the range were created using Midjourney and ChatGPT."}
          </p>
        </div>

        <div className="bottle-grid">

          <article className="bottle-card">
            <img
              src={cucumber}
              alt="Royal Raven Cucumber & Melissa"
            />

            <h3>
              Cucumber & Melissa
            </h3>

            <p>
              {language === "ru"
                ? "Огурец и мелисса"
                : "Cucumber and lemon balm"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={english}
              alt="Royal Raven English Garden"
            />

            <h3>
              English Garden
            </h3>

            <p>
              {language === "ru"
                ? "Ботаническая и цветочная композиция"
                : "Botanical and floral composition"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={tropic}
              alt="Royal Raven Tropic Gin"
            />

            <h3>
              Tropic Gin
            </h3>

            <p>
              {language === "ru"
                ? "Тропическая вкусовая композиция"
                : "Tropical flavor composition"}
            </p>
          </article>

        </div>

        <div className="merch-image-wrap">
          <img
            src={aiMerch}
            alt={
              language === "ru"
                ? "Мерч и материалы ИИ-линейки Royal Raven"
                : "Merchandise and materials for the Royal Raven AI range"
            }
            className="merch-image"
          />
        </div>

      </div>
    </section>
  );
}