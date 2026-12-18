// =========================================
// Styled by Marion - script.js
// Version 5: menu, dark mode, order buttons,
// clothing filter and contact form checks
// =========================================

const whatsappNumber = '233200644686'; // 0200644686 with Ghana's code (233)


// ---------- 1. Mobile menu button ----------
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', function () {
  mainNav.classList.toggle('open');

  const isOpen = mainNav.classList.contains('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.textContent = isOpen ? 'Close' : 'Menu';
});


// ---------- 2. Dark mode (remembered with localStorage) ----------
const themeToggle = document.querySelector('#theme-toggle');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = 'Light mode';
  } else {
    document.body.classList.remove('dark');
    themeToggle.textContent = 'Dark mode';
  }
}

// Use the theme saved from the last visit (light if nothing is saved)
applyTheme(localStorage.getItem('sbm-theme') || 'light');

themeToggle.addEventListener('click', function () {
  const newTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('sbm-theme', newTheme);
  applyTheme(newTheme);
});


// ---------- 3. "Order on WhatsApp" button for every product ----------
const products = document.querySelectorAll('.product');

products.forEach(function (product) {
  const name = product.querySelector('h2, h3').textContent;
  const price = product.querySelector('.price').textContent;
  const message = 'Hello Marion, I would like to order the ' + name + ' (' + price + '). Is it available?';

  const orderLink = document.createElement('a');
  orderLink.className = 'order-btn';
  orderLink.textContent = 'Order on WhatsApp';
  orderLink.href = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);
  orderLink.target = '_blank';
  orderLink.rel = 'noopener';

  product.querySelector('.product-info').appendChild(orderLink);
});


// ---------- 4. Filter clothes by type (Clothing page only) ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const resultsCount = document.querySelector('#results-count');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const category = button.dataset.filter;

    // Highlight only the button that was clicked
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Show the matching products and hide the rest
    let shown = 0;
    products.forEach(function (product) {
      if (category === 'all' || product.dataset.category === category) {
        product.classList.remove('hidden');
        shown++;
      } else {
        product.classList.add('hidden');
      }
    });

    resultsCount.textContent = 'Showing ' + shown + ' of ' + products.length + ' items';
  });
});


// ---------- 5. Contact form validation (Contact page only) ----------
const contactForm = document.querySelector('#contact-form');

function showError(input, message) {
  input.classList.add('invalid');
  document.querySelector('#' + input.id + '-error').textContent = message;
}

function clearError(input) {
  input.classList.remove('invalid');
  document.querySelector('#' + input.id + '-error').textContent = '';
}

if (contactForm) {
  const nameInput = document.querySelector('#name');
  const phoneInput = document.querySelector('#phone');
  const emailInput = document.querySelector('#email');
  const subjectInput = document.querySelector('#subject');
  const messageInput = document.querySelector('#message');
  const successBox = document.querySelector('#form-success');

  // Remove the red error as soon as the person starts fixing a field
  [nameInput, phoneInput, emailInput, messageInput].forEach(function (input) {
    input.addEventListener('input', function () {
      clearError(input);
    });
  });

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault(); // stop the page from reloading
    successBox.classList.remove('show');

    let isValid = true;
    const name = nameInput.value.trim();
    const phone = phoneInput.value.replace(/\s/g, ''); // ignore spaces
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
      showError(nameInput, 'Please enter your name.');
      isValid = false;
    }

    // Ghana numbers: 10 digits starting with 0, or +233 and 9 digits
    if (!/^(0\d{9}|\+233\d{9})$/.test(phone)) {
      showError(phoneInput, 'Enter a valid Ghana number, e.g. 024XXXXXXX.');
      isValid = false;
    }

    // Email is optional, but if it is typed it must look like an email
    if (email !== '' && !/^\S+@\S+\.\S+$/.test(email)) {
      showError(emailInput, 'That email address does not look right.');
      isValid = false;
    }

    if (message.length < 10) {
      showError(messageInput, 'Please write a message of at least 10 characters.');
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // Everything is fine: open WhatsApp with the message already typed
    let text = 'Hello Marion, my name is ' + name + '.\n';
    text += 'Topic: ' + subjectInput.value + '\n\n';
    text += message + '\n\n';
    text += 'My number: ' + phone;
    if (email !== '') {
      text += '\nMy email: ' + email;
    }

    window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(text), '_blank');

    successBox.textContent = 'Thank you, ' + name + '! WhatsApp has opened with your message. Just tap send.';
    successBox.classList.add('show');
    contactForm.reset();
  });
}
