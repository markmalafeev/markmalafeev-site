import "./WhiskyHero.css";

import { useLanguage } from "../../context/LanguageContext";

import volgaBase from "../../assets/whisky/volga/volga_base.png";
import volgaSingle from "../../assets/whisky/volga/volga_single.png";

export default function WhiskyHero() {
  const { language } = useLanguage();

  return (
    <section className="whisky-hero">

      <div className="container">

        <a
          href="/#projects"
          className="back-link"
        >
          {language === "ru"
            ? "← Назад к проектам"
            : "← Back to Projects"}
        </a>

        <span className="gin-label">
          {language === "ru" ? "КЕЙС" : "CASE STUDY"}
        </span>

        <div className="whisky-hero-content">

          <div className="whisky-hero-text">

            <h1>
              {language === "ru" ? (
                <>
                  Развитие
                  <br />
                  категории виски
                </>
              ) : (
                <>
                  Developing
                  <br />
                  the Whisky Category
                </>
              )}
            </h1>

            <p className="gin-subtitle">
              VOLGA VALLEY WHISKY • FIRE &amp; WOOD •
              <br />
              SMOKY PEAKS • YOUR CHOICE • GLEN RIVERS
            </p>

            <p className="gin-description">
              {language === "ru"
                ? "Развитие портфеля брендов категории виски: создание новых торговых марок, запуск продуктовых линеек, международные переговоры, маркетинговые проекты и повышение коммерческой эффективности."
                : "Developing a whisky brand portfolio through new brand creation, product line launches, international negotiations, marketing projects and improved commercial performance."}
            </p>

            <div className="gin-hero-meta">

              <div>
                <span>
                  {language === "ru" ? "ПЕРИОД" : "PERIOD"}
                </span>

                <strong>
                  2017–2026
                </strong>
              </div>

              <div>
                <span>
                  {language === "ru" ? "БРЕНДЫ" : "BRANDS"}
                </span>

                <strong>
                  5
                </strong>
              </div>

              <div>
                <span>
                  SKU
                </span>

                <strong>
                  25
                </strong>
              </div>

            </div>

          </div>

          <div className="whisky-hero-image">

            <img
              src={volgaBase}
              alt="Volga Valley"
              className="whisky-base"
            />

            <img
              src={volgaSingle}
              alt="Volga Valley Single Malt"
              className="whisky-single"
            />

          </div>

        </div>

      </div>

    </section>
  );
}