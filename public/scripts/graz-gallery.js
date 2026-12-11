(() => {
  'use strict';

  const visit = document.getElementById('graz-visit');
  const gallery = document.getElementById('graz-photos');
  if (!visit || !gallery) return;

  // A research-page deep link reveals the gallery without opening a modal.
  const revealLinkedGallery = () => {
    if (location.hash === '#graz-visit' || location.hash === '#graz-photos') {
      gallery.open = true;
    }
  };
  revealLinkedGallery();
  window.addEventListener('hashchange', revealLinkedGallery);

  const dialog = document.getElementById('graz-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const links = Array.from(gallery.querySelectorAll('[data-graz-photo]'));
  const photo = dialog.querySelector('.graz-lightbox-image');
  const counter = dialog.querySelector('.graz-lightbox-counter');
  const original = dialog.querySelector('.graz-lightbox-original');
  const closeButton = dialog.querySelector('[data-graz-close]');
  const previousButton = dialog.querySelector('[data-graz-previous]');
  const nextButton = dialog.querySelector('[data-graz-next]');
  if (!links.length || !photo || !counter || !original || !closeButton || !previousButton || !nextButton) return;

  let currentIndex = 0;
  let returnFocus = null;
  let savedOverflow = [];

  const showPhoto = (index) => {
    currentIndex = (index + links.length) % links.length;
    const link = links[currentIndex];
    const thumbnail = link.querySelector('img');
    photo.alt = thumbnail ? thumbnail.alt : `Photo ${currentIndex + 1} from the research visit to Graz, April 2025`;
    photo.src = link.href;
    counter.textContent = `${currentIndex + 1} / ${links.length}`;
    original.href = link.href;
  };

  const lockPageScroll = () => {
    savedOverflow = [document.documentElement, document.body].map((element) => ({
      element,
      value: element.style.getPropertyValue('overflow'),
      priority: element.style.getPropertyPriority('overflow')
    }));
    savedOverflow.forEach(({ element }) => element.style.setProperty('overflow', 'hidden'));
  };

  const restorePage = () => {
    savedOverflow.forEach(({ element, value, priority }) => {
      if (value) element.style.setProperty('overflow', value, priority);
      else element.style.removeProperty('overflow');
    });
    savedOverflow = [];
    if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  };

  links.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      // Modified clicks retain the normal image-link behavior.
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (dialog.open) return;
      showPhoto(index);
      returnFocus = link;
      // Only intercept navigation once the native modal has opened successfully.
      try {
        dialog.showModal();
      } catch {
        returnFocus = null;
        return;
      }
      event.preventDefault();
      lockPageScroll();
      closeButton.focus({ preventScroll: true });
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(currentIndex + 1));
  dialog.addEventListener('close', restorePage);
  // Native dialog cancel handling closes on Escape and fires the close event.
  dialog.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + 1);
    }
  });
})();
