export function initForm() {
  const form = document.querySelector('.questions__form');
  if (!form || typeof window.JustValidate === 'undefined') return;

  const validator = new window.JustValidate(form, {
    validateBeforeSubmitting: true,
  });

  validator
    .addField('#name', [
      { rule: 'required', errorMessage: 'Введите имя' },
      { rule: 'minLength', value: 2, errorMessage: 'Минимум 2 символа' },
    ])
    .addField('#email', [
      { rule: 'required', errorMessage: 'Введите email' },
      { rule: 'email', errorMessage: 'Некорректный email' },
    ])
    .addField('#agree', [{ rule: 'required', errorMessage: 'Необходимо согласие' }]);

  validator.onSuccess((event) => {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }

    const data = Object.fromEntries(new FormData(form).entries());

    fetch('https://httpbin.org/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (!response.ok) throw new Error('Bad response');
        showMessage('Заявка успешно отправлена!');
        form.reset();
      })
      .catch(() => {
        showMessage('Ошибка отправки. Попробуйте позже.');
      });
  });
}

function showMessage(text) {
  document.querySelector('.message')?.remove();

  const message = document.createElement('div');
  message.className = 'message';
  message.setAttribute('role', 'status');
  message.innerHTML = `
    <div class="message__content">
      <span class="message__text">${text}</span>
      <button class="message__close" type="button" aria-label="Закрыть сообщение">
        <svg width="24" height="24" aria-hidden="true">
          <use xlink:href="images/sprite.svg#icon-close"></use>
        </svg>
      </button>
    </div>
  `;
  document.body.appendChild(message);

  const close = () => message.remove();
  message.querySelector('.message__close').addEventListener('click', close);
  message.addEventListener('click', (e) => {
    if (e.target === message) close();
  });
  setTimeout(close, 3000);
}
