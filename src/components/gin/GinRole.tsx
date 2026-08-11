import "./GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function GinRole() {
  const { language } = useLanguage();

  return (
    <section className="gin-section">
      <div className="container narrow">

        <div className="role-block">

          <span className="role-label">
            {language === "ru" ? "МОЯ РОЛЬ" : "MY ROLE"}
          </span>

          <h3>
            {language === "ru"
              ? "Полный цикл создания и развития федерального портфеля джинов."
              : "End-to-end creation and development of a nationwide gin portfolio."}
          </h3>

          <div className="role-grid">

            <div className="role-item">
              {language === "ru"
                ? "Анализ рынка, концепция, нейминг и позиционирование"
                : "Market analysis, concept development, naming and positioning"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Разработка упаковки, дегустационная комиссия и вывод на рынок"
                : "Packaging development, tasting panel coordination and market launch"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Запуск четырёх самостоятельных продуктовых линеек"
                : "Launch of four distinct product lines"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Разработка пяти эксклюзивных off-trade проектов и более 15 POSM-материалов"
                : "Development of five exclusive off-trade projects and more than 15 POSM materials"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Ивент-продвижение с суммарным офлайн и онлайн-охватом более 50 млн"
                : "Event marketing with a combined offline and online reach of over 50 million"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Коллаборации с «КУБКОМ МЦ», тату-студией «Аврора» и баром ZERO"
                : "Collaborations with KUBOK MC, Aurora tattoo studio and ZERO bar"}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}