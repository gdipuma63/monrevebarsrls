'use strict';
// Componente riutilizzabile per il controllo delle animazioni. Nessun tracking.
const status = document.getElementById('status');
if (status) status.textContent = 'HTML, CSS e JavaScript caricati correttamente.';
const video = document.getElementById('hero-video');
const toggle = document.getElementById('video-toggle');
if (video && toggle) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => { toggle.textContent = video.paused ? 'Riproduci video' : 'Metti in pausa'; };
  toggle.hidden = false;
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  video.addEventListener('error', () => { toggle.hidden = true; });
  toggle.addEventListener('click', () => {
    if (video.paused) video.play().catch(update); else video.pause();
  });
  const motionChange = () => { if (reduced.matches) video.pause(); };
  reduced.addEventListener?.('change', motionChange);
  if (!reduced.matches) video.play().catch(update);
  update();
}
