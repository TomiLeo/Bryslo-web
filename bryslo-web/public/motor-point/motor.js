const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
const header = document.querySelector('header');
const links = Array.from(menu.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Zavřít navigaci' : 'Otevřít navigaci');
  menu.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function updateSection() {
  const cutoff = header.offsetHeight + 45;
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= cutoff);
  const position = bottom ? links.length - 1 : current;
  const inForm = document.querySelector('#objednani').getBoundingClientRect().top <= cutoff;
  links.forEach((link, index) => {
    if (position === index && (!inForm || link.hash === '#kontakt')) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}
window.addEventListener('scroll', updateSection, {passive: true});
window.addEventListener('resize', updateSection);
updateSection();

const slides = document.querySelectorAll('.cover img');
const indicators = document.querySelectorAll('.bars b');
let slideIndex = 0;
document.querySelectorAll('.slider button').forEach((button, direction) => {
  button.addEventListener('click', () => {
    slideIndex = (slideIndex + (direction ? 1 : -1) + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const current = index === slideIndex;
      slide.classList.toggle('active', current);
      slide.setAttribute('aria-hidden', String(!current));
      indicators[index].classList.toggle('active', current);
    });
    document.querySelector('.slider [role=status]').textContent = slides[slideIndex].alt;
  });
});

const gallery = document.querySelectorAll('.gallery img');
const lightbox = document.querySelector('#lightbox');
let photoIndex = 0;
function showPhoto(index) {
  photoIndex = (index + gallery.length) % gallery.length;
  const original = gallery[photoIndex];
  const photo = lightbox.querySelector('img');
  photo.src = original.src;
  photo.alt = original.alt;
  lightbox.querySelector('[role=status]').textContent =
    (photoIndex + 1) + ' / ' + gallery.length + ' · ' + original.alt;
}
gallery.forEach((photo, index) => {
  photo.parentElement.addEventListener('click', () => {
    showPhoto(index);
    lightbox.showModal();
  });
});
lightbox.querySelectorAll('div button').forEach((button, direction) => {
  button.addEventListener('click', () => showPhoto(photoIndex + (direction ? 1 : -1)));
});
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

const form = document.querySelector('#request');
const dateField = form.elements.date;
const recap = document.querySelector('#recap');
const output = recap.querySelector('.output');
const statusMessage = recap.querySelector('[role=status]');

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    form.elements.service.value = link.dataset.service;
  });
});

function isWeekday(date) {
  return date.getUTCDay() !== 0 && date.getUTCDay() !== 6;
}

function firstAvailableDate(now) {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Prague' }).format(now);
  const day = new Date(today + 'T00:00:00Z');
  do {
    day.setUTCDate(day.getUTCDate() + 1);
  } while (!isWeekday(day));
  return day.toISOString().slice(0, 10);
}

function checkDate() {
  dateField.min = firstAvailableDate(new Date());
  const selected = dateField.valueAsDate;
  let error = '';
  if (selected && !isWeekday(selected)) {
    error = 'Vyberte den od pondělí do pátku.';
  } else if (selected && dateField.value < dateField.min) {
    error = 'Zvolte příští pracovní den nebo pozdější termín.';
  }
  dateField.setCustomValidity(error);
}
dateField.addEventListener('input', checkDate);
dateField.addEventListener('focus', checkDate);
checkDate();

form.addEventListener('submit', event => {
  event.preventDefault();
  checkDate();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const preferred = dateField.valueAsDate.toLocaleDateString('cs-CZ', {timeZone: 'UTC'});
  const note = data.get('message').trim();
  const lines = [
    'Poptávka servisu – ' + data.get('service'),
    'Vůz: ' + data.get('car').trim(),
    'Preferované předání: ' + preferred + ', ' + data.get('time')
  ];
  if (note) lines.push('Poznámka: ' + note);
  output.textContent = lines.join('\n');
  statusMessage.textContent = '';
  recap.showModal();
});
document.querySelector('#edit').addEventListener('click', () => recap.close());
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    statusMessage.textContent = 'Poptávka je zkopírovaná.';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(output);
    statusMessage.textContent = 'Vybraný text zkopírujte ručně.';
  }
});

document.querySelector('#loadmap').addEventListener('click', event => {
  const map = document.createElement('iframe');
  map.title = 'Mapa městské části Zlín – Prštné';
  map.referrerPolicy = 'no-referrer';
  map.src = 'https://www.openstreetmap.org/export/embed.html?bbox=17.613%2C49.217%2C17.648%2C49.235&layer=mapnik';
  event.currentTarget.replaceWith(map);
});

if (location.pathname.startsWith('/motor-point/')) {
  document.querySelector('[data-back]').href = '/#portfolio';
}
form.querySelector('[type=submit]').disabled = false;
