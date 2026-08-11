import "./Header.css";

import { useLanguage } from "../../context/LanguageContext";

export default function Header() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="header">
      <div className="container">

        <div className="logo">
          {language === "ru" ? "МАРК МАЛАФЕЕВ" : "MARK MALAFEEV"}
        </div>

        <nav>

          <a href="#results">
            {language === "ru" ? "Результаты" : "Results"}
          </a>

          <a href="#projects">
            {language === "ru" ? "Проекты" : "Projects"}
          </a>

          <a href="#about">
            {language === "ru" ? "Обо мне" : "About"}
          </a>

          <a href="#experience">
            {language === "ru" ? "Опыт" : "Experience"}
          </a>

          <a href="#contacts">
            {language === "ru" ? "Контакты" : "Contacts"}
          </a>

          <div className="language-switcher">
            <button
              type="button"
              className={language === "ru" ? "active" : ""}
              onClick={() => setLanguage("ru")}
            >
              RU
            </button>

            <span>/</span>

            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>

        </nav>

      </div>
    </header>
  );
}