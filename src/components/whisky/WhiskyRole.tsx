import "../gin/GinSections.css";

import { useLanguage } from "../../context/LanguageContext";

export default function WhiskyRole() {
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
              ? "Полный цикл развития категории виски — от создания новых брендов до международных переговоров и роста коммерческих показателей."
              : "End-to-end development of the whisky category — from creating new brands to international negotiations and commercial growth."}
          </h3>

          <div className="role-grid">

            <div className="role-item">
              {language === "ru"
                ? "Анализ рынка, разработка концепций, позиционирования и запуск новых брендов"
                : "Market analysis, concept development, positioning and launch of new brands"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Развитие ассортиментного портфеля, вывод новых SKU и оптимизация существующих линеек"
                : "Portfolio development, new SKU launches and optimization of existing product lines"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Международные переговоры, поиск поставщиков, заключение контрактов и импорт дистиллятов"
                : "International negotiations, supplier sourcing, contract management and import of whisky distillates"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Разработка дизайна упаковки, дегустационные комиссии, подготовка производства и вывод продуктов на рынок"
                : "Packaging development, tasting panel coordination, production preparation and product launches"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Редизайн брендов, и повышение эффективности портфеля"
                : "Brand redesign and portfolio efficiency improvement"}
            </div>

            <div className="role-item">
              {language === "ru"
                ? "Маркетинговые проекты, развитие категории и рост коммерческих результатов"
                : "Marketing projects, category development and commercial performance growth"}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}