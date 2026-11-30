let cartItems = []; // массив товаров в корзине

export function initCart() {
  const basket = document.querySelector('.basket');
  const basketBtn = basket ? basket.closest('.header__user-item')?.querySelector('.header__user-btn') : null;

  if (!basket || !basketBtn) return;

  basketBtn.setAttribute('aria-expanded', 'false');

  // Открытие/закрытие корзины
  basketBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isActive = basket.classList.toggle('basket--active');
    basketBtn.setAttribute('aria-expanded', String(isActive));
  });

  // Закрытие при клике вне
  document.addEventListener('click', (e) => {
    if (!basket.contains(e.target) && !basketBtn.contains(e.target)) {
      basket.classList.remove('basket--active');
      basketBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Закрытие по Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && basket.classList.contains('basket--active')) {
      basket.classList.remove('basket--active');
      basketBtn.setAttribute('aria-expanded', 'false');
      basketBtn.focus();
    }
  });

  // Делегирование: удаление товара из корзины
  basket.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('.basket__close');
    if (!closeBtn) return;
    removeFromCart(Number(closeBtn.dataset.id));
  });

  updateCartDisplay();
}

export function addToCart(product) {
  const existing = cartItems.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }
  updateCartDisplay();
}

export function removeFromCart(productId) {
  cartItems = cartItems.filter((item) => item.id !== productId);
  updateCartDisplay();
}

function updateCartDisplay() {
  const basketList = document.querySelector('.basket__list');
  const emptyBlock = document.querySelector('.basket__empty-block');
  const cartCounter = document.querySelector('.header__user-count');

  if (!basketList || !emptyBlock || !cartCounter) return;

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  cartCounter.textContent = totalCount;
  cartCounter.style.display = totalCount > 0 ? '' : 'none';

  if (cartItems.length === 0) {
    emptyBlock.style.display = 'block';
    basketList.innerHTML = '';
  } else {
    emptyBlock.style.display = 'none';
    basketList.innerHTML = cartItems.map((item) => createBasketItem(item)).join('');
  }
}

function createBasketItem(item) {
  const price = item.price && typeof item.price.new === 'number' ? item.price.new.toLocaleString('ru-RU') : '0';
  return `
    <li class="basket__item">
      <div class="basket__img"><img src="${item.image}" alt="${item.name}" height="60" width="60"></div>
      <span class="basket__name">${item.name}</span>
      <span class="basket__price">${price} ₽</span>
      <button class="basket__close" type="button" aria-label="Удалить ${item.name} из корзины" data-id="${item.id}">
        <svg width="24" height="24" aria-hidden="true"><use xlink:href="images/sprite.svg#icon-close"></use></svg>
      </button>
    </li>
  `;
}
