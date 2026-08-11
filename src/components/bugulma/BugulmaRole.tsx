import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function BugulmaRole() {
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
              ? "Комплексное развитие бренда и расширение продуктового портфеля при сохранении лидерских позиций в категории."
              : "Comprehensive brand development and portfolio expansion while maintaining leadership in the category."}
          </h3>

          <div className="role-grid">

            <div className="role-item">
              {language === "ru"
                ? "Анализ рынка, концепции, позиционирование и разработка упаковки"
                : "Market analysis, concept development, positioning and packaging development"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Расширение вкусовой линейки и запуск позиции «Чак-Чак»"
                : "Expansion of the flavor range and launch of the Chak-Chak variant"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Разработка и вывод на рынок линейки BUGULMA PREMIUM EDITION"
                : "Development and market launch of the BUGULMA PREMIUM EDITION range"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Запуск лимитированных серий совместно с художником"
                : "Launch of limited-edition releases in collaboration with an artist"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Оптимизация себестоимости и ценового позиционирования"
                : "Optimization of product cost and price positioning"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Маркетинговые интеграции, коллаборации, офлайн и онлайн-продвижение"
                : "Marketing integrations, collaborations, offline and online promotion"}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}