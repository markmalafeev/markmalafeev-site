import "./Gin.css";

import { useLanguage } from "../../context/LanguageContext";

import GinAbout from "../../components/gin/GinAbout";
import GinRole from "../../components/gin/GinRole";
import GinClassic from "../../components/gin/GinClassic";
import GinAI from "../../components/gin/GinAI";
import GinAsian from "../../components/gin/GinAsian";
import GinEndless from "../../components/gin/GinEndless";
import GinLane from "../../components/gin/GinLane";
import GinResults from "../../components/gin/GinResults";
import GinMarketing from "../../components/gin/GinMarketing";

export default function Gin() {
  const { language } = useLanguage();

  return (
    <main className="gin-page">

      <section className="gin-hero">
        <div className="container">

          <a href="/#projects" className="back-link">
            {language === "ru"
              ? "← Назад к проектам"
              : "← Back to Projects"}
          </a>

          <span className="gin-label">
            {language === "ru" ? "КЕЙС" : "CASE STUDY"}
          </span>

          <h1>
            {language === "ru"
              ? "Развитие категории джинов"
              : "Developing the Gin Category"}
          </h1>

          <p className="gin-subtitle">
            ROYAL RAVEN &amp; JIN LANE
          </p>

          <p className="gin-description">
            {language === "ru"
              ? "Создание и развитие портфеля федеральных брендов: от анализа рынка, концепции и упаковки до запуска новых SKU, маркетингового продвижения и коммерческого роста."
              : "Building and developing a portfolio of nationwide brands — from market analysis, concept development and packaging to new SKU launches, marketing activation and commercial growth."}
          </p>

          <div className="gin-hero-meta">

            <div>
              <span>
                {language === "ru" ? "ПЕРИОД" : "PERIOD"}
              </span>

              <strong>
                2022–2026
              </strong>
            </div>

            <div>
              <span>
                {language === "ru" ? "БРЕНДЫ" : "BRANDS"}
              </span>

              <strong>
                2
              </strong>
            </div>

            <div>
              <span>
                SKU
              </span>

              <strong>
                19
              </strong>
            </div>

          </div>

        </div>
      </section>

      <GinAbout />

      <GinRole />

      <GinClassic />

      <GinAI />

      <GinAsian />

      <GinEndless />

      <GinLane />

      <GinResults />

      <GinMarketing />

    </main>
  );
}