document.addEventListener('DOMContentLoaded', () => {
  
  const menuBtn = document.querySelector('.header__menu');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-overlay__link');

  // Comprobación de seguridad: ejecutamos solo si los elementos existen en la página
  if (!menuBtn || !navOverlay) return;

  // Función centralizada para abrir/cerrar el menú
  function toggleMenu(forceClose = false) {
    const isCurrentlyOpen = navOverlay.classList.contains('open');
    const shouldOpen = forceClose ? false : !isCurrentlyOpen;

    menuBtn.classList.toggle('open', shouldOpen);
    navOverlay.classList.toggle('open', shouldOpen);
    document.body.classList.toggle('no-scroll', shouldOpen);
  }

  // Evento 1: Clic en el botón hamburguesa
  menuBtn.addEventListener('click', () => {
    toggleMenu();
  });

  // Evento 2: Clic en cualquiera de los enlaces del menú móvil (cierra el menú)
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMenu(true);
    });
  });

  // Evento 3: Clic en el fondo oscuro del overlay (fuera de los enlaces)
  navOverlay.addEventListener('click', (event) => {
    if (event.target === navOverlay) {
      toggleMenu(true);
    }
  });

  // Evento 4: Cierre con la tecla ESC del teclado
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navOverlay.classList.contains('open')) {
      toggleMenu(true);
    }
  });
});