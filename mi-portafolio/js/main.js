const btnMenu = document.querySelector('.btn-menu');
const menu = document.querySelector('.nav-links');

btnMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', abierto);
});

menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('abierto');
        btnMenu.setAttribute('aria-expanded', false);
    });
});

new MutationObserver(() => {
    btnMenu.textContent = menu.classList.contains('abierto') ? '✖' : '☰';

}).observe(menu, { attributes: true});