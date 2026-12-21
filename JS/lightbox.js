document.addEventListener('DOMContentLoaded', () => {
  const lightboxes = document.querySelectorAll('.lightbox');
  if (lightboxes.length === 0) return;

  let activeTrigger = null;
  let previousBodyOverflow = '';

  function openLightbox(lightbox, trigger) {
    closeAllLightboxes(false);

    activeTrigger = trigger;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    trigger?.setAttribute('aria-expanded', 'true');

    const closeButton = lightbox.querySelector('.lightbox__close');
    closeButton?.focus();
  }

  function closeAllLightboxes(returnFocus = true) {
    lightboxes.forEach((lightbox) => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    });

    document.body.classList.remove('no-scroll');

    document.querySelectorAll(
      '[aria-controls][aria-haspopup="dialog"]'
    ).forEach((trigger) => {
      trigger.setAttribute('aria-expanded', 'false');
    });

    if (returnFocus) {
      activeTrigger?.focus();
    }

    activeTrigger = null;
  }

  lightboxes.forEach((lightbox) => {
    lightbox.setAttribute('aria-hidden', 'true');

    if (!lightbox.id) return;

    const trigger = document.querySelector(
      `a[href="#${CSS.escape(lightbox.id)}"]`
    );

    if (trigger) {
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', lightbox.id);
      trigger.setAttribute('aria-expanded', 'false');

      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openLightbox(lightbox, trigger);
      });
    }

    lightbox.querySelector('.lightbox__close')?.addEventListener(
      'click',
      () => closeAllLightboxes()
    );

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeAllLightboxes();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    const openLightbox = document.querySelector('.lightbox.open');
    if (!openLightbox) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeAllLightboxes();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusableElements = openLightbox.querySelectorAll(
      'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const focusable = [...focusableElements].filter(
      (element) => !element.hasAttribute('disabled')
        && element.offsetParent !== null
    );

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventEvent();
      first.focus();
    }
  });
});
