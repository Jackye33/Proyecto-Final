document.addEventListener('DOMContentLoaded', () => {
  const lightboxes = document.querySelectorAll('.lightbox');
  if (lightboxes.length === 0) return;

  // Función para abrir un lightbox específico
  function openLightbox(lightbox) {
    // Cierra cualquier otro lightbox abierto
    lightboxes.forEach((lb) => {
      lb.classList.remove('open');
    });

    lightbox.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  // Función para cerrar todos los lightboxes
  function closeAllLightboxes() {
    lightboxes.forEach((lb) => {
      lb.classList.remove('open');
    });
    document.body.classList.remove('no-scroll');
  }

  // 1. Intercepta todos los enlaces que apuntan al id de un lightbox (ej. href="#articulo-1")
  lightboxes.forEach((lightbox) => {
    const id = lightbox.id;
    if (!id) return;

    const triggers = document.querySelectorAll(`a[href="#${id}"]`);
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault(); // Evita que la URL cambie y que la página dé un salto
        openLightbox(lightbox);
      });
    });

    // 2. Cierre haciendo clic en el botón X
    const closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        closeAllLightboxes();
      });
    }

    // 3. Cierre haciendo clic en el fondo negro fuera del recuadro del artículo
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeAllLightboxes();
      }
    });
  });

  // 4. Cierre pulsando la tecla ESC
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const hasOpenLightbox = document.querySelector('.lightbox.open');
      if (hasOpenLightbox) {
        closeAllLightboxes();
      }
    }
  });
});