'use strict';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const rubles = new Intl.NumberFormat('ru-RU');
const money = (amount) => rubles.format(amount) + ' ₽';
const photo = (id, width = 800) => 'https://images.unsplash.com/photo-' + id + '?w=' + width + '&q=82&auto=format';
const photos = {
  bmw: '1728446229259-b6ec0af65829', bmwDetail: '1749394043452-39913210c7af',
  lexus: '1577496549804-8b05f1f67338', porsche: '1657963081505-005f190018b3',
  engine: '1504222490345-c075b6008014', mercedes: '1669221721680-e13fcd462499',
  toyota: '1650530579355-7ad9d4766043', audi: '1612475373880-7eb13998d3fe'
};
const catalog = [
  [
    ['Компьютерная диагностика', 1900], ['Диагностика подвески', 1500],
    ['Замена масла и фильтра двигателя', 1500], ['Замена воздушного фильтра', 700],
    ['Замена салонного фильтра', 900], ['Замена тормозных колодок на одной оси', 2500],
    ['Замена тормозных дисков на одной оси', 4500], ['Частичная замена масла в АКПП', 4500],
    ['Комплексная диагностика перед покупкой', 7500], ['Работы по ремонту подвески', 2000]
  ],
  [
    ['Трёхфазная мойка', 3000], ['Детейлинг-мойка', 5000], ['Химчистка салона', 15000],
    ['Восстановительная полировка кузова', 25000], ['Лёгкая полировка кузова', 15000],
    ['Полировка пары фар', 4000], ['Уход за кожаным салоном', 6000]
  ],
  [
    ['Керамическое покрытие кузова', 20000], ['Двухслойная керамика', 30000],
    ['Антидождь для лобового стекла', 2500], ['Оклейка фар защитной плёнкой', 8000],
    ['Оклейка зон риска плёнкой', 85000], ['Полная оклейка кузова плёнкой', 180000]
  ],
  [['Первый визит', 2900], ['German Service', 4900], ['Japan Care', 3900]]
];
const firstVisit = '3-0';
const listedPrice = (key, amount) => (key === firstVisit ? '' : 'от ') + money(amount);
const services = [
  ['Техническое обслуживание', 'Масло, фильтры и регламентные работы.', '0-2', photos.engine],
  ['Диагностика', 'Электроника, двигатель и ходовая часть.', '0-1', photos.bmwDetail],
  ['Ремонт подвески', 'Проверка и замена элементов подвески.', '0-9', photos.audi],
  ['Детейлинг кузова', 'Полировка и восстановление блеска.', '1-4', photos.lexus],
  ['Химчистка салона', 'Глубокая очистка кожи, ткани и пластика.', '1-2', photos.mercedes],
  ['Защита кузова', 'Керамические покрытия и защитные плёнки.', '2-0', photos.porsche]
];
const offers = [
  ['Первый визит', 'Знакомство с KRAFTWERK', ['Компьютерная диагностика', 'Проверка подвески и технических жидкостей', 'Рекомендации мастера']],
  ['Для немецких автомобилей', 'German Service', ['Замена моторного масла и фильтра', 'Проверка ходовой и считывание ошибок', 'Сброс сервисного интервала']],
  ['Для японских автомобилей', 'Japan Care', ['Замена моторного масла и фильтра', 'Осмотр подвески и тормозной системы', 'Проверка технических жидкостей']]
];
const projects = [
  ['BMW M4 Competition', 'Полировка и керамика', photos.bmw],
  ['Mercedes-Benz GLE', 'Химчистка и уход за кожей', photos.mercedes],
  ['Lexus LC 500', 'Защита кузова плёнкой', photos.lexus],
  ['Porsche 911', 'Детейлинг-комплекс', photos.porsche],
  ['Toyota Land Cruiser', 'Защита зон риска', photos.toyota],
  ['Audi RS6', 'Восстановление блеска кузова', photos.audi]
];
const cars = {
  BMW: ['3 Series G20', '5 Series G30', 'M4', 'X3', 'X5', 'X7'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE', 'G-Class'],
  Audi: ['A4', 'A6', 'RS6', 'Q5', 'Q7'], Porsche: ['911', 'Taycan', 'Macan', 'Cayenne'],
  Lexus: ['ES', 'LC 500', 'NX', 'RX', 'LX'], Toyota: ['Camry', 'RAV4', 'Highlander', 'Land Cruiser 300'],
  Infiniti: ['Q50', 'QX50', 'QX60', 'QX80'], Mazda: ['Mazda 3', 'Mazda 6', 'CX-5', 'CX-9'],
  Nissan: ['Teana', 'Qashqai', 'X-Trail', 'Patrol'], Volkswagen: ['Golf', 'Passat', 'Tiguan', 'Touareg']
};
const entries = new Map(catalog.flatMap((group, category) =>
  group.map((entry, index) => [category + '-' + index, entry])
));
const chosen = new Set();
const make = $('#make');
const model = $('#model');
const body = $('#body-type');
let calcCategory = 0;

const dialog = $('#dialog');
function showDialog(title, content) {
  $('#dialog-title').textContent = title;
  $('#dialog-content').innerHTML = content;
  dialog.showModal();
}
$('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
all('[data-contact]').forEach((button) => button.addEventListener('click', () => {
  showDialog('Связь с техцентром', '<p>Это демонстрационный проект. Контакты техцентра не подключены.</p><div class="contact-links"><a class="button ghost" href="https://telegram.org/" target="_blank" rel="noopener noreferrer">Telegram ↗</a><a class="button ghost" href="https://www.whatsapp.com/" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div>');
}));

const header = $('#header');
const menu = $('.menu-button');
function toggleMenu(open) {
  $('#nav').classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
all('#nav a').forEach((link) => link.addEventListener('click', () => toggleMenu(false)));
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
function updateHeader() {
  header.classList.toggle('is-solid', scrollY > 24);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const slides = [
  [photos.bmw, 'Чёрный BMW в затемнённом гараже', 'BMW M4 / Техническое обслуживание'],
  [photos.lexus, 'Lexus LC в сумерках', 'Lexus LC / Детейлинг'],
  [photos.porsche, 'Porsche 911 в гараже', 'Porsche 911 / Защита кузова']
];
const slideButtons = all('.slide-controls button');
const heroPhoto = $('#hero-photo');
function showImageAvailability(event) {
  if (event.target instanceof HTMLImageElement) {
    event.target.classList.toggle('is-unavailable', event.type === 'error');
  }
}
document.addEventListener('load', showImageAvailability, true);
document.addEventListener('error', showImageAvailability, true);
if (heroPhoto.complete && !heroPhoto.naturalWidth) heroPhoto.classList.add('is-unavailable');
let slideIndex = 0;
function selectSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  const [id, alt, label] = slides[slideIndex];
  heroPhoto.src = photo(id, 1920);
  heroPhoto.alt = alt;
  $('#hero-caption').textContent = label;
  slideButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === slideIndex)));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroPhoto.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 420 });
  }
}
slideButtons.forEach((button, index) => button.addEventListener('click', () => selectSlide(index)));
let touchStart;
$('.hero').addEventListener('touchstart', (event) => {
  touchStart = [event.changedTouches[0].clientX, event.changedTouches[0].clientY];
}, { passive: true });
$('.hero').addEventListener('touchend', (event) => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart[0];
  const dy = touch.clientY - touchStart[1];
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) selectSlide(slideIndex + (dx < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

function mediaCard(title, subtitle, id) {
  return '<button class="media-card" type="button"><img src="' + photo(id) +
    '" alt="" loading="lazy" decoding="async"><span class="arrow" aria-hidden="true">↗</span>' +
    '<span class="media-label"><strong>' + title + '</strong><small>' + subtitle + '</small></span></button>';
}
$('#services-grid').innerHTML = services.map(([title, , key, id]) =>
  mediaCard(title, listedPrice(key, entries.get(key)[1]), id)
).join('');
all('#services-grid button').forEach((button, index) => {
  const [title, description, key] = services[index];
  button.addEventListener('click', () => {
    showDialog(title, '<p>' + description + '</p><p>' + listedPrice(key, entries.get(key)[1]) +
      '</p><a class="button" href="#calculator">Добавить в расчёт ↗</a>');
    $('#dialog-content a').addEventListener('click', () => {
      dialog.close();
      chooseService(key);
    });
  });
});
$('#work-grid').innerHTML = projects.map((project) => mediaCard(...project)).join('');
all('#work-grid button').forEach((button, index) => {
  const [title, work, id] = projects[index];
  button.addEventListener('click', () => showDialog(title, '<p>' + work +
    ' · демонстрационный пример</p><img class="gallery-image" src="' + photo(id, 1500) +
    '" alt="' + title + '">'));
});
$('#offers-grid').innerHTML = offers.map(([label, title, works], index) => {
  const key = '3-' + index;
  return '<article class="panel"><p class="eyebrow">' + label + '</p><h3>' + title +
    '</h3><ul>' + works.map((work) => '<li>' + work + '</li>').join('') +
    '</ul><strong class="offer-price">' + listedPrice(key, entries.get(key)[1]) + '</strong>' +
    (index ? '<p>За работы. Масло и расходники отдельно.</p>' : '') +
    '<a class="button" href="#calculator" data-service="' + key + '">Выбрать комплекс ↗</a></article>';
}).join('');
all('[data-service]').forEach((link) => link.addEventListener('click', () => chooseService(link.dataset.service)));

function activateTabs(selector, render) {
  const buttons = all(selector);
  function select(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    render(index);
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  return select;
}
const showPrices = activateTabs('#prices .tabs button', (category) => {
  $('#price-list').innerHTML = catalog[category].map(([label, price]) =>
    '<div class="price-row"><span>' + label + '</span><strong>от ' + money(price) + '</strong></div>'
  ).join('');
});

function loadOptions(select, values) {
  select.replaceChildren(...values.map((value) => new Option(value, value)));
}
loadOptions(make, Object.keys(cars));
function loadModels() {
  loadOptions(model, [...cars[make.value], 'Другая модель']);
}
loadModels();
make.addEventListener('change', () => { loadModels(); updateEstimate(); });
model.addEventListener('change', updateEstimate);
body.addEventListener('change', () => { renderChecks(calcCategory); updateEstimate(); });

function estimatePrice(key) {
  const category = Number(key.split('-')[0]);
  const basePrice = entries.get(key)[1];
  return category === 1 || category === 2 ? Math.round(basePrice * Number(body.value)) : basePrice;
}
function renderChecks(category) {
  calcCategory = category;
  $('#checks').innerHTML = catalog[category].map(([label], index) => {
    const key = category + '-' + index;
    return '<label class="check"><input type="checkbox" value="' + key + '"' +
      (chosen.has(key) ? ' checked' : '') + '><span>' + label + '</span><strong>' +
      listedPrice(key, estimatePrice(key)) + '</strong></label>';
  }).join('');
}
$('#checks').addEventListener('change', (event) => {
  const input = event.target;
  if (input.checked) chosen.add(input.value);
  else chosen.delete(input.value);
  updateEstimate();
});
const showChecks = activateTabs('.calc-tabs button', renderChecks);
function chooseService(key) {
  chosen.add(key);
  showChecks(Number(key.split('-')[0]));
  updateEstimate();
}
function updateEstimate() {
  $('#estimate-car').textContent = make.value + ' ' + model.value;
  let total = 0;
  $('#estimate-lines').innerHTML = [...chosen].map((key) => {
    const amount = estimatePrice(key);
    total += amount;
    return '<li><span>' + entries.get(key)[0] + '</span><strong>' + listedPrice(key, amount) + '</strong></li>';
  }).join('');
  $('#estimate-total').textContent = chosen.size ? listedPrice(chosen.size === 1 ? [...chosen][0] : '', total) : 'Выберите работы';
  $('#book-estimate').hidden = chosen.size === 0;
}
showPrices(0);
showChecks(0);
updateEstimate();

const form = $('#booking-form');
const phone = form.elements.phone;
phone.addEventListener('input', () => phone.setCustomValidity(''));
$('#book-estimate').addEventListener('click', () => {
  form.elements.car.value = make.value + ' ' + model.value;
  form.elements.service.value = [...chosen].map((key) => entries.get(key)[0]).join(', ');
  const estimateLine = 'Предварительная смета: ' + $('#estimate-total').textContent;
  const previousComment = form.elements.comment.value.replace(/^Предварительная смета: [^\n]+\n?/, '');
  form.elements.comment.value = [estimateLine, previousComment].filter(Boolean).join('\n');
  $('#form-status').textContent = '';
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const digits = phone.value.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone.value) || !/^\d{10,11}$/.test(digits)) {
    phone.setCustomValidity('Введите номер из 10 или 11 цифр.');
    phone.reportValidity();
    return;
  }
  $('#form-status').textContent = 'Демо-заявка заполнена. Данные не отправлены.';
});
form.querySelector('button[type="submit"]').disabled = false;
window.lucide?.createIcons();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((sections) => {
    sections.filter((section) => section.isIntersecting).forEach(({ target }) => {
      target.animate([{ opacity: .7, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 260);
      reveal.unobserve(target);
    });
  }, { threshold: .22 });
  all('.section h2').forEach((heading) => reveal.observe(heading));
}
