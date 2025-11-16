export default function Header() {
  return (
    <>
      <header class="header">
        <div class="top-bar">
          <div class="container">
            <div class="top-bar-content">
              <div class="contact-info">
                <span>
                  <i class="fas fa-phone"></i> +7 (999) 123-45-67
                </span>
                <span>
                  <i class="fas fa-envelope"></i> info@shopstore.ru
                </span>
              </div>
              <div class="auth-links">
                <a href="#">
                  <i class="fas fa-user"></i> Войти
                </a>
                <a href="#">
                  <i class="fas fa-user-plus"></i> Регистрация
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="main-header">
          <div class="container">
            <div class="header-content">
              <button class="mobile-menu-btn">
                <i class="fas fa-bars"></i>
              </button>

              <div class="logo">
                <div class="logo-icon">🛍️</div>
                <div class="logo-text">ShopStore</div>
              </div>

              <div class="search-bar">
                <input type="text" placeholder="Поиск товаров..."></input>
                <button>
                  <i class="fas fa-search"></i>
                </button>
              </div>

              <div class="header-actions">
                <div class="action-item">
                  <div class="action-icon">
                    <i class="far fa-heart"></i>
                  </div>
                  <div class="action-text">Избранное</div>
                </div>

                <div class="action-item">
                  <div class="action-icon">
                    <i class="fas fa-shopping-cart"></i>
                  </div>
                  <div class="action-text">Корзина</div>
                  <div class="cart-badge">3</div>
                </div>

                <div class="action-item">
                  <div class="action-icon">
                    <i class="far fa-user"></i>
                  </div>
                  <div class="action-text">Профиль</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav class="navigation">
          <div class="container">
            <div class="nav-container">
              <ul class="main-nav">
                <li class="dropdown">
                  <a href="#">
                    <i class="fas fa-bars"></i> Все категории
                  </a>
                  <ul class="dropdown-menu">
                    <li>
                      <a href="#">Электроника</a>
                    </li>
                    <li>
                      <a href="#">Одежда и обувь</a>
                    </li>
                    <li>
                      <a href="#">Дом и сад</a>
                    </li>
                    <li>
                      <a href="#">Красота и здоровье</a>
                    </li>
                    <li>
                      <a href="#">Детские товары</a>
                    </li>
                    <li>
                      <a href="#">Спорт и отдых</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">Акции</a>
                </li>
                <li>
                  <a href="#">Новинки</a>
                </li>
                <li>
                  <a href="#">Бренды</a>
                </li>
                <li>
                  <a href="#">Доставка</a>
                </li>
                <li>
                  <a href="#">О нас</a>
                </li>
              </ul>

              <div class="special-offer">
                <a href="#">
                  <i class="fas fa-gift"></i> Подарочные сертификаты
                </a>
              </div>
            </div>
          </div>
        </nav>

        <div class="promo-banner">
          <div class="container">
            🎉 Скидка 15% на первый заказ! Используйте промокод: WELCOME15{" "}
            <a href="#">Подробнее</a>
          </div>
        </div>
      </header>
    </>
  );
}
