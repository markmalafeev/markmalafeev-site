import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import marketing from "../../assets/whisky/marketing/marketing.jpg";

export default function WhiskyMarketing() {
  const { language } = useLanguage();

  return (
    <section className="gin-section gin-marketing-section">
      <div className="container">

        <span className="section-number">
          08
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru"
              ? "Маркетинговые активации"
              : "Marketing Activations"}
          </h2>

          <p>
            {language === "ru"
              ? "Для продвижения брендов категории виски использовался комплекс маркетинговых инструментов: POS-материалы, брендированный мерч, подарочная продукция, мероприятия, федеральные промо-кампании и поддержка ключевых клиентов."
              : "A broad range of marketing tools was used to promote the whisky portfolio: POS materials, branded merchandise, gift products, events, nationwide promotional campaigns and support for key clients."}
          </p>

        </div>

        <div className="fullwidth-image">

          <img
            src={marketing}
            alt={
              language === "ru"
                ? "Маркетинговые активации категории виски"
                : "Whisky category marketing activations"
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