import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

import banana from "../../assets/soju/sparkling/banana.png";
import blackberry from "../../assets/soju/sparkling/blackberry.png";
import pear from "../../assets/soju/sparkling/pear.png";

export default function SojuSparkling() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container">

        <span className="section-number">
          05
        </span>

        <div className="gin-section-header">

          <h2>
            KUMIHO Sparkling Soju
          </h2>

          <p>
            {language === "ru"
              ? "Лимитированная линейка газированного соджу, созданная как современная интерпретация классического корейского напитка для молодой аудитории."
              : "A limited sparkling soju range created as a modern interpretation of the classic Korean drink for a younger audience."}
          </p>

        </div>

        <div className="bottle-grid bottle-grid-three">

          <article className="bottle-card">

            <img
              src={banana}
              alt="KUMIHO Banana"
            />

            <h3>
              Banana
            </h3>

            <p>
              {language === "ru" ? "Банан" : "Banana"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={blackberry}
              alt="KUMIHO Blackberry"
            />

            <h3>
              Blackberry
            </h3>

            <p>
              {language === "ru" ? "Ежевика" : "Blackberry"}
            </p>

          </article>

          <article className="bottle-card">

            <img
              src={pear}
              alt="KUMIHO Pear"
            />

            <h3>
              Pear
            </h3>

            <p>
              {language === "ru" ? "Груша" : "Pear"}
            </p>

          </article>

        </div>

      </div>
    </section>
  );
}