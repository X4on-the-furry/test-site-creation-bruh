export default function Footer() {
  return (
    <footer class="site-footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-logo">
            <img src="/logo.svg" alt="Логотип"></img>
            <p>Краткое описание вашей компании или миссии.</p>
          </div>
          <div class="footer-links">
            <h4>Навигация</h4>
            <ul>
              <li>
                <a href="/">Главная</a>
              </li>
              <li>
                <a href="/about">Политика конфиденциальности</a>
              </li>
              <li>
                <a href="/services">Услуги</a>
              </li>
              <li>
                <a href="/contacts">Контакты</a>
              </li>
            </ul>
          </div>
          <div class="footer-contact">
            <h4>Контакты</h4>
            <p>Email: info@example.com</p>
            <p>Телефон: +7 (999) 123-45-67</p>
          </div>
          <div class="footer-social">
            <h4>Мы в соцсетях</h4>
            <a href="#">
              <i class="icon-vk"></i>
            </a>
            <a href="#">
              <i class="icon-telegram"></i>
            </a>
            <a href="#">
              <i class="icon-whatsapp"></i>
            </a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2023 Название Вашей Компании. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
