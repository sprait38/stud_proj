export function initPagination(products, renderCallback) {
  const ITEMS_PER_PAGE = 9;
  let items = Array.isArray(products) ? products : [];
  let currentPage = 1;
  let totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));

  const paginationContainer = document.querySelector('.catalog__pagination');
  if (!paginationContainer) return null;

  function updatePage() {
    if (typeof renderCallback !== 'function') return;
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    renderCallback(items.slice(start, start + ITEMS_PER_PAGE));
  }

  function renderPagination() {
    // Если страница одна или товаров нет — пагинация не нужна
    if (totalPages <= 1) {
      paginationContainer.innerHTML = '';
      paginationContainer.style.display = 'none';
      return;
    }

    paginationContainer.style.display = '';
    paginationContainer.innerHTML = '';

    for (let i = 1; i <= totalPages; i += 1) {
      const li = document.createElement('li');
      li.className = 'catalog__pagination-item';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalog__pagination-link';
      if (i === currentPage) btn.classList.add('catalog__pagination-link--active');
      btn.textContent = i;
      btn.setAttribute('aria-label', `Страница ${i}`);
      if (i === currentPage) btn.setAttribute('aria-current', 'page');

      btn.addEventListener('click', () => {
        if (currentPage === i) return;
        currentPage = i;
        renderPagination();
        updatePage();
        // Возвращаем пользователя к началу каталога
        const catalog = document.querySelector('.catalog');
        if (catalog && typeof catalog.scrollIntoView === 'function') {
          catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });

      li.appendChild(btn);
      paginationContainer.appendChild(li);
    }
  }

  function update(newProducts) {
    items = Array.isArray(newProducts) ? newProducts : [];
    totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
    currentPage = 1;
    renderPagination();
    updatePage();
  }

  update(items);
  return { update };
}
