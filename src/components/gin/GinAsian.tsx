import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import blueSoul from "../../assets/gin/asian/blue-soul.png";
import samurai from "../../assets/gin/asian/samurai.png";
import yuzu from "../../assets/gin/asian/yuzu.png";

import asiaMerch from "../../assets/gin/merch/asia_m.jpg";
import asiaManga from "../../assets/gin/merch/asia_mag.jpg";
import asiaQr from "../../assets/gin/merch/asia_qr.png";

export default function GinAsian() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          04
        </span>

        <div className="gin-section-header">
          <h2>
            Asian Vibe
          </h2>

          <p>
            {language === "ru"
              ? "Линейка вдохновлена стремительным ростом популярности японской и корейской поп-культуры и создана для молодой аудитории, которая ищет необычные вкусы и яркие впечатления."
              : "The range was inspired by the rapid growth of Japanese and Korean pop culture and created for a younger audience looking for unusual flavors and bold experiences."}
          </p>

          <p>
            {language === "ru"
              ? "Каждая бутылка получила двухслойную съёмную этикетку, под которой скрывается эксклюзивная манга-история с продолжением на сайте бренда www.royalraven.ru . Такой подход объединил упаковку, digital-контент и вовлечение покупателей."
              : "Each bottle featured a removable double-layer label revealing an exclusive manga story, with the continuation available on the brand website at www.royalraven.ru. This approach connected packaging, digital content and consumer engagement."}
          </p>
        </div>

        <div className="bottle-grid">

          <article className="bottle-card">
            <img
              src={blueSoul}
              alt="Blue Soul"
            />

            <h3>
              Blue Soul
            </h3>

            <p>
              {language === "ru"
                ? "Голубая малина"
                : "Blue raspberry"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={samurai}
              alt="Samurai"
            />

            <h3>
              Samurai
            </h3>

            <p>
              {language === "ru"
                ? "Томат и базилик"
                : "Tomato and basil"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={yuzu}
              alt="Yuzu"
            />

            <h3>
              Yuzu
            </h3>

            <p>
              {language === "ru"
                ? "Японский цитрус"
                : "Japanese citrus"}
            </p>
          </article>

        </div>

        <div className="asian-extra-grid">

          <div className="asian-manga-wrap">
            <img
              src={asiaManga}
              alt={
                language === "ru"
                  ? "Манга Asian Vibe"
                  : "Asian Vibe manga"
              }
              className="asian-manga-image"
            />
          </div>

          <div className="asian-qr-wrap">
            <img
              src={asiaQr}
              alt={
                language === "ru"
                  ? "QR-код сюжетных роликов Asian Vibe"
                  : "QR code for Asian Vibe story videos"
              }
              className="asian-qr-image"
            />
          </div>

        </div>

        <div className="merch-image-wrap">
          <img
            src={asiaMerch}
            alt={
              language === "ru"
                ? "Мерч и материалы Asian Vibe"
                : "Asian Vibe merchandise and materials"
            }
            className="merch-image"
          />
        </div>

      </div>
    </section>
  );
}