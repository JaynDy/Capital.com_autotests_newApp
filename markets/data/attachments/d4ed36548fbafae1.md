# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> interestRates page | tradingInstrument | shortPositionGoToPlatformBtn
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
      - <span>CFDs sind komplexe Instrumente und beinhalten weg…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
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
      - <span>CFDs sind komplexe Instrumente und beinhalten weg…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFDs sind komplexe Instrumente und beinhalten weg…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFDs sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Zwischen 74 % und 89 % der Kleinanlegerkonten verlieren beim Handel mit CFD Geld
          - text: .
        - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren. Bitte beachten Sie unsere
        - link "Risikoaufklärung" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /de-de
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Handel & Investment" [ref=e22]:
            - button "Handel & Investment" [ref=e23]:
              - generic [ref=e24]: Handel & Investment
          - button "Märkte" [ref=e25]:
            - button "Märkte" [ref=e26]:
              - generic [ref=e27]: Märkte
          - link "Preisgestaltung" [ref=e30] [cursor=pointer]:
            - /url: /de-de/ways-to-trade/fees-and-charges/stocks
          - button "Über uns" [ref=e31]:
            - button "Über uns" [ref=e32]:
              - generic [ref=e33]: Über uns
        - button "de" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: de
      - generic [ref=e38]:
        - button "Anmelden" [ref=e39] [cursor=pointer]: Anmelden
        - button "Konto eröffnen" [ref=e40] [cursor=pointer]: Konto eröffnen
  - generic [ref=e41]:
    - paragraph [ref=e44]:
      - generic [ref=e45]:
        - link "Startseite" [ref=e46] [cursor=pointer]:
          - /url: /de-de
        - text: •
      - generic [ref=e47]:
        - link "Märkte" [ref=e48] [cursor=pointer]:
          - /url: /de-de/markets
        - text: •
      - generic [ref=e49]:
        - link "Zinssätze" [ref=e50] [cursor=pointer]:
          - /url: /de-de/markets/interest-rates
        - text: •
      - text: Euribor Future
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Handeln Euribor Future - FEIU2027 CFD" [level=1] [ref=e58]
          - button "Zu Favoriten hinzufügen" [ref=e59] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "96.76"
                - generic [ref=e65]: "-0.01%"
              - link [ref=e66] [cursor=pointer]:
                - /url: ""
            - generic [ref=e67]:
              - generic [ref=e68]:
                - generic [ref=e69]:
                  - button "1M" [ref=e70]
                  - button "5M" [ref=e71] [cursor=pointer]
                  - button "15M" [ref=e72] [cursor=pointer]
                  - button "30Min." [ref=e73] [cursor=pointer]
                  - button "1St." [ref=e74] [cursor=pointer]
                  - button "4St." [ref=e75] [cursor=pointer]
                  - button "1T" [ref=e76] [cursor=pointer]
                  - button "1W" [ref=e77] [cursor=pointer]
                - img "FEIU2027" [ref=e79]
              - button "Detaillierten Chart anzeigen" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Verkaufen 96.76" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=5952189017118034
                  - text: Verkaufen
                  - generic [ref=e84]: "96.76"
                - link "Kaufen 96.78" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=5952189017118034
                  - text: Kaufen
                  - generic [ref=e86]: "96.78"
                - generic [ref=e87]: "0.02"
              - generic [ref=e88]:
                - generic [ref=e89]: "Niedrig: 96.75"
                - generic [ref=e90]: "Hoch: 96.79"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Verkäufer:"
                  - generic [ref=e96]: 20%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Käufer:"
                  - generic [ref=e99]: 80%
            - generic [ref=e100]:
              - button "Markt-Handelzeiten (UTC)" [ref=e103]:
                - generic [ref=e105] [cursor=pointer]:
                  - paragraph [ref=e106]: Markt-Handelzeiten (UTC)
                  - strong [ref=e107]: Jetzt öffnen
              - strong [ref=e109]: Frühere Wertentwicklungen sind kein zuverlässiger Indikator für zukünftige Ergebnisse. Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
          - generic [ref=e110]:
            - generic [ref=e112]:
              - button "Zusammenfassung" [ref=e113]: Zusammenfassung
              - button "Historische Daten" [ref=e114] [cursor=pointer]: Historische Daten
            - generic [ref=e118]:
              - strong [ref=e119]: Trading-Bedingungen
              - table [ref=e120]:
                - rowgroup [ref=e121]:
                  - 'row "Typ Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung. Erfahren Sie mehr über: CFDs CFD" [ref=e122]':
                    - 'cell "Typ Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung. Erfahren Sie mehr über: CFDs CFD" [ref=e123]':
                      - generic [ref=e124]:
                        - generic [ref=e125] [cursor=pointer]:
                          - generic [ref=e127]: Typ
                          - generic [ref=e130]:
                            - generic [ref=e131]: Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung.
                            - generic [ref=e132]:
                              - generic [ref=e133]: "Erfahren Sie mehr über:"
                              - link "CFDs" [ref=e134]:
                                - /url: /de-de/ways-to-trade/cfd-trading
                                - generic [ref=e135]: CFDs
                        - generic [ref=e136]: CFD
                  - row "Spread 0.02" [ref=e137]:
                    - cell "Spread" [ref=e138]
                    - cell "0.02" [ref=e139]
                  - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition €1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-€0.55) Positionsgröße mit Hebelwirkung ~€5,000.00 Geld aus Hebelwirkung ~ €4,000.00 Zur Plattform -0.01096%" [ref=e140]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition €1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-€0.55) Positionsgröße mit Hebelwirkung ~€5,000.00 Geld aus Hebelwirkung ~ €4,000.00 Zur Plattform" [ref=e141]:
                      - generic [ref=e142] [cursor=pointer]:
                        - generic [ref=e144]: Anpassung der Übernachtfinanzierung für eine Long-Position
                        - generic [ref=e146]:
                          - strong [ref=e147]: Anpassung der Übernachtfinanzierung für eine Long-Position
                          - table [ref=e149]
                          - separator [ref=e150]
                          - generic [ref=e151]:
                            - table [ref=e152]:
                              - rowgroup [ref=e153]:
                                - row "Margin. Ihre Investition €1,000.00" [ref=e154]:
                                  - cell "Margin. Ihre Investition" [ref=e155]:
                                    - generic [ref=e156]: Margin. Ihre Investition
                                  - cell "€1,000.00" [ref=e158]
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-€0.55)" [ref=e159]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e160]:
                                    - generic [ref=e161]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e163]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01096 % (-€0.55)" [ref=e164]:
                                    - generic [ref=e165]: "-0.01096 %"
                                    - generic [ref=e166]: (-€0.55)
                            - paragraph [ref=e167]:
                              - strong [ref=e168]: Positionsgröße mit Hebelwirkung ~€5,000.00
                            - paragraph [ref=e169]:
                              - strong [ref=e170]: Geld aus Hebelwirkung ~ €4,000.00
                          - separator [ref=e171]
                          - link "Zur Plattform" [ref=e173]:
                            - /url: ""
                            - generic [ref=e174]: Zur Plattform
                    - cell "-0.01096%" [ref=e175]:
                      - generic [ref=e176]: "-0.01096%"
                  - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition €1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-€0.55) Positionsgröße mit Hebelwirkung ~€5,000.00 Geld aus Hebelwirkung ~ €4,000.00 Zur Plattform -0.01096%" [ref=e177]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition €1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-€0.55) Positionsgröße mit Hebelwirkung ~€5,000.00 Geld aus Hebelwirkung ~ €4,000.00 Zur Plattform" [ref=e178]:
                      - generic [ref=e179] [cursor=pointer]:
                        - generic [ref=e181]: Anpassung der Übernachtfinanzierung für eine Short-Position
                        - generic [ref=e183]:
                          - strong [ref=e184]: Anpassung der Übernachtfinanzierung für eine Short-Position
                          - table [ref=e186]
                          - separator [ref=e187]
                          - generic [ref=e188]:
                            - table [ref=e189]:
                              - rowgroup [ref=e190]:
                                - row "Margin. Ihre Investition €1,000.00" [ref=e191]:
                                  - cell "Margin. Ihre Investition" [ref=e192]:
                                    - generic [ref=e193]: Margin. Ihre Investition
                                  - cell "€1,000.00" [ref=e195]
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-€0.55)" [ref=e196]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e197]:
                                    - generic [ref=e198]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e200]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01096 % (-€0.55)" [ref=e201]:
                                    - generic [ref=e202]: "-0.01096 %"
                                    - generic [ref=e203]: (-€0.55)
                            - paragraph [ref=e204]:
                              - strong [ref=e205]: Positionsgröße mit Hebelwirkung ~€5,000.00
                            - paragraph [ref=e206]:
                              - strong [ref=e207]: Geld aus Hebelwirkung ~ €4,000.00
                          - separator [ref=e208]
                          - link "Zur Plattform" [ref=e210]:
                            - /url: ""
                            - generic [ref=e211]: Zur Plattform
                    - cell "-0.01096%" [ref=e212]:
                      - generic [ref=e213]: "-0.01096%"
                  - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e214]:
                    - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e215]
                    - cell "22:00 (UTC)" [ref=e216]
                  - row "Währung EUR" [ref=e217]:
                    - cell "Währung" [ref=e218]
                    - cell "EUR" [ref=e219]
                  - row "Mind.-Handelsmenge 0.1" [ref=e220]:
                    - cell "Mind.-Handelsmenge" [ref=e221]
                    - cell "0.1" [ref=e222]
                  - row "Margin 20.00%" [ref=e223]:
                    - cell "Margin" [ref=e224]
                    - cell "20.00%" [ref=e225]:
                      - generic [ref=e226]: 20.00%
                  - row "Börse" [ref=e227]:
                    - cell "Börse" [ref=e228]
                    - cell [ref=e229]
                  - row "Provision auf Trade1 0%" [ref=e230]:
                    - cell "Provision auf Trade1" [ref=e231]:
                      - text: Provision auf Trade
                      - superscript [ref=e232]: "1"
                    - cell "0%" [ref=e233]
                  - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.1%" [ref=e234]:
                    - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e235]:
                      - generic [ref=e236] [cursor=pointer]:
                        - generic [ref=e238]: Garantierte Stop-Prämie
                        - generic [ref=e241]: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details.
                    - cell "0.1%" [ref=e242]:
                      - generic [ref=e243]: 0.1%
              - paragraph [ref=e244]:
                - generic [ref=e245]:
                  - superscript [ref=e246]: "1"
                  - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den Kosten und Gebühren auf unserer Webseite
      - generic [ref=e248]:
        - main [ref=e249]:
          - generic [ref=e251]:
            - heading "Handeln Euribor Future - FEIU2027" [level=2] [ref=e252]
            - text: Euribor - Sep 2027
        - complementary [ref=e253]:
          - generic [ref=e254]:
            - generic [ref=e256]:
              - strong [ref=e257]: Verwandte Märkte
              - generic [ref=e261]:
                - button "Die meistgehandelten" [ref=e262]: Die meistgehandelten
                - button "Top-Aufsteiger" [ref=e263] [cursor=pointer]: Top-Aufsteiger
                - button "Top-Absteiger" [ref=e264] [cursor=pointer]: Top-Absteiger
                - button "Die volatilsten" [ref=e265] [cursor=pointer]: Die volatilsten
              - generic [ref=e266]:
                - generic [ref=e269]:
                  - generic [ref=e271]:
                    - link "Euribor - Sep 2027" [ref=e272] [cursor=pointer]:
                      - /url: /de-de/markets/interest-rates/euribor-sep-2027
                    - generic [ref=e273]: "96.78"
                  - button "Handeln" [ref=e274] [cursor=pointer]
                - generic [ref=e276]:
                  - generic [ref=e277]:
                    - generic [ref=e279]:
                      - link "Euribor - Mar 2027" [ref=e280] [cursor=pointer]:
                        - /url: /de-de/markets/interest-rates/euribor-future
                      - generic [ref=e281]: "96.94"
                    - button "Handeln" [ref=e282] [cursor=pointer]
                  - generic [ref=e283]:
                    - generic [ref=e285]: 0.03%
                    - img "Euribor Future" [ref=e289]
                - generic [ref=e292]:
                  - generic [ref=e294]:
                    - link "Euribor - Jun 2027" [ref=e295] [cursor=pointer]:
                      - /url: /de-de/markets/interest-rates/euribor-jun-2027
                    - generic [ref=e296]: "96.81"
                  - button "Handeln" [ref=e297] [cursor=pointer]
                - generic [ref=e300]:
                  - generic [ref=e302]:
                    - link "3-month SONIA - Jun 2027" [ref=e303] [cursor=pointer]:
                      - /url: /de-de/markets/interest-rates/3-month-sonia-jun-2027
                    - generic [ref=e304]: "95.4800"
                  - button "Handeln" [ref=e305] [cursor=pointer]
                - generic [ref=e308]:
                  - generic [ref=e310]:
                    - link "3-month SONIA - Mar 2027" [ref=e311] [cursor=pointer]:
                      - /url: /de-de/markets/interest-rates/3-month-sonia-future-4
                    - generic [ref=e312]: "95.6475"
                  - button "Handeln" [ref=e313] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e314]:
        - generic [ref=e315]:
          - generic [ref=e317]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e318]
            - generic [ref=e319]:
              - text: Feedback unserer Kunden
              - superscript [ref=e320]: "1"
              - text: ", unabhängig von ihrem Erfahrungsstand."
          - generic [ref=e321]:
            - region [ref=e322]:
              - generic [ref=e324]:
                - group [ref=e325]:
                  - link [ref=e326] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e329]: 2025-06-04
                    - strong [ref=e330]: T***
                    - paragraph [ref=e332]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e334]:
                  - link [ref=e335] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e338]: 2025-06-02
                    - strong [ref=e339]: L******
                    - paragraph [ref=e341]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e343]:
                  - link [ref=e344] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e347]: 2025-03-02
                    - strong [ref=e348]: C***********
                    - paragraph [ref=e350]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e352]:
                  - link [ref=e353] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e356]: 2025-04-09
                    - strong [ref=e357]: r******
                    - paragraph [ref=e359]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e361]:
                  - link [ref=e362] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e365]: 2025-06-16
                    - strong [ref=e366]: K** G*******
                    - paragraph [ref=e368]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e370]:
                  - link [ref=e371] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e374]: 2025-06-27
                    - strong [ref=e375]: W******* W*******
                    - paragraph [ref=e377]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e379]:
                  - link [ref=e380] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e383]: 2025-05-30
                    - strong [ref=e384]: b***********
                    - paragraph [ref=e386]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e388]:
                  - link [ref=e389] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e392]: 2025-03-13
                    - strong [ref=e393]: S***** T*
                    - paragraph [ref=e395]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e397]:
                  - link [ref=e398] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e401]: 2025-07-02
                    - strong [ref=e402]: s****************
                    - paragraph [ref=e404]: Reviews for the homepages Reviews for the homepages 100% To comply with policies, fill in missing fields. D2 Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien . Summarize this table Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es
                - group [ref=e406]:
                  - link [ref=e407] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e410]: 2025-05-19
                    - strong [ref=e411]: N****** W*****
                    - paragraph [ref=e413]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e415]:
                  - link [ref=e416] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e419]: 2025-06-05
                    - strong [ref=e420]: K****
                    - paragraph [ref=e422]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e424]:
                  - link [ref=e425] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e428]: 2025-07-02
                    - strong [ref=e429]: L*** B******
                    - paragraph [ref=e431]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e433]:
                  - link [ref=e434] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e437]: 2025-04-25
                    - strong [ref=e438]: B****** P*************
                    - paragraph [ref=e440]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group "1 of 13" [ref=e442]:
                  - link "2025-06-04 T*** Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️" [ref=e443] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e446]: 2025-06-04
                    - strong [ref=e447]: T***
                    - paragraph [ref=e449]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group "2 of 13" [ref=e451]:
                  - link "2025-06-02 L****** Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus." [ref=e452] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e455]: 2025-06-02
                    - strong [ref=e456]: L******
                    - paragraph [ref=e458]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group "3 of 13" [ref=e460]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e461] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e464]: 2025-03-02
                    - strong [ref=e465]: C***********
                    - paragraph [ref=e467]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group "4 of 13" [ref=e469]:
                  - link "2025-04-09 r****** Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare." [ref=e470] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e473]: 2025-04-09
                    - strong [ref=e474]: r******
                    - paragraph [ref=e476]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e478]:
                  - link [ref=e479] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e482]: 2025-06-16
                    - strong [ref=e483]: K** G*******
                    - paragraph [ref=e485]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e487]:
                  - link [ref=e488] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e491]: 2025-06-27
                    - strong [ref=e492]: W******* W*******
                    - paragraph [ref=e494]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e496]:
                  - link [ref=e497] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e500]: 2025-05-30
                    - strong [ref=e501]: b***********
                    - paragraph [ref=e503]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e505]:
                  - link [ref=e506] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e509]: 2025-03-13
                    - strong [ref=e510]: S***** T*
                    - paragraph [ref=e512]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e514]:
                  - link [ref=e515] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e518]: 2025-07-02
                    - strong [ref=e519]: s****************
                    - paragraph [ref=e521]: Reviews for the homepages Reviews for the homepages 100% To comply with policies, fill in missing fields. D2 Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien . Summarize this table Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es
                - group [ref=e523]:
                  - link [ref=e524] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e527]: 2025-05-19
                    - strong [ref=e528]: N****** W*****
                    - paragraph [ref=e530]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e532]:
                  - link [ref=e533] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e536]: 2025-06-05
                    - strong [ref=e537]: K****
                    - paragraph [ref=e539]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e541]:
                  - link [ref=e542] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e545]: 2025-07-02
                    - strong [ref=e546]: L*** B******
                    - paragraph [ref=e548]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e550]:
                  - link [ref=e551] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e554]: 2025-04-25
                    - strong [ref=e555]: B****** P*************
                    - paragraph [ref=e557]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e559]:
                  - link [ref=e560] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e563]: 2025-06-04
                    - strong [ref=e564]: T***
                    - paragraph [ref=e566]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e568]:
                  - link [ref=e569] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e572]: 2025-06-02
                    - strong [ref=e573]: L******
                    - paragraph [ref=e575]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e577]:
                  - link [ref=e578] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e581]: 2025-03-02
                    - strong [ref=e582]: C***********
                    - paragraph [ref=e584]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e586]:
                  - link [ref=e587] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e590]: 2025-04-09
                    - strong [ref=e591]: r******
                    - paragraph [ref=e593]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e595]:
                  - link [ref=e596] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e599]: 2025-06-16
                    - strong [ref=e600]: K** G*******
                    - paragraph [ref=e602]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e604]:
                  - link [ref=e605] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e608]: 2025-06-27
                    - strong [ref=e609]: W******* W*******
                    - paragraph [ref=e611]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e613]:
                  - link [ref=e614] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e617]: 2025-05-30
                    - strong [ref=e618]: b***********
                    - paragraph [ref=e620]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e622]:
                  - link [ref=e623] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e626]: 2025-03-13
                    - strong [ref=e627]: S***** T*
                    - paragraph [ref=e629]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e631]:
                  - link [ref=e632] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e635]: 2025-07-02
                    - strong [ref=e636]: s****************
                    - paragraph [ref=e638]: Reviews for the homepages Reviews for the homepages 100% To comply with policies, fill in missing fields. D2 Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien . Summarize this table Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es
                - group [ref=e640]:
                  - link [ref=e641] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e644]: 2025-05-19
                    - strong [ref=e645]: N****** W*****
                    - paragraph [ref=e647]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e649]:
                  - link [ref=e650] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e653]: 2025-06-05
                    - strong [ref=e654]: K****
                    - paragraph [ref=e656]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e658]:
                  - link [ref=e659] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e662]: 2025-07-02
                    - strong [ref=e663]: L*** B******
                    - paragraph [ref=e665]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e667]:
                  - link [ref=e668] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e671]: 2025-04-25
                    - strong [ref=e672]: B****** P*************
                    - paragraph [ref=e674]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
              - generic:
                - button "Go to last slide" [ref=e676] [cursor=pointer]
                - button "Next slide" [ref=e677] [cursor=pointer]
            - paragraph [ref=e678]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e680]:
            - link "4.5" [ref=e681] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e684]: "4.5"
            - link "Bewertungen 4.7" [ref=e687] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e689]: Bewertungen
              - strong [ref=e691]: "4.7"
            - link "Bewertungen 4.6" [ref=e694] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e696]: Bewertungen
              - strong [ref=e698]: "4.6"
            - link "4.6" [ref=e701] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e704]: "4.6"
        - generic [ref=e708]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e710]
          - generic [ref=e711]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e713] [cursor=pointer]
            - generic [ref=e716]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e717]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e718]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e720]:
    - generic [ref=e721]:
      - link "Capital.com" [ref=e722] [cursor=pointer]:
        - /url: /de-de
        - img [ref=e723]
      - generic [ref=e727]:
        - link [ref=e728] [cursor=pointer]:
          - /url: https://www.facebook.com/profile.php?id=100093678124596
        - link [ref=e729] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e730] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom_de/
        - link [ref=e731] [cursor=pointer]:
          - /url: https://www.youtube.com/channel/UCi0KTKzvmLkDunVCrD2-BAg
      - generic [ref=e732]:
        - link "App Store" [ref=e733] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e734] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e735] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=9e344c32-6eae-401b-a7d5-04c53a51e93d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e736]:
      - generic [ref=e737]:
        - generic [ref=e738]:
          - generic [ref=e739]:
            - generic [ref=e740]: "Land / Region:"
            - button "Germany" [ref=e741] [cursor=pointer]:
              - generic [ref=e743]: Germany
          - generic [ref=e744]: •
          - generic [ref=e745]:
            - generic [ref=e746]: "Anmelden:"
            - button "German" [ref=e747] [cursor=pointer]:
              - generic [ref=e748]: German
        - generic [ref=e749]:
          - generic [ref=e750]: "Unsere Kontakte:"
          - link "+49 3046690292" [ref=e753] [cursor=pointer]:
            - /url: tel:+49 3046690292
            - strong [ref=e754]: +49 3046690292
            - strong
          - generic [ref=e755]: •
          - link "support@capital.com" [ref=e757] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e758]: support@capital.com
      - generic [ref=e759]:
        - generic [ref=e760]:
          - strong [ref=e762]: Handel & Investment
          - generic [ref=e763]:
            - generic [ref=e764]:
              - generic [ref=e765]: Anlegen
              - link "In Aktien investieren" [ref=e768] [cursor=pointer]:
                - /url: /de-de/ways-to-trade/stocks-and-etfs
            - generic [ref=e769]:
              - generic [ref=e770]: Handel
              - generic [ref=e771]:
                - link "CFDs traden" [ref=e773] [cursor=pointer]:
                  - /url: /de-de/ways-to-trade/cfd-trading
                - link "Knock-outs traden" [ref=e775] [cursor=pointer]:
                  - /url: /de-de/ways-to-trade/knock-outs
                - link "Demokonto" [ref=e777] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/demo-account
                - link "Pro-Konto" [ref=e779] [cursor=pointer]:
                  - /url: /de-de/professional-clients
            - generic [ref=e780]:
              - generic [ref=e781]: Handelsplattformen
              - generic [ref=e782]:
                - link "Web-Plattform" [ref=e784] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/web-platform
                - link "Mobile App" [ref=e786] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mobile-apps
                - link "TradingView" [ref=e788] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/trading-view
                - link "MT4" [ref=e790] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mt4
                - link "MT5" [ref=e792] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mt5
            - generic [ref=e793]:
              - generic [ref=e794]: Lernen
              - generic [ref=e795]:
                - link "Trading-Strategien" [ref=e797] [cursor=pointer]:
                  - /url: /de-de/learn/trading-strategies
                - link "Technische Analyse" [ref=e799] [cursor=pointer]:
                  - /url: /de-de/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e801] [cursor=pointer]:
                  - /url: /de-de/learn/trading-psychology
                - link "Webinare" [ref=e803] [cursor=pointer]:
                  - /url: /de-de/learn/webinars
                - link "Lernen" [ref=e805] [cursor=pointer]:
                  - /url: /de-de/learn
                - link "Marktleitfäden" [ref=e807] [cursor=pointer]:
                  - /url: /de-de/learn/market-guides
                - link "Finanzglossar" [ref=e809] [cursor=pointer]:
                  - /url: /de-de/learn/glossary
                - link "IPO-Handel" [ref=e811] [cursor=pointer]:
                  - /url: /de-de/learn/ipo
        - generic [ref=e812]:
          - strong [ref=e814]: Märkte
          - generic [ref=e815]:
            - generic [ref=e816]:
              - generic [ref=e817]: Unsere Märkte
              - generic [ref=e818]:
                - link "Märkte" [ref=e820] [cursor=pointer]:
                  - /url: /de-de/markets
                - link "Forex" [ref=e822] [cursor=pointer]:
                  - /url: /de-de/markets/forex
                - link "Aktien" [ref=e824] [cursor=pointer]:
                  - /url: /de-de/markets/shares
                - link "Indizes" [ref=e826] [cursor=pointer]:
                  - /url: /de-de/markets/indices
                - link "Rohstoffe" [ref=e828] [cursor=pointer]:
                  - /url: /de-de/markets/commodities
                - link "Kryptowährungen" [ref=e830] [cursor=pointer]:
                  - /url: /de-de/markets/cryptocurrencies
                - link "Anleihen" [ref=e832] [cursor=pointer]:
                  - /url: /de-de/markets/bonds
                - link "Zinssätze" [ref=e834] [cursor=pointer]:
                  - /url: /de-de/markets/interest-rates
            - generic [ref=e835]:
              - generic [ref=e836]: Marktinformationen
              - generic [ref=e837]:
                - link "Marktanalyse" [ref=e839] [cursor=pointer]:
                  - /url: /de-de/analysis
                - link "Preisgestaltung der Märkte" [ref=e841] [cursor=pointer]:
                  - /url: /de-de/about-us/how-our-markets-are-priced
        - link "Preisgestaltung" [ref=e844] [cursor=pointer]:
          - /url: /de-de/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e845]: Preisgestaltung
        - generic [ref=e846]:
          - strong [ref=e848]: Über uns
          - generic [ref=e849]:
            - generic [ref=e850]:
              - generic [ref=e851]: Über uns
              - generic [ref=e852]:
                - link "Über uns" [ref=e854] [cursor=pointer]:
                  - /url: /de-de/about-us
                - link "Unsere Niederlassungen" [ref=e856] [cursor=pointer]:
                  - /url: /de-de/about-us/our-offices
                - link "Ist capital.com sicher?" [ref=e858] [cursor=pointer]:
                  - /url: /de-de/security-measures
                - link "Unser Geschäftsmodell" [ref=e860] [cursor=pointer]:
                  - /url: /de-de/about-us/how-capital-makes-money
            - generic [ref=e861]:
              - generic [ref=e862]: Karriere
              - link "Karriere" [ref=e865] [cursor=pointer]:
                - /url: /de-de/about-us/careers
            - generic [ref=e866]:
              - generic [ref=e867]: Hilfe erhalten
              - generic [ref=e868]:
                - link "Hilfe-Center" [ref=e870] [cursor=pointer]:
                  - /url: /de-de/help
                - link "Besonders schutzbedürftige Kunden" [ref=e872] [cursor=pointer]:
                  - /url: /de-de/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e874] [cursor=pointer]:
                  - /url: /de-de/contact-us
                - link "Betrugsschutz" [ref=e876] [cursor=pointer]:
                  - /url: /de-de/help/scam-protection
            - generic [ref=e877]:
              - generic [ref=e878]: Rechtliche Dokumentation
              - generic [ref=e879]:
                - link "Rechtliche Dokumente" [ref=e881] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies
                - link "Beschwerdeverfahren – Capital Com Group Ltd" [ref=e883] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies/complaints-procedure-cceu
                - link "Beschwerdeverfahren – Capital Com SV Investments Limited" [ref=e885] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies/complaints-procedure
                - 'link "Compliance & Rechtliches: CFD-Trading" [ref=e887] [cursor=pointer]':
                  - /url: /de-de/terms-and-policies/compliance-and-legals
    - generic [ref=e889]:
      - paragraph [ref=e890]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFDs sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
        - generic [ref=e891]:
          - generic [ref=e892]:
            - strong [ref=e893]: 73 % der Kleinanlegerkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
            - text: .
          - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e894] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e895]:
        - text: "Capital Com Group Ltd:"
        - text: CFD sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
        - strong [ref=e896]: Zwischen 74 % und 89 % der Kleinanlegerkonten verlieren beim Handel mit CFD Geld.
        - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren.
        - generic [ref=e897]:
          - text: Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e898] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e899]:
        - text: "Risikowarnung: Der Wert von Aktien und ETFs, die über ein Aktienhandelskonto gekauft werden, kann steigen und fallen. Die Wertentwicklung in der Vergangenheit ist keine Garantie für zukünftige Ergebnisse."
        - text: Transaktionen mit nicht lieferbaren außerbörslichen Instrumenten wie Knock-out-Optionen und CFDs sind komplexe Finanzprodukte, die mit einem hohen Risiko verbunden sind, das gesamte investierte Kapital zu verlieren. Derartige Produkte sind nicht für alle Anleger geeignet, da sie sowohl zu Gewinnen als auch zu erheblichen Verlusten führen können. Bevor Sie sich an dieser Art des Handels beteiligen, sollten Sie sollten abwägen, ob Sie die Funktionsweise dieser Instrumente verstehen und ob Sie es sich leisten können, das hohe Risiko des Geldverlusts einzugehen.
        - text: Für professionelle Kunden besteht das Risiko, mehr als die ursprüngliche Einzahlung zu verlieren. Die Informationen auf dieser Website sind allgemein gehalten und berücksichtigen weder Ihre finanzielle Situation noch Ihre Ziele oder Bedürfnisse. Bitte prüfen Sie unsere Rechtsdokumente und vergewissern Sie sich, dass Sie die Risiken vollständig verstehen, bevor Sie eine Handelsentscheidung treffen. Wir ermutigen Sie, die Schulungsdienste unseres Unternehmens in Anspruch zu nehmen, um die Risiken besser zu verstehen, bevor Sie sich an Handelsgeschäften beteiligen.
      - paragraph [ref=e900]:
        - strong [ref=e901]: Warnung
        - text: ": capital.com ist die einzige offizielle Website-Domain der beiden oben genannten Unternehmen, wie auf der offiziellen Website der CySEC (www.cysec.gov.cy) überprüft werden kann. Alle offiziellen Webseiten und Services von Capital.com, einschließlich lokaler Sprachversionen (zum Beispiel capital.com/it-it/), werden auf capital.com oder dessen Subdomains gehostet (Webadressen, die auf „.capital.com“ enden, zum Beispiel help.capital.com). Keines der beiden Unternehmen steht mit anderen Domains oder Websites, die vorgeben, das jeweilige Unternehmen zu vertreten, in Verbindung oder ist für diese verantwortlich."
      - paragraph [ref=e902]: "Capital Com SV Investments Limited ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer HE 354252, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 319/17) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e903]: "Capital Com Group Ltd ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer ΗΕ 446198, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 463/25) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e904]: Die Informationen auf dieser Seite richten sich nicht an Personen, die in den Vereinigten Staaten, Kanada und Belgien oder in einem anderen Land außerhalb des EWR leben. Zudem sind sie nicht für die Verbreitung an oder die Nutzung durch Personen in Ländern oder Gerichtsbarkeiten bestimmt, in denen eine solche Verbreitung oder Nutzung gegen die dort geltenden Gesetze oder Regulierungen verstoßen würde.
    - generic [ref=e905]:
      - paragraph [ref=e906]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e907]:
        - link "Sitemap" [ref=e908] [cursor=pointer]:
          - /url: /de-de/sitemap
        - link "Cookie-Einstellungen" [ref=e909] [cursor=pointer]:
          - /url: ""
        - link "Richtlinien" [ref=e910] [cursor=pointer]:
          - /url: /de-de/terms-and-policies/regulations
        - link "Nutzungsbedingungen und Richtlinien" [ref=e911] [cursor=pointer]:
          - /url: /de-de/terms-and-policies
        - link "Beschwerdeverfahren" [ref=e912] [cursor=pointer]:
          - /url: /de-de/terms-and-policies/complaints-procedures
  - button [ref=e913] [cursor=pointer]
  - alert [ref=e915]: Handeln Euribor Future - FEIU2027 CFD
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