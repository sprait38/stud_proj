export function initTooltips() {
  if (typeof tippy === 'undefined') return;

  document.querySelectorAll('.tooltip__btn').forEach((btn) => {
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


