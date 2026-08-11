import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import marketingImage from "../../assets/gin/marketing/marketing-activations.jpg";

export default function GinMarketing() {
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
              ? "Ивент-продвижение, специальные проекты, коллаборации, бренд-зоны, дегустации и коммуникационные активности ROYAL RAVEN."
              : "Event marketing, special projects, collaborations, branded zones, tastings and communication activities for ROYAL RAVEN."}
          </p>

        </div>

        <div className="marketing-image-wrap">

          <img
            src={marketingImage}
            alt={
              language === "ru"
                ? "Маркетинговые активации Royal Raven"
                : "Royal Raven marketing activations"
            }
            className="marketing-image"
          />

        </div>

        <div className="marketing-summary">

          <article className="marketing-summary-card">

            <span>
              {language === "ru" ? "ИВЕНТЫ" : "EVENTS"}
            </span>

            <h3>
              {language === "ru"
                ? "Активное офлайн-продвижение"
                : "Active Offline Promotion"}
            </h3>

            <p>
              {language === "ru"
                ? "Участие в фестивалях, тематических мероприятиях, дегустациях и специальных бренд-проектах"
                : "Participation in festivals, themed events, tastings and special brand projects"}
            </p>

          </article>

          <article className="marketing-summary-card">

            <span>
              {language === "ru" ? "КОЛЛАБОРАЦИИ" : "COLLABORATIONS"}
            </span>

            <h3>
              {language === "ru"
                ? "Партнёрские проекты"
                : "Partnership Projects"}
            </h3>

            <p>
              {language === "ru"
                ? "Коллаборации с батл-рэп площадкой «КУБОК МЦ», тату-студией «Аврора» и баром ZERO"
                : "Collaborations with the KUBOK MC battle rap platform, Aurora tattoo studio and ZERO bar"}
            </p>

          </article>

          <article className="marketing-summary-card">

            <span>
              {language === "ru" ? "ОХВАТ" : "REACH"}
            </span>

            <h3>
              {language === "ru"
                ? "Более 50 млн контактов"
                : "Over 50M Contacts"}
            </h3>

            <p>
              {language === "ru"
                ? "Совокупный офлайн и онлайн-охват бренда в период 2024 — I полугодие 2026 года"
                : "Combined offline and online brand reach during 2024 — H1 2026"}
            </p>

          </article>

        </div>

        <div className="gin-project-footer">

          <a
            href="/#projects"
            className="gin-project-back"
          >
            {language === "ru"
              ? "← Вернуться ко всем проектам"
              : "← Back to All Projects"}
          </a>

        </div>

      </div>
    </section>
  );
}