'use strict';
// Carosello della hero delle proposte: nessuna libreria esterna.
(() => {
  const carousel = document.querySelector('[data-proposal-carousel]');
  if (!carousel) return;
  const images = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const controls = carousel.querySelector('.carousel-controls');
  const toggle = carousel.querySelector('[data-carousel-toggle]');
  const prev = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');
  const count = carousel.querySelector('[data-carousel-count]');
  const announcement = carousel.querySelector('[data-carousel-announcement]');
  if (images.length < 2 || !controls || !toggle || !prev || !next || !count || !announcement) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let slides = [], index = 0, timer = null;
  let playing = !reduced.matches, hovered = false, inView = true;
  const stopTimer = () => { if (timer !== null) clearTimeout(timer); timer = null; };
  function schedule() {
    stopTimer();
    if (playing && !hovered && inView && !document.hidden && slides.length > 1) {
      timer = setTimeout(() => { show(index + 1, false); schedule(); }, 5000);
    }
  }
  function show(newIndex, manual) {
    index = (newIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      slide.setAttribute('aria-hidden', String(i !== index));
    });
    count.textContent = (index + 1) + ' / ' + slides.length;
    if (manual) announcement.textContent = 'Fotografia ' + count.textContent + ': ' + slides[index].alt;
  }
  function setPlaying(value) {
    playing = value;
    toggle.textContent = playing ? 'Ferma carosello' : 'Riproduci carosello';
    schedule();
  }
  function manualStep(delta) {
    setPlaying(false);
    show(index + delta, true);
  }
  // Nessun fotogramma vuoto: ammettere solo immagini effettivamente caricate.
  const ready = image => new Promise(resolve => {
    if (image.complete) { resolve(image.naturalWidth > 0); return; }
    image.addEventListener('load', () => resolve(true), { once: true });
    image.addEventListener('error', () => resolve(false), { once: true });
    if (image.complete) resolve(image.naturalWidth > 0);
  });
  Promise.all(images.map(ready)).then(results => {
    slides = images.filter((_, i) => results[i]);
    if (!slides.length) return;
    images.forEach(image => {
      image.hidden = !slides.includes(image);
      image.classList.remove('is-active');
      image.setAttribute('aria-hidden', 'true');
    });
    show(0, false);
    if (slides.length < 2) return;
    controls.hidden = false;
    toggle.addEventListener('click', () => setPlaying(!playing));
    prev.addEventListener('click', () => manualStep(-1));
    next.addEventListener('click', () => manualStep(1));
    carousel.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        manualStep(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    carousel.addEventListener('focusin', event => {
      if (event.target !== toggle && event.target.matches(':focus-visible')) setPlaying(false);
    });
    carousel.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') { hovered = true; schedule(); }
    });
    carousel.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') { hovered = false; schedule(); }
    });
    // Il gesto orizzontale cambia foto; lo scorrimento verticale resta nativo.
    let swipe = null;
    carousel.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch' || !event.isPrimary || event.target.closest('button')) return;
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      carousel.setPointerCapture?.(event.pointerId);
    });
    carousel.addEventListener('pointerup', event => {
      if (!swipe || swipe.id !== event.pointerId) return;
      const dx = event.clientX - swipe.x, dy = event.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) manualStep(dx < 0 ? 1 : -1);
    });
    carousel.addEventListener('pointercancel', () => { swipe = null; });
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener?.('change', event => { if (event.matches) setPlaying(false); });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        schedule();
      });
      observer.observe(carousel);
    }
    setPlaying(!reduced.matches);
  });
})();
