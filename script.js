'use strict';

/* ===== Year in footer ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== Header scroll state ===== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

/* ===== Mobile menu ===== */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('open');
});
nav.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    nav.classList.remove('open');
  });
});

/* ===== Reveal on scroll ===== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* ===== Car brands & models ===== */
const CAR_DATA = {
  'ГАЗ': ['ГАЗель', 'ГАЗель Next', 'ГАЗель Бизнес', 'Соболь', 'Валдай', '3307', '3309'],
  'ПАЗ': ['3205', 'Вектор Next', '4234', '32053'],
  'Mercedes-Benz': ['Sprinter', 'Vito', 'Vario', 'Atego', 'Actros'],
  'Ford': ['Transit', 'Transit Custom', 'Cargo'],
  'Toyota': ['Hiace', 'Dyna', 'ToyoAce', 'Land Cruiser'],
  'Isuzu': ['Elf', 'NQR', 'NPR'],
  'Hyundai': ['Porter', 'HD35', 'HD78', 'County'],
  'Volkswagen': ['Crafter', 'Transporter', 'Caddy'],
  'УАЗ': ['Профи', 'Буханка', 'Карго'],
  'Другая': []
};

const brandSelect = document.getElementById('brand');
const modelSelect = document.getElementById('model');
const brandOtherWrap = document.getElementById('brandOtherWrap');
const brandOther = document.getElementById('brandOther');
const modelOtherWrap = document.getElementById('modelOtherWrap');
const modelOther = document.getElementById('modelOther');

/* Populate brands */
Object.keys(CAR_DATA).forEach((brand) => {
  const opt = document.createElement('option');
  opt.value = brand;
  opt.textContent = brand === 'Другая' ? 'Другая (ввести вручную)' : brand;
  brandSelect.appendChild(opt);
});

/* Brand change -> models */
brandSelect.addEventListener('change', () => {
  const brand = brandSelect.value;
  modelSelect.innerHTML = '';
  modelOtherWrap.hidden = true;
  modelOther.value = '';

  // Manual brand input
  const manualBrand = brand === 'Другая';
  brandOtherWrap.hidden = !manualBrand;
  if (!manualBrand) brandOther.value = '';

  if (!brand) {
    modelSelect.innerHTML = '<option value="">Сначала выберите марку</option>';
    return;
  }

  const models = CAR_DATA[brand] || [];
  const first = document.createElement('option');
  first.value = '';
  first.textContent = models.length ? 'Выберите модель' : 'Введите модель вручную';
  modelSelect.appendChild(first);

  models.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m;
    opt.textContent = m;
    modelSelect.appendChild(opt);
  });

  const other = document.createElement('option');
  other.value = '__other__';
  other.textContent = 'Нет в списке (ввести вручную)';
  modelSelect.appendChild(other);

  // If brand has no models, jump straight to manual entry
  if (!models.length) {
    modelSelect.value = '__other__';
    modelOtherWrap.hidden = false;
  }
});

/* Model "other" -> manual input */
modelSelect.addEventListener('change', () => {
  const manual = modelSelect.value === '__other__';
  modelOtherWrap.hidden = !manual;
  if (!manual) modelOther.value = '';
});

/* ===== Phone mask (simple, RU) ===== */
const phone = document.getElementById('phone');
phone.addEventListener('input', () => {
  let digits = phone.value.replace(/\D/g, '');
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  if (!digits.startsWith('7')) digits = '7' + digits;
  digits = digits.slice(0, 11);

  let out = '+7';
  if (digits.length > 1) out += ' (' + digits.slice(1, 4);
  if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
  if (digits.length >= 7) out += '-' + digits.slice(7, 9);
  if (digits.length >= 9) out += '-' + digits.slice(9, 11);
  phone.value = out;
});

/* ===== Form submit (stub) ===== */
const form = document.getElementById('orderForm');
const success = document.getElementById('formSuccess');
const resetBtn = document.getElementById('resetForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic validation
  let valid = true;
  const name = document.getElementById('name');
  [name, phone].forEach((field) => {
    if (!field.value.trim()) {
      field.classList.add('invalid');
      valid = false;
    } else {
      field.classList.remove('invalid');
    }
  });
  if (phone.value.replace(/\D/g, '').length < 11) {
    phone.classList.add('invalid');
    valid = false;
  }
  if (!valid) return;

  // Collect data (ready to be wired to a real backend / manager notification)
  const data = {
    name: name.value.trim(),
    phone: phone.value.trim(),
    email: document.getElementById('email').value.trim(),
    service: document.getElementById('service').value,
    brand: brandSelect.value === 'Другая' ? brandOther.value.trim() : brandSelect.value,
    model: modelSelect.value === '__other__' ? modelOther.value.trim() : modelSelect.value,
    comment: document.getElementById('comment').value.trim()
  };
  // TODO: отправка заявки менеджеру (например, Formspree / Telegram-бот / e-mail API).
  console.log('Заявка (заглушка):', data);

  // Show success message
  form.hidden = true;
  success.hidden = false;
});

/* Reset to show form again */
resetBtn.addEventListener('click', () => {
  form.reset();
  brandOtherWrap.hidden = true;
  modelOtherWrap.hidden = true;
  modelSelect.innerHTML = '<option value="">Сначала выберите марку</option>';
  success.hidden = true;
  form.hidden = false;
});

/* Remove invalid state on typing */
form.querySelectorAll('input, select, textarea').forEach((el) => {
  el.addEventListener('input', () => el.classList.remove('invalid'));
});
