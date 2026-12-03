const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const destinations = [...nav.querySelectorAll('a')];
const sections = destinations.map(link => document.getElementById(link.hash.slice(1)));
function highlight() {
  let index = 1;
  if (sections[0]) {
    index = sections.findLastIndex(section => section.getBoundingClientRect().top < window.innerHeight * .35);
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) index = sections.length - 1;
  }
  destinations.forEach((link, i) => link.classList.toggle('active', index === i));
}
highlight();
window.addEventListener('scroll', highlight, {passive: true});
const layouts = document.querySelectorAll('[data-layout]');
layouts.forEach(button => button.addEventListener('click', () => {
  document.getElementById('works').classList.toggle('list', button.dataset.layout === 'list');
  layouts.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
}));
document.querySelectorAll('.venue').forEach(figure => {
  const buttons = [...figure.querySelectorAll('[data-photo]')];
  const picture = figure.querySelector('.scene');
  const anchor = figure.querySelector('.large');
  const caption = figure.querySelector('figcaption');
  function show(button) {
    const name = button.dataset.photo;
    picture.src = '' + name + '.jpg';
    picture.alt = button.getAttribute('aria-label');
    anchor.href = picture.src;
    caption.textContent = picture.alt;
    buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => show(button));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const next = buttons[(i + step + buttons.length) % buttons.length];
      next.focus();
      show(next);
    });
  });
});
