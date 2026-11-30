export function initBurgerMenu() {
  const menu = document.querySelector('.main-menu');
  const openBtn = document.querySelector('.header__catalog-btn');
  const closeBtn = menu?.querySelector('.main-menu__close');

  if (!menu || !openBtn) return;

  const openMenu = () => {
    menu.classList.add('main-menu--active');
    openBtn.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    menu.classList.remove('main-menu--active');
    openBtn.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', openMenu);

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }

  // Закрытие по клику на затемнённый фон (псевдоэлемент ::before)
  menu.addEventListener('click', (e) => {
    if (e.target === menu) {
      closeMenu();
    }
  });

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('main-menu--active')) {
      closeMenu();
      openBtn.focus();
    }
  });
}
