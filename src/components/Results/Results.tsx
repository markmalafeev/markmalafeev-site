import "./Results.css";

import { useLanguage } from "../../context/LanguageContext";

const results = [
  {
    value: "14",
    titleRu: "Торговых марок",
    titleEn: "Brands",
    descriptionRu: "Вывел на рынок 14 новых торговых марок",
    descriptionEn: "Launched 14 new brands"
  },
  {
    value: "74",
    titleRu: "SKU",
    titleEn: "SKUs",
    descriptionRu: "Запустил 74 SKU, включая новые бренды и расширение линеек",
    descriptionEn: "Launched 74 SKUs across new brands and line extensions"
  },
  {
    value: "+17%",
    titleRu: "Продажи",
    titleEn: "Sales",
    descriptionRu: "Увеличил продажи на 17% (2025 к 2024)",
    descriptionEn: "Increased sales by 17% (2025 vs. 2024)"
  },
  {
    value: "+185%",
    titleRu: "Маржа",
    titleEn: "Margin",
    descriptionRu: "Обеспечил рост маржинальной прибыли на 185% (2025 к 2024)",
    descriptionEn: "Increased margin profit by 185% (2025 vs. 2024)"
  },
  {
    value: "87",
    titleRu: "Наград",
    titleEn: "Awards",
    descriptionRu: "Продукты под моим управлением получили 87 наград (2021 — I пол. 2026)",
    descriptionEn: "Products under my management received 87 awards (2021 — H1 2026)"
  },
  {
    valueRu: ">75 млн.",
    valueEn: ">75M",
    titleRu: "Охват",
    titleEn: "Reach",
    descriptionRu: "19 маркетинговых интеграций и коллабораций с суммарным охватом более 75 млн.",
    descriptionEn: "19 marketing integrations and collaborations with a total reach of over 75 million"
  }
];

const extraResults = [
  {
    value: "↗",
    titleRu: "Контрактное производство",
    titleEn: "Contract Manufacturing",
    descriptionRu: "Перевёл часть производства на контрактные площадки (+25% свободной мощности, +30% доходности)",
    descriptionEn: "Shifted part of production to contract manufacturing sites, delivering +25% available capacity and +30% profitability"
  },
  {
    value: "2",
    titleRu: "Импортных проекта",
    titleEn: "Import Projects",
    descriptionRu: "Руководил реализацией двух ключевых импортных проектов",
    descriptionEn: "Led the implementation of two key import projects"
  }
];

export default function Results() {
  const { language } = useLanguage();

  return (
    <section className="results" id="results">
      <div className="container">

        <div className="section-head">
          <span>
            {language === "ru" ? "Результаты" : "Results"}
          </span>

          <h2>
            {language === "ru"
              ? "Цифры, за которыми стоит работа"
              : "Results That Speak in Numbers"}
          </h2>
        </div>

        <div className="results-grid">
          {results.map((item) => (
            <div className="result-card" key={item.titleRu}>
              <div className="result-value">
                {language === "ru"
                  ? ("valueRu" in item ? item.valueRu : item.value)
                  : ("valueEn" in item ? item.valueEn : item.value)}
              </div>

              <div className="result-title">
                {language === "ru" ? item.titleRu : item.titleEn}
              </div>

              <p className="result-description">
                {language === "ru"
                  ? item.descriptionRu
                  : item.descriptionEn}
              </p>
            </div>
          ))}
        </div>

        <div className="results-bottom">

          {extraResults.map((item) => (
            <div className="result-card" key={item.titleRu}>
              <div className="result-value">{item.value}</div>

              <div className="result-title">
                {language === "ru" ? item.titleRu : item.titleEn}
              </div>

              <p className="result-description">
                {language === "ru"
                  ? item.descriptionRu
                  : item.descriptionEn}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}