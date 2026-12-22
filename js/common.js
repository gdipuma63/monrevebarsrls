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

// Animazione facoltativa, solo al primo ingresso di ogni intestazione.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-entering');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.section-heading').forEach((heading) => observer.observe(heading));
}

// Footer centralizzato: risolvi i percorsi a partire dallo script, anche nelle sottopagine.
// Il markup statico rimane disponibile se JavaScript o la richiesta non funzionano.
(() => {
  const footer = document.querySelector('[data-site-footer]');
  const source = document.currentScript?.src;
  if (!footer || !source) return;
  const url = new URL('../components/footer.html', source);
  fetch(url, { cache: 'no-cache', mode: 'same-origin' })
    .then(response => {
      if (!response.ok) throw new Error('Footer non disponibile');
      return response.text();
    })
    .then(html => {
      const template = document.createElement('template');
      template.innerHTML = html;
      const content = template.content;
      if (!content.querySelector('.footer-inner') || !content.querySelector('.footer-bottom')) {
        throw new Error('Componente footer non valido');
      }
      content.querySelectorAll('img[src]').forEach(image => {
        image.setAttribute('src', new URL(image.getAttribute('src'), url).href);
      });
      // Non sostituire i link mentre l'utente li sta già navigando.
      if (!footer.contains(document.activeElement)) footer.replaceChildren(content);
    })
    .catch(() => { /* Rimane il footer statico con i recapiti e le informative. */ });
})();
