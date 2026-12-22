'use strict';
// Unico componente di navigazione per tutte le pagine. Percorsi HTML e risorse
// relativi alla radice del progetto, indipendenti dall'utente GitHub o dal dominio.
(() => {
  const scriptURL = document.currentScript?.src;
  const siteBase = 'https://sites.google.com/view/monrevebarsrls/';
  const pages = Object.freeze([
    {key:'home', label:'Home', html:'index.html'},
    {key:'chi-siamo', label:'Chi siamo', html:'pages/chi-siamo.html'},
    {key:'le-nostre-proposte', label:'Le nostre proposte', html:'pages/le-nostre-proposte.html'},
    {key:'dove-siamo', label:'Dove siamo', html:'pages/dove-siamo.html'}
  ]);
  const embedded = window.self !== window.top ||
    new URLSearchParams(window.location.search).get('embed') === '1';

  // Eseguito in head prima dei CSS: niente duplicazione del menu nell'iframe.
  document.documentElement.classList.add(embedded ? 'is-embedded' : 'is-standalone');
  const root = scriptURL ? new URL('../', scriptURL) : null;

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
    brand.href = new URL('index.html',root).href;
    brand.setAttribute('aria-label','Mon Rêve Bar – Home');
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
      link.href = new URL(page.html,root).href;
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
      if (!embedded) {
        link.removeAttribute('target');
        link.removeAttribute('rel');
        return;
      }
      // L'iframe non consente _top; le categorie mantengono gli anchor GitHub.
      if (!link.hasAttribute('data-site-section')) {
        link.setAttribute('href',new URL(page.key,siteBase).href);
      }
      link.setAttribute('target','_blank');
      link.setAttribute('rel','noopener noreferrer');
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
