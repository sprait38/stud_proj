export function initTooltips(container) {
  if (typeof tippy === 'undefined') return;

  const root = typeof container === 'string' ? document.querySelector(container) : container || document;
  root.querySelectorAll('.tooltip__btn').forEach((btn) => {
    // Пропускаем уже инициализированные тултипы (например, из статического HTML)
    if (btn._tippy) return;

    const tooltip = btn.closest('.tooltip');
    const content = tooltip?.querySelector('.tooltip__content');
    if (!content) return;

    tippy(btn, {
      content: content.innerHTML,
      allowHTML: true,
      theme: 'lightwhite',
      placement: 'top',
      trigger: 'mouseenter focus',
      interactive: true,
    });
  });
}

