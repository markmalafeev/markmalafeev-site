import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function GinAbout() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container narrow">

        <span className="section-number">
          01
        </span>

        <div className="gin-section-header">
          <h2>
            ROYAL RAVEN
          </h2>

          <p>
            {language === "ru"
              ? "Бренд джина ROYAL RAVEN берёт своё начало в 2022 году. Название отсылает к легенде о Тауэрских воронах — «королевских воронах», которые стоят на страже Британской Империи."
              : "ROYAL RAVEN was launched in 2022. The name refers to the legend of the Tower ravens — the “royal ravens” believed to guard the British Empire."}
          </p>

          <p>
            {language === "ru"
              ? "Джин производится из натуральных ингредиентов, а ароматные спирты в составе получают методом дистилляции в аламбике."
              : "The gin is made from natural ingredients, while the aromatic spirits used in the recipe are produced through alembic distillation."}
          </p>
        </div>

        <div className="about-grid">

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Портфель" : "Portfolio"}
            </span>

            <span className="about-card-value">
              17 SKU
            </span>

            <p>
              {language === "ru"
                ? "Четыре самостоятельные продуктовые линейки ROYAL RAVEN"
                : "Four distinct ROYAL RAVEN product lines"}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Цель" : "Goal"}
            </span>

            <span className="about-card-value">
              {language === "ru" ? "ТОП-5 рынка" : "TOP-5"}
            </span>

            <p>
              {language === "ru"
                ? "Закрепиться в сегменте коктейльного алкоголя"
                : "Establish a strong position in the cocktail spirits segment"}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Охват" : "Reach"}
            </span>

            <span className="about-card-value">
              {language === "ru" ? ">50 млн" : ">50M"}
            </span>

            <p>
              {language === "ru"
                ? "Суммарный офлайн и онлайн-охват интеграций бренда в 2024 — I пол. 2026 года"
                : "Combined offline and online reach of brand integrations in 2024 — H1 2026"}
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-label">
              {language === "ru" ? "Активации" : "Activations"}
            </span>

            <span className="about-card-value">
              5 + 15
            </span>

            <p>
              {language === "ru"
                ? "Пять эксклюзивных off-trade проектов и более 15 имиджевых POSM-материалов"
                : "Five exclusive off-trade projects and more than 15 branded POSM materials"}
            </p>
          </div>

          <div
            className="about-card"
            style={{
              gridColumn: "1 / -1",
            }}
          >
            <span className="about-card-label">
              {language === "ru" ? "Награды" : "Awards"}
            </span>

            <span className="about-card-value">
              35
            </span>

            <p>
              {language === "ru"
                ? "Наград отраслевых дегустационных конкурсов"
                : "Awards from industry tasting competitions"}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}