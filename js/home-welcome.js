'use strict';
// L'animazione viene riprodotta solo se l'utente non preferisce moto ridotto.
// La GIF originale resta intatta; fermandola si mostra il fotogramma finale.
(() => {
  const banner = document.querySelector('[data-welcome-banner]');
  if (!banner) return;
  const image = banner.querySelector('.welcome-art');
  const button = banner.querySelector('.welcome-toggle');
  if (!image || !button || !image.dataset.animation) return;
  const still = image.getAttribute('src');
  const animation = image.dataset.animation;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = false;
  function setPlaying(next) {
    playing = next;
    image.setAttribute('src', next ? animation : still);
    button.textContent = next ? 'Ferma animazione' : 'Riproduci animazione';
  }
  button.hidden = false;
  button.addEventListener('click', () => setPlaying(!playing));
  image.addEventListener('error', () => {
    if (playing) setPlaying(false);
  });
  reduced.addEventListener?.('change', () => {
    if (reduced.matches && playing) setPlaying(false);
  });
  setPlaying(!reduced.matches);
})();
