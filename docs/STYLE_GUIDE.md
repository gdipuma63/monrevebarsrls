# Mon Rêve 2.0 – Regole grafiche e tecniche
Versione 0.5.4 – sperimentale.

## Regola d'oro: responsive
- Approccio mobile-first, griglie fluide e breakpoint dipendenti dal contenuto.
- Nessun overflow orizzontale; nessuna larghezza fissa per il contenuto principale.
- Testare almeno 320, 375, 390, 768, 1024 e 1440 pixel e in iframe.
- Controlli touch comodi (altezza minima 44 px), focus visibile, titoli leggibili.
- Rispetto di prefers-reduced-motion; video con pausa/riproduzione e immagine di fallback.
- Immagini WebP quando opportuno, caricamento differito sotto la piega, nessuna libreria esterna.
- CSS comune in common.css e responsive.css; stili specifici separati in home.css.
- Google Sites mantiene header e menu nativi; la presenza del footer nativo in un incorporamento a pagina intera va verificata. Nessuna duplicazione del logo introduttivo nella pagina incorporata.
- Colori: bordeaux #361f25, oro #d4af37, avorio #f8f3e9, antracite #292522 (proposta da collaudare).
- Gestire i link interpagina con js/navigation.js (regole 0.5.2 sotto). I link esterni conservano il comportamento specificato nel markup.
- Le pagine restano sperimentali (noindex non equivale a protezione). Verificare hosting definitivo e funzionamento effettivo in Google Sites prima del rilascio.

## Revisione 0.2.1
- Menù: una colonna sotto 23rem, due fino a 60rem, quattro da 60rem.
- Video 16:9 senza ritaglio; introduzione con spazi più compatti sui monitor.
- Pittogrammi decorativi accanto ai nomi dei social, senza librerie esterne.
- Animazioni facoltative con rispetto delle preferenze di movimento.
- Verifiche grafiche della 0.2.0 su Chrome: 320, 420, 768, 1024 e 1920 px. La 0.2.1 richiede ricollaudo, così come i link e l'iframe Google Sites.

## Revisione 0.2.3 – Integrazione
- URL autonomo: https://gdipuma63.github.io/monrevebarsrls/
- URL incorporato esplicito: https://gdipuma63.github.io/monrevebarsrls/?embed=1
- Il rilevamento iframe è automatico; non occorre sostituire l’URL già incorporato in Google Sites. Il parametro embed=1 permette di simulare la modalità anche in una scheda autonoma.
- Con JavaScript disattivato, il logo autonomo rimane visibile come fallback.
- Il pulsante di controllo video è in una fascia sotto il filmato, senza coprire il contenuto del video.
- Verificare che il footer originale sia presente prima di decidere se occorra un footer HTML condiviso. Verificare i collegamenti alle sottopagine quando accessibili; il sito Google Sites può essere non pubblico durante il collaudo.

## Revisione 0.2.4
- Il controllo riproduzione/pausa torna in sovrapposizione nell’angolo superiore destro del filmato, senza alterarne l’altezza. Area di interazione minima 44 px.

## Revisione 0.2.5 – Footer comune
- Fonte unica per il footer dinamico: components/footer.html. Lo stile risiede in css/common.css.
- In ciascuna nuova pagina usare un elemento footer con classe site-footer e attributo data-site-footer, fuori da main, e includere common.js con defer. Il caricamento risolve i percorsi a partire dall’URL di common.js.
- Conservare una copia statica del componente nelle pagine come fallback, con percorsi relativi alla pagina; aggiornarla nei successivi rilasci se cambiano i recapiti o le informative.
- Collegamenti alle informative Iubenda forniti dall’utente; nessuna integrazione di script Iubenda in questa revisione. Validare dati societari e informative rispetto al sito definitivo prima del rilascio.
- Da collaudare: footer completo in Google Sites su computer/tablet/smartphone, link, telefono e posta.

## Revisione 0.2.6 – Disposizione footer
- Contatti centrati, dati fiscali e copyright sotto l’e-mail. Su desktop la colonna Contatti è al centro del footer.
- Il blocco delle informative è esterno al contenitore a larghezza massima: la linea superiore occupa tutta la larghezza della pagina; i link Iubenda sono centrati e possono andare a capo su schermi stretti.
- Collaudo visivo da ripetere in anteprima Google Sites.

## Revisione 0.2.7 – Icone social nel footer
- Icone cromatiche accanto ai nomi, senza frecce, con etichette accessibili e interazione minima 44 px.
- Pittogrammi CSS per Facebook, Instagram e TikTok; asset WhatsApp originale ottimizzato, in assets/icons/whatsapp.png. Nessuna libreria esterna.

## Revisione 0.2.8 – Footer contestuale
- Il body della Home dichiara data-page="home". Il CSS comune nasconde soltanto .footer-other-only e mostra .footer-home-only nella Home, senza modificare il caricamento del footer.
- Le altre pagine non devono dichiarare data-page="home": mostrano automaticamente Seguici, Facebook, Instagram, TikTok e WhatsApp.
- Le classi .social-icon e .social-icon--* sono condivise tra Home e sottopagine; mantenere le etichette testuali e la risorsa locale WhatsApp.
- Le pagine Google Sites originali non cambiano fino alla loro migrazione.
- Footer social: griglia 2×2 centrata nella terza colonna su desktop; sui tablet occupa una riga intera centrata, su smartphone è centrata nella disposizione verticale. Nella Home si presenta un unico collegamento WhatsApp con icona più grande.

## Revisione 0.2.9 – Etichette
- Home: «Scrivici» per WhatsApp. Sottopagine: «Seguici e contattaci» per i quattro canali nel footer.

## Revisione 0.2.10 – Social e contatti separati
- Il blocco .footer-follow contiene titolo Seguici e tre social affiancati; .footer-write contiene titolo Scrivici e WhatsApp in tutte le pagine.
- Il marker data-page="home" nasconde l’intero blocco promozionale (.footer-other-only) nella Home.
- Icone centrate con etichette sotto e ritorno a capo se necessario.

## Revisione 0.2.11 – Azioni della Home
- La sezione Vieni a trovarci contiene solo il pulsante Dove siamo; WhatsApp rimane nel footer comune sotto Scrivici.

## Revisione 0.2.12 – Icona geografica
- Il pulsante Dove siamo utilizza il pittogramma mappamondo .icon-globe nel CSS comune, decorativo e in currentColor.

## Revisione 0.2.13 – Centratura footer
- Smartphone e tablet sotto 64rem: logo sopra il nome del locale e testi del blocco marchio centrati. Da 64rem rimane la disposizione orizzontale desktop.
- Invariati i breakpoint della griglia, il footer contestuale e gli altri blocchi.

## Revisione 0.3.0 – Pagine interne
- Home 0.2.13: riferimento grafico consolidato sulla base delle anteprime fornite dall'utente (Samsung Galaxy A55, Galaxy Z Fold 6, iPad Mini, Surface Pro 10 e desktop). Si tratta di simulazioni, non di prove su dispositivi fisici.
- Le pagine interne in pages/ caricano ../css/common.css, ../css/pages.css e ../js/common.js. Dichiarano un proprio data-page e conservano il fallback statico del footer; le tre icone social sono mostrate sopra Scrivici/WhatsApp.
- Prima pagina: pages/chi-siamo.html. Testi editoriali proposti, in attesa di confronto con i contenuti originali; nessun dato storico, prezzo od orario aggiunto.
- URL di prova: https://gdipuma63.github.io/monrevebarsrls/pages/chi-siamo.html
- Integrare in Google Sites come pagina di prova separata, non sostituire la pagina originaria fino ad approvazione; mantenere i link Home esistenti sino alla migrazione.

## Revisione 0.3.1 – Fotografie e galleria
- L'introduzione di Chi siamo usa Foto4.jpg originale (panoramica-interno.jpg) a proporzioni native 679×393.
- La scheda dehors usa Foto3.jpg originale (dehors-panoramica.jpg).
- Le tre schede utilizzano un contenitore quadrato .photo-grid-media con immagine assoluta, object-fit:cover e didascalia successiva: il rapporto del contenitore è indipendente dalle dimensioni intrinseche delle foto.
- Foto1.jpg resta disponibile nella raccolta originale per la futura pagina Dove siamo. Nessuna risorsa precedente rimossa.
- Verificare nuovamente il ritaglio e la resa grafica sui diversi viewport.

## Revisione 0.3.2 – Contenuti originali
- Consultata la pagina pubblicata https://sites.google.com/view/monrevebarsrls/chi-siamo in data 22/12/2026. Rielaborati tutti i cinque nuclei: locale (bistrot francesi), missione, proposte, storia (2015, 2017) e impegno.
- Le date sono tratte dal sito originale, non da una verifica indipendente. La nuova descrizione introduttiva è concordata con l’utente.
- La griglia della storia e dei contenuti editoriali è a una colonna sotto 48rem, due da 48rem.
- Homepage e footer invariati. Nessun aggiornamento del sito Google Sites originale eseguito.
- Analisi preliminare delle altre pagine pubblicate: Dove siamo contiene mappa incorporata del Mon Rêve e invito a contattare il locale su WhatsApp. Le quattro pagine Colazione, Pranzo, Cocktails, Dolci e Dessert mostrano banner, titolo e footer, senza un elenco di prodotti visibile. Valutare pagina Menù unica con sezioni ancorate; non modificare navigazione prima dell’approvazione.

## Revisione 0.3.3 – Proposte e impegno
- Foto2.jpg originale dalla cartella Foto per gif locale, in assets/images/locale/bancone-panoramica.jpg: dimensioni native 679×393, larghezza fluida e massimo 54rem, immagine centrata senza ritagli né deformazioni.
- I due blocchi mantengono le colonne da 48rem e si dispongono verticalmente sotto tale soglia. Linee oro sopra i titoli come nella sezione storia.
- Il pulsante Scopri il menù usa il CSS comune e conserva provvisoriamente il link ../index.html#menu, fino alla realizzazione della pagina unificata.
- Testi, date, Home, footer e navigazione Google Sites invariati. Ricollaudare su desktop, tablet e smartphone.

## Revisione 0.3.4 – Vetrina del bancone
- La fotografia originale Locale/IlNostroImpegno.png è conservata integralmente in assets/images/locale/vetrina-bancone.png.
- Fascia panoramica 2,5:1, a larghezza fluida e allineata al contenuto; object-fit:cover e object-position:center 72% per valorizzare i prodotti, senza deformazioni.
- La precedente risorsa fotografica resta disponibile, nessuna eliminazione.
- Il pulsante Dove siamo conserva il collegamento al sito Google Sites originale in attesa della pagina v0.4.0; la navigazione non viene modificata.

## Revisione 0.4.0 – Dove siamo
- pages/dove-siamo.html riutilizza common.css, pages.css e il footer comune; css/location.css e js/location.js contengono esclusivamente stili e interazione della nuova pagina.
- Foto1.jpg originale (679×393) in assets/images/locale/ingresso-panoramica.jpg, mantenuta senza ritaglio.
- Google Maps: iframe creato solamente all’attivazione del pulsante; alla chiusura rimosso. URL della mappa e del percorso recuperati dal Google Sites originale. Il link esterno resta visibile anche se JavaScript o la mappa non funzionano. Verificare informative e configurazione del sito definitivo separatamente.
- Telefono, WhatsApp con testo introduttivo e e-mail direttamente accessibili. Il footer mantiene i recapiti e i social comuni.
- Civico 13 come da sito e footer; il differente civico della scheda Maps è da confermare. Non inseriti orari non verificati.
- Aggiornati i due pulsanti Dove siamo nel progetto GitHub sperimentale, con apertura in nuova scheda coerente con l’iframe Google Sites; nessuna modifica al menu nativo o al sito pubblicato Google Sites.
- URL di prova https://gdipuma63.github.io/monrevebarsrls/pages/dove-siamo.html
- Testare mappa e indicazioni, contatti e layout in desktop/tablet/smartphone e Google Sites.

## Revisione 0.4.1 – Rifiniture Dove siamo
- Icone vettoriali decorative locali in tinta oro per i trasporti; icone cornetta e busta a fianco delle etichette dei pulsanti, WhatsApp con risorsa originale.
- Griglia dei contatti a tre pulsanti uguali sopra 32rem, una colonna sotto; nessun numero ripetuto fuori dal footer.
- Nell’URL della mappa incorporata sostituito il selettore della vista satellitare con quello della vista stradale; resa effettiva da verificare in GitHub Pages. I link esterni rimangono identici.
- Solo in Dove siamo, location.css nasconde .footer-write (sia nel fallback sia nel componente caricato dinamicamente), lasciando Seguici, contatti e dati fiscali. Nessun cambiamento a Home, Chi siamo o footer condiviso.

## Revisione 0.4.2 – Interattività condivisa
- common.css contiene le regole comuni, con durata 250ms, sollevamento 2px, ombra e feedback a pressione. La classe .button applica automaticamente gli effetti anche alle nuove pagine.
- I CSS specifici definiscono --interactive-hover-bg quando serve una tonalità diversa; non duplicano regole hover/transizioni. Schede menù e immagini mantengono lo zoom leggero su mouse; collegamenti testuali e footer ricevono effetti più discreti.
- Hover solo su dispositivi con puntatore preciso e supporto hover; touch con feedback :active. Rispetto di prefers-reduced-motion, mantenimento focus visibile e angoli retti. Nessun movimento continuo, nessuna libreria aggiunta.
- Aggiornati riferimenti CSS in tutte le pagine. La v0.4.2 include le rifiniture della v0.4.1 e può essere caricata direttamente dopo la v0.4.0.
- Verificare su desktop, tablet e smartphone; mappa stradale e rendering da collaudare dopo la pubblicazione.

## Revisione 0.4.3 – Collegamenti senza sottolineature
- Tutti i collegamenti usano la regola a{color:inherit;text-decoration:none} in common.css, senza eccezioni locali. Non aggiungere sottolineature né bordi inferiori decorativi ai link nelle nuove pagine.
- Conservare le animazioni, i cambi cromatici al passaggio del mouse, il focus visibile da tastiera e i divisori strutturali.
- Ricollaudare la resa visiva dopo la pubblicazione.

## Revisione 0.4.4 – Fascia informative compatta
- Il componente comune e i fallback condividono la struttura Privacy Policy - Cookie Policy, con separatore decorativo aria-hidden.
- Stili centralizzati: padding verticale .25rem per lato, allineamento centrale, distanza .55rem tra elementi, area interattiva minima 44px. Altezza nominale 53px con font radice 16px e testo su una riga.
- Invariati link, colorazione, focus, assenza di sottolineature e separatori strutturali. Collaudo visivo dopo pubblicazione.

## Revisione 0.4.5 – Separatore sotto la navigazione
- Regola unica body::before in common.css: linea di 1px in --gold, position:fixed, top:0 e larghezza del viewport, con pointer-events:none. Non duplicare la regola nelle pagine.
- La linea appartiene alla pagina incorporata, non al menu nativo di Google Sites. È visibile anche nelle pagine autonome; nascosta in stampa.
- Verificare che resti sotto la barra nativa allo scorrimento, su desktop, tablet e smartphone.

## Revisione 0.4.6 – Cornici fotografiche
- Usare la classe media-frame, definita in common.css, per foto e video o per la scheda che li contiene (una sola cornice per elemento). Colore --media-frame-color: oro #d4af37 all’80% di opacità, bordo 1px, angoli retti.
- Escludere loghi, icone, mappe e pulsanti non fotografici; non duplicare bordi nelle regole locali. Conservare le proporzioni e gli effetti di interazione; collaudare su desktop e smartphone.

## Revisione 0.4.7 – Contrasto contestuale delle cornici
- Su sfondo chiaro, --media-frame-color usa --media-frame-antique (#98712e); nelle sezioni .hero e .page-hero bordeaux usa --media-frame-gold (#d4af37cc). Aggiungere eventuali future sezioni scure alla regola contestuale condivisa.
- Spessore 1px, angoli retti e assenza di ombra permanente invariati.

## Revisione 0.4.8 – Spessore contestuale delle cornici
- La variabile --media-frame-width vale 2px per le sezioni chiare e 1px per .hero e .page-hero bordeaux. Il valore viene ereditato insieme al colore contestuale.
- Stessa classe media-frame, angoli retti, senza ombra permanente.

## Revisione 0.5.0 – Le nostre proposte
- La pagina pages/le-nostre-proposte.html usa common.css e pages.css; proposte.css definisce solo layout specifici e colori contestuali. Le cornici fotografiche mantengono lo standard 0.4.8.
- Anchor stabili: #colazione, #pranzo, #cocktails, #dolci-e-dessert. Indice sticky a 4 colonne su schermi ampi e 2 su schermi piccoli, con margini di scorrimento per evitare che i titoli finiscano sotto l’indice.
- Catalogo fotografico, non listino. Foto originali conservate; eventuali ritagli sono CSS. Verificare su desktop e smartphone dopo il deployment.
- Integrazione Google Sites da completare dopo l’approvazione: nuova voce singola Le nostre proposte, nascondere le vecchie voci dalla navigazione senza eliminarle; verificare la destinazione dei link interni dall’iframe.

## Revisione 0.5.1 – Indici di sezione
- Applicare data-section-nav a un indice di link interni e includere js/section-nav.js per sincronizzare aria-current="location" con la sezione effettivamente visualizzata. La linea di riferimento segue l’altezza dell’indice sticky.
- La categoria corrente è oro (--gold) con testo bordeaux scuro; nessuna selezione fuori dalle categorie. I link funzionano anche senza JavaScript.


## Revisione 0.5.2 – Navigazione interpagina
- Includere js/navigation.js con defer in tutte le pagine principali. Usare un href relativo funzionante verso la versione HTML autonoma e data-site-page con una chiave presente in sitePaths; il fallback statico usa target="_blank" rel="noopener noreferrer".
- In iframe o con ?embed=1 i link generali passano al percorso Google Sites corrispondente e aprono una nuova scheda. Nel sito HTML autonomo i link rimangono relativi e aprono nella stessa scheda. Non navigare _top: l'iframe Google Sites pubblicato non concede le autorizzazioni necessarie.
- Per un link a una sezione (es. le quattro schede della Home) usare anche data-site-section con l'id dell'anchor, conservando l'href relativo completo di #id. Questi link rimangono verso GitHub anche in iframe, in nuova scheda. Non presumere che l'anchor di Google Sites venga trasmesso all'iframe.
- Le ancore della stessa pagina, i link a social, contatti, mappa e informative non sono classificati come data-site-page e non vengono alterati. Nessun uso di storage, cookie o accesso al documento padre.
- I percorsi personalizzati riportati dall'utente sono home, chi-siamo, le-nostre-proposte, dove-siamo. Verificare che siano quelli effettivi dopo la pubblicazione Google Sites, che la nuova Home sia iniziale e le vecchie pagine siano archiviate senza cancellazioni.
- Collaudo: prima link autonomi GitHub (inclusi i quattro anchor); opzione ?embed=1 per verificare le destinazioni; dopo pubblicazione Google Sites, controllare i cinque collegamenti interpagina generali e i quattro link di categoria. Il risultato finale nel sito incorporato è da verificare in condizioni reali.


## Revisione 0.5.3 – Header autonomo condiviso
- Caricare js/navigation.js in head prima dei CSS (senza defer) per rilevare immediatamente la modalità iframe o ?embed=1 ed evitare una doppia barra. Il componente è generato esclusivamente in modalità autonoma nel placeholder <header class="standalone-header" data-site-header>; in caso di JavaScript non disponibile rimangono i link HTML statici.
- La configurazione pages in navigation.js è la fonte unica delle quattro etichette, percorsi Google Sites (key) e file HTML (html). URL di navigazione e logo autonomi risolti rispetto alla directory dello script, non rispetto all'account GitHub. Colore attivo oro, aria-current="page"; nessuna ricerca fittizia.
- Header sticky alto 57px, separatore inferiore oro, breakpoint 56rem per menu mobile a scomparsa. Il menu mobile si chiude con clic esterno, selezione, Escape, cambio breakpoint o ritorno alla pagina.
- --site-header-offset vale 0 in iframe e 57px in modalità autonoma; scroll-padding-top e top dell'indice proposte utilizzano questa variabile. Non aggiungere offset fissi nei singoli link. Il logo della hero Home è nascosto se esiste già una barra con logo.
- Su Google Sites non occorre modificare gli incorporamenti. I quattro riquadri Home mantengono il link GitHub diretto, ora con navigazione autonoma visibile nella nuova scheda. Verificare il rendering reale dopo il deployment.


## Revisione 0.5.4 – Navigazione verso il sito ufficiale
- Google Sites è il sito ufficiale. La costante siteBase e le chiavi pages in js/navigation.js centralizzano i quattro percorsi pubblici. Home e logo puntano alla radice del sito; Chi siamo, Le nostre proposte e Dove siamo puntano ai rispettivi percorsi personalizzati, nella stessa scheda dalla barra autonoma.
- Questa revisione sostituisce le destinazioni autonome delle v0.5.2 e v0.5.3: anche i collegamenti generali con data-site-page puntano a Google Sites. In iframe o con ?embed=1 si aprono in nuova scheda per rispettare il sandbox; fuori da iframe nella stessa scheda.
- I soli collegamenti con data-site-section (quattro schede fotografiche Home) conservano il percorso HTML relativo e #categoria, in nuova scheda dall'iframe, nella stessa scheda fuori da iframe. Nessun marker di provenienza, storage, cookie o accesso al documento padre.
- Le ancore locali, i contatti, le mappe, i social e le informative non vengono riscritti. Risorse e fallback HTML statici restano relativi al progetto.
- Per una futura migrazione del sito ufficiale aggiornare siteBase e se necessario le chiavi/percorso nella configurazione centralizzata.
- Collaudo: partire dalla Home Google Sites, cliccare le quattro schede e verificare l'anchor, l'evidenziazione della categoria e la barra autonoma. Cliccare ciascuna voce principale e il logo, verificando il ritorno alla corrispondente pagina Google Sites nella medesima scheda e senza doppio menu. Provare anche il pulsante Dove siamo dalla pagina autonoma delle proposte. Verificare desktop e smartphone.

## Revisione 0.5.5 – Ritorno sperimentale alla scheda Home
- Dal vero iframe della Home, ciascuna scheda fotografica aggiunge from=sites al link soltanto durante un clic ordinario, preservando il frammento di categoria. L'href viene ripristinato dopo l'azione nativa; copia link e clic modificati non ricevono il parametro.
- In modalità autonoma, esclusivamente nella pagina proposte con from=sites, Home e logo intercettano il clic ordinario e invocano window.close(). Se dopo 150 ms la scheda non è chiusa, location.assign() punta alla radice ufficiale. L'href ufficiale resta disponibile per l'apertura manuale.
- Nessuna azione automatica al caricamento; nessun tentativo di chiudere o pilotare la scheda originale. Il marker è un'indicazione di provenienza, non una garanzia che la scheda Google Sites sia ancora aperta. Altre voci del menu e CTA generali invariati.
- Collaudo: da Google Sites Home aprire ciascuna categoria, verificare l'anchor e cliccare Home o logo. Se il browser consente la chiusura, deve rimanere la scheda originale. Simulare un blocco e verificare la destinazione di riserva. Provare anche un accesso diretto privo di parametro, clic modificati e smartphone. Il normale ritorno alla Home va mantenuto se il meccanismo sperimentale non è compatibile.

## Revisione 0.5.6 – Benvenuto Home
- Usare la risorsa originale assets/images/intro/benvenuti-mon-reve.gif e il suo fotogramma conclusivo PNG. Il banner precede la hero; l'immagine conserva le proporzioni con object-fit:cover e ritaglio dei soli margini vuoti. Larghezza massima 1036px, rapporto 3:1 desktop e 4:3 smartphone.
- js/home-welcome.js gestisce l'alternanza GIF/fotogramma statico, rispetta prefers-reduced-motion e offre un pulsante per fermare/riprodurre. Senza JavaScript è disponibile il fotogramma statico. Il video della hero e la navigazione restano indipendenti.
- Verificare il ritaglio della scritta per ogni dispositivo, il controllo dell'animazione e l'assenza di modifiche alla chiusura della scheda di categoria della v0.5.5.

## Revisione 0.5.7 – Fondo uniforme del benvenuto
- .welcome-banner usa var(--burgundy) con isolation:isolate. .welcome-art usa filter:contrast(1.09) e mix-blend-mode:lighten per uniformare i pixel scuri dei margini al fondo comune; il contrasto può incidere lievemente sui toni dorati. L'effetto è limitato al banner e vale anche per il fotogramma statico.
- Non ricolorare la GIF originale né alterare le dimensioni, i controlli o le altre sezioni. Verificare la resa in browser.

## Revisione 0.5.8 – Colore laterale del benvenuto
- Il fondo dedicato .welcome-banner è #381D24; non modificare --burgundy (#361f25) né le altre sezioni. Fusione e contrasto invariati.

## Revisione 0.5.9 – Rettifica colore laterale
- Colore definitivo del fondo .welcome-banner: #391E25. Sostituisce #381D24; bordeaux generale, contrasto e fusione invariati.

## Revisione 0.5.10 – Fondo continuo della Home
- La variabile --home-intro-bg (#391E25), definita esclusivamente su body[data-page="home"], è condivisa da .welcome-banner e .hero. Il bordeaux globale --burgundy rimane #361f25; altre sezioni e pagine non cambiano.
- Per il collaudo mobile nel Chrome DevTools dell’utente usare Responsive, dimensioni desiderate e DPR 1: a DPR 2 è stato osservato un dimezzamento del viewport dell’iframe intermedio Google Sites (188 × 305 anziché 375 × 610). Il DPR 1 ha risolto l’anomalia osservata; su smartphone Android reale la Home era correttamente visualizzata. Non introdurre compensazioni CSS nel sito per questa anomalia di emulazione.

## Revisione 0.5.11 – Pulsante GIF compatto su smartphone
- Sotto 48rem usare .video-toggle.welcome-toggle con specificità superiore allo stile generico del video: altezza minima visiva 32px, font .72rem, padding .3rem .55rem. Estensione verticale del bersaglio di tocco tramite ::after inset:-6px 0, senza modificare il testo o il comportamento.
- Controllare su smartphone le due etichette (Ferma animazione e Riproduci animazione) e la facilità di tocco; desktop e pulsante del video restano invariati.

## Revisione 0.5.12 – Etichette introduttive
- Home: Mon Rêve Cafè - Palermo.
- Chi siamo: Chi siamo - Mon Rêve Cafè - Palermo.
- Le nostre proposte: Le nostre proposte · Mon Rêve Cafè - Palermo.
- Dove siamo: Dove siamo - Mon Rêve Cafè - Palermo.
- Conservare la classe eyebrow, la grafia Cafè e i separatori richiesti; testo in maiuscolo tramite CSS esistente. Su schermi piccoli il testo può andare a capo naturalmente.

## Revisione 0.5.13 – Etichette interne su due righe
- Nelle tre pagine interne, usare il nome della pagina, un ritorno a capo HTML (br) e Mon Rêve Cafè - Palermo nella stessa etichetta eyebrow. Il ritorno a capo sostituisce il separatore fra nome della pagina e marchio.
- Applicare su desktop e smartphone; consentire eventuali ulteriori ritorni naturali su schermi molto stretti. Home e stili invariati.

## Revisione 0.5.14 – Gerarchia delle etichette interne
- Racchiudere il nome della pagina nella classe eyebrow-page-name all’interno della sola etichetta della page-hero e mantenere il br prima di Mon Rêve Cafè - Palermo. La regola centralizzata in pages.css usa font-size:clamp(.95rem,1.15vw,1.1rem) e line-height:1.35.
- Seconda riga, peso, colore, spaziatura dei caratteri, Home e altri elementi invariati. Consentire il ritorno a capo naturale se necessario su viewport stretti.

## Revisione 0.5.16 – Carosello delle proposte
- Nella sola hero di Le nostre proposte mantenere .proposal-hero-media con proporzioni 16:9 desktop, 16:10 smartphone; otto foto dell'archivio v0.5.15, due per categoria, in ordine Colazione, Pranzo, Cocktails, Dolci e Dessert.
- Le foto riempiono la cornice senza deformazioni (object-fit:cover), con posizione verticale calibrata per singolo soggetto. Nessuna modifica alle risorse.
- js/proposal-carousel.js: cambio automatico ogni 5 secondi, dissolvenza, pausa/riproduzione, frecce, contatore, tastiera e gesto orizzontale su touch. Lo scroll verticale è nativo. Rispettare prefers-reduced-motion; sospendere rotazione con mouse sopra, fuori vista o scheda nascosta. Navigazione manuale ferma la rotazione finché non viene riattivata.
- Senza JS rimane la prima fotografia; le foto non caricate vengono escluse. Verificare su desktop e smartphone: layout stabile, ritagli e navigazione.

## Revisione 0.5.17 – Carosello con immagini integrali
- Sostituire object-fit:cover con object-fit:contain e object-position:center per le sole otto foto del carosello. Conservare il rettangolo 16:9 desktop, 16:10 smartphone; le fasce residue usano --burgundy, identico alla page-hero.
- Rimuovere frecce e contatore visibile sia da HTML sia da CSS e JavaScript; mantenere controllo di pausa/riproduzione, tastiera, gesto touch e annuncio accessibile delle foto selezionate manualmente.
- Non modificare foto, gallerie di categoria o layout delle altre sezioni.

## Revisione 0.5.18 – Cornice fotografica adattiva
- La media-frame va applicata alle singole immagini della hero delle proposte anziché al div .proposal-hero-media. Centrare ogni immagine con dimensioni automatiche e limiti di larghezza/altezza pari all'area disponibile meno i bordi (content-box).
- Le immagini mantengono le proprie proporzioni; cornice aderente al perimetro in tutti i formati. L'area stabile mantiene le proporzioni 16:9/16:10, il bordeaux e la posizione del controllo di pausa, senza spostare i contenuti sottostanti. JavaScript e altri elementi invariati.

## Revisione 0.5.19 – Fusione fotografica con lo sfondo
- Per il solo carosello delle proposte rimuovere media-frame dalle slide. Centrare le foto con dimensioni automatiche e limiti 100% per mantenere l'inquadratura originale.
- Due maschere lineari orizzontale e verticale, unite con mask-composite:intersect, realizzano una sfumatura del 5% per ciascun bordo. Il centro resta opaco e lo sfondo della hero (--burgundy) emerge naturalmente. Fallback senza maschera e senza cornice.
- Conservare proporzioni dell'area 16:9 desktop e 16:10 smartphone, dissolvenza, controllo e risorse originali. Le altre cornici fotografiche restano invariate.

## Revisione 0.5.20 – Controllo carosello centrato
- Inserire soltanto le slide nel div .carousel-stage, con area stabile 16:9 desktop e 16:10 smartphone; il div .carousel-controls segue l'area fotografica nel flusso, centrato, con 44 px di altezza minima e 4 px di distanza.
- Pulsante compatto (28 px minimi, .72rem) con pseudo-elemento che amplia la superficie di tocco a 44 px. La fascia non collassa durante il caricamento (controlli inizialmente invisibili). Nessuna sovrapposizione sulle foto.
- La maschera delle immagini, controllo automatico e tutte le altre componenti rimangono invariati.

## Revisione 0.5.21 – Carosello degli ambienti in Dove siamo
- Riutilizzare in Dove siamo il markup, foglio css/proposte.css?v=0.5.20 e script js/proposal-carousel.js?v=0.5.17 del carosello delle proposte (le regole relative alle categorie restano inapplicate). Evitare duplicazione di CSS e JS; un solo carosello per pagina.
- Sequenza: ingresso-panoramica.jpg, dehors-panoramica.jpg, panoramica-interno.jpg, bancone-panoramica.jpg, vetrina-bancone.png. L'ingresso è la prima immagine, anche senza JS. Foto centrate e complete, sfumatura 5%, area stabile responsive e pulsante sotto al centro.
- Conservare indirizzo, indicazioni, mappa su richiesta, contatti, footer e navigazione.

## Revisione 0.5.22 – Opzioni di contatto e-mail
- Nella sezione contatti di Dove siamo mantenere i tre pulsanti originali; E-mail apre un pannello in linea, fondo avorio e bordo oro antico, con due collegamenti e un campo di sola lettura selezionabile. Su smartphone le opzioni sono impilate.
- Gmail si apre su richiesta in una nuova scheda e può richiedere autenticazione. Il collegamento mailto resta disponibile anche senza JS. Non inviare messaggi automaticamente.
- Gestire aria-expanded, hidden, Escape e messaggi accessibili; mostrare conferma di copia solo dopo esito positivo. In caso di blocco della copia, consentire selezione manuale.

## Revisione 0.5.23 – Semplificazione dei contatti
- Supera la revisione 0.5.22: mantenere soltanto Chiamaci e WhatsApp nella sezione contatti di Dove siamo. Griglia a due colonne centrata, larghezza massima 24rem; su display fino a 23rem, impilare i pulsanti.
- Conservare l’indirizzo e-mail come testo selezionabile, senza mailto, nel componente footer e in tutte le copie statiche, con identica spaziatura. Aggiornare i riferimenti al CSS comune.
- Rimuovere la logica e lo stile del pannello e-mail; lasciare invariata la gestione della mappa.
