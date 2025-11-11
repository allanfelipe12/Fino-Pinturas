const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const dropdown = document.querySelector('.dropdown');

// Alterna o menu principal (mobile)
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');

  // Alterna o ícone ☰ ↔ ✖
  menuToggle.textContent = 
    menuToggle.textContent === '☰' ? '✖' : '☰';
});

// Abre o submenu no mobile (sem recriar o evento)
dropdown.addEventListener('click', (e) => {
  // Evita fechar o menu todo quando clica no submenu
  e.stopPropagation();
  dropdown.classList.toggle('active');
});