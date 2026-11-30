export function initAccordion() {
  const accordionBtns = document.querySelectorAll('.accordion__btn');

  accordionBtns.forEach((btn) => {
    const content = btn.nextElementSibling;
    if (content) {
      content.setAttribute('role', 'region');
      content.setAttribute('aria-hidden', 'true');
    }
    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', () => {
      const isActive = btn.classList.toggle('accordion__btn--active');
      btn.setAttribute('aria-expanded', String(isActive));
      if (content) content.setAttribute('aria-hidden', String(!isActive));
    });
  });
}
