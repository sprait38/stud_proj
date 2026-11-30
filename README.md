# Briaton — каталог светильников

Учебный проект: страница каталога интернет-магазина светильников (вёрстка + ванильный JS на ES-модулях).

## Стек

- HTML5 (семантическая разметка, SVG-спрайт)
- SCSS → скомпилированный `css/style.css`
- JavaScript ES Modules (без сборщика и фреймворков)
- Сторонние библиотеки в `js/vendor/`: Swiper 11, JustValidate, Tippy.js 6, Popper

## Структура проекта

```
catalog.html            — единственная страница (каталог)
css/style.css           — скомпилированные стили (+ .map)
scss/                   — исходники стилей
  global/               — normalize, reboot, переменные, миксины, шрифты
  blocks/               — стили БЭМ-блоков
  vendor/               — стили Swiper и Tippy
data/data.json          — товары (20 позиций)
images/                 — изображения товаров и sprite.svg
js/main.js              — точка входа (ES-модуль)
js/components/          — логика блоков
  accordion.js          — FAQ-аккордеон
  burgerMenu.js         — выезжающее меню «Каталог»
  cart.js               — корзина (добавление/удаление/счётчик)
  dataLoader.js         — загрузка data.json
  filters.js            — фильтры по типу и наличию
  form.js               — валидация и отправка заявки
  location.js           — выбор города
  pagination.js         — пагинация каталога
  renderProducts.js     — рендер карточек товаров
  slider.js             — слайдер «Товары дня»
  sort.js               — сортировка
  tooltips.js           — подсказки о наличии
js/vendor/              — сторонние библиотеки
```

## Запуск

ES-модули и `fetch('data/data.json')` **не работают по протоколу `file://`**, поэтому нужен локальный сервер:

```bash
# вариант 1 — Python
python -m http.server 8000

# вариант 2 — Node
npx serve .

# вариант 3 — VS Code Live Server
```

Затем открыть <http://localhost:8000/catalog.html>.

## Как пересобрать стили

Готовый `css/style.css` лежит в репозитории. Если меняете SCSS:

```bash
npx sass scss/style.scss css/style.css
```
