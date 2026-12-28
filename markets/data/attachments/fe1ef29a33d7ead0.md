# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> indices page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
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
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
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
        - link "Indici" [ref=e50] [cursor=pointer]:
          - /url: /it-it/markets/indices
        - text: •
      - text: US Tech 100
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Negozia US Tech 100 - US100 CFD" [level=1] [ref=e58]
          - button "Aggiungi a Preferiti" [ref=e59] [cursor=pointer]: Aggiungi a Preferiti
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "27742.7"
                - generic [ref=e65]: "-0.83%"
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
                - img "US100" [ref=e79]
              - button "Visualizza il grafico dettagliato" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Vendi 27742.7" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=15839732013552836
                  - text: Vendi
                  - generic [ref=e84]: "27742.7"
                - link "Acquista 27744.5" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=15839732013552836
                  - text: Acquista
                  - generic [ref=e86]: "27744.5"
                - generic [ref=e87]: "1.8"
              - generic [ref=e88]:
                - generic [ref=e89]: "Basso: 27647.7"
                - generic [ref=e90]: "Alto: 28112.4"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Seller:"
                  - generic [ref=e96]: 41.11%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Buyer:"
                  - generic [ref=e99]: 58.89%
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
                  - row "Spread 1.8" [ref=e142]:
                    - cell "Spread" [ref=e143]
                    - cell "1.8" [ref=e144]
                  - row "Adeguamento degli interessi overnight per posizioni long Adeguamento degli interessi overnight per posizioni long Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione -0.02307 % (-$4.60) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma -0.02307%" [ref=e145]:
                    - cell "Adeguamento degli interessi overnight per posizioni long Adeguamento degli interessi overnight per posizioni long Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione -0.02307 % (-$4.60) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma" [ref=e146]:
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
                                - row "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione -0.02307 % (-$4.60)" [ref=e164]:
                                  - cell "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Adeguamento finanziamento overnight
                                      - generic [ref=e168]: Oneri per l'intero valore della posizione
                                  - cell "-0.02307 % (-$4.60)" [ref=e169]:
                                    - generic [ref=e170]: "-0.02307 %"
                                    - generic [ref=e171]: (-$4.60)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Dimensione dell'operazione a leva ~$20,000.00
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Denaro da leva ~$19,000.00
                          - separator [ref=e176]
                          - link "Vai alla piattaforma" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Vai alla piattaforma
                    - cell "-0.02307%" [ref=e180]:
                      - generic [ref=e181]: "-0.02307%"
                  - row "Adeguamento degli interessi overnight per posizioni short Adeguamento degli interessi overnight per posizioni short Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione 0.00085 % ($0.20) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma 0.00085%" [ref=e182]:
                    - cell "Adeguamento degli interessi overnight per posizioni short Adeguamento degli interessi overnight per posizioni short Margine. Il tuo investimento $1,000.00 Adeguamento finanziamento overnight Oneri per l'intero valore della posizione 0.00085 % ($0.20) Dimensione dell'operazione a leva ~$20,000.00 Denaro da leva ~$19,000.00 Vai alla piattaforma" [ref=e183]:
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
                                - row "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione 0.00085 % ($0.20)" [ref=e201]:
                                  - cell "Adeguamento finanziamento overnight Oneri per l'intero valore della posizione" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Adeguamento finanziamento overnight
                                      - generic [ref=e205]: Oneri per l'intero valore della posizione
                                  - cell "0.00085 % ($0.20)" [ref=e206]:
                                    - generic [ref=e207]: 0.00085 %
                                    - generic [ref=e208]: ($0.20)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Dimensione dell'operazione a leva ~$20,000.00
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Denaro da leva ~$19,000.00
                          - separator [ref=e213]
                          - link "Vai alla piattaforma" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Vai alla piattaforma
                    - cell "0.00085%" [ref=e217]:
                      - generic [ref=e218]: 0.00085%
                  - row "Ora di adeguamento degli interessi overnight 22:00 (UTC)" [ref=e219]:
                    - cell "Ora di adeguamento degli interessi overnight" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Valuta USD" [ref=e222]:
                    - cell "Valuta" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Quantità negoziata min 0.001" [ref=e225]:
                    - cell "Quantità negoziata min" [ref=e226]
                    - cell "0.001" [ref=e227]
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
                  - row "Premio stop garantito La commissione prevista per gli stop-loss garantiti (GSL) viene applicata solo se il GSL viene effettivamente attivato. Per ulteriori informazioni, visita la sezione del nostro sito dedicata a oneri e commissioni. 0.02%" [ref=e239]:
                    - cell "Premio stop garantito La commissione prevista per gli stop-loss garantiti (GSL) viene applicata solo se il GSL viene effettivamente attivato. Per ulteriori informazioni, visita la sezione del nostro sito dedicata a oneri e commissioni." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Premio stop garantito
                        - generic [ref=e246]: La commissione prevista per gli stop-loss garantiti (GSL) viene applicata solo se il GSL viene effettivamente attivato. Per ulteriori informazioni, visita la sezione del nostro sito dedicata a oneri e commissioni.
                    - cell "0.02%" [ref=e247]:
                      - generic [ref=e248]: 0.02%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: La commissione applicata per l'esecuzione delle operazioni è lo spread, ossia la differenza tra il prezzo di acquisto e quello di vendita. Vai alla sezione Oneri e commissioni del nostro sito per ulteriori informazioni
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Negozia US Tech 100 - US100" [level=2] [ref=e257]
            - text: "The Tech 100 Index (NDX) represents the performance of leading non-financial securities actively traded on the NASDAQ Stock Market. The index is calculated according to a capitalisation-weighted method. Started in 1985, the NASDAQ-100 includes both domestic and foreign securities of leading companies in a variety of industry sectors: IT, telecommunications, retail, biotechnology, media, etc. The NASDAQ-100 is often referred to as NDX. The index doesn't measure stocks of investment or financial institutions, and it is recalculated once a year."
          - generic [ref=e259]:
            - heading "Ultimi articoli sugli indici" [level=2] [ref=e262]
            - generic [ref=e263]:
              - link [ref=e264] [cursor=pointer]:
                - /url: /it-it/analysis/mercato-espresso-30-novembre-2026
              - generic [ref=e266]:
                - link "Mercato Espresso - 30 Novembre 2026" [ref=e267] [cursor=pointer]:
                  - /url: /it-it/analysis/mercato-espresso-30-novembre-2026
                - generic [ref=e268]: La tua guida a cosa sta succedendo sui mercati finanziari questa mattina.
                - generic [ref=e269]: 08:48, 30 Novembre 2026
            - generic [ref=e270]:
              - link [ref=e271] [cursor=pointer]:
                - /url: /it-it/analysis/mercato-espresso-06-novembre-2026
              - generic [ref=e273]:
                - link "Mercato Espresso - 06 Novembre 2026" [ref=e274] [cursor=pointer]:
                  - /url: /it-it/analysis/mercato-espresso-06-novembre-2026
                - generic [ref=e275]: La tua guida a cosa sta succedendo sui mercati finanziari dopo un giovedì nero
                - generic [ref=e276]: 08:29, 6 Novembre 2026
            - generic [ref=e277]:
              - link [ref=e278] [cursor=pointer]:
                - /url: /it-it/analysis/mercato-espresso-2-novembre-2026
              - generic [ref=e280]:
                - link "Mercato Espresso - 2 Novembre 2026" [ref=e281] [cursor=pointer]:
                  - /url: /it-it/analysis/mercato-espresso-2-novembre-2026
                - generic [ref=e282]: La tua guida a cosa sta succedendo sui mercati finanziari questa mattina.
                - generic [ref=e283]: 08:47, 2 Novembre 2026
            - generic [ref=e284]:
              - link [ref=e285] [cursor=pointer]:
                - /url: /it-it/analysis/tech-e-chips-hanno-rotto-al-ribasso-nasdaq
              - generic [ref=e287]:
                - 'link "Tech e Chips hanno rotto al ribasso: Nasdaq" [ref=e288] [cursor=pointer]':
                  - /url: /it-it/analysis/tech-e-chips-hanno-rotto-al-ribasso-nasdaq
                - generic [ref=e289]: Gli ETF che tracciano il settore Tech ed i Semiconduttori hanno già rotto la loro trendline rialzista più inclinata.
                - generic [ref=e290]: 13:04, 19 Ottobre 2026
          - generic [ref=e292]:
            - generic [ref=e293]:
              - strong
            - generic [ref=e295]:
              - generic [ref=e296]:
                - generic [ref=e297]:
                  - generic [ref=e299]: Reuters News
                  - generic [ref=e300]: 13:16 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Azioni spinte dal Natale grazie alla tregua commerciale Usa-Cina, dollaro forte" [ref=e301] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-azioni-spinte-dal-natale-grazie-alla-tregua-commerciale-usa-cina
                  - strong [ref=e302]: MERCATI GLOBALI-Azioni spinte dal Natale grazie alla tregua commerciale Usa-Cina, dollaro forte
              - generic [ref=e303]:
                - generic [ref=e304]:
                  - generic [ref=e306]: Reuters News
                  - generic [ref=e307]: 08:56 (UTC), 24 Dicembre 2026
                - link "MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ad azioni" [ref=e308] [cursor=pointer]:
                  - /url: /it-it/news/mercati-globali-tregua-commerciale-usa-cina-da-spinta-natalizia-ad-azioni
                  - strong [ref=e309]: MERCATI GLOBALI-Tregua commerciale Usa-Cina dà spinta natalizia ad azioni
              - generic [ref=e310]:
                - generic [ref=e311]:
                  - generic [ref=e313]: Reuters News
                  - generic [ref=e314]: 13:38 (UTC), 23 Dicembre 2026
                - link "PANORAMICA SUI MERCATI AZIONARI STATUNITENSI-Futures azionari Usa riducono guadagni dopo dati economici" [ref=e315] [cursor=pointer]:
                  - /url: /it-it/news/panoramica-sui-mercati-azionari-statunitensi-futures-azionari-usa-riducono-guadagni-dopo
                  - strong [ref=e316]: PANORAMICA SUI MERCATI AZIONARI STATUNITENSI-Futures azionari Usa riducono guadagni dopo dati economici
              - generic [ref=e317]:
                - generic [ref=e318]:
                  - generic [ref=e320]: Reuters News
                  - generic [ref=e321]: 11:31 (UTC), 18 Dicembre 2026
                - link "MORNING BID AMERICAS-Nvidia è fuori dalla lista dei cattivi di Babbo Natale?" [ref=e322] [cursor=pointer]:
                  - /url: /it-it/news/morning-bid-americas-nvidia-e-fuori-dalla-lista-dei-cattivi-di
                  - strong [ref=e323]: MORNING BID AMERICAS-Nvidia è fuori dalla lista dei cattivi di Babbo Natale?
        - complementary [ref=e324]:
          - generic [ref=e325]:
            - generic [ref=e327]:
              - strong [ref=e328]: Mercati correlati
              - generic [ref=e332]:
                - button "I più scambiati" [ref=e333]: I più scambiati
                - button "I migliori rialzi" [ref=e334] [cursor=pointer]: I migliori rialzi
                - button "I peggiori ribassi" [ref=e335] [cursor=pointer]: I peggiori ribassi
                - button "I più volatili" [ref=e336] [cursor=pointer]: I più volatili
              - generic [ref=e337]:
                - generic [ref=e340]:
                  - generic [ref=e342]:
                    - link "US Tech 100" [ref=e343] [cursor=pointer]:
                      - /url: /it-it/markets/indices/us-tech-100-indice-1
                    - generic [ref=e344]: "27744.5"
                  - button "Negozia" [ref=e345] [cursor=pointer]
                - generic [ref=e347]:
                  - generic [ref=e348]:
                    - generic [ref=e350]:
                      - link "Japan 225" [ref=e351] [cursor=pointer]:
                        - /url: /it-it/markets/indices/japan-225-indice-1
                      - generic [ref=e352]: "59872.8"
                    - button "Negozia" [ref=e353] [cursor=pointer]
                  - generic [ref=e354]:
                    - generic [ref=e356]: "-1.4%"
                    - img "Japan 225" [ref=e360]
                - generic [ref=e363]:
                  - generic [ref=e365]:
                    - link "US Wall Street 30" [ref=e366] [cursor=pointer]:
                      - /url: /it-it/markets/indices/us-wall-street-30-indice-1
                    - generic [ref=e367]: "50347.3"
                  - button "Negozia" [ref=e368] [cursor=pointer]
                - generic [ref=e371]:
                  - generic [ref=e373]:
                    - link "Germany 40" [ref=e374] [cursor=pointer]:
                      - /url: /it-it/markets/indices/germany-40-indice-1
                    - generic [ref=e375]: "26327.1"
                  - button "Negozia" [ref=e376] [cursor=pointer]
                - generic [ref=e379]:
                  - generic [ref=e381]:
                    - link "US 500" [ref=e382] [cursor=pointer]:
                      - /url: /it-it/markets/indices/us-500-indice-1
                    - generic [ref=e383]: "7394.4"
                  - button "Negozia" [ref=e384] [cursor=pointer]
            - text: I prezzi delle azioni sono indicativi e possono differire dai prezzi di mercato live.
      - generic [ref=e385]:
        - generic [ref=e386]:
          - generic [ref=e388]:
            - heading "Commenti e valutazioni degli utenti" [level=2] [ref=e389]
            - generic [ref=e390]:
              - text: Consulta i feedback dei nostri clienti
              - superscript [ref=e391]: "1"
              - text: con diversi livelli di esperienza.
          - generic [ref=e392]:
            - region [ref=e393]:
              - generic [ref=e395]:
                - group [ref=e396]:
                  - link [ref=e397] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e400]: 2025-06-04
                    - strong [ref=e401]: M****** D*******
                    - paragraph [ref=e403]: App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza.
                - group [ref=e405]:
                  - link [ref=e406] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e409]: 2025-06-17
                    - strong [ref=e410]: F****
                    - paragraph [ref=e412]: Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata
                - group [ref=e414]:
                  - link [ref=e415] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e418]: 2025-04-08
                    - strong [ref=e419]: M******
                    - paragraph [ref=e421]: Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere.
                - group [ref=e423]:
                  - link [ref=e424] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e427]: 2025-01-30
                    - strong [ref=e428]: B***** A*******
                    - paragraph [ref=e430]: "Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all'assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com."
                - group [ref=e432]:
                  - link [ref=e433] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e436]: 2025-06-27
                    - strong [ref=e437]: G******* D'******
                    - paragraph [ref=e439]: Ottima esperienza, gestione della piattaforma ottima e ottimo il supporto del manager che vi segue in tutto e per tutto, gentilezza e disponibilità per qualsiasi domanda e/o tesi da affrontare con luo. Assolutamente Soddisfatto.
                - group [ref=e441]:
                  - link [ref=e442] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e445]: 2025-06-14
                    - strong [ref=e446]: A****** S******
                    - paragraph [ref=e448]: Broker eccellente, spread bassissimi e enorme scelta di mercati disponibili
                - group [ref=e450]:
                  - link [ref=e451] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e454]: 2025-03-15
                    - strong [ref=e455]: N*******
                    - paragraph [ref=e457]: Facile da usare. Piattaforma molto intuitiva. Non ci sono costi nascosti
                - group [ref=e459]:
                  - link [ref=e460] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e463]: 2025-02-04
                    - strong [ref=e464]: D***** B*******
                    - paragraph [ref=e466]: Ottima applicazione per quanto riguarda il trading, soprattutto molto d'aiuto per imparare partendo da 0. È disponibile sia una modalità con soldi reali, versati dal proprio conto, e una simulata che aiuta moltissimo ad approcciarsi al trading. Consiglio vivamente per chi come me partiva da nozioni fin troppo generiche.
                - group [ref=e468]:
                  - link [ref=e469] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e472]: 2025-02-10
                    - strong [ref=e473]: t*****_****
                    - paragraph [ref=e475]: Sono cliente Capital da qualche mese ormai e mi sono trovato bene fin dall'inizio. Il supporto dalla mia Premium Client Manager Angela Battaglia è eccellente, cordiale, competente e professionale, e il regolare contatto per gli aggiornamenti ha creato in me un senso di tranquillità e soddisfazione. La piattaforma di trading è ottima, veloce nelle operazioni, spread molto buoni, un bel canale di formazione e news, e come ciliegina sulla torta la recente apertura della filiale italiana! 5 stel
                - group [ref=e477]:
                  - link [ref=e478] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e481]: 2024-10-24
                    - strong [ref=e482]: a*******
                    - paragraph [ref=e484]: Ci sta bel broker semplice intuitivo vi consiglio di utilizzarlo in coppia con trading view
                - group [ref=e486]:
                  - link [ref=e487] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e490]: 2025-06-25
                    - strong [ref=e491]: L****
                    - paragraph [ref=e493]: Ho ricevuto un’assistenza dedicata molto professionale da parte di Luca. Il servizio offerto dal broker è stato eccellente e tutto è risultato perfettamente in regola.
                - group [ref=e495]:
                  - link [ref=e496] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e499]: 2025-05-14
                    - strong [ref=e500]: J*** A******** D****
                    - paragraph [ref=e502]: Uso sia il sito che l’app x cell. da circa un Anno. per quanto riguarda quest’ultima, Stupenda! Scorre bene, non si blocca mai. Intuitiva, ben organizzata. I grafici si leggono bene. Il personale è sempre disponibile a qualunque domanda e rispondono in nel giro di pochi minuti. Super consigliata!
                - group [ref=e504]:
                  - link [ref=e505] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e508]: 2025-05-23
                    - strong [ref=e509]: P***
                    - paragraph [ref=e511]: é una buona app i principianti mi sono trovato bene con la demo
                - group [ref=e513]:
                  - link [ref=e514] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e517]: 2025-05-12
                    - strong [ref=e518]: F**** P*****
                    - paragraph [ref=e520]: Applicazione Ben fatta, utile anche per chi sta iniziando, commissioni basse, possibilità di un conto demo, e aggiornamenti frequenti
                - group "1 of 14" [ref=e522]:
                  - link "2025-06-04 M****** D******* App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza." [ref=e523] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e526]: 2025-06-04
                    - strong [ref=e527]: M****** D*******
                    - paragraph [ref=e529]: App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza.
                - group "2 of 14" [ref=e531]:
                  - link "2025-06-17 F**** Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata" [ref=e532] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e535]: 2025-06-17
                    - strong [ref=e536]: F****
                    - paragraph [ref=e538]: Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata
                - group "3 of 14" [ref=e540]:
                  - link "2025-04-08 M****** Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere." [ref=e541] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e544]: 2025-04-08
                    - strong [ref=e545]: M******
                    - paragraph [ref=e547]: Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere.
                - group "4 of 14" [ref=e549]:
                  - 'link "2025-01-30 B***** A******* Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all''assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com." [ref=e550] [cursor=pointer]':
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e553]: 2025-01-30
                    - strong [ref=e554]: B***** A*******
                    - paragraph [ref=e556]: "Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all'assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com."
                - group [ref=e558]:
                  - link [ref=e559] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e562]: 2025-06-27
                    - strong [ref=e563]: G******* D'******
                    - paragraph [ref=e565]: Ottima esperienza, gestione della piattaforma ottima e ottimo il supporto del manager che vi segue in tutto e per tutto, gentilezza e disponibilità per qualsiasi domanda e/o tesi da affrontare con luo. Assolutamente Soddisfatto.
                - group [ref=e567]:
                  - link [ref=e568] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e571]: 2025-06-14
                    - strong [ref=e572]: A****** S******
                    - paragraph [ref=e574]: Broker eccellente, spread bassissimi e enorme scelta di mercati disponibili
                - group [ref=e576]:
                  - link [ref=e577] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e580]: 2025-03-15
                    - strong [ref=e581]: N*******
                    - paragraph [ref=e583]: Facile da usare. Piattaforma molto intuitiva. Non ci sono costi nascosti
                - group [ref=e585]:
                  - link [ref=e586] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e589]: 2025-02-04
                    - strong [ref=e590]: D***** B*******
                    - paragraph [ref=e592]: Ottima applicazione per quanto riguarda il trading, soprattutto molto d'aiuto per imparare partendo da 0. È disponibile sia una modalità con soldi reali, versati dal proprio conto, e una simulata che aiuta moltissimo ad approcciarsi al trading. Consiglio vivamente per chi come me partiva da nozioni fin troppo generiche.
                - group [ref=e594]:
                  - link [ref=e595] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e598]: 2025-02-10
                    - strong [ref=e599]: t*****_****
                    - paragraph [ref=e601]: Sono cliente Capital da qualche mese ormai e mi sono trovato bene fin dall'inizio. Il supporto dalla mia Premium Client Manager Angela Battaglia è eccellente, cordiale, competente e professionale, e il regolare contatto per gli aggiornamenti ha creato in me un senso di tranquillità e soddisfazione. La piattaforma di trading è ottima, veloce nelle operazioni, spread molto buoni, un bel canale di formazione e news, e come ciliegina sulla torta la recente apertura della filiale italiana! 5 stel
                - group [ref=e603]:
                  - link [ref=e604] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e607]: 2024-10-24
                    - strong [ref=e608]: a*******
                    - paragraph [ref=e610]: Ci sta bel broker semplice intuitivo vi consiglio di utilizzarlo in coppia con trading view
                - group [ref=e612]:
                  - link [ref=e613] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e616]: 2025-06-25
                    - strong [ref=e617]: L****
                    - paragraph [ref=e619]: Ho ricevuto un’assistenza dedicata molto professionale da parte di Luca. Il servizio offerto dal broker è stato eccellente e tutto è risultato perfettamente in regola.
                - group [ref=e621]:
                  - link [ref=e622] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e625]: 2025-05-14
                    - strong [ref=e626]: J*** A******** D****
                    - paragraph [ref=e628]: Uso sia il sito che l’app x cell. da circa un Anno. per quanto riguarda quest’ultima, Stupenda! Scorre bene, non si blocca mai. Intuitiva, ben organizzata. I grafici si leggono bene. Il personale è sempre disponibile a qualunque domanda e rispondono in nel giro di pochi minuti. Super consigliata!
                - group [ref=e630]:
                  - link [ref=e631] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e634]: 2025-05-23
                    - strong [ref=e635]: P***
                    - paragraph [ref=e637]: é una buona app i principianti mi sono trovato bene con la demo
                - group [ref=e639]:
                  - link [ref=e640] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e643]: 2025-05-12
                    - strong [ref=e644]: F**** P*****
                    - paragraph [ref=e646]: Applicazione Ben fatta, utile anche per chi sta iniziando, commissioni basse, possibilità di un conto demo, e aggiornamenti frequenti
                - group [ref=e648]:
                  - link [ref=e649] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e652]: 2025-06-04
                    - strong [ref=e653]: M****** D*******
                    - paragraph [ref=e655]: App molto utile per chi inizia da zero. C’è sia la modalità demo che quella con soldi veri, così puoi imparare piano piano. Mi ha aiutato a capire meglio il trading. La consiglio a chi parte senza esperienza.
                - group [ref=e657]:
                  - link [ref=e658] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e661]: 2025-06-17
                    - strong [ref=e662]: F****
                    - paragraph [ref=e664]: Devo dire che non esiste piattaforma piu smart di questa. semplice, efficace, ma sopratutto un call center che funziona, in particolar modo Davide e' una persona che ti spiega quando le tue conoscenze non arrivano. super consigliata
                - group [ref=e666]:
                  - link [ref=e667] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e670]: 2025-04-08
                    - strong [ref=e671]: M******
                    - paragraph [ref=e673]: Considero Capital.com uno dei siti più affidabili nel trading, grazie alla mia pluriennale esperienza con loro. E ancor più ringrazio Angela Battaglia, Premium Client Manager, per la sua assistenza altamente professionale e qualificata. E nulla è più prezioso nel trading di un valido supporto operativo e morale come io ho avuto la possibilità di avere.
                - group [ref=e675]:
                  - link [ref=e676] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e679]: 2025-01-30
                    - strong [ref=e680]: B***** A*******
                    - paragraph [ref=e682]: "Precisione, chiarezza e grande sicurezza. Ecco quello che ho ottenuto da Capital.com. Aggiungo anche: molta attenzione all'assistenza clienti. Sono molto soddisfatto del servizio che offre Capital.com."
                - group [ref=e684]:
                  - link [ref=e685] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e688]: 2025-06-27
                    - strong [ref=e689]: G******* D'******
                    - paragraph [ref=e691]: Ottima esperienza, gestione della piattaforma ottima e ottimo il supporto del manager che vi segue in tutto e per tutto, gentilezza e disponibilità per qualsiasi domanda e/o tesi da affrontare con luo. Assolutamente Soddisfatto.
                - group [ref=e693]:
                  - link [ref=e694] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e697]: 2025-06-14
                    - strong [ref=e698]: A****** S******
                    - paragraph [ref=e700]: Broker eccellente, spread bassissimi e enorme scelta di mercati disponibili
                - group [ref=e702]:
                  - link [ref=e703] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e706]: 2025-03-15
                    - strong [ref=e707]: N*******
                    - paragraph [ref=e709]: Facile da usare. Piattaforma molto intuitiva. Non ci sono costi nascosti
                - group [ref=e711]:
                  - link [ref=e712] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e715]: 2025-02-04
                    - strong [ref=e716]: D***** B*******
                    - paragraph [ref=e718]: Ottima applicazione per quanto riguarda il trading, soprattutto molto d'aiuto per imparare partendo da 0. È disponibile sia una modalità con soldi reali, versati dal proprio conto, e una simulata che aiuta moltissimo ad approcciarsi al trading. Consiglio vivamente per chi come me partiva da nozioni fin troppo generiche.
                - group [ref=e720]:
                  - link [ref=e721] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e724]: 2025-02-10
                    - strong [ref=e725]: t*****_****
                    - paragraph [ref=e727]: Sono cliente Capital da qualche mese ormai e mi sono trovato bene fin dall'inizio. Il supporto dalla mia Premium Client Manager Angela Battaglia è eccellente, cordiale, competente e professionale, e il regolare contatto per gli aggiornamenti ha creato in me un senso di tranquillità e soddisfazione. La piattaforma di trading è ottima, veloce nelle operazioni, spread molto buoni, un bel canale di formazione e news, e come ciliegina sulla torta la recente apertura della filiale italiana! 5 stel
                - group [ref=e729]:
                  - link [ref=e730] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e733]: 2024-10-24
                    - strong [ref=e734]: a*******
                    - paragraph [ref=e736]: Ci sta bel broker semplice intuitivo vi consiglio di utilizzarlo in coppia con trading view
                - group [ref=e738]:
                  - link [ref=e739] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e742]: 2025-06-25
                    - strong [ref=e743]: L****
                    - paragraph [ref=e745]: Ho ricevuto un’assistenza dedicata molto professionale da parte di Luca. Il servizio offerto dal broker è stato eccellente e tutto è risultato perfettamente in regola.
                - group [ref=e747]:
                  - link [ref=e748] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e751]: 2025-05-14
                    - strong [ref=e752]: J*** A******** D****
                    - paragraph [ref=e754]: Uso sia il sito che l’app x cell. da circa un Anno. per quanto riguarda quest’ultima, Stupenda! Scorre bene, non si blocca mai. Intuitiva, ben organizzata. I grafici si leggono bene. Il personale è sempre disponibile a qualunque domanda e rispondono in nel giro di pochi minuti. Super consigliata!
                - group [ref=e756]:
                  - link [ref=e757] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e760]: 2025-05-23
                    - strong [ref=e761]: P***
                    - paragraph [ref=e763]: é una buona app i principianti mi sono trovato bene con la demo
                - group [ref=e765]:
                  - link [ref=e766] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e769]: 2025-05-12
                    - strong [ref=e770]: F**** P*****
                    - paragraph [ref=e772]: Applicazione Ben fatta, utile anche per chi sta iniziando, commissioni basse, possibilità di un conto demo, e aggiornamenti frequenti
              - generic:
                - button "Go to last slide" [ref=e774] [cursor=pointer]
                - button "Next slide" [ref=e775] [cursor=pointer]
            - paragraph [ref=e776]: Sono riportate le nostre recensioni a 4 e 5 stelle. I dati individuali dell'utente sono stati intenzionalmente resi anonimi al fine di salvaguardare la sua privacy, in ottemperanza alle prescrizioni del GDPR.
          - generic [ref=e778]:
            - link "4.5" [ref=e779] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e782]: "4.5"
            - link "Valutazioni e Recensioni 4.7" [ref=e785] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e787]: Valutazioni e Recensioni
              - strong [ref=e789]: "4.7"
            - link "Valutazioni e Recensioni 4.6" [ref=e792] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e794]: Valutazioni e Recensioni
              - strong [ref=e796]: "4.6"
            - link "4.6" [ref=e799] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e802]: "4.6"
        - generic [ref=e806]:
          - heading "Tre passaggi per iniziare" [level=2] [ref=e808]
          - generic [ref=e809]:
            - button "1. Crea il tuo account (previa verifica dei requisiti)" [ref=e811] [cursor=pointer]
            - generic [ref=e814]: 1. Crea il tuo account (previa verifica dei requisiti)
            - generic [ref=e815]: 2. Effettua un deposito nel modo che preferisci
            - generic [ref=e816]: 3. Inizia quando sei pronto
  - contentinfo [ref=e818]:
    - generic [ref=e819]:
      - link "Capital.com" [ref=e820] [cursor=pointer]:
        - /url: /it-it
        - img [ref=e821]
      - generic [ref=e825]:
        - link [ref=e826] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcomitalia
        - link [ref=e827] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e828] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom_it/
        - link [ref=e829] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitalcom_Italia/videos
      - generic [ref=e830]:
        - link "App Store" [ref=e831] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e832] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e833] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=8bf96567-2b18-49c4-85a3-81bea52354eb&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e834]:
      - generic [ref=e835]:
        - generic [ref=e836]:
          - generic [ref=e837]:
            - generic [ref=e838]: "Paese / Regione:"
            - button "Italy" [ref=e839] [cursor=pointer]:
              - generic [ref=e841]: Italy
          - generic [ref=e842]: •
          - generic [ref=e843]:
            - generic [ref=e844]: "Lingua:"
            - button "Italian" [ref=e845] [cursor=pointer]:
              - generic [ref=e846]: Italian
        - generic [ref=e847]:
          - generic [ref=e848]: "Contattaci allo:"
          - link "+39 0287362646" [ref=e851] [cursor=pointer]:
            - /url: tel:+39 0287362646
            - strong [ref=e852]: +39 0287362646
            - strong
          - generic [ref=e853]: •
          - link "support@capital.com" [ref=e855] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e856]: support@capital.com
      - generic [ref=e857]:
        - generic [ref=e858]:
          - strong [ref=e860]: Trading e investimenti
          - generic [ref=e861]:
            - generic [ref=e862]:
              - generic [ref=e863]: Investimento
              - link "Investi in azioni" [ref=e866] [cursor=pointer]:
                - /url: /it-it/ways-to-trade/stocks-and-etfs
            - generic [ref=e867]:
              - generic [ref=e868]: Trading
              - generic [ref=e869]:
                - link "Fai trading di CFD" [ref=e871] [cursor=pointer]:
                  - /url: /it-it/ways-to-trade/cfd-trading
                - link "Trading sulle knock out" [ref=e873] [cursor=pointer]:
                  - /url: /it-it/ways-to-trade/knock-outs
                - link "Account demo" [ref=e875] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/demo-account
                - link "Account Pro" [ref=e877] [cursor=pointer]:
                  - /url: /it-it/professional-clients
            - generic [ref=e878]:
              - generic [ref=e879]: Piattaforme di trading
              - generic [ref=e880]:
                - link "Piattaforma web" [ref=e882] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/web-platform
                - link "App per dispositivi mobili" [ref=e884] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mobile-apps
                - link "TradingView" [ref=e886] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/trading-view
                - link "MT4" [ref=e888] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mt4
                - link "MT5" [ref=e890] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mt5
            - generic [ref=e891]:
              - generic [ref=e892]: Impara
              - generic [ref=e893]:
                - link "Strategie di Trading" [ref=e895] [cursor=pointer]:
                  - /url: /it-it/learn/trading-strategies
                - link "Analisi tecnica" [ref=e897] [cursor=pointer]:
                  - /url: /it-it/learn/technical-analysis
                - link "Psicologia del trading" [ref=e899] [cursor=pointer]:
                  - /url: /it-it/learn/trading-psychology
                - link "Impara" [ref=e901] [cursor=pointer]:
                  - /url: /it-it/learn
                - link "Webinars" [ref=e903] [cursor=pointer]:
                  - /url: /it-it/learn/webinars
                - link "Eventi Formativi" [ref=e905] [cursor=pointer]:
                  - /url: /it-it/exclusive-events-italy
                - link "Guide ai mercati" [ref=e907] [cursor=pointer]:
                  - /url: /it-it/learn/market-guides
                - link "Glossario finanziario" [ref=e909] [cursor=pointer]:
                  - /url: /it-it/learn/glossary
                - link "Trading sulle IPO" [ref=e911] [cursor=pointer]:
                  - /url: /it-it/learn/ipo
        - generic [ref=e912]:
          - strong [ref=e914]: Mercati
          - generic [ref=e915]:
            - generic [ref=e916]:
              - generic [ref=e917]: I nostri mercati
              - generic [ref=e918]:
                - link "Mercati" [ref=e920] [cursor=pointer]:
                  - /url: /it-it/markets
                - link "Forex" [ref=e922] [cursor=pointer]:
                  - /url: /it-it/markets/forex
                - link "Azioni" [ref=e924] [cursor=pointer]:
                  - /url: /it-it/markets/shares
                - link "Indici" [ref=e926] [cursor=pointer]:
                  - /url: /it-it/markets/indices
                - link "Materie prime" [ref=e928] [cursor=pointer]:
                  - /url: /it-it/markets/commodities
                - link "Criptovalute" [ref=e930] [cursor=pointer]:
                  - /url: /it-it/markets/cryptocurrencies
                - link "Obbligazioni" [ref=e932] [cursor=pointer]:
                  - /url: /it-it/markets/bonds
                - link "Tassi di interesse" [ref=e934] [cursor=pointer]:
                  - /url: /it-it/markets/interest-rates
            - generic [ref=e935]:
              - generic [ref=e936]: Informazioni mercato
              - generic [ref=e937]:
                - link "Analisi e Newsroom" [ref=e939] [cursor=pointer]:
                  - /url: /it-it/analysis
                - link "Prezzi di mercato" [ref=e941] [cursor=pointer]:
                  - /url: /it-it/about-us/how-our-markets-are-priced
        - link "Costi" [ref=e944] [cursor=pointer]:
          - /url: /it-it/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e945]: Costi
        - generic [ref=e946]:
          - strong [ref=e948]: Chi siamo
          - generic [ref=e949]:
            - generic [ref=e950]:
              - generic [ref=e951]: Chi siamo
              - generic [ref=e952]:
                - link "Informazioni" [ref=e954] [cursor=pointer]:
                  - /url: /it-it/about-us
                - link "I nostri uffici" [ref=e956] [cursor=pointer]:
                  - /url: /it-it/about-us/our-offices
                - link "Capital.com è sicuro?" [ref=e958] [cursor=pointer]:
                  - /url: /it-it/security-measures
                - link "Il nostro modello di business" [ref=e960] [cursor=pointer]:
                  - /url: /it-it/about-us/how-capital-makes-money
            - generic [ref=e961]:
              - generic [ref=e962]: Lavora con noi
              - link "Carriere" [ref=e965] [cursor=pointer]:
                - /url: /it-it/about-us/careers
            - generic [ref=e966]:
              - generic [ref=e967]: Richiedi assistenza
              - generic [ref=e968]:
                - link "Centro assistenza" [ref=e970] [cursor=pointer]:
                  - /url: /it-it/help
                - link "Vulnerabilità del cliente" [ref=e972] [cursor=pointer]:
                  - /url: /it-it/help/client-vulnerability
                - link "Contattaci" [ref=e974] [cursor=pointer]:
                  - /url: /it-it/contact-us
                - link "Protezione dalle truffe" [ref=e976] [cursor=pointer]:
                  - /url: /it-it/help/scam-protection
            - generic [ref=e977]:
              - generic [ref=e978]: Documenti legali
              - generic [ref=e979]:
                - link "Documenti legali" [ref=e981] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies
                - link "Procedura di gestione dei reclami - Capital Com Group Ltd" [ref=e983] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies/complaints-procedure-cceu
                - link "Procedura per i reclami - Capital Com SV Investments Limited" [ref=e985] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies/complaints-procedure
                - 'link "Compliance e aspetti normativi: trading di CFD" [ref=e987] [cursor=pointer]':
                  - /url: /it-it/terms-and-policies/compliance-and-legals
    - generic [ref=e989]:
      - paragraph [ref=e990]:
        - text: "Capital Com SV Investments Limited:"
        - text: I CFD sono strumenti complessi e comportano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria. Il
        - strong [ref=e993]: 73 %
        - text: dei conti degli investitori al dettaglio perde denaro nelle negoziazioni in CFD con questo fornitore
        - generic [ref=e994]: .
        - text: Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - generic [ref=e995]:
          - link "Informativa sui rischi" [ref=e996] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
          - text: .
      - paragraph [ref=e997]:
        - text: "Capital Com Group Ltd:"
        - text: I CFD sono strumenti complessi e presentano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria. Il
        - strong [ref=e998]: 74-89 %
        - text: dei conti degli investitori al dettaglio subisce perdite monetarie in seguito a negoziazione in CFD. Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - generic [ref=e999]:
          - link "Informativa sui rischi" [ref=e1000] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
          - text: .
      - paragraph [ref=e1001]:
        - text: "Avvertenza sui rischi: Il valore delle azioni e degli ETF acquistati mediante un account di negoziazione azionaria può aumentare o diminuire, motivo per cui è insito il rischio di guadagnare meno di quanto investito inizialmente. Le performance passate non costituiscono un indicatore affidabile dell'andamento futuro."
        - text: Gli strumenti over-the-counter non-deliverable, come le opzioni knock-out e i CFD, sono prodotti finanziari complessi associati a un rischio elevato di perdita dell’intero capitale investito. Tali prodotti non sono indicati per tutti gli investitori, in quanto possono tradursi sia in profitti che in perdite ingenti. Prima di iniziare a praticare questa tipologia di trading, occorre valutare attentamente se si comprendono le modalità operative di tali strumenti e se ci si può permettere di correre l'elevato rischio di perdere il proprio denaro.
        - text: Per i clienti professionali, è insito il rischio di perdere più di quanto depositato inizialmente. Le informazioni riportate in questo sito hanno carattere generale e non tengono conto della situazione finanziaria, degli obiettivi o delle esigenze individuali. Si raccomanda di consultare attentamente i documenti legali e di assicurarsi di aver compreso appieno i rischi insiti prima di prendere qualsivoglia decisione di trading. Si consiglia di far uso dei servizi didattici messi a disposizione dalla società, così da acquisire consapevolezza dei rischi prima di iniziare a effettuare operazioni di trading.
      - paragraph [ref=e1002]:
        - strong [ref=e1003]: Avviso
        - text: ": capital.com è l'unico dominio web ufficiale di entrambe le società sopra indicate, come è possibile verificare sul sito ufficiale della CySEC (www.cysec.gov.cy). Tutte le pagine web e i servizi ufficiali di Capital.com, comprese le versioni nelle lingue locali (ad esempio, capital.com/it-it/), sono ospitati su capital.com o sui suoi sottodomini (indirizzi web che terminano con \".capital.com\", ad esempio, help.capital.com). Nessuna delle due società è collegata ad alcun altro dominio o sito web che affermi di rappresentarla e non ne è responsabile."
      - paragraph [ref=e1004]: "Capital Com SV Investments Limited è una società costituita nella Repubblica di Cipro, con numero di registrazione HE 354252, autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (numero di licenza: 319/17). Sede legale: 66 Christaki Kranou, 7° piano, City Tower, 4042, Germasogeia, Limassol, Cipro."
      - paragraph [ref=e1005]: "Capital Com Group Ltd è una società costituita nella Repubblica di Cipro, con numero di registrazione ΗΕ 446198, autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (numero di licenza: 463/25). Sede legale: 66 Christaki Kranou, 7° piano, City Tower, 4042, Germasogeia, Limassol, Cipro."
      - paragraph [ref=e1006]: Le informazioni riportate su questo sito non sono rivolte ai residenti di Stati Uniti, Canada e Belgio, o di qualsivoglia altro Paese al di fuori del SEE, e non sono concepite per la distribuzione o l’utilizzo da parte di soggetti di Paesi o giurisdizioni in cui tale distribuzione o utilizzo contravvengono alle normative o alle disposizioni localmente vigenti.
    - generic [ref=e1007]:
      - paragraph [ref=e1008]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e1009]:
        - link "Mappa del sito" [ref=e1010] [cursor=pointer]:
          - /url: /it-it/sitemap
        - link "Impostazioni dei cookie" [ref=e1011] [cursor=pointer]:
          - /url: ""
        - link "Regolamentazioni" [ref=e1012] [cursor=pointer]:
          - /url: /it-it/terms-and-policies/regulations
        - link "Termini e condizioni" [ref=e1013] [cursor=pointer]:
          - /url: /it-it/terms-and-policies
        - link "Procedura per i reclami" [ref=e1014] [cursor=pointer]:
          - /url: /it-it/terms-and-policies/complaints-procedures
  - button [ref=e1015] [cursor=pointer]
  - alert [ref=e1017]: Negozia US Tech 100 - US100 CFD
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