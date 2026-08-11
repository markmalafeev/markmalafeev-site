import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import marketing from "../../assets/bugulma/marketing/marketing-collage.jpg";

export default function BugulmaMarketing() {
  const { language } = useLanguage();

  return (
    <section className="gin-section gin-marketing-section">
      <div className="container">

        <span className="section-number">
          06
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru"
              ? "Маркетинговые активации"
              : "Marketing Activations"}
          </h2>

          <p>
            {language === "ru"
              ? "Развитие бренда не ограничивалось продуктом. Для поддержки продаж использовался комплекс маркетинговых инструментов: специальные проекты, коллаборации, мероприятия, цифровые площадки и работа с розничными сетями."
              : "Brand development went beyond the product itself. Sales support included a mix of marketing tools: special projects, collaborations, events, digital platforms and retail partnerships."}
          </p>

        </div>

        <div className="marketing-image-wrap">

          <img
            src={marketing}
            alt={
              language === "ru"
                ? "Маркетинговые активации Бугульма"
                : "Bugulma marketing activations"
            }
            className="marketing-image"
          />

        </div>

        <div className="marketing-summary">

          <div className="marketing-summary-card">

            <span>
              {language === "ru"
                ? "КОЛЛАБОРАЦИИ"
                : "COLLABORATIONS"}
            </span>

            <h3>
              {language === "ru"
                ? "Совместные проекты"
                : "Partnership Projects"}
            </h3>

            <p>
              {language === "ru"
                ? "Коллаборации с НЕФТЬ COFFEE ROASTERS, художником и партнёрами, усиливающие узнаваемость бренда"
                : "Collaborations with NEFT COFFEE ROASTERS, an artist and other partners to strengthen brand awareness"}
            </p>

          </div>

          <div className="marketing-summary-card">

            <span>
              {language === "ru"
                ? "ПРОДВИЖЕНИЕ"
                : "PROMOTION"}
            </span>

            <h3>
              {language === "ru"
                ? "Онлайн и офлайн"
                : "Online & Offline"}
            </h3>

            <p>
              {language === "ru"
                ? "Работа с торговыми сетями, мероприятиями, digital-площадками и специальными активациями"
                : "Work with retail chains, events, digital platforms and special activations"}
            </p>

          </div>

          <div className="marketing-summary-card">

            <span>
              {language === "ru"
                ? "РЕЗУЛЬТАТ"
                : "RESULT"}
            </span>

            <h3>
              {language === "ru"
                ? "Комплексный подход"
                : "Integrated Approach"}
            </h3>

            <p>
              {language === "ru"
                ? "Поддержка запусков новых продуктов и укрепление лидерских позиций бренда на рынке"
                : "Supporting new product launches and strengthening the brand’s leadership position in the market"}
            </p>

          </div>

        </div>

        <div className="gin-project-footer">

          <a
            href="/#projects"
            className="gin-project-back"
          >
            {language === "ru"
              ? "← Вернуться к проектам"
              : "← Back to Projects"}
          </a>

        </div>

      </div>
    </section>
  );
}