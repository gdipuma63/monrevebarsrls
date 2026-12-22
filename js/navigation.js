'use strict';
// Google Sites è il sito ufficiale; la barra autonoma vi riconduce.
// Le categorie e le risorse HTML mantengono percorsi relativi al progetto.
(() => {
  const scriptURL = document.currentScript?.src;
  const siteBase = 'https://sites.google.com/view/monrevebarsrls/';
  const pages = Object.freeze([
    {key:'home', label:'Home'},
    {key:'chi-siamo', label:'Chi siamo'},
    {key:'le-nostre-proposte', label:'Le nostre proposte'},
    {key:'dove-siamo', label:'Dove siamo'}
  ]);
  const params = new URLSearchParams(window.location.search);
  const inFrame = window.self !== window.top;
  const embedded = inFrame || params.get('embed') === '1';
  const fromSites = params.get('from') === 'sites';
  const officialHome = siteBase.replace(/\/$/, '');

  // Eseguito in head prima dei CSS: niente duplicazione del menu nell'iframe.
  document.documentElement.classList.add(embedded ? 'is-embedded' : 'is-standalone');
  const root = scriptURL ? new URL('../', scriptURL) : null;

  function officialDestination(page) {
    return page.key === 'home' ? officialHome : new URL(page.key, siteBase).href;
  }

  function plainClick(event) {
    return !event.defaultPrevented && event.button === 0 &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
  }

  // Solo un ritorno volontario alla Home dalla scheda di categoria.
  // Non si tenta mai di chiudere la scheda Google Sites originaria.
  function enableReturnHome(link) {
    if (!fromSites || document.body.dataset.page !== 'proposte') return;
    link.addEventListener('click', event => {
      if (!plainClick(event)) return;
      event.preventDefault();
      try { window.close(); } catch (_) { /* browser: chiusura non consentita */ }
      // Se la scheda è ancora viva, il normale link resta la destinazione.
      window.setTimeout(() => {
        if (!window.closed) window.location.assign(officialHome);
      }, 150);
    });
  }

  function createHeader(header) {
    if (!root || !header) return;
    const current = document.body.dataset.page === 'proposte'
      ? 'le-nostre-proposte' : document.body.dataset.page;
    const el = (tag, cls, label) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (label) node.textContent = label;
      return node;
    };
    const inner = el('div','standalone-header-inner');
    const brand = el('a','standalone-brand');
    brand.href = officialDestination(pages[0]);
    brand.setAttribute('aria-label','Mon Rêve Bar – Home del sito ufficiale');
    enableReturnHome(brand);
    const logo = el('img');
    logo.src = new URL('assets/images/logo/logo-trasparente.png',root).href;
    logo.alt = '';
    logo.width = 42; logo.height = 42;
    brand.append(logo,el('span',null,'Mon Rêve Bar'));

    const toggle = el('button','standalone-menu-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-label','Apri navigazione');
    toggle.setAttribute('aria-controls','standalone-navigation');
    toggle.setAttribute('aria-expanded','false');
    const icon = el('span','standalone-menu-icon');
    icon.setAttribute('aria-hidden','true');
    toggle.append(icon);

    const nav = el('nav','standalone-navigation');
    nav.id = 'standalone-navigation';
    nav.setAttribute('aria-label','Navigazione principale');
    pages.forEach(page => {
      const link = el('a',null,page.label);
      link.href = officialDestination(page);
      if(page.key === 'home') {
        link.setAttribute('aria-label','Home del sito ufficiale');
        enableReturnHome(link);
      }
      if (page.key === current) link.setAttribute('aria-current','page');
      nav.append(link);
    });
    inner.append(brand,toggle,nav);
    header.replaceChildren(inner);
    document.documentElement.classList.add('has-standalone-nav');

    function setOpen(open) {
      header.classList.toggle('is-open',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Chiudi navigazione':'Apri navigazione');
    }
    toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
    nav.addEventListener('click',event=>{if(event.target.closest('a')) setOpen(false);});
    document.addEventListener('click',event=>{if(!header.contains(event.target)) setOpen(false);});
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape' && toggle.getAttribute('aria-expanded')==='true'){
        setOpen(false);toggle.focus();
      }
    });
    window.matchMedia('(min-width:56rem)').addEventListener?.('change',()=>setOpen(false));
    window.addEventListener('pageshow',()=>setOpen(false));
  }

  function init() {
    if (!embedded) createHeader(document.querySelector('[data-site-header]'));
    document.querySelectorAll('a[data-site-page]').forEach(link => {
      const page = pages.find(entry=>entry.key===link.dataset.sitePage);
      if (!page) return;
      // Solo i quattro collegamenti alle categorie conservano la pagina HTML
      // e il frammento di destinazione; ogni altro link porta al sito ufficiale.
      if (!link.hasAttribute('data-site-section')) {
        link.setAttribute('href',officialDestination(page));
      } else if (inFrame && document.body.dataset.page === 'home') {
        // Il marker è applicato soltanto al clic ordinario sull'immagine:
        // copia link, clic modificati e accesso diretto conservano l'href base.
        link.addEventListener('click',event => {
          if (!plainClick(event)) return;
          const original = link.getAttribute('href');
          const url = new URL(original,window.location.href);
          url.searchParams.set('from','sites');
          link.setAttribute('href',url.href);
          window.setTimeout(() => link.setAttribute('href',original),0);
        });
      }
      if (embedded) {
        // Il sandbox di Google Sites non consente la navigazione _top.
        link.setAttribute('target','_blank');
        link.setAttribute('rel','noopener noreferrer');
      } else {
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
