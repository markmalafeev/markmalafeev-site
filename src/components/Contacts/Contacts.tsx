import "./Contacts.css";

import { useLanguage } from "../../context/LanguageContext";

export default function Contacts() {
  const { language } = useLanguage();

  return (
    <section className="contacts" id="contacts">
      <div className="container">

        <div className="contacts-card">

          <span>
            {language === "ru" ? "КОНТАКТЫ" : "CONTACTS"}
          </span>

          <h2>
            {language === "ru" ? (
              <>
                Давайте обсудим
                <br />
                ваш следующий бренд
              </>
            ) : (
              <>
                Let&apos;s discuss
                <br />
                your next brand
              </>
            )}
          </h2>

          <div className="contacts-grid">

            <div className="contact-item">
              <small>Email</small>
              <a href="mailto:markmalafeev1@gmail.com">
                markmalafeev1@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <small>Telegram</small>
              <a
                href="https://t.me/Truelove_17"
                target="_blank"
                rel="noreferrer"
              >
                @Truelove_17
              </a>
            </div>

            <div className="contact-item">
              <small>LinkedIn</small>
              <a
                href="https://www.linkedin.com/in/mark-malafeev/"
                target="_blank"
                rel="noreferrer"
              >
                mark-malafeev
              </a>
            </div>

          </div>

          <a
            href={language === "ru" ? "/cv.pdf" : "/cv-en.pdf"}
            download
            className="download-btn"
          >
            {language === "ru" ? "Скачать CV" : "Download CV"}
          </a>

        </div>

      </div>
    </section>
  );
}