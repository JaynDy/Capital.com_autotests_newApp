# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> markets page | tradingInstrument | longPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody tr').nth(2).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>I CFD sono strumenti complessi e presentano un ri…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>I CFD sono strumenti complessi e presentano un ri…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>I CFD sono strumenti complessi e presentano un ri…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: I CFD sono strumenti complessi e presentano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Il 74-89 % dei conti degli investitori al dettaglio subisce perdite monetarie in seguito a negoziazione in CFD
          - text: .
        - text: Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - link "Informativa sui rischi." [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /it-it
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Trading e investimenti" [ref=e22]:
            - button "Trading e investimenti" [ref=e23]:
              - generic [ref=e24]: Trading e investimenti
          - button "Mercati" [ref=e25]:
            - button "Mercati" [ref=e26]:
              - generic [ref=e27]: Mercati
          - link "Costi" [ref=e30] [cursor=pointer]:
            - /url: /it-it/ways-to-trade/fees-and-charges/stocks
          - button "Chi siamo" [ref=e31]:
            - button "Chi siamo" [ref=e32]:
              - generic [ref=e33]: Chi siamo
        - button "it" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: it
      - generic [ref=e38]:
        - button "Accedi" [ref=e39] [cursor=pointer]: Accedi
        - button "Apri un conto" [ref=e40] [cursor=pointer]: Apri un conto
  - generic [ref=e41]:
    - paragraph [ref=e44]:
      - generic [ref=e45]:
        - link "Inizia" [ref=e46] [cursor=pointer]:
          - /url: /it-it
        - text: •
      - generic [ref=e47]:
        - link "Mercati" [ref=e48] [cursor=pointer]:
          - /url: /it-it/markets
        - text: •
      - generic [ref=e49]:
        - link "Materie prime" [ref=e50] [cursor=pointer]:
          - /url: /it-it/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Negozia Gold Spot CFD" [level=1] [ref=e58]
          - button "Aggiungi a Preferiti" [ref=e59] [cursor=pointer]: Aggiungi a Preferiti
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "3598.80"
                - generic [ref=e65]: "-1.04%"
              - link [ref=e66] [cursor=pointer]:
                - /url: ""
            - generic [ref=e67]:
              - generic [ref=e68]:
                - generic [ref=e69]:
                  - button "1m" [ref=e70]
                  - button "5m" [ref=e71] [cursor=pointer]
                  - button "15m" [ref=e72] [cursor=pointer]
                  - button "30m" [ref=e73] [cursor=pointer]
                  - button "1h" [ref=e74] [cursor=pointer]
                  - button "4h" [ref=e75] [cursor=pointer]
                  - button "1G" [ref=e76] [cursor=pointer]
                  - button "1s" [ref=e77] [cursor=pointer]
                - img "Gold" [ref=e79]
              - button "Visualizza il grafico dettagliato" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Vendi 3598.80" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Vendi
                  - generic [ref=e84]: "3598.80"
                - link "Acquista 3599.30" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Acquista
                  - generic [ref=e86]: "3599.30"
                - generic [ref=e87]: "0.50"
              - generic [ref=e88]:
                - generic [ref=e89]: "Basso: 3591.19"
                - generic [ref=e90]: "Alto: 3660.08"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Seller:"
                  - generic [ref=e96]: 28.81%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Buyer:"
                  - generic [ref=e99]: 71.19%
            - generic [ref=e100]:
              - button "Orari di contrattazione dei mercati (UTC)" [ref=e103]:
                - generic [ref=e105] [cursor=pointer]:
                  - paragraph [ref=e106]: Orari di contrattazione dei mercati (UTC)
                  - strong [ref=e107]: Apri ora
              - strong [ref=e109]: Le performance passate non costituiscono un indicatore affidabile dell’andamento futuro. I prezzi delle azioni sono indicativi e possono differire dai prezzi di mercato live.
          - generic [ref=e110]:
            - generic [ref=e112]:
              - button "Riepilogo" [ref=e113]: Riepilogo
              - button "Dati Storici" [ref=e114] [cursor=pointer]: Dati Storici
            - generic [ref=e118]:
              - strong [ref=e119]: Condizioni di Trading
              - table [ref=e120]:
                - rowgroup [ref=e121]:
                  - 'row "Tipologia Questo strumento finanziario è disponibile per il trading di CFD e knock-out. Scopri di più su: CFD Knock-out CFD Knock-out" [ref=e122]':
                    - 'cell "Tipologia Questo strumento finanziario è disponibile per il trading di CFD e knock-out. Scopri di più su: CFD Knock-out CFD Knock-out" [ref=e123]':
                      - generic [ref=e124]:
                        - generic [ref=e125] [cursor=pointer]:
                          - generic [ref=e127]: Tipologia
                          - generic [ref=e130]:
                            - generic [ref=e131]: Questo strumento finanziario è disponibile per il trading di CFD e knock-out.
                            - generic [ref=e132]:
                              - generic [ref=e133]: "Scopri di più su:"
                              - link "CFD" [ref=e134]:
                                - /url: /it-it/ways-to-trade/cfd-trading
                                - generic [ref=e135]: CFD
                              - link "Knock-out" [ref=e136]:
                                - /url: /it-it/ways-to-trade/knock-outs
                                - generic [ref=e137]: Knock-out
                        - generic [ref=e139]:
                          - button "CFD" [ref=e140]: CFD
                          - button "Knock-out" [ref=e141] [cursor=pointer]: Knock-out
                  - row "Spread 0.5" [ref=e142]:
                    - cell "Spread" [ref=e143]
                    - cell "0.5" [ref=e144]
                  - row "Adeguamento degli interessi overnight per posizioni long Adeguamento degli interessi overnight per posizioni long Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione -0.01613 % (-$3.23) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma -0.01613%" [ref=e145]:
                    - cell "Adeguamento degli interessi overnight per posizioni long Adeguamento degli interessi overnight per posizioni long Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione -0.01613 % (-$3.23) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma" [ref=e146]:
                      - generic [ref=e147] [cursor=pointer]:
                        - generic [ref=e149]: Adeguamento degli interessi overnight per posizioni long
                        - generic [ref=e151]:
                          - strong [ref=e152]: Adeguamento degli interessi overnight per posizioni long
                          - table [ref=e154]
                          - separator [ref=e155]
                          - generic [ref=e156]:
                            - table [ref=e157]:
                              - rowgroup [ref=e158]:
                                - row "Margine. Il tuo investimento $1,000.00" [ref=e159]:
                                  - cell "Margine. Il tuo investimento" [ref=e160]:
                                    - generic [ref=e161]: Margine. Il tuo investimento
                                  - cell "$1,000.00" [ref=e163]
                                - row "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione -0.01613 % (-$3.23)" [ref=e164]:
                                  - cell "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Adeguamento finanziamento overnight
                                      - generic [ref=e168]: Oneri per l'intero valore della posizione
                                  - cell "-0.01613 % (-$3.23)" [ref=e169]:
                                    - generic [ref=e170]: "-0.01613 %"
                                    - generic [ref=e171]: (-$3.23)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Dimensione dell'operazione a leva ~$20,000.00
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Denaro da leva ~$19,000.00
                          - separator [ref=e176]
                          - link "Vai alla piattaforma" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Vai alla piattaforma
                    - cell "-0.01613%" [ref=e180]:
                      - generic [ref=e181]: "-0.01613%"
                  - row "Adeguamento degli interessi overnight per posizioni short Adeguamento degli interessi overnight per posizioni short Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione 0.00791 % ($1.58) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma 0.00791%" [ref=e182]:
                    - cell "Adeguamento degli interessi overnight per posizioni short Adeguamento degli interessi overnight per posizioni short Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione 0.00791 % ($1.58) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma" [ref=e183]:
                      - generic [ref=e184] [cursor=pointer]:
                        - generic [ref=e186]: Adeguamento degli interessi overnight per posizioni short
                        - generic [ref=e188]:
                          - strong [ref=e189]: Adeguamento degli interessi overnight per posizioni short
                          - table [ref=e191]
                          - separator [ref=e192]
                          - generic [ref=e193]:
                            - table [ref=e194]:
                              - rowgroup [ref=e195]:
                                - row "Margine. Il tuo investimento $1,000.00" [ref=e196]:
                                  - cell "Margine. Il tuo investimento" [ref=e197]:
                                    - generic [ref=e198]: Margine. Il tuo investimento
                                  - cell "$1,000.00" [ref=e200]
                                - row "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione 0.00791 % ($1.58)" [ref=e201]:
                                  - cell "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Adeguamento finanziamento overnight
                                      - generic [ref=e205]: Oneri per l'intero valore della posizione
                                  - cell "0.00791 % ($1.58)" [ref=e206]:
                                    - generic [ref=e207]: 0.00791 %
                                    - generic [ref=e208]: ($1.58)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Dimensione dell'operazione a leva ~$20,000.00
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Denaro da leva ~$19,000.00
                          - separator [ref=e213]
                          - link "Vai alla piattaforma" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Vai alla piattaforma
                    - cell "0.00791%" [ref=e217]:
                      - generic [ref=e218]: 0.00791%
                  - row "Ora di adeguamento degli interessi overnight 22:00 (UTC)" [ref=e219]:
                    - cell "Ora di adeguamento degli interessi overnight" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Valuta USD" [ref=e222]:
                    - cell "Valuta" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Quantità negoziata min 0.01" [ref=e225]:
                    - cell "Quantità negoziata min" [ref=e226]
                    - cell "0.01" [ref=e227]
                  - row "Margine 5.00%" [ref=e228]:
                    - cell "Margine" [ref=e229]
                    - cell "5.00%" [ref=e230]:
                      - generic [ref=e231]: 5.00%
                  - row "Borsa" [ref=e232]:
                    - cell "Borsa" [ref=e233]
                    - cell [ref=e234]
                  - row "Commissione sull'operazione1 0%" [ref=e235]:
                    - cell "Commissione sull'operazione1" [ref=e236]:
                      - text: Commissione sull'operazione
                      - superscript [ref=e237]: "1"
                    - cell "0%" [ref=e238]
                  - row "Premio stop garantito La commissione prevista per gli stop-loss garantiti (GSL) viene applicata solo se il GSL viene effettivamente attivato. Per ulteriori informazioni, visita la sezione del nostro sito dedicata a oneri e commissioni. 0.03%" [ref=e239]:
                    - cell "Premio stop garantito La commissione prevista per gli stop-loss garantiti (GSL) viene applicata solo se il GSL viene effettivamente attivato. Per ulteriori informazioni, visita la sezione del nostro sito dedicata a oneri e commissioni." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Premio stop garantito
                        - generic [ref=e246]: La commissione prevista per gli stop-loss garantiti (GSL) viene applicata solo se il GSL viene effettivamente attivato. Per ulteriori informazioni, visita la sezione del nostro sito dedicata a oneri e commissioni.
                    - cell "0.03%" [ref=e247]:
                      - generic [ref=e248]: 0.03%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: La commissione applicata per l'esecuzione delle operazioni è lo spread, ossia la differenza tra il prezzo di acquisto e quello di vendita. Vai alla sezione Oneri e commissioni del nostro sito per ulteriori informazioni
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Fare trading su Gold Spot" [level=2] [ref=e257]
            - paragraph [ref=e258]: L'oro è un metallo prezioso lucente con numerose proprietà uniche. È apprezzato per il suo colore e la sua brillantezza, è altamente malleabile, durevole e si trova solitamente in natura in una forma relativamente pura. Apprezzato ben oltre il suo utilizzo industriale, l'oro è una delle materie prime metalliche più scambiate.
            - paragraph [ref=e259]: L'oro presenta una correlazione inferiore rispetto a molte classi di attivi, il che lo rende un attivo talvolta utilizzato nell'ambito di strategie di diversificazione. Nel corso dei decenni, questo metallo ha attratto investitori internazionali desiderosi di bilanciare il proprio portafoglio e di proteggersi in diversi contesti di mercato, in particolare durante periodi di incertezza finanziaria, inflazione, deflazione o svalutazione monetaria. Rispetto ad altri metalli preziosi utilizzati per finalità di investimento, l'oro è spesso considerato un bene rifugio, sebbene il suo prezzo possa comunque scendere e questa caratteristica non garantisca una protezione dalle perdite.
            - paragraph [ref=e260]: Come la maggior parte delle materie prime, il prezzo spot dell'oro è determinato dalle leggi della domanda e dell'offerta.
            - paragraph [ref=e261]: I giacimenti d'oro sono rari e difficili da individuare, il che rende l'estrazione mineraria un'attività lunga e costosa. Cina, Australia, Russia, Stati Uniti, Canada, Indonesia, Perù e Sudafrica sono i maggiori produttori mondiali di questo metallo.
            - paragraph [ref=e262]: Tuttavia, la maggior parte dell'oro mai estratto esiste ancora in una forma accessibile, come gioielli o lingotti, e può essere rimessa sul mercato. Data l'ampia quantità di metallo conservata in superficie rispetto alla produzione annuale, il prezzo dell'oro è influenzato in particolare dalle variazioni del sentiment di mercato, così come dalla domanda, dall'offerta e da altri fattori di mercato.
            - paragraph [ref=e263]: Il mercato dell'oro è soggetto a speculazione e volatilità come qualsiasi altro mercato. La domanda di gioielleria è relativamente costante. Tuttavia, le fasi di recessione economica possono comportare riduzioni temporanee della domanda da parte di questo settore.
            - heading "Fare trading sui CFD su Gold Spot (Gold)" [level=3] [ref=e264]
            - paragraph [ref=e265]: "Gold Spot (ticker: Gold) è uno strumento del mercato delle materie prime che riflette il prezzo di una specifica materia prima o risorsa naturale. Su Capital.com può essere negoziato come contratto per differenza (CFD), che consente di speculare sulle variazioni di prezzo senza possedere l'attività sottostante fisica. Ciò significa che è possibile assumere posizioni lunghe o corte in base a come si ritiene che il mercato si muoverà.*"
            - paragraph [ref=e266]: Molti trader seguono il prezzo del Gold Spot oggi per rimanere attenti ai movimenti di breve termine nel sentiment di mercato.
            - paragraph [ref=e267]: "*I CFD sono negoziati con margine. La leva finanziaria amplifica sia i profitti che le perdite."
            - heading "Prezzo del Gold Spot oggi" [level=3] [ref=e268]
            - paragraph [ref=e269]: Lo strumento è quotato in $ e attualmente viene scambiato intorno a 4137.48.
            - heading "Panoramica del prezzo in tempo reale" [level=3] [ref=e270]
            - paragraph [ref=e271]: Di seguito è riportata una panoramica del prezzo attuale del Gold Spot e dei suoi intervalli di negoziazione recenti.
            - list [ref=e272]:
              - listitem [ref=e273]: "• Intervallo giornaliero: 4131.08 – 4169.76"
              - listitem [ref=e274]: "• Variazione giornaliera: -30.13 (-0.7236%)"
              - listitem [ref=e275]: "• Intervallo settimanale: 4103.38 – 4226.14"
              - listitem [ref=e276]: "• Intervallo mensile: 4103.38 – 4442.8"
              - listitem [ref=e277]: "• Intervallo annuale: 3886.57 – 5595.25"
            - heading "Perché fare trading sui CFD su materie prime sul prezzo del Gold Spot con Capital.com?" [level=3] [ref=e278]
            - paragraph [ref=e279]: Capital.com fornisce strumenti e funzionalità per l'analisi dei prezzi di mercato in tempo reale.
            - heading "Grafici e analisi avanzati" [level=4] [ref=e280]
            - paragraph [ref=e281]: Utilizza strumenti interattivi per analizzare in dettaglio il grafico del prezzo del Gold Spot.
            - list [ref=e282]:
              - listitem [ref=e283]: • Accedi a 100 indicatori tecnici
              - listitem [ref=e284]: • Scegli tra 12 tipi di grafico
              - listitem [ref=e285]: • Analizza con strumenti grafici interattivi e rapidi
            - heading "Un'ampia offerta di mercato" [level=4] [ref=e286]
            - paragraph [ref=e287]: "Unisciti a oltre 880,000 trader in tutto il mondo ed esplora più di:"
            - list [ref=e288]:
              - listitem [ref=e289]: • 4,500 CFD su azioni
              - listitem [ref=e290]: • 65 CFD su materie prime
              - listitem [ref=e291]: • 35 CFD su indici
              - listitem [ref=e292]: • 120 coppie forex
            - heading "Piattaforme valutate dagli utenti" [level=4] [ref=e293]
            - list [ref=e294]:
              - listitem [ref=e295]: "• Valutazione TradingView: 4.6"
              - listitem [ref=e296]: "• Valutazione App Store: 4.7"
              - listitem [ref=e297]: "• Valutazione Google Play: 4.6"
              - listitem [ref=e298]: "• Punteggio Trustpilot: 4.6"
            - heading "Cosa influenza il prezzo del Gold Spot?" [level=3] [ref=e299]
            - paragraph [ref=e300]: "Il prezzo del Gold Spot (Gold) può essere influenzato da diversi fattori di mercato, tra cui:"
            - list [ref=e301]:
              - listitem [ref=e302]: • Dinamiche di domanda e offerta
              - listitem [ref=e303]: • Condizioni economiche globali
              - listitem [ref=e304]: • Eventi geopolitici che incidono sulla produzione o sul trasporto
              - listitem [ref=e305]: • Tendenze stagionali
              - listitem [ref=e306]: • Sentiment di mercato e propensione al rischio
              - listitem [ref=e307]: • Fluttuazioni valutarie
            - paragraph [ref=e308]: Questi fattori possono interagire in modi complessi, contribuendo sia a movimenti di breve termine che a tendenze di più lungo periodo.
            - heading "Previsioni sul prezzo del Gold Spot" [level=3] [ref=e309]
            - paragraph [ref=e310]: Le previsioni sul prezzo del Gold Spot si basano generalmente su notizie recenti, aggiornamenti aziendali e fattori economici più ampi, piuttosto che su obiettivi di prezzo fissi. Alcuni trader utilizzano una combinazione di analisi tecnica e analisi fondamentale per valutare i possibili movimenti futuri del prezzo. Tuttavia, le previsioni degli analisti sono spesso imprecise e i risultati passati non costituiscono un indicatore attendibile dei risultati futuri.
            - paragraph [ref=e311]: Piuttosto che affidarsi a una singola previsione, alcuni trader monitorano analisi continue e dati in tempo reale. Le analisi e i dati di mercato possono cambiare nel tempo e non costituiscono un indicatore affidabile delle performance future.
            - heading "Come fare trading sui CFD su materie prime Gold Spot" [level=3] [ref=e312]
            - paragraph [ref=e313]: "Con i CFD, è possibile fare trading senza possedere la materia prima sottostante:"
            - list [ref=e314]:
              - listitem [ref=e315]: • Una posizione lunga (acquisto) aumenta di valore se il prezzo sale
              - listitem [ref=e316]: • Una posizione corta (vendita) aumenta di valore se il prezzo scende
            - paragraph [ref=e317]: La leva finanziaria amplifica sia i profitti potenziali che le perdite.
            - heading "Rischi del trading sui CFD su materie prime" [level=3] [ref=e318]
            - paragraph [ref=e319]: "I principali rischi includono:"
            - list [ref=e320]:
              - listitem [ref=e321]: • Elevata volatilità di mercato
              - listitem [ref=e322]: • La leva finanziaria che amplifica sia le perdite che i guadagni
              - listitem [ref=e323]: • Costi di finanziamento per il mantenimento delle posizioni overnight
              - listitem [ref=e324]: • L'assenza di proprietà della materia prima sottostante
          - generic [ref=e326]:
            - heading "Ultimi articoli sulle materie prime" [level=2] [ref=e329]
            - generic [ref=e330]:
              - link [ref=e331] [cursor=pointer]:
                - /url: /it-it/analysis/tempo-di-grafici
              - generic [ref=e333]:
                - link "Tempo di grafici" [ref=e334] [cursor=pointer]:
                  - /url: /it-it/analysis/tempo-di-grafici
                - generic [ref=e335]: Con i movimenti delle ultime settimane, più di un asset si è spinto verso livelli nuovi e interessanti
                - generic [ref=e336]: 11:32, 18 Novembre 2026
            - generic [ref=e337]:
              - link [ref=e338] [cursor=pointer]:
                - /url: /it-it/analysis/l-oro-ancora-in-una-fase-di-consolidamento-di-lungo-periodo
              - generic [ref=e340]:
                - link "L’oro è ancora in una fase di consolidamento di lungo periodo" [ref=e341] [cursor=pointer]:
                  - /url: /it-it/analysis/l-oro-ancora-in-una-fase-di-consolidamento-di-lungo-periodo
                - generic [ref=e342]: L’oro non ha ancora rotto nessun livello chiave, nonostante il buon rialzo partito dal test dei $4000.
                - generic [ref=e343]: 10:12, 10 Novembre 2026
            - generic [ref=e344]:
              - link [ref=e345] [cursor=pointer]:
                - /url: /it-it/analysis/l-oro-soffre-i-tassi-al-massimo-da-20-anni-analisi-tecnica
              - generic [ref=e347]:
                - 'link "L’Oro soffre i tassi al massimo da 20 anni: analisi tecnica" [ref=e348] [cursor=pointer]':
                  - /url: /it-it/analysis/l-oro-soffre-i-tassi-al-massimo-da-20-anni-analisi-tecnica
                - generic [ref=e349]: Sessione pesante per l'oro, gravato dal rialzo dei tassi.
                - generic [ref=e350]: 07:53, 30 Settembre 2026
            - generic [ref=e351]:
              - link [ref=e352] [cursor=pointer]:
                - /url: /it-it/analysis/mercato-espresso-28-settembre-2026
              - generic [ref=e354]:
                - link "Mercato Espresso - 28 Settembre 2026" [ref=e355] [cursor=pointer]:
                  - /url: /it-it/analysis/mercato-espresso-28-settembre-2026
                - generic [ref=e356]: La tua guida a cosa sta succedendo sui mercati finanziari questa mattina.
                - generic [ref=e357]: 07:52, 30 Settembre 2026
          - generic [ref=e359]:
            - generic [ref=e360]:
              - strong
            - generic [ref=e362]:
              - generic [ref=e363]:
                - generic [ref=e366]: Reuters News
                - link "BORSE ASIA-In calo sui timori per chip, yen ai minimi da cinque mesi" [ref=e367] [cursor=pointer]:
                  - /url: /it-it/news/borse-asia-in-calo-sui-timori-per-chip-yen-ai-minimi-da-cinque
                  - strong [ref=e368]: BORSE ASIA-In calo sui timori per chip, yen ai minimi da cinque mesi
              - generic [ref=e369]:
                - generic [ref=e370]:
                  - generic [ref=e372]: Reuters News
                  - generic [ref=e373]: 14:49 (UTC), 24 Dicembre 2026
                - link "LBMA ripristina l'accesso al portale dei dati sui metalli preziosi dopo un'indagine" [ref=e374] [cursor=pointer]:
                  - /url: /it-it/news/lbma-ripristina-l-accesso-al-portale-dei-dati-sui-metalli-preziosi
                  - strong [ref=e375]: LBMA ripristina l'accesso al portale dei dati sui metalli preziosi dopo un'indagine
              - generic [ref=e376]:
                - generic [ref=e377]:
                  - generic [ref=e379]: Reuters News
                  - generic [ref=e380]: 13:16 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Azioni spinte dal Natale grazie alla tregua commerciale Usa-Cina, dollaro forte" [ref=e381] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-azioni-spinte-dal-natale-grazie-alla-tregua-commerciale-usa-cina
                  - strong [ref=e382]: MERCATI GLOBALI-Azioni spinte dal Natale grazie alla tregua commerciale Usa-Cina, dollaro forte
              - generic [ref=e383]:
                - generic [ref=e384]:
                  - generic [ref=e386]: Reuters News
                  - generic [ref=e387]: 08:56 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ad azioni" [ref=e388] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-ad-azioni
                  - strong [ref=e389]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ad azioni
              - generic [ref=e390]:
                - generic [ref=e391]:
                  - generic [ref=e393]: Reuters News
                  - generic [ref=e394]: 06:35 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ai mercati azionari" [ref=e395] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-ai-mercati-azionari
                  - strong [ref=e396]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ai mercati azionari
              - generic [ref=e397]:
                - generic [ref=e398]:
                  - generic [ref=e400]: Reuters News
                  - generic [ref=e401]: 04:35 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ai mercati azionari" [ref=e402] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-ai-mercati-azionari
                  - strong [ref=e403]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ai mercati azionari
              - generic [ref=e404]:
                - generic [ref=e405]:
                  - generic [ref=e407]: Reuters News
                  - generic [ref=e408]: 04:25 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia a mercati azionari" [ref=e409] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-a-mercati-azionari
                  - strong [ref=e410]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia a mercati azionari
              - generic [ref=e411]:
                - generic [ref=e412]:
                  - generic [ref=e414]: Reuters News
                  - generic [ref=e415]: 01:53 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ad azioni" [ref=e416] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-ad-azioni
                  - strong [ref=e417]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ad azioni
              - generic [ref=e418]:
                - generic [ref=e419]:
                  - generic [ref=e421]: Reuters News
                  - generic [ref=e422]: 01:52 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia a borse" [ref=e423] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-a-borse
                  - strong [ref=e424]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia a borse
              - generic [ref=e425]:
                - generic [ref=e426]:
                  - generic [ref=e428]: Reuters News
                  - generic [ref=e429]: 15:07 (UTC), 23 Dicembre 2026
                - link "MERCATI GLOBALI-Wall Street, dollaro in rialzo dopo report inflazione Usa, permangono dubbi IA" [ref=e430] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-wall-street-dollaro-in-rialzo-dopo-report-inflazione-usa
                  - strong [ref=e431]: MERCATI GLOBALI-Wall Street, dollaro in rialzo dopo report inflazione Usa, permangono dubbi IA
        - complementary [ref=e432]:
          - generic [ref=e433]:
            - generic [ref=e435]:
              - strong [ref=e436]: Mercati correlati
              - generic [ref=e440]:
                - button "I più scambiati" [ref=e441]: I più scambiati
                - button "I migliori rialzi" [ref=e442] [cursor=pointer]: I migliori rialzi
                - button "I peggiori ribassi" [ref=e443] [cursor=pointer]: I peggiori ribassi
                - button "I più volatili" [ref=e444] [cursor=pointer]: I più volatili
              - generic [ref=e445]:
                - generic [ref=e448]:
                  - generic [ref=e450]:
                    - link "Gold" [ref=e451] [cursor=pointer]:
                      - /url: /it-it/markets/commodities/gold-spot-materie-prime
                    - generic [ref=e452]: "3599.30"
                  - button "Negozia" [ref=e453] [cursor=pointer]
                - generic [ref=e455]:
                  - generic [ref=e456]:
                    - generic [ref=e458]:
                      - link "Crude Oil Spot" [ref=e459] [cursor=pointer]:
                        - /url: /it-it/markets/commodities/us-crude-oil-spot-materie-prime-1
                      - generic [ref=e460]: "80.970"
                    - button "Negozia" [ref=e461] [cursor=pointer]
                  - generic [ref=e462]:
                    - generic [ref=e464]: 0.760%
                    - img "US Crude Oil Spot" [ref=e468]
                - generic [ref=e471]:
                  - generic [ref=e473]:
                    - link "Silver" [ref=e474] [cursor=pointer]:
                      - /url: /it-it/markets/commodities/silver-spot-materie-prime
                    - generic [ref=e475]: "41.842"
                  - button "Negozia" [ref=e476] [cursor=pointer]
                - generic [ref=e479]:
                  - generic [ref=e481]:
                    - link "Natural Gas" [ref=e482] [cursor=pointer]:
                      - /url: /it-it/markets/commodities/us-natural-gas-spot-materie-prime-1
                    - generic [ref=e483]: "2.7790"
                  - button "Negozia" [ref=e484] [cursor=pointer]
                - generic [ref=e487]:
                  - generic [ref=e489]:
                    - link "Brent Oil Spot" [ref=e490] [cursor=pointer]:
                      - /url: /it-it/markets/commodities/brent-crude-oil-spot-materie-prime-1
                    - generic [ref=e491]: "88.420"
                  - button "Negozia" [ref=e492] [cursor=pointer]
            - text: I prezzi delle azioni sono indicativi e possono differire dai prezzi di mercato live.
      - generic [ref=e493]:
        - generic [ref=e494]:
          - generic [ref=e496]:
            - heading "Commenti e valutazioni degli utenti" [level=2] [ref=e497]
            - generic [ref=e498]:
              - text: Consulta i feedback dei nostri clienti
              - superscript [ref=e499]: "1"
              - text: con diversi livelli di esperienza.
          - generic [ref=e500]:
            - region [ref=e501]:
              - generic [ref=e503]:
                - group [ref=e504]:
                  - link [ref=e505] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e508]: 2025-06-04
                    - strong [ref=e509]: M****** D*******
                    - paragraph [ref=e511]: App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza.
                - group [ref=e513]:
                  - link [ref=e514] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e517]: 2025-06-17
                    - strong [ref=e518]: F****
                    - paragraph [ref=e520]: Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata
                - group [ref=e522]:
                  - link [ref=e523] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e526]: 2025-04-08
                    - strong [ref=e527]: M******
                    - paragraph [ref=e529]: Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere.
                - group [ref=e531]:
                  - link [ref=e532] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e535]: 2025-01-30
                    - strong [ref=e536]: B***** A*******
                    - paragraph [ref=e538]: "Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all'assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com."
                - group [ref=e540]:
                  - link [ref=e541] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e544]: 2025-06-27
                    - strong [ref=e545]: G******* D'******
                    - paragraph [ref=e547]: Ottima esperienza, gestione della piattaforma ottima e ottimo il supporto del manager che vi segue in tutto e per tutto, gentilezza e disponibilità per qualsiasi domanda e/o tesi da affrontare con luo. Assolutamente Soddisfatto.
                - group [ref=e549]:
                  - link [ref=e550] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e553]: 2025-06-14
                    - strong [ref=e554]: A****** S******
                    - paragraph [ref=e556]: Broker eccellente, spread bassissimi e enorme scelta di mercati disponibili
                - group [ref=e558]:
                  - link [ref=e559] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e562]: 2025-03-15
                    - strong [ref=e563]: N*******
                    - paragraph [ref=e565]: Facile da usare. Piattaforma molto intuitiva. Non ci sono costi nascosti
                - group [ref=e567]:
                  - link [ref=e568] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e571]: 2025-02-04
                    - strong [ref=e572]: D***** B*******
                    - paragraph [ref=e574]: Ottima applicazione per quanto riguarda il trading, soprattutto molto d'aiuto per imparare partendo da 0. È disponibile sia una modalità con soldi reali, versati dal proprio conto, e una simulata che aiuta moltissimo ad approcciarsi al trading. Consiglio vivamente per chi come me partiva da nozioni fin troppo generiche.
                - group [ref=e576]:
                  - link [ref=e577] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e580]: 2025-02-10
                    - strong [ref=e581]: t*****_****
                    - paragraph [ref=e583]: Sono cliente Capital da qualche mese ormai e mi sono trovato bene fin dall'inizio. Il supporto dalla mia Premium Client Manager Angela Battaglia è eccellente, cordiale, competente e professionale, e il regolare contatto per gli aggiornamenti ha creato in me un senso di tranquillità e soddisfazione. La piattaforma di trading è ottima, veloce nelle operazioni, spread molto buoni, un bel canale di formazione e news, e come ciliegina sulla torta la recente apertura della filiale italiana! 5 stel
                - group [ref=e585]:
                  - link [ref=e586] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e589]: 2024-10-24
                    - strong [ref=e590]: a*******
                    - paragraph [ref=e592]: Ci sta bel broker semplice intuitivo vi consiglio di utilizzarlo in coppia con trading view
                - group [ref=e594]:
                  - link [ref=e595] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e598]: 2025-06-25
                    - strong [ref=e599]: L****
                    - paragraph [ref=e601]: Ho ricevuto un’assistenza dedicata molto professionale da parte di Luca. Il servizio offerto dal broker è stato eccellente e tutto è risultato perfettamente in regola.
                - group [ref=e603]:
                  - link [ref=e604] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e607]: 2025-05-14
                    - strong [ref=e608]: J*** A******** D****
                    - paragraph [ref=e610]: Uso sia il sito che l’app x cell. da circa un Anno. per quanto riguarda quest’ultima, Stupenda! Scorre bene, non si blocca mai. Intuitiva, ben organizzata. I grafici si leggono bene. Il personale è sempre disponibile a qualunque domanda e rispondono in nel giro di pochi minuti. Super consigliata!
                - group [ref=e612]:
                  - link [ref=e613] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e616]: 2025-05-23
                    - strong [ref=e617]: P***
                    - paragraph [ref=e619]: é una buona app i principianti mi sono trovato bene con la demo
                - group [ref=e621]:
                  - link [ref=e622] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e625]: 2025-05-12
                    - strong [ref=e626]: F**** P*****
                    - paragraph [ref=e628]: Applicazione Ben fatta, utile anche per chi sta iniziando, commissioni basse, possibilità di un conto demo, e aggiornamenti frequenti
                - group "1 of 14" [ref=e630]:
                  - link "2025-06-04 M****** D******* App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza." [ref=e631] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e634]: 2025-06-04
                    - strong [ref=e635]: M****** D*******
                    - paragraph [ref=e637]: App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza.
                - group "2 of 14" [ref=e639]:
                  - link "2025-06-17 F**** Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata" [ref=e640] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e643]: 2025-06-17
                    - strong [ref=e644]: F****
                    - paragraph [ref=e646]: Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata
                - group "3 of 14" [ref=e648]:
                  - link "2025-04-08 M****** Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere." [ref=e649] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e652]: 2025-04-08
                    - strong [ref=e653]: M******
                    - paragraph [ref=e655]: Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere.
                - group "4 of 14" [ref=e657]:
                  - 'link "2025-01-30 B***** A******* Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all''assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com." [ref=e658] [cursor=pointer]':
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e661]: 2025-01-30
                    - strong [ref=e662]: B***** A*******
                    - paragraph [ref=e664]: "Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all'assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com."
                - group [ref=e666]:
                  - link [ref=e667] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e670]: 2025-06-27
                    - strong [ref=e671]: G******* D'******
                    - paragraph [ref=e673]: Ottima esperienza, gestione della piattaforma ottima e ottimo il supporto del manager che vi segue in tutto e per tutto, gentilezza e disponibilità per qualsiasi domanda e/o tesi da affrontare con luo. Assolutamente Soddisfatto.
                - group [ref=e675]:
                  - link [ref=e676] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e679]: 2025-06-14
                    - strong [ref=e680]: A****** S******
                    - paragraph [ref=e682]: Broker eccellente, spread bassissimi e enorme scelta di mercati disponibili
                - group [ref=e684]:
                  - link [ref=e685] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e688]: 2025-03-15
                    - strong [ref=e689]: N*******
                    - paragraph [ref=e691]: Facile da usare. Piattaforma molto intuitiva. Non ci sono costi nascosti
                - group [ref=e693]:
                  - link [ref=e694] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e697]: 2025-02-04
                    - strong [ref=e698]: D***** B*******
                    - paragraph [ref=e700]: Ottima applicazione per quanto riguarda il trading, soprattutto molto d'aiuto per imparare partendo da 0. È disponibile sia una modalità con soldi reali, versati dal proprio conto, e una simulata che aiuta moltissimo ad approcciarsi al trading. Consiglio vivamente per chi come me partiva da nozioni fin troppo generiche.
                - group [ref=e702]:
                  - link [ref=e703] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e706]: 2025-02-10
                    - strong [ref=e707]: t*****_****
                    - paragraph [ref=e709]: Sono cliente Capital da qualche mese ormai e mi sono trovato bene fin dall'inizio. Il supporto dalla mia Premium Client Manager Angela Battaglia è eccellente, cordiale, competente e professionale, e il regolare contatto per gli aggiornamenti ha creato in me un senso di tranquillità e soddisfazione. La piattaforma di trading è ottima, veloce nelle operazioni, spread molto buoni, un bel canale di formazione e news, e come ciliegina sulla torta la recente apertura della filiale italiana! 5 stel
                - group [ref=e711]:
                  - link [ref=e712] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e715]: 2024-10-24
                    - strong [ref=e716]: a*******
                    - paragraph [ref=e718]: Ci sta bel broker semplice intuitivo vi consiglio di utilizzarlo in coppia con trading view
                - group [ref=e720]:
                  - link [ref=e721] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e724]: 2025-06-25
                    - strong [ref=e725]: L****
                    - paragraph [ref=e727]: Ho ricevuto un’assistenza dedicata molto professionale da parte di Luca. Il servizio offerto dal broker è stato eccellente e tutto è risultato perfettamente in regola.
                - group [ref=e729]:
                  - link [ref=e730] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e733]: 2025-05-14
                    - strong [ref=e734]: J*** A******** D****
                    - paragraph [ref=e736]: Uso sia il sito che l’app x cell. da circa un Anno. per quanto riguarda quest’ultima, Stupenda! Scorre bene, non si blocca mai. Intuitiva, ben organizzata. I grafici si leggono bene. Il personale è sempre disponibile a qualunque domanda e rispondono in nel giro di pochi minuti. Super consigliata!
                - group [ref=e738]:
                  - link [ref=e739] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e742]: 2025-05-23
                    - strong [ref=e743]: P***
                    - paragraph [ref=e745]: é una buona app i principianti mi sono trovato bene con la demo
                - group [ref=e747]:
                  - link [ref=e748] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e751]: 2025-05-12
                    - strong [ref=e752]: F**** P*****
                    - paragraph [ref=e754]: Applicazione Ben fatta, utile anche per chi sta iniziando, commissioni basse, possibilità di un conto demo, e aggiornamenti frequenti
                - group [ref=e756]:
                  - link [ref=e757] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e760]: 2025-06-04
                    - strong [ref=e761]: M****** D*******
                    - paragraph [ref=e763]: App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza.
                - group [ref=e765]:
                  - link [ref=e766] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e769]: 2025-06-17
                    - strong [ref=e770]: F****
                    - paragraph [ref=e772]: Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata
                - group [ref=e774]:
                  - link [ref=e775] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e778]: 2025-04-08
                    - strong [ref=e779]: M******
                    - paragraph [ref=e781]: Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere.
                - group [ref=e783]:
                  - link [ref=e784] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e787]: 2025-01-30
                    - strong [ref=e788]: B***** A*******
                    - paragraph [ref=e790]: "Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all'assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com."
                - group [ref=e792]:
                  - link [ref=e793] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e796]: 2025-06-27
                    - strong [ref=e797]: G******* D'******
                    - paragraph [ref=e799]: Ottima esperienza, gestione della piattaforma ottima e ottimo il supporto del manager che vi segue in tutto e per tutto, gentilezza e disponibilità per qualsiasi domanda e/o tesi da affrontare con luo. Assolutamente Soddisfatto.
                - group [ref=e801]:
                  - link [ref=e802] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e805]: 2025-06-14
                    - strong [ref=e806]: A****** S******
                    - paragraph [ref=e808]: Broker eccellente, spread bassissimi e enorme scelta di mercati disponibili
                - group [ref=e810]:
                  - link [ref=e811] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e814]: 2025-03-15
                    - strong [ref=e815]: N*******
                    - paragraph [ref=e817]: Facile da usare. Piattaforma molto intuitiva. Non ci sono costi nascosti
                - group [ref=e819]:
                  - link [ref=e820] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e823]: 2025-02-04
                    - strong [ref=e824]: D***** B*******
                    - paragraph [ref=e826]: Ottima applicazione per quanto riguarda il trading, soprattutto molto d'aiuto per imparare partendo da 0. È disponibile sia una modalità con soldi reali, versati dal proprio conto, e una simulata che aiuta moltissimo ad approcciarsi al trading. Consiglio vivamente per chi come me partiva da nozioni fin troppo generiche.
                - group [ref=e828]:
                  - link [ref=e829] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e832]: 2025-02-10
                    - strong [ref=e833]: t*****_****
                    - paragraph [ref=e835]: Sono cliente Capital da qualche mese ormai e mi sono trovato bene fin dall'inizio. Il supporto dalla mia Premium Client Manager Angela Battaglia è eccellente, cordiale, competente e professionale, e il regolare contatto per gli aggiornamenti ha creato in me un senso di tranquillità e soddisfazione. La piattaforma di trading è ottima, veloce nelle operazioni, spread molto buoni, un bel canale di formazione e news, e come ciliegina sulla torta la recente apertura della filiale italiana! 5 stel
                - group [ref=e837]:
                  - link [ref=e838] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e841]: 2024-10-24
                    - strong [ref=e842]: a*******
                    - paragraph [ref=e844]: Ci sta bel broker semplice intuitivo vi consiglio di utilizzarlo in coppia con trading view
                - group [ref=e846]:
                  - link [ref=e847] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e850]: 2025-06-25
                    - strong [ref=e851]: L****
                    - paragraph [ref=e853]: Ho ricevuto un’assistenza dedicata molto professionale da parte di Luca. Il servizio offerto dal broker è stato eccellente e tutto è risultato perfettamente in regola.
                - group [ref=e855]:
                  - link [ref=e856] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e859]: 2025-05-14
                    - strong [ref=e860]: J*** A******** D****
                    - paragraph [ref=e862]: Uso sia il sito che l’app x cell. da circa un Anno. per quanto riguarda quest’ultima, Stupenda! Scorre bene, non si blocca mai. Intuitiva, ben organizzata. I grafici si leggono bene. Il personale è sempre disponibile a qualunque domanda e rispondono in nel giro di pochi minuti. Super consigliata!
                - group [ref=e864]:
                  - link [ref=e865] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e868]: 2025-05-23
                    - strong [ref=e869]: P***
                    - paragraph [ref=e871]: é una buona app i principianti mi sono trovato bene con la demo
                - group [ref=e873]:
                  - link [ref=e874] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e877]: 2025-05-12
                    - strong [ref=e878]: F**** P*****
                    - paragraph [ref=e880]: Applicazione Ben fatta, utile anche per chi sta iniziando, commissioni basse, possibilità di un conto demo, e aggiornamenti frequenti
              - generic:
                - button "Go to last slide" [ref=e882] [cursor=pointer]
                - button "Next slide" [ref=e883] [cursor=pointer]
            - paragraph [ref=e884]: Sono riportate le nostre recensioni a 4 e 5 stelle. I dati individuali dell'utente sono stati intenzionalmente resi anonimi al fine di salvaguardare la sua privacy, in ottemperanza alle prescrizioni del GDPR.
          - generic [ref=e886]:
            - link "4.5" [ref=e887] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e890]: "4.5"
            - link "Valutazioni e Recensioni 4.7" [ref=e893] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e895]: Valutazioni e Recensioni
              - strong [ref=e897]: "4.7"
            - link "Valutazioni e Recensioni 4.6" [ref=e900] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e902]: Valutazioni e Recensioni
              - strong [ref=e904]: "4.6"
            - link "4.6" [ref=e907] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e910]: "4.6"
        - generic [ref=e914]:
          - heading "Tre passaggi per iniziare" [level=2] [ref=e916]
          - generic [ref=e917]:
            - button "1. Crea il tuo account (previa verifica dei requisiti)" [ref=e919] [cursor=pointer]
            - generic [ref=e922]: 1. Crea il tuo account (previa verifica dei requisiti)
            - generic [ref=e923]: 2. Effettua un deposito nel modo che preferisci
            - generic [ref=e924]: 3. Inizia quando sei pronto
  - contentinfo [ref=e926]:
    - generic [ref=e927]:
      - link "Capital.com" [ref=e928] [cursor=pointer]:
        - /url: /it-it
        - img [ref=e929]
      - generic [ref=e933]:
        - link [ref=e934] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcomitalia
        - link [ref=e935] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e936] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom_it/
        - link [ref=e937] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitalcom_Italia/videos
      - generic [ref=e938]:
        - link "App Store" [ref=e939] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e940] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e941] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=0a333b62-62f3-4326-9111-b2603a7333b7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e942]:
      - generic [ref=e943]:
        - generic [ref=e944]:
          - generic [ref=e945]:
            - generic [ref=e946]: "Paese / Regione:"
            - button "Italy" [ref=e947] [cursor=pointer]:
              - generic [ref=e949]: Italy
          - generic [ref=e950]: •
          - generic [ref=e951]:
            - generic [ref=e952]: "Lingua:"
            - button "Italian" [ref=e953] [cursor=pointer]:
              - generic [ref=e954]: Italian
        - generic [ref=e955]:
          - generic [ref=e956]: "Contattaci allo:"
          - link "+39 0287362646" [ref=e959] [cursor=pointer]:
            - /url: tel:+39 0287362646
            - strong [ref=e960]: +39 0287362646
            - strong
          - generic [ref=e961]: •
          - link "support@capital.com" [ref=e963] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e964]: support@capital.com
      - generic [ref=e965]:
        - generic [ref=e966]:
          - strong [ref=e968]: Trading e investimenti
          - generic [ref=e969]:
            - generic [ref=e970]:
              - generic [ref=e971]: Investimento
              - link "Investi in azioni" [ref=e974] [cursor=pointer]:
                - /url: /it-it/ways-to-trade/stocks-and-etfs
            - generic [ref=e975]:
              - generic [ref=e976]: Trading
              - generic [ref=e977]:
                - link "Fai trading di CFD" [ref=e979] [cursor=pointer]:
                  - /url: /it-it/ways-to-trade/cfd-trading
                - link "Trading sulle knock out" [ref=e981] [cursor=pointer]:
                  - /url: /it-it/ways-to-trade/knock-outs
                - link "Account demo" [ref=e983] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/demo-account
                - link "Account Pro" [ref=e985] [cursor=pointer]:
                  - /url: /it-it/professional-clients
            - generic [ref=e986]:
              - generic [ref=e987]: Piattaforme di trading
              - generic [ref=e988]:
                - link "Piattaforma web" [ref=e990] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/web-platform
                - link "App per dispositivi mobili" [ref=e992] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mobile-apps
                - link "TradingView" [ref=e994] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/trading-view
                - link "MT4" [ref=e996] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mt4
                - link "MT5" [ref=e998] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mt5
            - generic [ref=e999]:
              - generic [ref=e1000]: Impara
              - generic [ref=e1001]:
                - link "Strategie di Trading" [ref=e1003] [cursor=pointer]:
                  - /url: /it-it/learn/trading-strategies
                - link "Analisi tecnica" [ref=e1005] [cursor=pointer]:
                  - /url: /it-it/learn/technical-analysis
                - link "Psicologia del trading" [ref=e1007] [cursor=pointer]:
                  - /url: /it-it/learn/trading-psychology
                - link "Impara" [ref=e1009] [cursor=pointer]:
                  - /url: /it-it/learn
                - link "Webinars" [ref=e1011] [cursor=pointer]:
                  - /url: /it-it/learn/webinars
                - link "Eventi Formativi" [ref=e1013] [cursor=pointer]:
                  - /url: /it-it/exclusive-events-italy
                - link "Guide ai mercati" [ref=e1015] [cursor=pointer]:
                  - /url: /it-it/learn/market-guides
                - link "Glossario finanziario" [ref=e1017] [cursor=pointer]:
                  - /url: /it-it/learn/glossary
                - link "Trading sulle IPO" [ref=e1019] [cursor=pointer]:
                  - /url: /it-it/learn/ipo
        - generic [ref=e1020]:
          - strong [ref=e1022]: Mercati
          - generic [ref=e1023]:
            - generic [ref=e1024]:
              - generic [ref=e1025]: I nostri mercati
              - generic [ref=e1026]:
                - link "Mercati" [ref=e1028] [cursor=pointer]:
                  - /url: /it-it/markets
                - link "Forex" [ref=e1030] [cursor=pointer]:
                  - /url: /it-it/markets/forex
                - link "Azioni" [ref=e1032] [cursor=pointer]:
                  - /url: /it-it/markets/shares
                - link "Indici" [ref=e1034] [cursor=pointer]:
                  - /url: /it-it/markets/indices
                - link "Materie prime" [ref=e1036] [cursor=pointer]:
                  - /url: /it-it/markets/commodities
                - link "Criptovalute" [ref=e1038] [cursor=pointer]:
                  - /url: /it-it/markets/cryptocurrencies
                - link "Obbligazioni" [ref=e1040] [cursor=pointer]:
                  - /url: /it-it/markets/bonds
                - link "Tassi di interesse" [ref=e1042] [cursor=pointer]:
                  - /url: /it-it/markets/interest-rates
            - generic [ref=e1043]:
              - generic [ref=e1044]: Informazioni mercato
              - generic [ref=e1045]:
                - link "Analisi e Newsroom" [ref=e1047] [cursor=pointer]:
                  - /url: /it-it/analysis
                - link "Prezzi di mercato" [ref=e1049] [cursor=pointer]:
                  - /url: /it-it/about-us/how-our-markets-are-priced
        - link "Costi" [ref=e1052] [cursor=pointer]:
          - /url: /it-it/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e1053]: Costi
        - generic [ref=e1054]:
          - strong [ref=e1056]: Chi siamo
          - generic [ref=e1057]:
            - generic [ref=e1058]:
              - generic [ref=e1059]: Chi siamo
              - generic [ref=e1060]:
                - link "Informazioni" [ref=e1062] [cursor=pointer]:
                  - /url: /it-it/about-us
                - link "I nostri uffici" [ref=e1064] [cursor=pointer]:
                  - /url: /it-it/about-us/our-offices
                - link "Capital.com è sicuro?" [ref=e1066] [cursor=pointer]:
                  - /url: /it-it/security-measures
                - link "Il nostro modello di business" [ref=e1068] [cursor=pointer]:
                  - /url: /it-it/about-us/how-capital-makes-money
            - generic [ref=e1069]:
              - generic [ref=e1070]: Lavora con noi
              - link "Carriere" [ref=e1073] [cursor=pointer]:
                - /url: /it-it/about-us/careers
            - generic [ref=e1074]:
              - generic [ref=e1075]: Richiedi assistenza
              - generic [ref=e1076]:
                - link "Centro assistenza" [ref=e1078] [cursor=pointer]:
                  - /url: /it-it/help
                - link "Vulnerabilità del cliente" [ref=e1080] [cursor=pointer]:
                  - /url: /it-it/help/client-vulnerability
                - link "Contattaci" [ref=e1082] [cursor=pointer]:
                  - /url: /it-it/contact-us
                - link "Protezione dalle truffe" [ref=e1084] [cursor=pointer]:
                  - /url: /it-it/help/scam-protection
            - generic [ref=e1085]:
              - generic [ref=e1086]: Documenti legali
              - generic [ref=e1087]:
                - link "Documenti legali" [ref=e1089] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies
                - link "Procedura di gestione dei reclami - Capital Com Group Ltd" [ref=e1091] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies/complaints-procedure-cceu
                - link "Procedura per i reclami - Capital Com SV Investments Limited" [ref=e1093] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies/complaints-procedure
                - 'link "Compliance e aspetti normativi: trading di CFD" [ref=e1095] [cursor=pointer]':
                  - /url: /it-it/terms-and-policies/compliance-and-legals
    - generic [ref=e1097]:
      - paragraph [ref=e1098]:
        - text: "Capital Com SV Investments Limited:"
        - text: I CFD sono strumenti complessi e comportano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria. Il
        - strong [ref=e1101]: 73 %
        - text: dei conti degli investitori al dettaglio perde denaro nelle negoziazioni in CFD con questo fornitore
        - generic [ref=e1102]: .
        - text: Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - generic [ref=e1103]:
          - link "Informativa sui rischi" [ref=e1104] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
          - text: .
      - paragraph [ref=e1105]:
        - text: "Capital Com Group Ltd:"
        - text: I CFD sono strumenti complessi e presentano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria. Il
        - strong [ref=e1106]: 74-89 %
        - text: dei conti degli investitori al dettaglio subisce perdite monetarie in seguito a negoziazione in CFD. Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - generic [ref=e1107]:
          - link "Informativa sui rischi" [ref=e1108] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
          - text: .
      - paragraph [ref=e1109]:
        - text: "Avvertenza sui rischi: Il valore delle azioni e degli ETF acquistati mediante un account di negoziazione azionaria può aumentare o diminuire, motivo per cui è insito il rischio di guadagnare meno di quanto investito inizialmente. Le performance passate non costituiscono un indicatore affidabile dell'andamento futuro."
        - text: Gli strumenti over-the-counter non-deliverable, come le opzioni knock-out e i CFD, sono prodotti finanziari complessi associati a un rischio elevato di perdita dell’intero capitale investito. Tali prodotti non sono indicati per tutti gli investitori, in quanto possono tradursi sia in profitti che in perdite ingenti. Prima di iniziare a praticare questa tipologia di trading, occorre valutare attentamente se si comprendono le modalità operative di tali strumenti e se ci si può permettere di correre l'elevato rischio di perdere il proprio denaro.
        - text: Per i clienti professionali, è insito il rischio di perdere più di quanto depositato inizialmente. Le informazioni riportate in questo sito hanno carattere generale e non tengono conto della situazione finanziaria, degli obiettivi o delle esigenze individuali. Si raccomanda di consultare attentamente i documenti legali e di assicurarsi di aver compreso appieno i rischi insiti prima di prendere qualsivoglia decisione di trading. Si consiglia di far uso dei servizi didattici messi a disposizione dalla società, così da acquisire consapevolezza dei rischi prima di iniziare a effettuare operazioni di trading.
      - paragraph [ref=e1110]:
        - strong [ref=e1111]: Avviso
        - text: ": capital.com è l'unico dominio web ufficiale di entrambe le società sopra indicate, come è possibile verificare sul sito ufficiale della CySEC (www.cysec.gov.cy). Tutte le pagine web e i servizi ufficiali di Capital.com, comprese le versioni nelle lingue locali (ad esempio, capital.com/it-it/), sono ospitati su capital.com o sui suoi sottodomini (indirizzi web che terminano con \".capital.com\", ad esempio, help.capital.com). Nessuna delle due società è collegata ad alcun altro dominio o sito web che affermi di rappresentarla e non ne è responsabile."
      - paragraph [ref=e1112]: "Capital Com SV Investments Limited è una società costituita nella Repubblica di Cipro, con numero di registrazione HE 354252, autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (numero di licenza: 319/17). Sede legale: 66 Christaki Kranou, 7° piano, City Tower, 4042, Germasogeia, Limassol, Cipro."
      - paragraph [ref=e1113]: "Capital Com Group Ltd è una società costituita nella Repubblica di Cipro, con numero di registrazione ΗΕ 446198, autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (numero di licenza: 463/25). Sede legale: 66 Christaki Kranou, 7° piano, City Tower, 4042, Germasogeia, Limassol, Cipro."
      - paragraph [ref=e1114]: Le informazioni riportate su questo sito non sono rivolte ai residenti di Stati Uniti, Canada e Belgio, o di qualsivoglia altro Paese al di fuori del SEE, e non sono concepite per la distribuzione o l’utilizzo da parte di soggetti di Paesi o giurisdizioni in cui tale distribuzione o utilizzo contravvengono alle normative o alle disposizioni localmente vigenti.
    - generic [ref=e1115]:
      - paragraph [ref=e1116]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e1117]:
        - link "Mappa del sito" [ref=e1118] [cursor=pointer]:
          - /url: /it-it/sitemap
        - link "Impostazioni dei cookie" [ref=e1119] [cursor=pointer]:
          - /url: ""
        - link "Regolamentazioni" [ref=e1120] [cursor=pointer]:
          - /url: /it-it/terms-and-policies/regulations
        - link "Termini e condizioni" [ref=e1121] [cursor=pointer]:
          - /url: /it-it/terms-and-policies
        - link "Procedura per i reclami" [ref=e1122] [cursor=pointer]:
          - /url: /it-it/terms-and-policies/complaints-procedures
  - button [ref=e1123] [cursor=pointer]
  - alert [ref=e1125]: Negozia Gold Spot CFD
```

# Test source

```ts
  29  |       );
  30  |     }
  31  | 
  32  |     if (typeof locatorConfig === "function") {
  33  |       return locatorConfig(this.page);
  34  |     }
  35  | 
  36  |     if (
  37  |       locatorConfig.startsWith(":scope") ||
  38  |       locatorConfig.startsWith("xpath=")
  39  |     ) {
  40  |       return this.root.locator(locatorConfig);
  41  |     }
  42  | 
  43  |     return this.page.locator(locatorConfig);
  44  |   }
  45  | 
  46  |   getActionLocator(actionName) {
  47  |     return this.resolveLocator(this.actions[actionName].locator);
  48  |   }
  49  | 
  50  |   getHelper(helperName) {
  51  |     return this.resolveLocator(this.helpers[helperName]);
  52  |   }
  53  | 
  54  |   async runSetup() {
  55  |     if (!this.setup) {
  56  |       return;
  57  |     }
  58  | 
  59  |     await this.setup({
  60  |       page: this.page,
  61  |       getHelper: this.getHelper.bind(this),
  62  |     });
  63  |   }
  64  | 
  65  |   async runActionSetup(actionName) {
  66  |     const action = this.actions[actionName];
  67  | 
  68  |     if (!action?.setup) {
  69  |       return;
  70  |     }
  71  | 
  72  |     await action.setup({
  73  |       page: this.page,
  74  |       getHelper: this.getHelper.bind(this),
  75  |       locator: this.getActionLocator(actionName),
  76  |     });
  77  | 
  78  |     // console.log("ACTION SETUP DONE:", actionName);
  79  |     // console.log("URL:", this.page.url());
  80  |   }
  81  | 
  82  |   async click(actionName, { waitForNewPage = false } = {}) {
  83  |     console.log("START CLICK", actionName);
  84  | 
  85  |     await this.runSetup();
  86  |     await this.runActionSetup(actionName);
  87  | 
  88  |     const action = this.actions[actionName];
  89  |     let locator = this.getActionLocator(actionName);
  90  | 
  91  |     if (action.locatorIndex !== undefined) {
  92  |       locator = locator.nth(action.locatorIndex);
  93  |     }
  94  | 
  95  |     const count = await locator.count();
  96  |     console.log("COUNT", actionName, count);
  97  | 
  98  |     if (action.optional && count === 0) {
  99  |       return { skipped: true };
  100 |     }
  101 | 
  102 |     await expect(locator).toBeVisible();
  103 |     await expect(locator).toBeEnabled();
  104 | 
  105 |     let newPagePromise;
  106 | 
  107 |     if (waitForNewPage) {
  108 |       // newPagePromise = this.page.context().waitForEvent("page");
  109 |       newPagePromise = this.page.waitForEvent("popup");
  110 |     }
  111 | 
  112 |     // console.log(
  113 |     //   await locator.evaluate((el) => {
  114 |     //     const rect = el.getBoundingClientRect();
  115 |     //     const center = {
  116 |     //       x: rect.left + rect.width / 2,
  117 |     //       y: rect.top + rect.height / 2,
  118 |     //     };
  119 | 
  120 |     //     return {
  121 |     //       text: el.textContent,
  122 |     //       center,
  123 |     //       elementAtPoint: document.elementFromPoint(center.x, center.y)
  124 |     //         ?.outerHTML,
  125 |     //     };
  126 |     //   }),
  127 |     // );
  128 | 
> 129 |     await locator.click({ timeout: 5000 });
      |                   ^ TimeoutError: locator.click: Timeout 5000ms exceeded.
  130 |     const newPage = newPagePromise ? await newPagePromise : null;
  131 | 
  132 |     return { skipped: false, locator, newPage };
  133 |   }
  134 | }
  135 | 
```