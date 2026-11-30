import { initBurgerMenu } from './components/burgerMenu.js';
import { initLocation } from './components/location.js';
import { loadProducts } from './components/dataLoader.js';
import { renderProducts } from './components/renderProducts.js';
import { initFilters, filterProducts, updateFilterCounts } from './components/filters.js';
import { sortProducts } from './components/sort.js';
import { initCart, addToCart } from './components/cart.js';
import { initAccordion } from './components/accordion.js';
import { initSlider } from './components/slider.js';
import { initForm } from './components/form.js';
import { initPagination } from './components/pagination.js';
import { initTooltips } from './components/tooltips.js';

window.addEventListener('DOMContentLoaded', async () => {
  // 1. Загрузка данных
  const products = await loadProducts();
  if (!Array.isArray(products) || products.length === 0) {
    console.error('Не удалось загрузить товары');
    return;
  }

  // 2. Инициализация статических компонентов
  initBurgerMenu();
  initLocation();
  initAccordion();
  initForm();
  initCart();

  // 3. Подсчет количества для фильтров
  updateFilterCounts(products);

  // 4. Инициализация пагинации (передаем функцию рендера страницы)
  const paginationController = initPagination([], (pageProducts) => {
    renderProducts(pageProducts);
    initTooltips(); // Инициализируем тултипы после отрисовки
  });

  // 5. Сортировка перерисовывает каталог
  const sortSelect = document.querySelector('.catalog__sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', updateCatalog);
  }

  // 6. Функция полного обновления каталога: фильтр -> сортировка -> пагинация
  function updateCatalog() {
    const filtered = filterProducts(products);
    const sorted = sortProducts(filtered, sortSelect ? sortSelect.value : null);

    if (paginationController) {
      paginationController.update(sorted);
    } else {
      renderProducts(sorted);
      initTooltips();
    }
  }

  // 7. Фильтры: при любом изменении пересобираем каталог
  initFilters(updateCatalog);

  // 8. Слайдер «Товары дня»
  initSlider(products);

  // 9. Добавление в корзину через делегирование
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart');
    if (!addBtn) return;

    e.preventDefault();
    const id = Number(addBtn.dataset.id);
    const product = products.find((p) => p.id === id);
    if (product) {
      addToCart(product);
    }
  });

  // 10. Первичный рендер каталога
  updateCatalog();
});
