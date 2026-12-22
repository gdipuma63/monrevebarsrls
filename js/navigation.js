'use strict';
// Navigazione interna comune: destinazioni Google Sites in modalità incorporata,
// collegamenti relativi GitHub Pages in modalità autonoma.
(() => {
  const siteBase = 'https://sites.google.com/view/monrevebarsrls/';
  const sitePaths = Object.freeze({
    'home': 'home',
    'chi-siamo': 'chi-siamo',
    'le-nostre-proposte': 'le-nostre-proposte',
    'dove-siamo': 'dove-siamo'
  });

  // Non leggiamo né modifichiamo il documento padre cross-origin.
  const embedded = window.self !== window.top ||
    new URLSearchParams(window.location.search).get('embed') === '1';

  document.querySelectorAll('a[data-site-page]').forEach(link => {
    const page = link.dataset.sitePage;
    if (!Object.prototype.hasOwnProperty.call(sitePaths, page)) return;

    if (!embedded) {
      // I percorsi statici nel markup restano utilizzabili e non dipendono da Google.
      link.removeAttribute('target');
      link.removeAttribute('rel');
      return;
    }

    // Google Sites non autorizza la navigazione _top dell'iframe.
    // Finché non esiste un passaggio di anchor verificato, le schede di categoria
    // conservano il collegamento diretto alla sezione GitHub (nessuna perdita di funzione).
    if (!link.hasAttribute('data-site-section')) {
      link.setAttribute('href', new URL(sitePaths[page], siteBase).href);
    }
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
})();
