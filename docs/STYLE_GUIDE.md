# Mon Rêve 2.0 – Regole grafiche e tecniche
Versione 0.2.1 – sperimentale.

## Regola d'oro: responsive
- Approccio mobile-first, griglie fluide e breakpoint dipendenti dal contenuto.
- Nessun overflow orizzontale; nessuna larghezza fissa per il contenuto principale.
- Testare almeno 320, 375, 390, 768, 1024 e 1440 pixel e in iframe.
- Controlli touch comodi (altezza minima 44 px), focus visibile, titoli leggibili.
- Rispetto di prefers-reduced-motion; video con pausa/riproduzione e immagine di fallback.
- Immagini WebP quando opportuno, caricamento differito sotto la piega, nessuna libreria esterna.
- CSS comune in common.css e responsive.css; stili specifici separati in home.css.
- Google Sites mantiene header, menu e footer nativi. Nessuna duplicazione nella pagina incorporata.
- Colori: bordeaux #361f25, oro #d4af37, avorio #f8f3e9, antracite #292522 (proposta da collaudare).
- I link esistenti alle sottopagine e ai social aprono una nuova scheda per evitare il problema della navigazione annidata dentro l'iframe.
- Le pagine restano sperimentali (noindex non equivale a protezione). Verificare hosting definitivo e funzionamento effettivo in Google Sites prima del rilascio.

## Revisione 0.2.1
- Menù: una colonna sotto 23rem, due fino a 60rem, quattro da 60rem.
- Video 16:9 senza ritaglio; introduzione con spazi più compatti sui monitor.
- Pittogrammi decorativi accanto ai nomi dei social, senza librerie esterne.
- Animazioni facoltative con rispetto delle preferenze di movimento.
- Verifiche grafiche della 0.2.0 su Chrome: 320, 420, 768, 1024 e 1920 px. La 0.2.1 richiede ricollaudo, così come i link e l'iframe Google Sites.
