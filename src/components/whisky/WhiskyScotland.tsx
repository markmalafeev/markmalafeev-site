import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import scotland from "../../assets/whisky/scotland/scotland.jpg";

export default function WhiskyScotland() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          06
        </span>

        <div className="gin-section-header">

          <h2>
            {language === "ru"
              ? "Международное сотрудничество"
              : "International Cooperation"}
          </h2>

          <p>
            {language === "ru"
              ? "Для поиска поставщика вискового дистиллята были организованы рабочие поездки в Шотландию. В рамках проекта проведены переговоры с ведущими производителями, посещены предприятия и производственные площадки."
              : "Business trips to Scotland were organized to identify a supplier of whisky distillate. The project included negotiations with leading producers, as well as visits to production facilities and manufacturing sites."}
          </p>

          <p>
            {language === "ru"
              ? "По итогам работы был выбран стратегический партнёр, заключены международные контракты и реализован импортный проект, ставший основой развития категории виски компании."
              : "As a result, a strategic partner was selected, international contracts were signed and an import project was implemented, forming the foundation for the development of the company’s whisky category."}
          </p>

        </div>

        <div className="fullwidth-image">

          <img
            src={scotland}
            alt={
              language === "ru"
                ? "Рабочая поездка в Шотландию"
                : "Business trip to Scotland"
            }
          />

        </div>

      </div>
    </section>
  );
}