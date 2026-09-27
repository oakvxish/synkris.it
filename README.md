# Synkris — coming soon

Sito di presentazione del progetto Synkris: un assistente WhatsApp pensato per gli appuntamenti dei saloni, con Google Calendar e un pannello di supervisione.

Il bot sarà pubblicato gratuitamente. Il suo utilizzo richiederà autorizzazione preventiva; modalità di richiesta, istruzioni e condizioni saranno comunicate al rilascio. Questo repository contiene esclusivamente il sito vetrina, non il codice del bot.

## Contenuti

- Presentazione del progetto e stato «coming soon».
- Tre scenari interattivi con dati dimostrativi: prenotazione, spostamento e supervisione.
- Informazioni sul futuro rilascio gratuito e sulle autorizzazioni.
- Avviso di riserva dei diritti.

Le anteprime non eseguono il bot e non accedono a WhatsApp o Google Calendar. Non sono presenti modulo contatti, tracker, font remoti o chiamate a servizi esterni. Nessun prezzo, download o data di rilascio viene proposto.

## Struttura

| File         | Funzione                                                       |
| ------------ | -------------------------------------------------------------- |
| `index.html` | Pagina e contenuti                                             |
| `styles.css` | Layout responsive e stile                                      |
| `app.js`     | Scenari dimostrativi accessibili da tastiera e anno nel footer |
| `logo.svg`   | Simbolo e favicon                                              |

## Anteprima e pubblicazione

Per i manutentori autorizzati, dalla cartella del repository:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Aprire `http://localhost:8000`. Su Windows è possibile usare `py -3` al posto di `python3`.

Il sito è statico e non richiede build né installazione di dipendenze. I quattro file del sito possono essere serviti direttamente da un hosting statico. I percorsi relativi funzionano anche sotto una sottocartella, come quella dei project site di GitHub Pages.

Per verificare la sintassi JavaScript:

```sh
node --check app.js
```

Gli scenari supportano frecce sinistra/destra, Home ed End. Senza JavaScript, la presentazione e il primo scenario rimangono leggibili; i pulsanti interattivi non vengono mostrati. Il sito rispetta la preferenza di movimento ridotto.

## Diritti

**Tutti i diritti riservati. Non è concessa una licenza open source.**

La disponibilità gratuita del bot non autorizza automaticamente il suo utilizzo o il riuso, la modifica, la redistribuzione e la vendita dei materiali originali. È necessaria l'autorizzazione scritta dei rispettivi titolari, salvo gli usi consentiti dalla legge, dai termini di GitHub e dalle licenze di terzi eventualmente applicabili. La normale consultazione del sito è consentita; restano salvi i diritti di visualizzazione e fork previsti da GitHub.

Ogni utilizzo non autorizzato che violi i diritti dei titolari sarà perseguito nelle sedi competenti e, ove ne ricorrano i presupposti di legge, denunciato alle autorità competenti.

Synkris è un progetto indipendente, non affiliato a WhatsApp o Google. I marchi di terzi appartengono ai rispettivi titolari.
