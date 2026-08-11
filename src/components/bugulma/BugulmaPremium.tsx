import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import herbal from "../../assets/bugulma/premium/herbal.png";
import coffee from "../../assets/bugulma/premium/coffee.png";
import cream from "../../assets/bugulma/premium/cream.png";

export default function BugulmaPremium() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          04
        </span>

        <div className="gin-section-header">
          <h2>
            BUGULMA PREMIUM EDITION
          </h2>

          <p>
            {language === "ru"
              ? "Премиальная линейка ликёров стала современным переосмыслением классической «БУГУЛЬМЫ» и ответом на запрос рынка (особенно, HoReCa) на более статусный продукт."
              : "The premium liqueur range became a modern reinterpretation of classic BUGULMA and a response to market demand, particularly from HoReCa, for a more premium product."}
          </p>

          <p>
            {language === "ru"
              ? "В основе рецептуры — 40 растительных ингредиентов, собранных в 8 настоев. Линейка позволила усилить присутствие бренда в сегменте HoReCa и расширить аудиторию без потери связи с историей бренда."
              : "The recipe is based on 40 botanical ingredients combined into 8 infusions. The range strengthened the brand’s presence in HoReCa and expanded its audience while maintaining a clear connection to the brand’s heritage."}
          </p>
        </div>

        <div className="bottle-grid">

          <article className="bottle-card">
            <img
              src={herbal}
              alt="Bugulma Premium Edition Herbal"
            />

            <h3>
              Herbal
            </h3>

            <p>
              {language === "ru"
                ? "Травяной ликёр"
                : "Herbal liqueur"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={coffee}
              alt="Bugulma Premium Edition Coffee"
            />

            <h3>
              Coffee
            </h3>

            <p>
              {language === "ru"
                ? "Кофейный ликёр"
                : "Coffee liqueur"}
            </p>
          </article>

          <article className="bottle-card">
            <img
              src={cream}
              alt="Bugulma Premium Edition Cream"
            />

            <h3>
              Cream
            </h3>

            <p>
              {language === "ru"
                ? "Сливочный ликёр"
                : "Cream liqueur"}
            </p>
          </article>

        </div>

      </div>
    </section>
  );
}