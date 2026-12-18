// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

navToggle.addEventListener('click', function () {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
// Category filter
const filterButtons = document.querySelectorAll('.filter');
const books = document.querySelectorAll('.book');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const chosen = button.dataset.filter;

    // Update which button looks selected
    filterButtons.forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Show or hide each book
    books.forEach(function (book) {
      const matches = chosen === 'all' || book.dataset.category === chosen;
      book.hidden = !matches;
    });
  });
});
// Form validation (suggest page)
const form = document.getElementById('suggest-form');

if (form) {
  const rules = {
    name: function (value) {
      return value.trim().length >= 2 || 'Enter your name (at least 2 letters).';
    },
    email: function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Enter a valid email, like name@example.com.';
    },
    title: function (value) {
      return value.trim().length >= 2 || 'Enter the book title.';
    },
    category: function (value) {
      return value !== '' || 'Choose a category.';
    }
  };

  function checkField(field) {
    const result = rules[field.name](field.value);
    const message = result === true ? '' : result;
    document.getElementById(field.id + '-error').textContent = message;
    field.classList.toggle('invalid', message !== '');
    return message === '';
  }

  const fields = form.querySelectorAll('input, select');

  // Check each field when the person leaves it
  fields.forEach(function (field) {
    field.addEventListener('blur', function () {
      checkField(field);
    });
  });

  // Check everything when the form is sent
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const success = document.getElementById('form-success');
    let allValid = true;

    fields.forEach(function (field) {
      if (!checkField(field)) {
        allValid = false;
      }
    });

    if (allValid) {
      success.hidden = false;
      form.reset();
    } else {
      success.hidden = true;
    }
  });
}