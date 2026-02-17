import { initBurgerMenu } from './components/burgerMenu.js';
import { initLocation } from './components/location.js';
import { loadProducts } from './components/dataLoader.js';
import { renderProducts } from './components/renderProducts.js';
import { initFilters, updateFilterCounts } from './components/filters.js';
import { sortProducts } from './components/sort.js';
import { initCart, addToCart } from './components/cart.js';
import { initAccordion } from './components/accordion.js';
import { initSlider } from './components/slider.js';
import { initForm } from './components/form.js';
import { initPagination } from './components/pagination.js'; // Доп. задача
import { initTooltips } from './components/tooltips.js';     // Доп. задача

window.addEventListener('DOMContentLoaded', async () => {
  // 1. Инициализация статических компонентов
  initBurgerMenu();
  initLocation();
  initAccordion();
  initForm();
  initCart();

  // 2. Загрузка данных
  const products = await loadProducts();
  if (!products.length) {
    console.error('Не удалось загрузить товары');
    return;
  }

  // 3. Подсчет и отрисовка количества для фильтров
  updateFilterCounts(products);

  // 4. Переменные для хранения текущего состояния
  let currentFilteredProducts = [...products];
  let paginationController = null;

  // 5. Функция для полного обновления каталога
  function updateCatalog() {
    // Получаем отфильтрованный массив
    const filtered = filterProducts(products);
    currentFilteredProducts = filtered;

    // Получаем отсортированный массив
    const sorted = sortProducts([...filtered], document.querySelector('.catalog__sort-select')?.value);

    // Обновляем отображение через пагинацию или напрямую
    if (paginationController) {
      paginationController.update(sorted);
    } else {
      renderProducts(sorted);
      initTooltips(sorted); // Инициализируем тултипы после рендера
    }
  }

  // 6. Инициализация фильтров (функция обратного вызова будет вызывать updateCatalog)
  // Функция filterProducts будет определена ниже
  window.filterProducts = (prods) => {
    // Эта функция будет переопределена в файле filters.js, но нам нужен доступ к ней здесь.
    // Поэтому мы передадим колбэк в initFilters, который будет вызывать updateCatalog.
    // Проще: объявим функцию здесь и передадим её в initFilters.
    console.warn('filterProducts should be overridden by initFilters');
    return prods;
  };

  // 7. Настройка сортировки
  const sortSelect = document.querySelector('.catalog__sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', updateCatalog);
  }

  // 8. Инициализация пагинации (передаем функцию для рендера)
  paginationController = initPagination(currentFilteredProducts, (pageProducts) => {
    renderProducts(pageProducts);
    initTooltips(pageProducts); // Важно! Инициализируем тултипы для товаров на текущей странице
  });

  // 9. Инициализация слайдера товаров дня
  initSlider(products);

  // 10. Обработка добавления в корзину через делегирование
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart');
    if (addBtn) {
      e.preventDefault();
      const id = Number(addBtn.dataset.id);
      const product = products.find(p => p.id === id);
      if (product) {
        addToCart(product);
      }
    }
  });

  // 11. Вызываем updateCatalog для первоначальной загрузки
  // Функция filterProducts будет доступна после инициализации фильтров.
  // Немного хитрости: initFilters должен быть вызван до первого updateCatalog,
  // поэтому мы вызовем его прямо сейчас и передадим наш колбэк.
  initFilters(products, updateCatalog);
  updateCatalog(); // Запускаем первичный рендер
});