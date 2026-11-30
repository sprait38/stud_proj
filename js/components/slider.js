import { renderProductCard } from './renderProducts.js';

export function initSlider(products) {
  const sliderWrapper = document.querySelector('.day-products__list');
  if (!sliderWrapper) return;

  // Заполняем слайдер товарами дня (даже если Swiper не подключён)
  const dayProducts = (products || []).filter((p) => p.goodsOfDay);
  if (dayProducts.length === 0) return;

  sliderWrapper.innerHTML = dayProducts.map((product) => createSlide(product)).join('');

  if (typeof Swiper === 'undefined' || !document.querySelector('.day-products__slider')) {
    return;
  }

  const prevBtn = document.querySelector('.day-products__navigation-btn--prev');
  const nextBtn = document.querySelector('.day-products__navigation-btn--next');

  // Swiper добавляет только класс swiper-button-disabled, а в CSS
  // кнопки оформляются через атрибут disabled — синхронизируем его
  const syncNavState = (swiper) => {
    if (prevBtn) prevBtn.disabled = swiper.isBeginning;
    if (nextBtn) nextBtn.disabled = swiper.isEnd;
  };

  const swiper = new Swiper('.day-products__slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    watchOverflow: true,
    navigation: {
      prevEl: '.day-products__navigation-btn--prev',
      nextEl: '.day-products__navigation-btn--next',
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    },
  });

  ['init', 'reachBeginning', 'reachEnd', 'fromEdge', 'slideChange', 'resize'].forEach((event) => {
    swiper.on(event, () => syncNavState(swiper));
  });
  syncNavState(swiper);
}

// Вспомогательная функция для создания слайда
function createSlide(product) {
  return `
    <li class="day-products__item swiper-slide">
      ${renderProductCard(product, true)}
    </li>
  `;
}
