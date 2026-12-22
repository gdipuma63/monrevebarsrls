'use strict';
// Indice interno riutilizzabile: una sola voce corrente, in base alla posizione
// effettiva delle sezioni. Non sostituisce i link nativi e non modifica la cronologia.
(() => {
  document.querySelectorAll('[data-section-nav]').forEach(nav => {
    const entries = Array.from(nav.querySelectorAll('a[href^="#"]')).map(link => ({
      link,
      section: document.getElementById(link.getAttribute('href').slice(1))
    })).filter(entry => entry.section);
    if (!entries.length) return;
    let pending = false;
    let current = null;
    const update = () => {
      pending = false;
      const bottom = nav.getBoundingClientRect().bottom;
      // Linea di lettura subito sotto l'indice, adattata alla sua altezza reale.
      const readingLine = bottom + Math.min(40, Math.max(0, window.innerHeight - bottom) / 4);
      const next = bottom < window.innerHeight ? entries.find(({section}) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= readingLine && rect.bottom > readingLine;
      }) || null : null;
      if (next === current) return;
      entries.forEach(({link}) => link.removeAttribute('aria-current'));
      if (next) next.link.setAttribute('aria-current', 'location');
      current = next;
    };
    const schedule = () => {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule, {passive:true});
    window.addEventListener('hashchange', schedule);
    window.addEventListener('pageshow', schedule);
    window.addEventListener('load', schedule);
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(schedule);
      resize.observe(nav);
      entries.forEach(({section}) => resize.observe(section));
    }
    schedule();
  });
})();
