import block from './png/block.svg';
import isus from './png/isus.jpg';
import logo from './png/logo.svg';
import './App.css';

function App() {
  return (
    <div className="site">
      <section className="block-hero">
        <div className="top-bar">
          <div className="logo">
            <img src={logo} alt="INSOMNIA" />
          </div>
          <nav className="nav" aria-label="Главная навигация">
            <a href="#about">О компании</a>
            <a href="#services">Услуги</a>
            <a href="#contacts">Контакты</a>
          </nav>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Души <br />
              нормисов не<br />
              вознесутся
            </h1>
          </div>

          <div className="hero-right">
            <img src={block} alt="" className="hero-image" />
            <button className="btn-primary">Заказать дизайн</button>
          </div>
        </div>
      </section>

      <section className="block-about" id="about">
        <div className="about-layout">
          <div className="about-art" aria-hidden="true">
            <img src={isus} alt="" />
          </div>

          <div className="about-content">
            <h2>Краткая информация</h2>
            <p>
              INSOMNIA Project — команда опытных веб-разработчиков и дизайнеров,
              готовых воплотить ваши самые смелые идеи в жизнь. Мы не стыдим,
              чтобы ваш сайт был лучшим!
            </p>
            <p>
              Наш подход — это скорость, качество и соблюдение сроков. Мы работаем
              на результат, чтобы ваш бизнес выделялся среди конкурентов.
            </p>
            <button className="btn-secondary">Заказать дизайн</button>
          </div>
        </div>
      </section>

      <footer className="block-footer" id="contacts">
        <div className="footer-inner">
          <p className="footer-slogan">
            Заказывайте, и<br />
            <span>увеличивайте свои<br />продажи!</span>
          </p>

          <div className="footer-contact">
            <div className="footer-icons" aria-label="Контакты">
              <a href="#" aria-label="Telegram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.8 3.2 2.6 10.7c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 1.9 5.9c.2.6.3.8.7.8.3 0 .5-.1.8-.4l2.7-2.6 5.5 4.1c1 .6 1.7.3 2-1l3.5-16.2c.3-1.3-.5-1.9-1.6-1.5Zm-13.7 10 10.8-6.8c.5-.3.9-.1.5.2l-9 8.1-.3 3.5-2-5Z" />
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.3A9.6 9.6 0 0 0 3.8 17l-1.2 4.7 4.8-1.2A9.6 9.6 0 1 0 12 2.3Zm0 17.4c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-2.8.7.7-2.7-.2-.3A7.7 7.7 0 1 1 12 19.7Zm4.4-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.1-.7-.6-1.2-1.3-1.3-1.5-.1-.2 0-.3.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.3s1 2.7 1.1 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.4-.6 1.6-1.1.2-.6.2-1 .2-1.1-.1-.2-.2-.2-.4-.3Z" />
                </svg>
              </a>
              <a href="#" aria-label="Телефон">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 3.3c.4-.4 1-.4 1.4 0l2.3 2.3c.5.5.6 1.2.3 1.8l-1 2c.9 1.7 2.3 3.1 4 4l2-1c.6-.3 1.3-.2 1.8.3l2.3 2.3c.4.4.4 1 0 1.4l-1.7 1.7c-.9.9-2.2 1.2-3.5.8-4.6-1.4-8.2-5-9.6-9.6-.4-1.2-.1-2.6.8-3.5l1.9-1.5Z" />
                </svg>
              </a>
            </div>
            <div className="footer-links">
              <a href="#">Публичная оферта</a>
              <a href="#">Политика конфиденциальности</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
