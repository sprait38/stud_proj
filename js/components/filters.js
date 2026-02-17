export function updateFilterCounts(products) {
  const typeCounts = {
    pendant: 0,
    ceiling: 0,
    overhead: 0,
    point: 0,
    nightlights: 0,
  };
  let inStockCount = 0;

  products.forEach((product) => {
    product.type.forEach((t) => {
      if (typeCounts.hasOwnProperty(t)) typeCounts[t]++;
    });

    const hasStock = Object.values(product.availability).some((count) => count > 0);
    if (hasStock) inStockCount++;
  });

  document.querySelectorAll('.custom-checkbox').forEach((checkbox) => {
    const input = checkbox.querySelector('input');
    if (input && typeCounts.hasOwnProperty(input.value)) {
      const countSpan = checkbox.querySelector('.custom-checkbox__count');
      if (countSpan) countSpan.textContent = typeCounts[input.value];
    }
  });

  // Сохраняем для дальнейшего использования (опционально)
  window.__filterCounts = { typeCounts, inStockCount, total: products.length };
}

export function filterProducts(products) {
  const selectedTypes = [];
  document.querySelectorAll('.custom-checkbox__field:checked').forEach((cb) => {
    selectedTypes.push(cb.value);
  });

  const statusRadio = document.querySelector('.custom-radio__field:checked');
  const status = statusRadio ? statusRadio.value : 'all-item';

  return products.filter((product) => {
    const typeMatch = selectedTypes.length === 0 || product.type.some((t) => selectedTypes.includes(t));
    let stockMatch = true;
    if (status === 'instock') {
      stockMatch = Object.values(product.availability).some((count) => count > 0);
    }
    return typeMatch && stockMatch;
  });
}

export function initFilters(products, onFilterChange) {
  const form = document.querySelector('.catalog-form');
  if (!form) return;

  // Делаем функцию доступной глобально для main.js
  window.filterProducts = filterProducts;

  const handleChange = () => onFilterChange();

  form.addEventListener('change', handleChange);
  form.addEventListener('reset', () => setTimeout(() => onFilterChange(), 0));

  const resetBtn = form.querySelector('.catalog-form__reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      form.reset();
      const allRadio = document.getElementById('all-item');
      if (allRadio) allRadio.checked = true;
      onFilterChange();
    });
  }
}