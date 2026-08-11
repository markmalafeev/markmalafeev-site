import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import marketing from "../../assets/soju/marketing/marketing.jpg";

export default function SojuMarketing() {
  const { language } = useLanguage();

  return (
    <section className="gin-section gin-marketing-section">
      <div className="container">

        <span className="section-number">
          07
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru"
              ? "Маркетинговые активации"
              : "Marketing Activations"}
          </h2>

          <p>
            {language === "ru"
              ? "Для запуска и развития бренда были разработаны POS-материалы, промо-упаковка, групповая упаковка, материалы для федеральной розницы, HoReCa и совместных маркетинговых проектов."
              : "To support the brand launch and development, POS materials, promotional packaging, multipacks and materials for nationwide retail, HoReCa and joint marketing projects were developed."}
          </p>

        </div>

        <div className="fullwidth-image">

          <img
            src={marketing}
            alt={
              language === "ru"
                ? "Маркетинговые материалы KUMIHO"
                : "KUMIHO marketing materials"
            }
          />

        </div>

        <div className="gin-project-footer">

          <a
            href="/#projects"
            className="gin-project-back"
          >
            {language === "ru"
              ? "← Ко всем проектам"
              : "← Back to All Projects"}
          </a>

        </div>

      </div>
    </section>
  );
}