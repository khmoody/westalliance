const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const links = Array.from(navigation.querySelectorAll('a'));
function setOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('open', open);
}
function selectLink(hash) {
  links.forEach(link => {
    const active = link.getAttribute('href') === hash;
    link.classList.toggle('current', active);
    if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
}
menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
links.forEach(link => link.addEventListener('click', () => {setOpen(false);selectLink(link.getAttribute('href'));}));
document.addEventListener('keydown', event => {if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){setOpen(false);menu.focus();}});
window.addEventListener('hashchange', () => selectLink(location.hash || '#home'));
selectLink(location.hash || '#home');
