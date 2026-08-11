import "./Projects.css";
import { Link } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";

import gin from "../../assets/projects/gin.png";
import balm from "../../assets/projects/balm.png";
import whisky from "../../assets/projects/whisky.png";
import soju from "../../assets/projects/soju.png";

const projects = [
  {
    id: "gin",
    categoryRu: "ДЖИН",
    categoryEn: "GIN",
    titleRu: "2 бренда",
    titleEn: "2 Brands",
    descriptionRu:
      "Создание категории джинов: разработка брендов, запуск новых SKU и развитие продуктового портфеля",
    descriptionEn:
      "Building the gin category through brand development, new SKU launches and portfolio expansion",
    image: gin,
    link: "/projects/gin",
  },
  {
    id: "balm",
    categoryRu: "БАЛЬЗАМ",
    categoryEn: "BALSAM",
    titleRu: "Бальзам №1",
    titleEn: "No. 1 Balsam",
    descriptionRu:
      "Развитие федерального бренда: новые вкусы, премиум-линейка, продвижение и коллаборации",
    descriptionEn:
      "Developing a nationwide brand through new flavors, a premium line, marketing and collaborations",
    image: balm,
    link: "/projects/bugulma",
  },
  {
    id: "whisky",
    categoryRu: "ВИСКИ",
    categoryEn: "WHISKY",
    titleRu: "Портфель из 5 ТМ",
    titleEn: "Portfolio of 5 Brands",
    descriptionRu:
      "Запуск новых брендов, развитие ассортимента и управление портфелем категории виски",
    descriptionEn:
      "Launching new brands, expanding the assortment and managing the whisky category portfolio",
    image: whisky,
    link: "/projects/whisky",
  },
  {
    id: "soju",
    categoryRu: "СОДЖУ",
    categoryEn: "SOJU",
    titleRu: "10 вкусов",
    titleEn: "10 Flavors",
    descriptionRu:
      "Создание бренда с нуля: 3 продуктовые линейки, вывод новой категории на рынок, продвижение",
    descriptionEn:
      "Building a brand from scratch: 3 product lines, launching a new category and developing its marketing",
    image: soju,
    link: "/projects/soju",
  },
];

export default function Projects() {
  const { language } = useLanguage();

  return (
    <section className="projects" id="projects">
      <div className="container">

        <div className="section-head">
          <span>
            {language === "ru" ? "ПРОЕКТЫ" : "PROJECTS"}
          </span>

          <h2>
            {language === "ru"
              ? "Категории, которыми я управлял"
              : "Categories I Managed"}
          </h2>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <Link
              key={project.id}
              to={project.link}
              className={`project-card ${project.id}`}
            >
              <div className="project-overlay"></div>

              <div className="project-content">

                <span className="project-category">
                  {language === "ru"
                    ? project.categoryRu
                    : project.categoryEn}
                </span>

                <h3>
                  {language === "ru"
                    ? project.titleRu
                    : project.titleEn}
                </h3>

                <p>
                  {language === "ru"
                    ? project.descriptionRu
                    : project.descriptionEn}
                </p>

                <button type="button">
                  {language === "ru"
                    ? "Смотреть кейс →"
                    : "View Case Study →"}
                </button>

              </div>

              <img
                src={project.image}
                alt={
                  language === "ru"
                    ? project.categoryRu
                    : project.categoryEn
                }
                className="project-image"
              />

            </Link>
          ))}

        </div>

        <div className="projects-footer">

          <a
            href={
              language === "ru"
                ? "/portfolio.pdf"
                : "/portfolio-en.pdf"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="projects-all-btn"
          >
            {language === "ru"
              ? "Смотреть все проекты"
              : "View Full Portfolio"}
          </a>

        </div>

      </div>
    </section>
  );
}