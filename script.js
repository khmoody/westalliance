const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const dropdowns = Array.from(document.querySelectorAll('.nav-dropdown'));
function setOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('open', open);
}
menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
dropdowns.forEach(drop => drop.addEventListener('toggle', () => {
  if (drop.open) dropdowns.forEach(other => { if (other !== drop) other.open = false; });
}));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setOpen(false);
  dropdowns.forEach(drop => { drop.open = false; });
}));
document.addEventListener('click', event => {
  if (!navigation.contains(event.target)) dropdowns.forEach(drop => { drop.open = false; });
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openDropdown = dropdowns.find(drop => drop.open);
  if (openDropdown) { openDropdown.open = false; openDropdown.querySelector('summary').focus(); }
  else if (menu.getAttribute('aria-expanded') === 'true') { setOpen(false); menu.focus(); }
});
