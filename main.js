const menuButton = document.querySelector('.menu-btn');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menüyü aç');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-inner')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
window.matchMedia('(min-width: 1081px)').addEventListener('change', closeMenu);
const dialog = document.querySelector('.image-dialog');
if (dialog) {
const dialogImage = dialog.querySelector('img');
document.querySelectorAll('.brochure-item, .building-zoom').forEach(button => {
  button.addEventListener('click', () => {
    const isBuilding = button.classList.contains('building-zoom');
    dialogImage.src = isBuilding ? button.dataset.fullImage : button.querySelector('img').src;
    dialogImage.alt = isBuilding ? document.querySelector('.building-image').alt : button.querySelector('img').alt;
    dialog.classList.toggle('is-building', isBuilding);
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
}
document.querySelector('#year').textContent = new Date().getFullYear();
