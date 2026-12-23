# Changelog

## 0.5.23 – Semplificazione dei contatti
- Rimossi pulsante E-mail, pannello di scelta e relativa logica dalla pagina Dove siamo. Restano Chiamaci e WhatsApp, centrati, di uguale larghezza, impilati sui display più stretti.
- Indirizzo e-mail conservato come testo selezionabile nel footer condiviso e nelle quattro copie statiche. Nessuna apertura automatica di applicazioni di posta.
- Caroselli, mappa, navigazione e altri contenuti invariati.

## 0.5.22 – Opzioni di contatto e-mail
- In Dove siamo il pulsante E-mail apre un pannello con applicazione di posta, Gmail e copia dell’indirizzo; il collegamento mailto rimane come fallback senza JavaScript.
- Copia con Clipboard API e fallback alla selezione manuale se il browser blocca la copia. Pannello responsive, chiudibile dal pulsante o da Escape.
- Carosello, mappa, footer e altre pagine invariati.

## 0.5.21 – Carosello degli ambienti in Dove siamo
- Sostituita la fotografia fissa con cinque immagini del locale: ingresso, dehors, sala, bancone e vetrina, già presenti nell'archivio. L'ingresso resta la prima foto.
- Riutilizzati lo stile del carosello delle proposte (css/proposte.css v0.5.20) e lo script esistente (js/proposal-carousel.js v0.5.17): foto intere, bordi sfumati, dissolvenza, rotazione ogni 5 secondi, pulsante compatto sotto al centro, gesto touch e tastiera.
- Mappa, indicazioni, contatti, navigazione e altre pagine invariati; nessun nuovo asset.

## 0.5.20 – Controllo carosello centrato e compatto
- Spostato il pulsante Ferma/Riproduci sotto le fotografie, centrato e senza sovrapposizioni. Altezza visiva minima 28 px, area interattiva estesa a 44 px.
- L'area fotografica conserva proporzioni e fusione della v0.5.19; una fascia di controllo stabile evita variazioni durante la rotazione. JavaScript, immagini e resto del sito invariati.

## 0.5.19 – Fusione delle fotografie con lo sfondo
- Rimossa la cornice dorata del solo carosello delle proposte. Sfumatura CSS rettangolare lungo i quattro bordi (5% per lato) per fondere le immagini nel bordeaux circostante; centro nitido, senza ritagli geometrici.
- Fotografie originali, proporzioni, area stabile, dissolvenza, controllo di pausa, gallerie sottostanti e resto del sito invariati. In assenza di supporto alle maschere CSS rimangono foto senza cornice.

## 0.5.18 – Cornice fotografica adattiva del carosello
- Cornice dorata trasferita dal contenitore alle singole fotografie visualizzate integralmente al centro, senza bande vuote all'interno del bordo e senza deformazioni.
- Mantenuta l'area stabile 16:9 desktop e 16:10 smartphone per evitare salti di layout durante la dissolvenza. Il pulsante di pausa resta fisso nel suo angolo.
- Invariate fotografie, rotazione, JavaScript, gallerie sottostanti e resto del sito.

## 0.5.17 – Carosello con immagini integrali
- Eliminate le frecce di navigazione e il contatore visibile. Rimane il solo controllo Ferma/Riproduci carosello, con gesti touch e tastiera disponibili.
- Tutte le fotografie sono centrate e mostrate interamente mediante object-fit:contain, senza ritagli né deformazioni. Lo spazio residuo riprende il bordeaux della sezione.
- Cornice, dimensioni, intervallo di rotazione, dissolvenza, otto fotografie, gallerie sottostanti e resto del sito invariati.

## 0.5.16 – Carosello fotografico delle proposte
- Sostituita la foto fissa della hero con otto fotografie rappresentative (due per ciascuna delle quattro categorie), già caricate nell'archivio v0.5.15.
- Dissolvenza, rotazione ogni 5 secondi, pausa/riproduzione, frecce, contatore e gesto orizzontale su touch. Mantenute le dimensioni originali, cornice dorata e layout responsive.
- Home, altre pagine, gallerie sottostanti, link e risorse fotografiche invariati.

## 0.5.15 – Ampliamento archivio fotografico
- Aggiunte 40 nuove fotografie ottimizzate WebP nelle cinque cartelle tematiche esistenti, senza sovrascrivere risorse. Escluse 20 fotografie già presenti, incluse varianti di ritaglio.
- Inventario in docs/RISORSE_FOTOGRAFICHE_v0.5.15.md. HTML, CSS, JavaScript, immagini esistenti e navigazione invariati.

## 0.5.14 – Maggiore evidenza del nome della pagina
- Prima riga delle tre etichette interne ingrandita in modo responsive (15,2–17,6 px con radice a 16 px); seconda riga invariata (.76rem). Mantenuto il ritorno a capo della v0.5.13.
- Stile centralizzato in pages.css, con aggiornamento del parametro di cache nelle tre pagine. Home, colori, navigazione e risorse invariati.

## 0.5.13 – Etichette interne su due righe
- Nelle tre pagine interne, etichetta della pagina sulla prima riga e Mon Rêve Cafè - Palermo sulla seconda mediante ritorno a capo HTML; rimossi i separatori fra le due righe.
- Home, CSS, colori, navigazione e risorse invariati.

## 0.5.12 – Etichette identificative delle quattro pagine
- Aggiornate le etichette introduttive con il nome Mon Rêve Cafè e Palermo secondo le diciture richieste.
- Titoli principali, grafica, collegamenti e comportamento invariati. Il pacchetto include anche il CSS della v0.5.11 per applicare il controllo GIF compatto se non ancora caricato.

## 0.5.11 – Controllo animazione compatto su smartphone
- Ridotte soltanto le dimensioni visive del pulsante della GIF sotto 48rem: 32px di altezza minima, carattere .72rem e spaziatura interna ridotta. Pseudo-elemento per estendere l’area di tocco a 44px.
- Desktop, pulsante del video, colori, animazione e navigazione invariati.

## 0.5.10 – Uniformità cromatica della Home
- Banner animato e hero iniziale condividono il fondo #391E25 tramite la variabile locale --home-intro-bg; eliminato lo stacco di colore fra le due sezioni.
- Restano invariati il bordeaux generale, le altre sezioni, le risorse multimediali, la navigazione e le pagine interne.

## 0.5.9 – Rettifica colore laterale dell'intestazione
- Sostituito #381D24 con #391E25 nel solo banner della Home su indicazione dell'utente. Tutto il resto invariato.

## 0.5.8 – Colore laterale dell'intestazione
- Impostato #381D24 come fondo del solo banner animato della Home, su indicazione dell'utente.
- Mantenuti fusione CSS e contrasto della v0.5.7; bordeaux generale, GIF, dimensioni, animazione e navigazione invariati.

## 0.5.7 – Uniformità del fondo dell'intestazione
- Banner sul bordeaux comune; fusione CSS lighten e contrasto 1.09, calibrato sui colori del fondo originale per eliminare i raccordi visibili.
- GIF e fotogramma statico intatti. Nessun cambiamento a dimensioni, animazioni, controlli, hero o navigazione. Collaudo visivo dopo pubblicazione.

## 0.5.6 – Intestazione animata della Home
- Recuperata la GIF originale Benvenuti al Mon Rêve (1036×518), inserita sopra la hero senza modificare il video esistente, i contenuti o la navigazione.
- Banner centrato e responsive: ritaglio CSS limitato ai margini vuoti; fotogramma finale statico per moto ridotto o animazione fermata. Controllo dedicato per fermare e riprodurre.
- Nessun cambiamento ai collegamenti della v0.5.5. Verificare la resa visiva e il comportamento su desktop e smartphone dopo il deployment.

## 0.5.5 – Ritorno sperimentale alla scheda Home
- Dai quattro riquadri Home incorporati in Google Sites, un clic ordinario apre la categoria GitHub con il parametro contestuale ?from=sites prima dell’anchor.
- Nella pagina autonoma delle proposte con quel parametro, Home e logo tentano di chiudere soltanto la scheda delle proposte. Se rimane aperta, dopo 150 ms naviga verso la Home ufficiale nella stessa scheda.
- L’accesso diretto ordinario, i clic modificati, gli altri link e le categorie mantengono il comportamento della v0.5.4. Nessuna modifica al sandbox, accesso all’opener, cookie o storage.
- La chiusura è sperimentale e dipende dal browser. La scheda originale non viene controllata né modificata: deve essere ancora aperta e sulla Home affinché il ritorno sia quello atteso. Verificare su desktop e smartphone; la v0.5.4 rimane il riferimento stabile.

## 0.5.4 – Navigazione verso il sito ufficiale
- Pacchetto cumulativo con v0.5.3, installabile dalla v0.5.2 o v0.5.3.
- Google Sites è il sito ufficiale: logo, Home, Chi siamo, Le nostre proposte e Dove siamo nella barra autonoma puntano ai rispettivi percorsi Google Sites nella stessa scheda.
- Anche i collegamenti interpagina generali nel contenuto puntano a Google Sites; in iframe si aprono in nuova scheda per rispettarne il sandbox.
- Solo le quattro schede fotografiche della Home conservano i link diretti agli anchor GitHub. Indice delle categorie, link locali ed esterni invariati. Nessun parametro di provenienza, cookie o storage.
- Nessuna modifica grafica rispetto alla v0.5.3. Verificare la navigazione reale dopo il deployment.

## 0.5.3 – Navigazione autonoma centralizzata
- Header HTML comune generato in js/navigation.js solo in modalità autonoma, logo originale e quattro voci con pagina corrente in oro; menu mobile espandibile, supporto tastiera ed Escape.
- Header sticky con altezza riservata; indice delle proposte sticky sotto il nuovo header, offset di scorrimento adeguato anche agli anchor diretti. In iframe o con ?embed=1 resta solo la barra nativa Google Sites.
- Home autonoma senza logo duplicato; CSS comune e URL delle risorse relativi alla radice del progetto, per consentire future migrazioni. Nessuna modifica alle destinazioni v0.5.2 o agli asset.
- Verificare su desktop e smartphone il menu, il passaggio fra le pagine, i link diretti alle categorie e l’assenza di doppia barra su Google Sites.

## 0.5.2 – Consolidamento della navigazione interna
- Centralizzate in js/navigation.js le destinazioni Google Sites: home, chi-siamo, le-nostre-proposte, dove-siamo. Collegamenti interpagina generali incorporati aperti in nuova scheda Google Sites; in modalità autonoma restano relativi e nella stessa scheda.
- Le quattro schede fotografiche Home mantengono gli anchor GitHub diretti, anche in iframe (nuova scheda), in attesa di una soluzione compatibile con Google Sites per il passaggio della categoria.
- Verificato sull’iframe del sito pubblicato: sandbox senza allow-top-navigation o allow-top-navigation-by-user-activation; non tentare di navigare il documento padre. Link locali, mappa, contatti, social e informative invariati.
- Richiede pubblicazione dei percorsi personalizzati definitivi su Google Sites e collaudo dopo il deployment GitHub Pages. Nessuna modifica a grafica, risorse, footer o contenuti.

## 0.5.1 – Evidenziazione della categoria corrente
- Indice delle proposte: pulsante oro per la sezione corrente, sincronizzato con lo scorrimento manuale, i link interni e l’accesso diretto con anchor.
- Logica riutilizzabile in js/section-nav.js con aria-current="location"; nessuna riscrittura dell’URL o modifica al normale comportamento dei link.
- Colori, cornici, contenuti, footer e altre pagine invariati.

## 0.5.0 – Le nostre proposte
- Nuova pagina unica con titolo Un sogno di sapori, quattro categorie, indice interno fisso durante lo scorrimento e gallerie fotografiche responsive.
- Foto originale Menù/Menù1.png utilizzata in apertura; ritaglio solo CSS. Gallerie con risorse già presenti, senza listino o prezzi non confermati.
- Riutilizzati cornici della v0.4.8, CSS condiviso, footer e interazioni comuni.
- Le quattro schede della Home di test collegano direttamente gli anchor della nuova pagina; aggiornato il pulsante di Chi siamo. Link in nuova scheda anche da iframe, in attesa dell’integrazione Google Sites.
- Le pagine e il sottomenu nativi di Google Sites restano invariati fino al collaudo; non cancellare le pagine precedenti.

## 0.4.8 – Spessore contestuale delle cornici fotografiche
- Aumentata a 2px la cornice oro antico sulle sezioni chiare, mantenendo 1px sulle hero bordeaux.
- Spessore e colore ereditari centralizzati in common.css; angoli retti e assenza di ombra permanente invariati.
- Pacchetto cumulativo con v0.4.7, installabile anche dalla v0.4.6.

## 0.4.7 – Contrasto delle cornici fotografiche
- Cornice oro antico opaca (#98712e) nelle sezioni chiare; mantenuto l’oro attenuato della v0.4.6 nelle sezioni hero bordeaux.
- Colori centralizzati in common.css mediante variabili CSS ereditarie; spessore di 1px, angoli retti e tutte le applicazioni precedenti invariati.
- Aggiornati i riferimenti al CSS comune; resa visiva da collaudare dopo la pubblicazione.

## 0.4.6 – Centralizzazione delle cornici fotografiche
- Introdotta la classe comune media-frame con bordo oro attenuato da 1px, angoli retti e senza ombra permanente.
- Applicata a video, fotografie editoriali, immagini social e schede fotografiche delle tre pagine; esclusi loghi, icone, mappa e pulsanti non fotografici.
- Sostituiti i bordi locali delle schede menù, della galleria e del video con la cornice comune per evitare doppi bordi. Proporzioni, ritagli e animazioni conservati.
- Aggiornati i riferimenti CSS; resa grafica da verificare dopo la pubblicazione.

## 0.4.5 – Centralizzazione della linea di separazione della navigazione
- Aggiunta in common.css una linea dorata di 1px fissa in alto, a larghezza intera, su tutte le pagine che caricano il CSS comune.
- Elemento esclusivamente decorativo, senza JavaScript, senza intercettare i clic e nascosto in stampa; visibile anche in modalità autonoma.
- Aggiornati i riferimenti al CSS comune in tutte le pagine. Nessuna modifica alla barra nativa di Google Sites, ai contenuti o al footer. Da collaudare lo scorrimento nell’incorporamento reale.

## 0.4.4 – Compattazione fascia informative del footer
- Ridotti i margini verticali della fascia finale a .25rem per lato, mantenendo i link con altezza minima 44px.
- Inserito trattino dorato decorativo tra Privacy Policy e Cookie Policy nel componente comune e nei fallback statici.
- Conservati i separatori strutturali, i collegamenti, il focus e le animazioni; aggiornato il riferimento a common.css in tutte le pagine.

## 0.4.3 – Eliminazione sottolineature dei collegamenti
- Rimossi dal CSS comune le sottolineature dei link del footer e il bordo inferiore dei collegamenti testuali.
- Tutti i link ereditano la regola comune senza sottolineatura, anche nelle nuove pagine. Conservati effetti hover, focus visibile, divisori strutturali e destinazioni.
- Aggiornati i riferimenti common.css in tutte le pagine; nessuna modifica a contenuti, componenti, JavaScript o CSS specifici.

## 0.4.2 – Animazioni e interattività condivise
- Centralizzate in common.css le transizioni dei pulsanti, schede menù, social, collegamenti editoriali e comandi video/mappa.
- Hover su mouse con sollevamento 2px, ombra leggera, variazione cromatica e piccolo movimento icone; feedback alla pressione e rispetto della preferenza di movimento ridotto.
- I CSS specifici conservano solo i colori contestuali e la struttura grafica. Aggiornati i riferimenti con versione per tutte le pagine.
- Pacchetto cumulativo con tutte le modifiche v0.4.1, installabile anche partendo da v0.4.0. Testi, immagini, link e footer comune invariati.

## 0.4.1 – Perfezionamento grafico e funzionale di Dove siamo
- Pittogrammi oro per treno, tram e auto; cornetta e busta sui pulsanti di contatto, mantenendo l’icona WhatsApp originale.
- Tre pulsanti di pari larghezza su schermi ampi, in colonna su smartphone; nessun numero aggiunto sotto Chiamaci.
- Richiesta modalità stradale nell’iframe Google Maps (da verificare sul sito pubblicato); collegamento Ottieni indicazioni e destinazione invariati.
- Blocco Scrivici nascosto nel footer della sola pagina Dove siamo tramite CSS locale; contatti e tre social invariati.

## 0.4.0 – Nuova pagina Dove siamo
- Creata pagina responsive con Foto1.jpg originale dell’ingresso, indirizzo, indicazioni stradali, riferimenti a treno e tram, telefono, WhatsApp ed e-mail.
- Mappa Google Maps originale caricata solo su richiesta, con collegamento esterno utilizzabile anche senza JavaScript.
- Aggiornati i soli link Dove siamo di Home e Chi siamo verso pages/dove-siamo.html; footer, testi, grafica e navigazione Google Sites invariati.
- Civico 13 mantenuto come nei recapiti del sito; scheda Maps con civici differenti da confermare. Nessun orario o parcheggio non confermato inserito.
- Da collaudare mappa, link, layout e incorporamento su Google Sites dopo il deployment.

## 0.3.4 – Sostituzione fotografia del bancone
- Utilizzata la fotografia originale IlNostroImpegno.png, già presente nel sito Google Sites, su indicazione dell’utente.
- Fascia panoramica allineata ai margini dei due blocchi editoriali; ritaglio esclusivamente CSS, concentrato sui prodotti della vetrina.
- Testi, date, collegamenti, Home e footer invariati.

## 0.3.3 – Perfezionamento sezioni proposte e impegno
- Aggiunta Foto2.jpg originale del bancone sopra i due blocchi editoriali, centrata e senza ritaglio.
- Linee divisorie dorate sopra le intestazioni, in continuità con la storia del locale; pulsante dorato Scopri il menù al posto del collegamento testuale.
- Testi, date, destinazione del collegamento, Home e footer invariati. Collaudo grafico dopo il deployment.

## 0.3.2 – Recupero dei contenuti originali di Chi siamo
- Introduzione concordata con l’utente; recuperate storia (2015 e 2017), descrizione degli ambienti, missione, proposte e impegno dal sito Google Sites originale del 22/12/2026.
- Nuova sezione storia e due blocchi editoriali per proposte e impegno; mantenute fotografie e griglia della 0.3.1.
- Home, footer, risorse e destinazioni dei collegamenti invariati; collaudo grafico da effettuare.

## 0.3.1 – Fotografie del locale e allineamento galleria
- Utilizzata Foto4.jpg dalla cartella originale Foto per gif locale come immagine introduttiva, rispettandone le proporzioni.
- Utilizzata Foto3.jpg per il dehors; conservate le fotografie di saletta e libreria.
- Tutte le immagini della galleria occupano riquadri quadrati uniformi con ritaglio proporzionale; didascalie allineate nella griglia.
- Home, footer, collegamenti e testi invariati.

## 0.3.0 – Avvio pagine interne: Chi siamo
- Home 0.2.13 consolidata come riferimento grafico; nessuna modifica al suo HTML, CSS, JS o asset.
- Aggiunta pages/chi-siamo.html con testi proposti, foto originali già presenti nel progetto, footer condiviso completo e CSS dedicato riutilizzabile.
- Collaudo dei testi con la pagina Google Sites originale e verifica visiva della nuova pagina ancora da effettuare.
- Collegamenti e navigazione Google Sites esistenti invariati.

## 0.2.13 – Centratura marchio nel footer mobile e tablet
- Sotto 64rem il blocco del marchio dispone il logo sopra il nome e centra tutti i testi.
- Conservati i layout delle griglie, i contatti, WhatsApp, le informative e la disposizione desktop.

## 0.2.12 – Icona mappamondo
- Sostituita la freccia del pulsante Dove siamo con un mappamondo monocromatico CSS, senza modificare il collegamento.
- Incluse le modifiche della 0.2.11.

## 0.2.11 – Eliminazione duplicazione WhatsApp
- Rimosso il pulsante WhatsApp dalla sezione «Vieni a trovarci»: resta «Dove siamo».
- Mantenuto il collegamento WhatsApp sotto «Scrivici» nel footer comune, invariato.

## 0.2.10 – Separazione social e WhatsApp nel footer
- Nelle sottopagine: «Seguici» sopra Facebook, Instagram e TikTok; «Scrivici» sotto il blocco social e sopra WhatsApp.
- Nella Home resta soltanto il blocco «Scrivici».
- Tre icone promozionali affiancate e centrate, con nomi e ritorno a capo sui formati stretti.

## 0.2.9 – Etichette footer contestuale
- Nelle sottopagine il titolo del blocco social diventa «Seguici e contattaci»; nella Home rimane «Scrivici».
- Invariati icone, stili, collegamenti e logica contestuale della 0.2.8.

## 0.2.8 – Footer contestuale e uniformità social
- Footer comune: nella Home solamente WhatsApp (Scrivici), nelle altre pagine tutti i quattro canali (Seguici).
- Marker HTML data-page="home" e regole CSS condivise, validi anche con fallback statico.
- Un unico stile per le icone social nella Home e nel footer; WhatsApp utilizza ovunque l’immagine originale. Rimosse le frecce dai soli collegamenti social e WhatsApp.
- Recapiti, informative, video, immagini e collegamenti invariati.

## 0.2.7 – Icone social nel footer
- Sostituite le frecce dei social nel footer con pittogrammi colorati e nomi dei canali; utilizzata l’immagine WhatsApp originale del progetto.
- Incluse tutte le modifiche della 0.2.6; nessuna modifica alle altre sezioni.

## 0.2.6 – Allineamento footer e informative
- Recapiti centrati nella colonna Contatti, con dati fiscali e copyright sotto l’e-mail.
- Divisore a tutta larghezza e informative centrate sotto la linea.
- Aggiornati il componente condiviso e il fallback statico; nessun cambiamento alle altre sezioni.

## 0.2.5 – Footer comune
- Componente HTML centralizzato in components/footer.html, caricato da common.js con percorsi indipendenti dalla sottopagina.
- Footer compatto e responsive, con logo originale, recapiti, dati fiscali e social del vecchio sito.
- Ripristinati i collegamenti Iubenda Privacy Policy e Cookie Policy forniti dal titolare del progetto.
- Copia statica di sicurezza per il caso di caricamento non riuscito o JavaScript disattivato.
- Nessuna modifica alla grafica della Home v0.2.4 o alle impostazioni Google Sites.

## 0.2.4 – Controllo video sovrapposto
- Pulsante riproduzione/pausa sovrapposto in alto a destra, senza fascia aggiuntiva e distante dal logo in basso a destra.
- Conservate le modalità autonoma e incorporata della 0.2.3 e tutte le altre impostazioni.
- Da ricollaudare in anteprima su desktop e mobile.

## 0.2.3 – Ottimizzazione integrazione Google Sites
- Logo introduttivo nascosto automaticamente in iframe; mantenuto nella homepage autonoma. Modalità incorporata attivabile anche con ?embed=1.
- Spazi verticali più compatti nell’introduzione incorporata su smartphone.
- Comando riproduci/pausa sotto il filmato, senza sovrapposizioni al logo o all’immagine; video invariato.
- Nessuna modifica alle fotografie, alle destinazioni dei link o alle altre pagine.
- Da verificare in anteprima Google Sites: responsive, controlli video, navigazione e footer nativo.

## 0.2.2 – Correzione fotografia Pranzo
- Utilizzata la fotografia originale Pranzo/Pranzo3.png, ottimizzata WebP senza deformazione.
- Eliminato l’ingrandimento specifico della foto Pranzo; tutte le schede utilizzano un contenitore a proporzioni fisse e object-fit: cover.
- Nessuna modifica alle griglie responsive, al video o alla navigazione.

## 0.2.1 – Perfezionamento grafico e responsive
- Hero più compatta e video intero in rapporto 16:9.
- Due colonne del menù anche sul tablet verticale.
- Uniformazione delle immagini e contenimento della cornice della foto pranzo.
- Pittogrammi social e contatti, animazione leggera delle intestazioni.
- Nessuna modifica alle risorse multimediali o ai collegamenti esistenti.
- Ricollaudo visivo da effettuare dopo la pubblicazione.

## 0.2.0 – Home sperimentale
- Nuovo layout mobile-first, basato sul logo bordeaux e oro.
- Video originale ottimizzato, con fallback e controllo pausa.
- Quattro categorie del menù, racconto del locale, social e sezione contatti.
- Fogli CSS centralizzati e regole responsive documentate.
- Test tecnico originale mantenuto in pages/test-tecnico.html.
- Nessuna modifica al sito Google Sites in produzione.

## 0.1.0
- Struttura iniziale del progetto.
- Pagina tecnica per verifica HTML, CSS e JavaScript.
- Nessuna modifica al sito Google Sites in produzione.
