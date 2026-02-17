export function initAccordion() {
  const accordionBtns = document.querySelectorAll('.accordion__btn');

  accordionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('accordion__btn--active');
    });
  });
}