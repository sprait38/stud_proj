export function initLocation() {
  const location = document.querySelector('.location');
  const cityBtn = location?.querySelector('.location__city');
  const sublist = location?.querySelector('.location__sublist');
  const sublinks = sublist?.querySelectorAll('.location__sublink');

  if (!location || !cityBtn || !sublist) return;

  const toggleMenu = (show) => {
    cityBtn.classList.toggle('location__city--active', show);
    cityBtn.setAttribute('aria-expanded', String(show));
    sublist.setAttribute('aria-hidden', String(!show));
  };

  cityBtn.setAttribute('aria-expanded', 'false');
  cityBtn.setAttribute('aria-haspopup', 'listbox');
  sublist.setAttribute('aria-hidden', 'true');

  cityBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu(!cityBtn.classList.contains('location__city--active'));
  });

  // Выбор города из списка
  sublinks?.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cityName = link.textContent.trim();
      const nameSpan = cityBtn.querySelector('.location__city-name');
      if (nameSpan) nameSpan.textContent = cityName;
      toggleMenu(false);
    });
  });

  // Закрытие при клике вне блока
  document.addEventListener('click', (e) => {
    if (!location.contains(e.target)) {
      toggleMenu(false);
    }
  });
}