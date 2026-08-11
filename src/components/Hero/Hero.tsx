import "./Hero.css";

import { useLanguage } from "../../context/LanguageContext";

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section className="hero">

      <div className="container">

        <div className="hero-content">

          <p className="hero-subtitle">
            {language === "ru"
              ? "СТАРШИЙ БРЕНД-МЕНЕДЖЕР • FMCG"
              : "SENIOR BRAND MANAGER • FMCG"}
          </p>

          <h1 className="hero-title">
            {language === "ru" ? (
              <>
                Создаю бренды,
                <br />
                которые приносят
                <br />
                бизнесу результат.
              </>
            ) : (
              <>
                I build brands
                <br />
                that deliver
                <br />
                business results.
              </>
            )}
          </h1>

          <p className="hero-description">
            {language === "ru"
              ? "Более 11 лет развиваю бренды, создаю новые продукты, управляю ассортиментным портфелем и реализую проекты, которые создают долгосрочную ценность для бизнеса"
              : "For over 11 years, I have been building brands, developing new products, managing product portfolios and delivering projects that create long-term value for the business."}
          </p>

          <div className="hero-buttons">

            <a
              href={language === "ru" ? "/cv.pdf" : "/cv-en.pdf"}
              download
              className="primary-btn"
            >
              {language === "ru" ? "Скачать CV" : "Download CV"}
            </a>

            <a
              href={
                language === "ru"
                  ? "/portfolio.pdf"
                  : "/portfolio-en.pdf"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              {language === "ru"
                ? "Смотреть проекты"
                : "View Portfolio"}
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}