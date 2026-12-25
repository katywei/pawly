function initMenu() {
  const menu = document.querySelector('#mobile-menu');
  const openButton = document.querySelector('.site-header__menu-toggle');
  const closeButton = menu.querySelector('.site-header__menu-close');
  const desktopNav = document.querySelector('.navigation--desktop a');

  function openMenu() {
    menu.showModal();
    openButton.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    menu.close();
    openButton.setAttribute('aria-expanded', 'false');
  }

  openButton.addEventListener('click', openMenu);
  closeButton.addEventListener('click', closeMenu);

  menu.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeMenu();
  });

  menu.addEventListener('click', (event) => {
    // Клик по затемнению приходит на сам dialog.
    if (event.target === menu || event.target.closest('a')) {
      closeMenu();
    }
  });

  // При переходе к десктопной шапке кнопка меню скрывается.
  window.addEventListener('resize', () => {
    if (menu.open && openButton.getClientRects().length === 0) {
      closeMenu();
      desktopNav.focus();
    }
  });
}

function initFavorites() {
  const favoriteButtons = document.querySelectorAll('.product-card__favorite');

  favoriteButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const isFavorite = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!isFavorite));
    });
  });
}

function initSubscribeForm() {
  const form = document.querySelector('.subscribe-form');
  if (!form) return;

  const email = form.querySelector('.subscribe-form__email');
  const submitButton = form.querySelector('.subscribe-form__submit');
  const message = form.querySelector('.subscribe-form__message');

  function resetFeedback() {
    email.removeAttribute('aria-invalid');
    message.textContent = '';
    submitButton.textContent = 'Подписаться';
    delete form.dataset.success;
  }

  email.addEventListener('input', resetFeedback);

  form.addEventListener('submit', (event) => {
    // Учебная форма проверяет адрес прямо в браузере.
    event.preventDefault();

    // Повторное нажатие «Готово» возвращает форму к начальному виду.
    if (form.dataset.success) {
      form.reset();
      resetFeedback();
      email.focus();
      return;
    }

    if (!email.validity.valid) {
      email.setAttribute('aria-invalid', 'true');
      message.textContent = 'Введите e-mail в формате name@example.com.';
      email.focus();
      return;
    }

    email.removeAttribute('aria-invalid');
    form.dataset.success = 'true';
    submitButton.textContent = 'Готово';
    message.textContent = 'Спасибо! Вы с нами.';
  });
}

initMenu();
initFavorites();
initSubscribeForm();
