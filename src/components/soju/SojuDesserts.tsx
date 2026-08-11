import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import nutPie from "../../assets/soju/desserts/nut_pie.png";
import strawberryMochi from "../../assets/soju/desserts/strawberry_mochi.png";
import yeotKori from "../../assets/soju/desserts/yeot_kori.png";

export default function SojuDesserts() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          04
        </span>

        <div className="gin-section-header">

          <h2>
            KUMIHO Korean Desserts
          </h2>

          <p>
            {language === "ru"
              ? "Необычная линейка, вдохновлённая популярными корейскими десертами. Она позволила выделить бренд среди конкурентов и подчеркнуть его связь с современной корейской культурой."
              : "A distinctive range inspired by popular Korean desserts. It helped differentiate the brand from competitors and reinforce its connection with contemporary Korean culture."}
          </p>

        </div>

        <div className="bottle-grid bottle-grid-three">

          <article className="bottle-card">

            <img
              src={nutPie}
              alt="KUMIHO Nut Pie"
            />

            <h3>
              Nut Pie
            </h3>

            <p>
              {language === "ru"
                ? "Вкус «Хоттока» (жареная лепешка с орехом и сахаром)"
                : "Hotteok flavor — a fried pastry with nuts and sugar"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={strawberryMochi}
              alt="KUMIHO Sweet-sour dessert"
            />

            <h3>
              Sweet-sour dessert
            </h3>

            <p>
              {language === "ru"
                ? "Хурма с имбирём"
                : "Persimmon and ginger"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={yeotKori}
              alt="KUMIHO Yeot Kori"
            />

            <h3>
              Yeot Kori
            </h3>

            <p>
              {language === "ru"
                ? "Карамельно-солодовая сладость и ваниль"
                : "Caramel-malt sweetness and vanilla"}
            </p>

          </article>

        </div>

      </div>
    </section>
  );
}