'use strict';
// Nessuna richiesta a Google Maps prima dell'attivazione esplicita.
// Il collegamento esterno resta utilizzabile anche senza JavaScript.
(() => {
  const button = document.getElementById('map-toggle');
  const controls = document.getElementById('map-controls');
  const frame = document.getElementById('map-frame');
  const placeholder = document.getElementById('map-placeholder');
  if (!button || !controls || !frame || !placeholder) return;
  const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.621409458228!2d13.340194576425297!3d38.13243549147611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1319ef296b83cf91%3A0x5e470029fdd3d6f9!2zTW9uIFLDqnZlIENhZsOo!5e0!3m2!1sit!2sit!4v1785484095697!5m2!1sit!2sit';
  controls.hidden = false;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    if (open) {
      frame.replaceChildren();
      frame.hidden = true;
      placeholder.hidden = false;
      button.textContent = 'Visualizza la mappa';
      button.setAttribute('aria-expanded', 'false');
      return;
    }
    const iframe = document.createElement('iframe');
    iframe.title = 'Google Maps – posizione del Mon Rêve a Palermo';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    iframe.src = mapUrl;
    frame.replaceChildren(iframe);
    frame.hidden = false;
    placeholder.hidden = true;
    button.textContent = 'Chiudi la mappa';
    button.setAttribute('aria-expanded', 'true');
  });
})();
