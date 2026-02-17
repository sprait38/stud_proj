let cartItems = []; // массив товаров в корзине

export function initCart() {
  const basketBtn = document.querySelector('.header__user-btn .header__user-text')?.closest('.header__user-btn');
  const basket = document.querySelector('.basket');
  const cartCounter = document.querySelector('.header__user-count');

  if (!basketBtn || !basket || !cartCounter) return;

  // Открытие/закрытие корзины
  basketBtn.addEventListener('click', (e) => {
    e.preventDefault();
    basket.classList.toggle('basket--active');
  });

  // Закрытие при клике вне
  document.addEventListener('click', (e) => {
    if (!basket.contains(e.target) && !basketBtn.contains(e.target)) {
      basket.classList.remove('basket--active');
    }
  });

  // Инициализация
  updateCartDisplay();
}

export function addToCart(product) {
  // Проверяем, есть ли уже такой товар
  const existing = cartItems.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }
  updateCartDisplay();
}

export function removeFromCart(productId) {
  cartItems = cartItems.filter(item => item.id !== productId);
  updateCartDisplay();
}

function updateCartDisplay() {
  const basketList = document.querySelector('.basket__list');
  const emptyBlock = document.querySelector('.basket__empty-block');
  const cartCounter = document.querySelector('.header__user-count');

  if (!basketList || !emptyBlock || !cartCounter) return;

  // Обновляем счетчик
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  cartCounter.textContent = totalCount;

  if (cartItems.length === 0) {
    emptyBlock.style.display = 'block';
    basketList.innerHTML = ''; // очищаем список
  } else {
    emptyBlock.style.display = 'none';
    basketList.innerHTML = cartItems.map(item => createBasketItem(item)).join('');
  }

  // Добавляем обработчики удаления
  document.querySelectorAll('.basket__close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = Number(btn.dataset.id);
      removeFromCart(id);
    });
  });
}

function createBasketItem(item) {
  return `
    <li class="basket__item">
      <div class="basket__img"><img src="${item.image}" alt="${item.name}" height="60" width="60"></div>
      <span class="basket__name">${item.name}</span>
      <span class="basket__price">${item.price.new.toLocaleString('ru-RU')} ₽</span>
      <button class="basket__close" type="button" data-id="${item.id}">
        <svg width="24" height="24"><use xlink:href="images/sprite.svg#icon-close"></use></svg>
      </button>
    </li>
  `;
}