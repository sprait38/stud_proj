// Ключи типов товаров должны совпадать со значениями чекбоксов в catalog.html
const TYPE_KEYS = ['pendant', 'ceiling', 'overhead', 'point', 'nightlights'];

const getForm = () => document.querySelector('.catalog-form');

const hasKey = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

export function updateFilterCounts(products) {
  const typeCounts = Object.fromEntries(TYPE_KEYS.map((key) => [key, 0]));
  let inStockCount = 0;

  products.forEach((product) => {
    (product.type || []).forEach((t) => {
      if (hasKey(typeCounts, t)) typeCounts[t] += 1;
    });

    const hasStock = Object.values(product.availability || {}).some((count) => count > 0);
    if (hasStock) inStockCount += 1;
  });

  // Ищем чекбоксы только внутри формы фильтров, иначе захватывается
  // одноимённый чекбокс согласия из блока .questions
  getForm()?.querySelectorAll('.custom-checkbox').forEach((checkbox) => {
    const input = checkbox.querySelector('input');
    const countSpan = checkbox.querySelector('.custom-checkbox__count');
    if (input && countSpan && hasKey(typeCounts, input.value)) {
      countSpan.textContent = typeCounts[input.value];
    }
  });

  return { typeCounts, inStockCount, total: products.length };
}

export function filterProducts(products) {
  const root = getForm();
  if (!root) return [...products];

  const selectedTypes = [...root.querySelectorAll('.custom-checkbox__field:checked')].map((cb) => cb.value);

  const statusRadio = root.querySelector('.custom-radio__field:checked');
  const status = statusRadio ? statusRadio.value : 'all-item';

  return products.filter((product) => {
    const types = product.type || [];
    const typeMatch = selectedTypes.length === 0 || types.some((t) => selectedTypes.includes(t));

    let stockMatch = true;
    if (status === 'instock') {
      stockMatch = Object.values(product.availability || {}).some((count) => count > 0);
    }

    return typeMatch && stockMatch;
  });
}

export function initFilters(onFilterChange) {
  const catalogForm = getForm();
  if (!catalogForm || typeof onFilterChange !== 'function') return;

  catalogForm.addEventListener('change', () => onFilterChange());

  // Форма фильтров не должна перезагружать страницу
  catalogForm.addEventListener('submit', (e) => e.preventDefault());

  // type="reset" штатно вызывает событие reset, а form.reset()
  // сам возвращает элементы к значениям по умолчанию (checked у #all-item)
  catalogForm.addEventListener('reset', () => {
    setTimeout(() => onFilterChange(), 0);
  });
}
