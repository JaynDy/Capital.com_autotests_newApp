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
      - <span>CFDs sind komplexe Instrumente und gehen wegen de…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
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
      - <span>CFDs sind komplexe Instrumente und gehen wegen de…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFDs sind komplexe Instrumente und gehen wegen de…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: 73 % der Privatkundenkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
          - text: .
        - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
        - link "Risikoaufklärung" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /de-at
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
            - /url: /de-at/ways-to-trade/fees-and-charges/stocks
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
          - /url: /de-at
        - text: •
      - generic [ref=e47]:
        - link "Märkte" [ref=e48] [cursor=pointer]:
          - /url: /de-at/markets
        - text: •
      - generic [ref=e49]:
        - link "Indizes" [ref=e50] [cursor=pointer]:
          - /url: /de-at/markets/indices
        - text: •
      - text: US Tech 100
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Handeln US Tech 100 - US100 CFD" [level=1] [ref=e58]
          - button "Zu Favoriten hinzufügen" [ref=e59] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "27715.6"
                - generic [ref=e65]: "-0.93%"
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
                - img "US100" [ref=e79]
              - button "Detaillierten Chart anzeigen" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Verkaufen 27715.6" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=15839732013552836
                  - text: Verkaufen
                  - generic [ref=e84]: "27715.6"
                - link "Kaufen 27717.4" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=15839732013552836
                  - text: Kaufen
                  - generic [ref=e86]: "27717.4"
                - generic [ref=e87]: "1.8"
              - generic [ref=e88]:
                - generic [ref=e89]: "Niedrig: 27645.7"
                - generic [ref=e90]: "Hoch: 28112.4"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Verkäufer:"
                  - generic [ref=e96]: 41.34%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Käufer:"
                  - generic [ref=e99]: 58.66%
            - generic [ref=e100]:
              - button "Markt-Handelszeiten (UTC)" [ref=e103]:
                - generic [ref=e105] [cursor=pointer]:
                  - paragraph [ref=e106]: Markt-Handelszeiten (UTC)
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
                  - 'row "Typ Dieses Finanzinstrument steht für das Traden über CFDs und Knock-outs zur Verfügung. Erfahren Sie mehr über: CFDs Knock-outs CFD Knock-out" [ref=e122]':
                    - 'cell "Typ Dieses Finanzinstrument steht für das Traden über CFDs und Knock-outs zur Verfügung. Erfahren Sie mehr über: CFDs Knock-outs CFD Knock-out" [ref=e123]':
                      - generic [ref=e124]:
                        - generic [ref=e125] [cursor=pointer]:
                          - generic [ref=e127]: Typ
                          - generic [ref=e130]:
                            - generic [ref=e131]: Dieses Finanzinstrument steht für das Traden über CFDs und Knock-outs zur Verfügung.
                            - generic [ref=e132]:
                              - generic [ref=e133]: "Erfahren Sie mehr über:"
                              - link "CFDs" [ref=e134]:
                                - /url: /de-at/ways-to-trade/cfd-trading
                                - generic [ref=e135]: CFDs
                              - link "Knock-outs" [ref=e136]:
                                - /url: /de-at/ways-to-trade/knock-outs
                                - generic [ref=e137]: Knock-outs
                        - generic [ref=e139]:
                          - button "CFD" [ref=e140]: CFD
                          - button "Knock-out" [ref=e141] [cursor=pointer]: Knock-out
                  - row "Spread 1.8" [ref=e142]:
                    - cell "Spread" [ref=e143]
                    - cell "1.8" [ref=e144]
                  - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.02307 % (-$4.60) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~$19,000.00 Zur Plattform -0.02307%" [ref=e145]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.02307 % (-$4.60) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~$19,000.00 Zur Plattform" [ref=e146]:
                      - generic [ref=e147] [cursor=pointer]:
                        - generic [ref=e149]: Anpassung der Übernachtfinanzierung für eine Long-Position
                        - generic [ref=e151]:
                          - strong [ref=e152]: Anpassung der Übernachtfinanzierung für eine Long-Position
                          - table [ref=e154]
                          - separator [ref=e155]
                          - generic [ref=e156]:
                            - table [ref=e157]:
                              - rowgroup [ref=e158]:
                                - row "Margin. Ihre Investition $1,000.00" [ref=e159]:
                                  - cell "Margin. Ihre Investition" [ref=e160]:
                                    - generic [ref=e161]: Margin. Ihre Investition
                                  - cell "$1,000.00" [ref=e163]
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.02307 % (-$4.60)" [ref=e164]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e168]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.02307 % (-$4.60)" [ref=e169]:
                                    - generic [ref=e170]: "-0.02307 %"
                                    - generic [ref=e171]: (-$4.60)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Positionsgröße mit Hebelwirkung ~$20,000.00
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Geld aus Hebelwirkung ~$19,000.00
                          - separator [ref=e176]
                          - link "Zur Plattform" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Zur Plattform
                    - cell "-0.02307%" [ref=e180]:
                      - generic [ref=e181]: "-0.02307%"
                  - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert 0.00085 % ($0.20) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~$19,000.00 Zur Plattform 0.00085%" [ref=e182]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert 0.00085 % ($0.20) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~$19,000.00 Zur Plattform" [ref=e183]:
                      - generic [ref=e184] [cursor=pointer]:
                        - generic [ref=e186]: Anpassung der Übernachtfinanzierung für eine Short-Position
                        - generic [ref=e188]:
                          - strong [ref=e189]: Anpassung der Übernachtfinanzierung für eine Short-Position
                          - table [ref=e191]
                          - separator [ref=e192]
                          - generic [ref=e193]:
                            - table [ref=e194]:
                              - rowgroup [ref=e195]:
                                - row "Margin. Ihre Investition $1,000.00" [ref=e196]:
                                  - cell "Margin. Ihre Investition" [ref=e197]:
                                    - generic [ref=e198]: Margin. Ihre Investition
                                  - cell "$1,000.00" [ref=e200]
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert 0.00085 % ($0.20)" [ref=e201]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e205]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "0.00085 % ($0.20)" [ref=e206]:
                                    - generic [ref=e207]: 0.00085 %
                                    - generic [ref=e208]: ($0.20)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Positionsgröße mit Hebelwirkung ~$20,000.00
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Geld aus Hebelwirkung ~$19,000.00
                          - separator [ref=e213]
                          - link "Zur Plattform" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Zur Plattform
                    - cell "0.00085%" [ref=e217]:
                      - generic [ref=e218]: 0.00085%
                  - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e219]:
                    - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Währung USD" [ref=e222]:
                    - cell "Währung" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Mind.-Handelsmenge 0.001" [ref=e225]:
                    - cell "Mind.-Handelsmenge" [ref=e226]
                    - cell "0.001" [ref=e227]
                  - row "Margin 5.00%" [ref=e228]:
                    - cell "Margin" [ref=e229]
                    - cell "5.00%" [ref=e230]:
                      - generic [ref=e231]: 5.00%
                  - row "Börse" [ref=e232]:
                    - cell "Börse" [ref=e233]
                    - cell [ref=e234]
                  - row "Provision auf Trade1 0%" [ref=e235]:
                    - cell "Provision auf Trade1" [ref=e236]:
                      - text: Provision auf Trade
                      - superscript [ref=e237]: "1"
                    - cell "0%" [ref=e238]
                  - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.02%" [ref=e239]:
                    - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Garantierte Stop-Prämie
                        - generic [ref=e246]: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details.
                    - cell "0.02%" [ref=e247]:
                      - generic [ref=e248]: 0.02%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den Kosten und Gebühren auf unserer Webseite
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Handeln US Tech 100 - US100" [level=2] [ref=e257]
            - heading "Was ist US Tech 100?" [level=3] [ref=e258]
            - paragraph [ref=e259]: Der US100, auch bekannt als US Tech 100 Index (NDX), repräsentiert die Performance der 100 von den führenden Nicht-Finanzwerten ausgegeben Dividendenpapieren, die aktiv an der NASDAQ-Börse gehandelt werden.
            - paragraph [ref=e260]: "Der Index wird nach einer kapitalisierungsgewichteten Methode berechnet. Er umfasst sowohl die inländischen als auch die ausländischen Wertpapiere führender Unternehmen in verschiedenen Industriezweigen: IT, Telekommunikation, Einzelhandel, Biotechnologie, Medien usw. Daher wird US Tech 100 häufig als der US Tech 100 bezeichnet. In den letzten Jahren wurde der Index jedoch diversifiziert, obwohl Technologieunternehmen nach wie vor stark vertreten sind."
            - heading "Was ist die Geschichte hinter dem Index?" [level=3] [ref=e261]
            - paragraph [ref=e262]: Im Januar 1985 war der US Tech 100 einer von zwei Indizes, die von der NASDAQ eingeführt wurden. Der andere, NASDAQ Financial 100, bestand aus Bankinstituten, Versicherungsgesellschaften und sonstigen Finanzdienstleistern.
            - paragraph [ref=e263]: Ende der 1990er Jahre wurde mit dem Index ein börsengehandelter Fonds (ETF) auf der Grundlage des ETF-Modells von S&P 500 geschaffen. 1999 wurde dies als QQQ veröffentlicht, später bekannt als PowerShares QQQ (2007).
            - paragraph [ref=e264]: Anfangs hatte der Index einen Nettoinventarwert von 100 $ pro Aktie, aber bis zum Ende des Tages beim Börsenschluss hatte er mehr als 15 $ Millionen angehäuft. Dieser Betrag wuchs weiter und überstieg bald die Marken von 1 $ und 2 $ Milliarden (April und August 2000).
            - paragraph [ref=e265]: Zum Jahr 2015 wies der Index 46 börsengehandelte Produkte (ETPs) auf, die 50 $ Milliarden an Vermögenswerten ausmachten.
            - heading "Höhen und Tiefen" [level=3] [ref=e266]
            - paragraph [ref=e267]: Stark beeinflusst von Technologie und politischen Ereignissen, erlebte der Index deutliche Höhen und Tiefen im Laufe seiner Geschichte. Einer der Höchstwerte trat während der Dotcom-Blase im Jahr 2000 auf, als der US Tech 100 Index das Niveau von 4.700 erreichte.
            - paragraph [ref=e268]: Zu den jüngsten Tiefständen zählen die Rezession der amerikanischen Wirtschaft in den frühen und späten 2000er Jahren, die Auswirkungen der Angriffe auf die Zwillingstürme am 11. September 2001 und der anschließende Krieg in Afghanistan, wodurch der Index unter 900 Punkte fiel.
            - heading "Wie wird der Index berechnet und was sind die Anforderungen?" [level=3] [ref=e269]
            - paragraph [ref=e270]: Auf der Grundlage einer modifizierten Kapitalisierungsgewichtung-Berechnungsmethode wird die Zusammensetzung des US Tech 100 vierteljährlich anhand vorab festgelegter Verteilungsanforderungen berechnet. Wenn dies nicht erreicht wird, wird ein proprietärer Algorithmus verwendet.
            - paragraph [ref=e271]: US Tech 100 erklärt, dass der Index in dieser Hinsicht einzigartig ist und die Mitgliedschaft nicht durch die Entscheidungen eines Sachverständigengremiums, sondern durch die Rangfolge der Marktkapitalisierung erworben wird, was bedeutet, dass die Anleger die Mitgliedschaft bestimmen.
            - paragraph [ref=e272]: "Bevor ein Unternehmen jedoch in den Index aufgenommen wird, muss es eine Reihe strenger Anforderungen erfüllen. Um auf die Liste zu schaffen, muss ein Unternehmen:"
            - list [ref=e273]:
              - listitem [ref=e274]: Exklusiv an der NASDAQ notiert sein – Global Select oder Global Market Tiers
              - listitem [ref=e275]: Ein durchschnittliches Tagesvolumen von 20.000 Aktien haben
              - listitem [ref=e276]: Aktuelle vierteljährliche und jährliche Berichte veröffentlichen
              - listitem [ref=e277]: Auf einem etablierten US-Markt für mindestens 3 Monate öffentlich angeboten sein
              - listitem [ref=e278]: Liquide sein und sich keinem Insolvenzverfahren unterziehen
            - heading "US Tech 100 handeln" [level=3] [ref=e279]
            - paragraph [ref=e280]: Entdecken Sie die Höhen und Tiefen des US100-Aktienkurses mit Capital.com. Beobachten Sie all die neuesten Kursbewegungen auf unserem NDX-Live-Chart.
          - generic [ref=e282]:
            - heading "Neueste Indizes-Artikel" [level=2] [ref=e285]
            - generic [ref=e286]:
              - link "Größte Volkswirtschaft der Welt" [ref=e287] [cursor=pointer]:
                - /url: /de-at/analysis/largest-economies-in-the-world
                - img "Größte Volkswirtschaft der Welt" [ref=e289]
              - generic [ref=e290]:
                - link "Die weltweit größten Volkswirtschaften nach dem Bruttoinlandsprodukt (BIP)" [ref=e291] [cursor=pointer]:
                  - /url: /de-at/analysis/largest-economies-in-the-world
                - generic [ref=e292]: Einige Länder gelten als Puls der rotierenden Weltwirtschaft.
                - generic [ref=e293]: 14:07, 8 Oktober 2025
            - generic [ref=e294]:
              - link [ref=e295] [cursor=pointer]:
                - /url: /de-at/analysis/top-etfs
              - generic [ref=e297]:
                - link "Top ETFs" [ref=e298] [cursor=pointer]:
                  - /url: /de-at/analysis/top-etfs
                - generic [ref=e299]: ETFs, oder auch Exchange Traded Funds, bieten Tradern einen vielseitigen Zugang zu den Finanzmärkten.
                - generic [ref=e300]: 21:04, 10 Oktober 2024
            - generic [ref=e301]:
              - 'link "US-Dollar-Prognose: Kursziele von Drittanbietern" [ref=e302] [cursor=pointer]':
                - /url: /de-at/analysis/dollarkurs-prognose
                - 'img "US-Dollar-Prognose: Kursziele von Drittanbietern" [ref=e304]'
              - generic [ref=e305]:
                - link "DXY-Prognose | Fed-Politik, Inflation und Arbeitsmarktdaten" [ref=e306] [cursor=pointer]:
                  - /url: /de-at/analysis/dollarkurs-prognose
                - generic [ref=e307]: Der US-Dollar-Index (DXY) bildet den Dollar gegenüber wichtigen Währungen ab. Im September 2026 notierte er höher, nachdem die Fed ihre erste Zinserhöhung seit 2023 vorgenommen hatte – begleitet von niedrigeren Ölpreisen.
                - generic [ref=e308]: 13:47, 28 September 2026
            - generic [ref=e309]:
              - link [ref=e310] [cursor=pointer]:
                - /url: /de-at/analysis/nikkei-225-forecast
              - generic [ref=e312]:
                - 'link "Japan-225-Prognose: JGB-Renditen, BOJ-Zinsentscheid" [ref=e313] [cursor=pointer]':
                  - /url: /de-at/analysis/nikkei-225-forecast
                - generic [ref=e314]: Der Japan 225 bildet 225 große japanische Unternehmen ab. Am 10. September 2026 lag die Rendite zehnjähriger JGB bei rund 2,93 % vor der Sitzung der Bank of Japan am 17./18. September. Entdecken Sie Kursziele von Drittanbietern und technische Analysen zum J225.
                - generic [ref=e315]: 12:19, 16 September 2026
          - generic [ref=e317]:
            - strong [ref=e319]: Ähnliche Nachrichten
            - generic [ref=e321]:
              - generic [ref=e322]:
                - generic [ref=e323]:
                  - generic [ref=e325]: Reuters News
                  - generic [ref=e326]: 13:16 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Aktien erhalten Weihnachtsschub durch Handelswaffenstillstand zwischen USA und China, Dollar bleibt fest" [ref=e327] [cursor=pointer]:
                  - /url: /de-at/news/globale-markte-aktien-erhalten-weihnachtsschub-durch-handelswaffenstillstand-zwischen-usa-und-china
                  - strong [ref=e328]: GLOBALE MÄRKTE-Aktien erhalten Weihnachtsschub durch Handelswaffenstillstand zwischen USA und China, Dollar bleibt fest
              - generic [ref=e329]:
                - generic [ref=e330]:
                  - generic [ref=e332]: Reuters News
                  - generic [ref=e333]: 08:56 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsruhe zwischen den USA und China beschert Aktien Weihnachtsschub" [ref=e334] [cursor=pointer]:
                  - /url: /de-at/news/globale-markte-handelsruhe-zwischen-den-usa-und-china-beschert-aktien-weihnachtsschub
                  - strong [ref=e335]: GLOBALE MÄRKTE-Handelsruhe zwischen den USA und China beschert Aktien Weihnachtsschub
              - generic [ref=e336]:
                - generic [ref=e337]:
                  - generic [ref=e339]: Reuters News
                  - generic [ref=e340]: 13:38 (UTC), 23 Dezember 2026
                - link "ÜBERBLICK ÜBER DIE US-AKTIENMÄRKTE-US-Aktien-Futures geben nach Konjunkturdaten Gewinne ab" [ref=e341] [cursor=pointer]:
                  - /url: /de-at/news/uberblick-uber-die-us-aktienmarkte-us-aktien-futures-geben-nach-konjunkturdaten-gewinne-ab
                  - strong [ref=e342]: ÜBERBLICK ÜBER DIE US-AKTIENMÄRKTE-US-Aktien-Futures geben nach Konjunkturdaten Gewinne ab
              - generic [ref=e343]:
                - generic [ref=e344]:
                  - generic [ref=e346]: Reuters News
                  - generic [ref=e347]: 11:31 (UTC), 18 Dezember 2026
                - link "MORNING BID AMERICAS-Ist Nvidia nicht mehr auf der Liste der unartigen Kinder des Weihnachtsmanns?" [ref=e348] [cursor=pointer]:
                  - /url: /de-at/news/morning-bid-americas-ist-nvidia-nicht-mehr-auf-der-liste-der
                  - strong [ref=e349]: MORNING BID AMERICAS-Ist Nvidia nicht mehr auf der Liste der unartigen Kinder des Weihnachtsmanns?
        - complementary [ref=e350]:
          - generic [ref=e351]:
            - generic [ref=e353]:
              - strong [ref=e354]: Verwandte Märkte
              - generic [ref=e358]:
                - button "Die meistgehandelten" [ref=e359]: Die meistgehandelten
                - button "Top-Aufsteiger" [ref=e360] [cursor=pointer]: Top-Aufsteiger
                - button "Top-Absteiger" [ref=e361] [cursor=pointer]: Top-Absteiger
                - button "Die volatilsten" [ref=e362] [cursor=pointer]: Die volatilsten
              - generic [ref=e363]:
                - generic [ref=e366]:
                  - generic [ref=e368]:
                    - link "US Tech 100" [ref=e369] [cursor=pointer]:
                      - /url: /de-at/markets/indices/us-tech-100-index-1
                    - generic [ref=e370]: "27717.4"
                  - button "Handeln" [ref=e371] [cursor=pointer]
                - generic [ref=e373]:
                  - generic [ref=e374]:
                    - generic [ref=e376]:
                      - link "Japan 225" [ref=e377] [cursor=pointer]:
                        - /url: /de-at/markets/indices/japan-225-index-1
                      - generic [ref=e378]: "59822.8"
                    - button "Handeln" [ref=e379] [cursor=pointer]
                  - generic [ref=e380]:
                    - generic [ref=e382]: "-1.5%"
                    - img "Japan 225" [ref=e386]
                - generic [ref=e389]:
                  - generic [ref=e391]:
                    - link "US Wall Street 30" [ref=e392] [cursor=pointer]:
                      - /url: /de-at/markets/indices/us-wall-street-30-index-1
                    - generic [ref=e393]: "50379.8"
                  - button "Handeln" [ref=e394] [cursor=pointer]
                - generic [ref=e397]:
                  - generic [ref=e399]:
                    - link "Germany 40" [ref=e400] [cursor=pointer]:
                      - /url: /de-at/markets/indices/germany-40-index-1
                    - generic [ref=e401]: "26338.5"
                  - button "Handeln" [ref=e402] [cursor=pointer]
                - generic [ref=e405]:
                  - generic [ref=e407]:
                    - link "US 500" [ref=e408] [cursor=pointer]:
                      - /url: /de-at/markets/indices/us-500-index-1
                    - generic [ref=e409]: "7395.6"
                  - button "Handeln" [ref=e410] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e411]:
        - generic [ref=e412]:
          - generic [ref=e414]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e415]
            - generic [ref=e416]:
              - text: Feedback unserer Kunden
              - superscript [ref=e417]: "1"
              - text: ", unabhängig von ihrem Erfahrungsstand."
          - generic [ref=e418]:
            - region [ref=e419]:
              - generic [ref=e421]:
                - group [ref=e422]:
                  - link [ref=e423] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e426]: 2025-06-27
                    - strong [ref=e427]: W******* W*******
                    - paragraph [ref=e429]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e431]:
                  - link [ref=e432] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e435]: 2025-06-02
                    - strong [ref=e436]: L******
                    - paragraph [ref=e438]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e440]:
                  - link [ref=e441] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e444]: 2025-06-05
                    - strong [ref=e445]: K****
                    - paragraph [ref=e447]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e449]:
                  - link [ref=e450] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e453]: 2025-03-02
                    - strong [ref=e454]: C***********
                    - paragraph [ref=e456]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e458]:
                  - link [ref=e459] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e462]: 2025-06-16
                    - strong [ref=e463]: K** G*******
                    - paragraph [ref=e465]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e467]:
                  - link [ref=e468] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e471]: 2025-07-02
                    - strong [ref=e472]: L*** B******
                    - paragraph [ref=e474]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e476]:
                  - link [ref=e477] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e480]: 2025-04-09
                    - strong [ref=e481]: r******
                    - paragraph [ref=e483]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e485]:
                  - link [ref=e486] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e489]: 2025-03-13
                    - strong [ref=e490]: S***** T*
                    - paragraph [ref=e492]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e494]:
                  - link [ref=e495] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e498]: 2025-07-02
                    - strong [ref=e499]: s****************
                    - paragraph [ref=e501]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e503]:
                  - link [ref=e504] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e507]: 2025-05-19
                    - strong [ref=e508]: N****** W*****
                    - paragraph [ref=e510]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e512]:
                  - link [ref=e513] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e516]: 2025-06-04
                    - strong [ref=e517]: T***
                    - paragraph [ref=e519]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e521]:
                  - link [ref=e522] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e525]: 2025-05-30
                    - strong [ref=e526]: b***********
                    - paragraph [ref=e528]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e530]:
                  - link [ref=e531] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e534]: 2025-04-25
                    - strong [ref=e535]: B****** P*************
                    - paragraph [ref=e537]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group "1 of 13" [ref=e539]:
                  - 'link "2025-06-27 W******* W******* Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert." [ref=e540] [cursor=pointer]':
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e543]: 2025-06-27
                    - strong [ref=e544]: W******* W*******
                    - paragraph [ref=e546]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group "2 of 13" [ref=e548]:
                  - link "2025-06-02 L****** Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus." [ref=e549] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e552]: 2025-06-02
                    - strong [ref=e553]: L******
                    - paragraph [ref=e555]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group "3 of 13" [ref=e557]:
                  - link "2025-06-05 K**** Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!" [ref=e558] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e561]: 2025-06-05
                    - strong [ref=e562]: K****
                    - paragraph [ref=e564]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group "4 of 13" [ref=e566]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e567] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e570]: 2025-03-02
                    - strong [ref=e571]: C***********
                    - paragraph [ref=e573]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e575]:
                  - link [ref=e576] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e579]: 2025-06-16
                    - strong [ref=e580]: K** G*******
                    - paragraph [ref=e582]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e584]:
                  - link [ref=e585] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e588]: 2025-07-02
                    - strong [ref=e589]: L*** B******
                    - paragraph [ref=e591]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e593]:
                  - link [ref=e594] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e597]: 2025-04-09
                    - strong [ref=e598]: r******
                    - paragraph [ref=e600]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e602]:
                  - link [ref=e603] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e606]: 2025-03-13
                    - strong [ref=e607]: S***** T*
                    - paragraph [ref=e609]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e611]:
                  - link [ref=e612] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e615]: 2025-07-02
                    - strong [ref=e616]: s****************
                    - paragraph [ref=e618]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e620]:
                  - link [ref=e621] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e624]: 2025-05-19
                    - strong [ref=e625]: N****** W*****
                    - paragraph [ref=e627]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e629]:
                  - link [ref=e630] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e633]: 2025-06-04
                    - strong [ref=e634]: T***
                    - paragraph [ref=e636]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e638]:
                  - link [ref=e639] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e642]: 2025-05-30
                    - strong [ref=e643]: b***********
                    - paragraph [ref=e645]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e647]:
                  - link [ref=e648] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e651]: 2025-04-25
                    - strong [ref=e652]: B****** P*************
                    - paragraph [ref=e654]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e656]:
                  - link [ref=e657] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e660]: 2025-06-27
                    - strong [ref=e661]: W******* W*******
                    - paragraph [ref=e663]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e665]:
                  - link [ref=e666] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e669]: 2025-06-02
                    - strong [ref=e670]: L******
                    - paragraph [ref=e672]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e674]:
                  - link [ref=e675] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e678]: 2025-06-05
                    - strong [ref=e679]: K****
                    - paragraph [ref=e681]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e683]:
                  - link [ref=e684] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e687]: 2025-03-02
                    - strong [ref=e688]: C***********
                    - paragraph [ref=e690]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e692]:
                  - link [ref=e693] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e696]: 2025-06-16
                    - strong [ref=e697]: K** G*******
                    - paragraph [ref=e699]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e701]:
                  - link [ref=e702] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e705]: 2025-07-02
                    - strong [ref=e706]: L*** B******
                    - paragraph [ref=e708]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e710]:
                  - link [ref=e711] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e714]: 2025-04-09
                    - strong [ref=e715]: r******
                    - paragraph [ref=e717]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e719]:
                  - link [ref=e720] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e723]: 2025-03-13
                    - strong [ref=e724]: S***** T*
                    - paragraph [ref=e726]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e728]:
                  - link [ref=e729] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e732]: 2025-07-02
                    - strong [ref=e733]: s****************
                    - paragraph [ref=e735]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e737]:
                  - link [ref=e738] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e741]: 2025-05-19
                    - strong [ref=e742]: N****** W*****
                    - paragraph [ref=e744]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e746]:
                  - link [ref=e747] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e750]: 2025-06-04
                    - strong [ref=e751]: T***
                    - paragraph [ref=e753]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e755]:
                  - link [ref=e756] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e759]: 2025-05-30
                    - strong [ref=e760]: b***********
                    - paragraph [ref=e762]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e764]:
                  - link [ref=e765] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e768]: 2025-04-25
                    - strong [ref=e769]: B****** P*************
                    - paragraph [ref=e771]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
              - generic:
                - button "Go to last slide" [ref=e773] [cursor=pointer]
                - button "Next slide" [ref=e774] [cursor=pointer]
            - paragraph [ref=e775]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e777]:
            - link "4.5" [ref=e778] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e781]: "4.5"
            - link "Bewertungen 4.7" [ref=e784] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e786]: Bewertungen
              - strong [ref=e788]: "4.7"
            - link "Bewertungen 4.6" [ref=e791] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e793]: Bewertungen
              - strong [ref=e795]: "4.6"
            - link "4.6" [ref=e798] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e801]: "4.6"
        - generic [ref=e805]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e807]
          - generic [ref=e808]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e810] [cursor=pointer]
            - generic [ref=e813]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e814]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e815]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e817]:
    - generic [ref=e818]:
      - link "Capital.com" [ref=e819] [cursor=pointer]:
        - /url: /de-at
        - img [ref=e820]
      - generic [ref=e824]:
        - link [ref=e825] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e826] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e827]:
        - link "App Store" [ref=e828] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e829] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e830] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=98a8629d-11d3-483d-9b97-1da5c3e916d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e831]:
      - generic [ref=e832]:
        - generic [ref=e833]:
          - generic [ref=e834]:
            - generic [ref=e835]: "Land / Region:"
            - button "Austria" [ref=e836] [cursor=pointer]:
              - generic [ref=e838]: Austria
          - generic [ref=e839]: •
          - generic [ref=e840]:
            - generic [ref=e841]: "Sprache:"
            - button "German" [ref=e842] [cursor=pointer]:
              - generic [ref=e843]: German
        - generic [ref=e844]:
          - generic [ref=e845]: "Unsere Kontakte:"
          - link "+49 3046690292" [ref=e848] [cursor=pointer]:
            - /url: tel:+49 3046690292
            - strong [ref=e849]: +49 3046690292
            - strong
          - generic [ref=e850]: •
          - link "support@capital.com" [ref=e852] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e853]: support@capital.com
      - generic [ref=e854]:
        - generic [ref=e855]:
          - strong [ref=e857]: Handel & Investment
          - generic [ref=e858]:
            - generic [ref=e859]:
              - generic [ref=e860]: Anlegen
              - link "In Aktien investieren" [ref=e863] [cursor=pointer]:
                - /url: /de-at/ways-to-trade/stocks-and-etfs
            - generic [ref=e864]:
              - generic [ref=e865]: Trading
              - generic [ref=e866]:
                - link "CFDs traden" [ref=e868] [cursor=pointer]:
                  - /url: /de-at/ways-to-trade/cfd-trading
                - link "Knock-outs traden" [ref=e870] [cursor=pointer]:
                  - /url: /de-at/ways-to-trade/knock-outs
                - link "Demokonto" [ref=e872] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/demo-account
                - link "Pro-Konto" [ref=e874] [cursor=pointer]:
                  - /url: /de-at/professional-clients
            - generic [ref=e875]:
              - generic [ref=e876]: Handelsplattformen
              - generic [ref=e877]:
                - link "Web-Plattform" [ref=e879] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/web-platform
                - link "Mobile App" [ref=e881] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mobile-apps
                - link "TradingView" [ref=e883] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/trading-view
                - link "MT4" [ref=e885] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mt4
                - link "MT5" [ref=e887] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mt5
            - generic [ref=e888]:
              - generic [ref=e889]: Lernen
              - generic [ref=e890]:
                - link "Trading-Strategien" [ref=e892] [cursor=pointer]:
                  - /url: /de-at/learn/trading-strategies
                - link "Technische Analyse" [ref=e894] [cursor=pointer]:
                  - /url: /de-at/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e896] [cursor=pointer]:
                  - /url: /de-at/learn/trading-psychology
                - link "Webinare" [ref=e898] [cursor=pointer]:
                  - /url: /de-at/learn/webinars
                - link "Lernen" [ref=e900] [cursor=pointer]:
                  - /url: /de-at/learn
                - link "Marktleitfäden" [ref=e902] [cursor=pointer]:
                  - /url: /de-at/learn/market-guides
                - link "IPO-Handel" [ref=e904] [cursor=pointer]:
                  - /url: /de-at/learn/ipo
        - generic [ref=e905]:
          - strong [ref=e907]: Märkte
          - generic [ref=e908]:
            - generic [ref=e909]:
              - generic [ref=e910]: Unsere Märkte
              - generic [ref=e911]:
                - link "Märkte" [ref=e913] [cursor=pointer]:
                  - /url: /de-at/markets
                - link "Forex" [ref=e915] [cursor=pointer]:
                  - /url: /de-at/markets/forex
                - link "Aktien" [ref=e917] [cursor=pointer]:
                  - /url: /de-at/markets/shares
                - link "Indizes" [ref=e919] [cursor=pointer]:
                  - /url: /de-at/markets/indices
                - link "Rohstoffe" [ref=e921] [cursor=pointer]:
                  - /url: /de-at/markets/commodities
                - link "Kryptowährungen" [ref=e923] [cursor=pointer]:
                  - /url: /de-at/markets/cryptocurrencies
                - link "Anleihen" [ref=e925] [cursor=pointer]:
                  - /url: /de-at/markets/bonds
                - link "Zinssätze" [ref=e927] [cursor=pointer]:
                  - /url: /de-at/markets/interest-rates
            - generic [ref=e928]:
              - generic [ref=e929]: Marktinformationen
              - generic [ref=e930]:
                - link "Marktanalyse" [ref=e932] [cursor=pointer]:
                  - /url: /de-at/analysis
                - link "Preisgestaltung der Märkte" [ref=e934] [cursor=pointer]:
                  - /url: /de-at/about-us/how-our-markets-are-priced
        - link "Preisgestaltung" [ref=e937] [cursor=pointer]:
          - /url: /de-at/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e938]: Preisgestaltung
        - generic [ref=e939]:
          - strong [ref=e941]: Über uns
          - generic [ref=e942]:
            - generic [ref=e943]:
              - generic [ref=e944]: Über uns
              - generic [ref=e945]:
                - link "Über uns" [ref=e947] [cursor=pointer]:
                  - /url: /de-at/about-us
                - link "Unsere Niederlassungen" [ref=e949] [cursor=pointer]:
                  - /url: /de-at/about-us/our-offices
                - link "Ist capital.com sicher?" [ref=e951] [cursor=pointer]:
                  - /url: /de-at/security-measures
                - link "Unser Geschäftsmodell" [ref=e953] [cursor=pointer]:
                  - /url: /de-at/about-us/how-capital-makes-money
            - generic [ref=e954]:
              - generic [ref=e955]: Karriere
              - link "Karriere" [ref=e958] [cursor=pointer]:
                - /url: /de-at/about-us/careers
            - generic [ref=e959]:
              - generic [ref=e960]: Hilfe erhalten
              - generic [ref=e961]:
                - link "Hilfe-Center" [ref=e963] [cursor=pointer]:
                  - /url: /de-at/help
                - link "Besonders schutzbedürftige Kunden" [ref=e965] [cursor=pointer]:
                  - /url: /de-at/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e967] [cursor=pointer]:
                  - /url: /de-at/contact-us
                - link "Betrugsschutz" [ref=e969] [cursor=pointer]:
                  - /url: /de-at/help/scam-protection
            - generic [ref=e970]:
              - generic [ref=e971]: Rechtliche Dokumentation
              - generic [ref=e972]:
                - link "Rechtliche Dokumente" [ref=e974] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies
                - link "Beschwerdeverfahren – Capital Com Group Ltd" [ref=e976] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies/complaints-procedure-cceu
                - link "Beschwerdeverfahren – Capital Com SV Investments Limited" [ref=e978] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies/complaints-procedure
                - 'link "Compliance & rechtliches: CFD-trading" [ref=e980] [cursor=pointer]':
                  - /url: /de-at/terms-and-policies/compliance-and-legals
    - generic [ref=e982]:
      - paragraph [ref=e983]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
        - generic [ref=e984]:
          - generic [ref=e985]:
            - strong [ref=e986]: 73 % der Privatkundenkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
            - text: .
          - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e987] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e988]:
        - text: "Capital Com Group Ltd:"
        - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
        - generic [ref=e989]:
          - generic:
            - strong
        - strong [ref=e990]: Der überwiegende Anteil der Privatkundenkonten verliert Geld beim CFD-Handel
        - generic [ref=e991]:
          - text: . Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e992] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
      - paragraph [ref=e993]:
        - text: "Risikowarnung: Der Wert von Aktien und ETFs, die über ein Aktienhandelskonto gekauft werden, kann steigen und fallen. Die Wertentwicklung in der Vergangenheit ist keine Garantie für zukünftige Ergebnisse."
        - text: Transaktionen mit nicht lieferbaren außerbörslichen Instrumenten wie Knock-out-Optionen und CFDs sind komplexe Finanzprodukte, die mit einem hohen Risiko verbunden sind, das gesamte investierte Kapital zu verlieren. Derartige Produkte sind nicht für alle Anleger geeignet, da sie sowohl zu Gewinnen als auch zu erheblichen Verlusten führen können. Bevor Sie sich an dieser Art des Handels beteiligen, sollten Sie sollten abwägen, ob Sie die Funktionsweise dieser Instrumente verstehen und ob Sie es sich leisten können, das hohe Risiko des Geldverlusts einzugehen.
        - text: Für professionelle Kunden besteht das Risiko, mehr als die ursprüngliche Einzahlung zu verlieren. Die Informationen auf dieser Website sind allgemein gehalten und berücksichtigen weder Ihre finanzielle Situation noch Ihre Ziele oder Bedürfnisse. Bitte prüfen Sie unsere Rechtsdokumente und vergewissern Sie sich, dass Sie die Risiken vollständig verstehen, bevor Sie eine Handelsentscheidung treffen. Wir ermutigen Sie, die Schulungsdienste unseres Unternehmens in Anspruch zu nehmen, um die Risiken besser zu verstehen, bevor Sie sich an Handelsgeschäften beteiligen.
      - paragraph [ref=e994]:
        - strong [ref=e995]: Warnung
        - text: ": capital.com ist die einzige offizielle Website-Domain der beiden oben genannten Unternehmen, wie auf der offiziellen Website der CySEC (www.cysec.gov.cy) überprüft werden kann. Alle offiziellen Webseiten und Services von Capital.com, einschließlich lokaler Sprachversionen (zum Beispiel capital.com/it-it/), werden auf capital.com oder dessen Subdomains gehostet (Webadressen, die auf „.capital.com“ enden, zum Beispiel help.capital.com). Keines der beiden Unternehmen steht mit anderen Domains oder Websites, die vorgeben, das jeweilige Unternehmen zu vertreten, in Verbindung oder ist für diese verantwortlich."
      - paragraph [ref=e996]: "Capital Com SV Investments Limited ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer HE 354252, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 319/17) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e997]: "Capital Com Group Ltd ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer ΗΕ 446198, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 463/25) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e998]: Die Informationen auf dieser Seite richten sich nicht an Personen, die in den Vereinigten Staaten, Kanada und Belgien oder in einem anderen Land außerhalb des EWR leben. Zudem sind sie nicht für die Verbreitung an oder die Nutzung durch Personen in Ländern oder Gerichtsbarkeiten bestimmt, in denen eine solche Verbreitung oder Nutzung gegen die dort geltenden Gesetze oder Regulierungen verstoßen würde.
    - generic [ref=e999]:
      - paragraph [ref=e1000]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e1001]:
        - link "Sitemap" [ref=e1002] [cursor=pointer]:
          - /url: /de-at/sitemap
        - link "Cookie-Einstellungen" [ref=e1003] [cursor=pointer]:
          - /url: ""
        - link "Richtlinien" [ref=e1004] [cursor=pointer]:
          - /url: /de-at/terms-and-policies/regulations
        - link "Nutzungsbedingungen und Richtlinien" [ref=e1005] [cursor=pointer]:
          - /url: /de-at/terms-and-policies
        - link "Beschwerdeverfahren" [ref=e1006] [cursor=pointer]:
          - /url: /de-at/terms-and-policies/complaints-procedures
  - button [ref=e1007] [cursor=pointer]
  - alert [ref=e1009]: Handeln US Tech 100 - US100 CFD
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