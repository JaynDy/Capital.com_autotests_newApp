# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> bonds page | tradingInstrument | longPositionGoToPlatformBtn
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
    - <span class="">…</span> from <tr>…</tr> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFDs sind komplexe Instrumente und aufgrund des H…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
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
      - <span class="">…</span> from <tr>…</tr> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFDs sind komplexe Instrumente und aufgrund des H…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFDs sind komplexe Instrumente und aufgrund des H…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFDs sind komplexe Instrumente und aufgrund des Hebels mit einem hohen Risiko des schnellen Geldverlustes verbunden.
      - generic [ref=e8]:
        - strong [ref=e9]: 80.96 % der Kleinanlegerkonten verlieren Geld beim CFD-Handel mit diesem Anbieter.
        - text: Sie sollten abwägen, ob Sie verstehen, wie CFDs funktionieren, und ob Sie es sich leisten können, das hohe Risiko des Geldverlustes einzugehen.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /de-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Handel" [ref=e20]:
            - button "Handel" [ref=e21]:
              - generic [ref=e22]: Handel
          - button "Märkte" [ref=e23]:
            - button "Märkte" [ref=e24]:
              - generic [ref=e25]: Märkte
          - link "Preisgestaltung" [ref=e28] [cursor=pointer]:
            - /url: /de-int/ways-to-trade/fees-and-charges
          - button "Über uns" [ref=e29]:
            - button "Über uns" [ref=e30]:
              - generic [ref=e31]: Über uns
        - button "de" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: de
      - generic [ref=e36]:
        - button "Anmelden" [ref=e37] [cursor=pointer]: Anmelden
        - button "Konto eröffnen" [ref=e38] [cursor=pointer]: Konto eröffnen
  - generic [ref=e39]:
    - paragraph [ref=e42]:
      - generic [ref=e43]:
        - link "Startseite" [ref=e44] [cursor=pointer]:
          - /url: /de-int
        - text: •
      - generic [ref=e45]:
        - link "Märkte" [ref=e46] [cursor=pointer]:
          - /url: /de-int/markets
        - text: •
      - generic [ref=e47]:
        - link "Anleihen" [ref=e48] [cursor=pointer]:
          - /url: /de-int/markets/bonds
        - text: •
      - text: US Treasury Bond Spot
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "Handeln US Treasury Bond Spot - US CFD" [level=1] [ref=e56]
          - button "Zu Favoriten hinzufügen" [ref=e57] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e58]:
          - generic [ref=e59]:
            - generic [ref=e60]:
              - generic [ref=e61]:
                - strong [ref=e62]: "105.56"
                - generic [ref=e63]: "-0.07%"
              - link [ref=e64] [cursor=pointer]:
                - /url: ""
            - generic [ref=e65]:
              - generic [ref=e66]:
                - generic [ref=e67]:
                  - button "1M" [ref=e68]
                  - button "5M" [ref=e69] [cursor=pointer]
                  - button "15M" [ref=e70] [cursor=pointer]
                  - button "30Min." [ref=e71] [cursor=pointer]
                  - button "1St." [ref=e72] [cursor=pointer]
                  - button "4St." [ref=e73] [cursor=pointer]
                  - button "1T" [ref=e74] [cursor=pointer]
                  - button "1W" [ref=e75] [cursor=pointer]
                - img "US" [ref=e77]
              - button "Detaillierten Chart anzeigen" [ref=e78] [cursor=pointer]
            - generic [ref=e79]:
              - generic [ref=e80]:
                - link "Verkaufen 105.56" [ref=e81] [cursor=pointer]:
                  - /url: /instrument?id=7096806391502020
                  - text: Verkaufen
                  - generic [ref=e82]: "105.56"
                - link "Kaufen 105.62" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=7096806391502020
                  - text: Kaufen
                  - generic [ref=e84]: "105.62"
                - generic [ref=e85]: "0.06"
              - generic [ref=e86]:
                - generic [ref=e87]: "Niedrig: 105.31"
                - generic [ref=e88]: "Hoch: 106.09"
              - table [ref=e90]
              - generic [ref=e91]:
                - generic [ref=e92]:
                  - generic [ref=e93]: "Verkäufer:"
                  - generic [ref=e94]: 13.33%
                - generic [ref=e95]:
                  - generic [ref=e96]: "Käufer:"
                  - generic [ref=e97]: 86.67%
            - generic [ref=e98]:
              - button "Markt-Handelszeiten" [ref=e101]:
                - generic [ref=e103] [cursor=pointer]:
                  - paragraph [ref=e104]: Markt-Handelszeiten
                  - strong [ref=e105]: Jetzt öffnen
              - strong [ref=e107]: Frühere Wertentwicklungen sind kein zuverlässiger Indikator für zukünftige Ergebnisse. Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
          - generic [ref=e108]:
            - generic [ref=e110]:
              - button "Zusammenfassung" [ref=e111]: Zusammenfassung
              - button "Historische Daten" [ref=e112] [cursor=pointer]: Historische Daten
            - generic [ref=e116]:
              - strong [ref=e117]: Trading-Bedingungen
              - table [ref=e118]:
                - rowgroup [ref=e119]:
                  - 'row "Typ Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung. Erfahren Sie mehr über: CFDs CFD" [ref=e120]':
                    - 'cell "Typ Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung. Erfahren Sie mehr über: CFDs CFD" [ref=e121]':
                      - generic [ref=e122]:
                        - generic [ref=e123] [cursor=pointer]:
                          - generic [ref=e125]: Typ
                          - generic [ref=e128]:
                            - generic [ref=e129]: Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung.
                            - generic [ref=e130]:
                              - generic [ref=e131]: "Erfahren Sie mehr über:"
                              - link "CFDs" [ref=e132]:
                                - /url: /de-int/ways-to-trade/cfd-trading
                                - generic [ref=e133]: CFDs
                        - generic [ref=e134]: CFD
                  - row "Spread 0.06" [ref=e135]:
                    - cell "Spread" [ref=e136]
                    - cell "0.06" [ref=e137]
                  - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$10.96) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform -0.01096%" [ref=e138]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$10.96) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform" [ref=e139]:
                      - generic [ref=e140] [cursor=pointer]:
                        - generic [ref=e142]: Anpassung der Übernachtfinanzierung für eine Long-Position
                        - generic [ref=e144]:
                          - strong [ref=e145]: Anpassung der Übernachtfinanzierung für eine Long-Position
                          - table [ref=e147]
                          - separator [ref=e148]
                          - generic [ref=e149]:
                            - table [ref=e150]:
                              - rowgroup [ref=e151]:
                                - row "Margin. Ihre Investition $1,000.00" [ref=e152]:
                                  - cell "Margin. Ihre Investition" [ref=e153]:
                                    - generic [ref=e154]: Margin. Ihre Investition
                                  - cell "$1,000.00" [ref=e156]
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$10.96)" [ref=e157]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e158]:
                                    - generic [ref=e159]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e161]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01096 % (-$10.96)" [ref=e162]:
                                    - generic [ref=e163]: "-0.01096 %"
                                    - generic [ref=e164]: (-$10.96)
                            - paragraph [ref=e165]:
                              - strong [ref=e166]: Positionsgröße mit Hebelwirkung ~$100,000.00
                            - paragraph [ref=e167]:
                              - strong [ref=e168]: Geld aus Hebelwirkung ~ $$99,000.00
                          - separator [ref=e169]
                          - link "Zur Plattform" [ref=e171]:
                            - /url: ""
                            - generic [ref=e172]: Zur Plattform
                    - cell "-0.01096%" [ref=e173]:
                      - generic [ref=e174]: "-0.01096%"
                  - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$10.96) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform -0.01096%" [ref=e175]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$10.96) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform" [ref=e176]:
                      - generic [ref=e177] [cursor=pointer]:
                        - generic [ref=e179]: Anpassung der Übernachtfinanzierung für eine Short-Position
                        - generic [ref=e181]:
                          - strong [ref=e182]: Anpassung der Übernachtfinanzierung für eine Short-Position
                          - table [ref=e184]
                          - separator [ref=e185]
                          - generic [ref=e186]:
                            - table [ref=e187]:
                              - rowgroup [ref=e188]:
                                - row "Margin. Ihre Investition $1,000.00" [ref=e189]:
                                  - cell "Margin. Ihre Investition" [ref=e190]:
                                    - generic [ref=e191]: Margin. Ihre Investition
                                  - cell "$1,000.00" [ref=e193]
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$10.96)" [ref=e194]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e195]:
                                    - generic [ref=e196]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e198]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01096 % (-$10.96)" [ref=e199]:
                                    - generic [ref=e200]: "-0.01096 %"
                                    - generic [ref=e201]: (-$10.96)
                            - paragraph [ref=e202]:
                              - strong [ref=e203]: Positionsgröße mit Hebelwirkung ~$100,000.00
                            - paragraph [ref=e204]:
                              - strong [ref=e205]: Geld aus Hebelwirkung ~ $$99,000.00
                          - separator [ref=e206]
                          - link "Zur Plattform" [ref=e208]:
                            - /url: ""
                            - generic [ref=e209]: Zur Plattform
                    - cell "-0.01096%" [ref=e210]:
                      - generic [ref=e211]: "-0.01096%"
                  - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e212]:
                    - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e213]
                    - cell "22:00 (UTC)" [ref=e214]
                  - row "Währung USD" [ref=e215]:
                    - cell "Währung" [ref=e216]
                    - cell "USD" [ref=e217]
                  - row "Mind.-Handelsmenge 0.1" [ref=e218]:
                    - cell "Mind.-Handelsmenge" [ref=e219]
                    - cell "0.1" [ref=e220]
                  - row "Margin 1.00%" [ref=e221]:
                    - cell "Margin" [ref=e222]
                    - cell "1.00%" [ref=e223]:
                      - generic [ref=e224]: 1.00%
                  - row "Börse" [ref=e225]:
                    - cell "Börse" [ref=e226]
                    - cell [ref=e227]
                  - row "Provision für einen Trade1 0%" [ref=e228]:
                    - cell "Provision für einen Trade1" [ref=e229]:
                      - text: Provision für einen Trade
                      - superscript [ref=e230]: "1"
                    - cell "0%" [ref=e231]
                  - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.1%" [ref=e232]:
                    - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e233]:
                      - generic [ref=e234] [cursor=pointer]:
                        - generic [ref=e236]: Garantierte Stop-Prämie
                        - generic [ref=e239]:
                          - text: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich
                          - link "Kosten und Gebühren" [ref=e240]:
                            - /url: /de-int/ways-to-trade/fees-and-charges
                          - text: auf unserer Webseite für weitere Details.
                    - cell "0.1%" [ref=e241]:
                      - generic [ref=e242]: 0.1%
              - paragraph [ref=e243]:
                - generic [ref=e244]:
                  - superscript [ref=e245]: "1"
                  - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den
                  - link "Kosten und Gebühren" [ref=e246] [cursor=pointer]:
                    - /url: https://capital.com/de-int/ways-to-trade/fees-and-charges
                  - text: auf unserer Webseite
      - generic [ref=e248]:
        - main [ref=e249]:
          - generic [ref=e251]:
            - heading "Handeln US Treasury Bond Spot - US" [level=2] [ref=e252]
            - text: Price constructed using front two months of US Treasury Bond futures.
            - text: Each day at 21:59:55 UTC, the undated commodity price is adjusted to reflect the difference between the settlement price of front- and back-month futures. At the same time, a matching cash adjustment is applied — ensuring the overall position remains neutral as the roll progresses. This cash adjustment is fully offset by the running profit or loss on the position.
            - text: US T-Bond (30 year)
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
                    - link "US Treasury Bond" [ref=e272] [cursor=pointer]:
                      - /url: /de-int/markets/bonds/us-treasury-bond-spot
                    - generic [ref=e273]: "105.62"
                  - button "Handeln" [ref=e274] [cursor=pointer]
                - generic [ref=e276]:
                  - generic [ref=e277]:
                    - generic [ref=e279]:
                      - link "US 10-Year T-Note" [ref=e280] [cursor=pointer]:
                        - /url: /de-int/markets/bonds/us-10-year-t-note-spot
                      - generic [ref=e281]: "106.00"
                    - button "Handeln" [ref=e282] [cursor=pointer]
                  - generic [ref=e283]:
                    - generic [ref=e285]: 0.05%
                    - img "US 10-Year T-Note Spot" [ref=e289]
                - generic [ref=e292]:
                  - generic [ref=e294]:
                    - link "Italian Long-Term BTP - Mar 2027" [ref=e295] [cursor=pointer]:
                      - /url: /de-int/markets/bonds/italian-long-term-btp-mar-2027
                    - generic [ref=e296]: "112.96"
                  - button "Handeln" [ref=e297] [cursor=pointer]
                - generic [ref=e300]:
                  - generic [ref=e302]:
                    - link "US Treasury Bond - Mar 2027" [ref=e303] [cursor=pointer]:
                      - /url: /de-int/markets/bonds/us-treasury-bond-mar-2027
                    - generic [ref=e304]: "105.74"
                  - button "Handeln" [ref=e305] [cursor=pointer]
                - generic [ref=e308]:
                  - generic [ref=e310]:
                    - link "German Schatz - Mar 2027" [ref=e311] [cursor=pointer]:
                      - /url: /de-int/markets/bonds/german-schatz-mar-2027
                    - generic [ref=e312]: "105.02"
                  - button "Handeln" [ref=e313] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e314]:
        - generic [ref=e315]:
          - generic [ref=e317]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e318]
            - generic [ref=e319]: Feedback unserer Kunden, unabhängig von ihrem Erfahrungsstand.
          - generic [ref=e320]:
            - region [ref=e321]:
              - generic [ref=e323]:
                - group [ref=e324]:
                  - link [ref=e325] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e328]: 2025-03-02
                    - strong [ref=e329]: C***********
                    - paragraph [ref=e331]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e333]:
                  - link [ref=e334] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e337]: 2025-04-09
                    - strong [ref=e338]: r******
                    - paragraph [ref=e340]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e342]:
                  - link [ref=e343] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e346]: 2025-03-13
                    - strong [ref=e347]: S***** T*
                    - paragraph [ref=e349]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e351]:
                  - link [ref=e352] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e355]: 2025-07-02
                    - strong [ref=e356]: s****************
                    - paragraph [ref=e358]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e360]:
                  - link [ref=e361] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e364]: 2025-05-30
                    - strong [ref=e365]: b***********
                    - paragraph [ref=e367]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e369]:
                  - link [ref=e370] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e373]: 2025-06-27
                    - strong [ref=e374]: W******* W*******
                    - paragraph [ref=e376]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e378]:
                  - link [ref=e379] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e382]: 2025-06-16
                    - strong [ref=e383]: K** G*******
                    - paragraph [ref=e385]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e387]:
                  - link [ref=e388] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e391]: 2025-05-19
                    - strong [ref=e392]: N****** W*****
                    - paragraph [ref=e394]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e396]:
                  - link [ref=e397] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e400]: 2025-06-02
                    - strong [ref=e401]: L******
                    - paragraph [ref=e403]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e405]:
                  - link [ref=e406] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e409]: 2025-06-05
                    - strong [ref=e410]: K****
                    - paragraph [ref=e412]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e414]:
                  - link [ref=e415] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e418]: 2025-04-08
                    - strong [ref=e419]: I******
                    - paragraph [ref=e421]: ist echt gut, kann ich nur weiter empfehlen.
                - group [ref=e423]:
                  - link [ref=e424] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e427]: 2025-07-02
                    - strong [ref=e428]: L*** B******
                    - paragraph [ref=e430]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e432]:
                  - link [ref=e433] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e436]: 2025-06-04
                    - strong [ref=e437]: T***
                    - paragraph [ref=e439]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e441]:
                  - link [ref=e442] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e445]: 2025-04-25
                    - strong [ref=e446]: B****** P*************
                    - paragraph [ref=e448]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e450]:
                  - link [ref=e451] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e454]: 2025-01-17
                    - strong [ref=e455]: C********* S******
                    - paragraph [ref=e457]: Nach meiner gestrigen Bewertung hat es heute geklappt, die 50'000.--$ wurden heute meinem Kto. gutgeschrieben.
                - group [ref=e459]:
                  - link [ref=e460] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e463]: 2025-02-24
                    - strong [ref=e464]: f**********************
                    - paragraph [ref=e466]: beste trading platform für anfänger und für erfahrene Traders
                - group [ref=e468]:
                  - link [ref=e469] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e472]: 2025-07-17
                    - strong [ref=e473]: R*** B****
                    - paragraph [ref=e475]: Funktioniert alles wie es soll und für mich als Einsteiger, ist der Demo-Modus wirklich sehr lehrreich!
                - group [ref=e477]:
                  - link [ref=e478] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e481]: 2025-06-05
                    - strong [ref=e482]: T***********
                    - paragraph [ref=e484]: Relativ viel Kosten bei Kryptowährungen und leider gibt es viele potenzielle Newcomer nicht(LUCY, QBTS, IONQ, BNAI, NESTE, ...). Aber sonst ein sehr guter Broker
                - group "1 of 18" [ref=e486]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e487] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e490]: 2025-03-02
                    - strong [ref=e491]: C***********
                    - paragraph [ref=e493]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group "2 of 18" [ref=e495]:
                  - link "2025-04-09 r****** Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare." [ref=e496] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e499]: 2025-04-09
                    - strong [ref=e500]: r******
                    - paragraph [ref=e502]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group "3 of 18" [ref=e504]:
                  - link "2025-03-13 S***** T* Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen." [ref=e505] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e508]: 2025-03-13
                    - strong [ref=e509]: S***** T*
                    - paragraph [ref=e511]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group "4 of 18" [ref=e513]:
                  - link "2025-07-02 s**************** Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien ." [ref=e514] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e517]: 2025-07-02
                    - strong [ref=e518]: s****************
                    - paragraph [ref=e520]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e522]:
                  - link [ref=e523] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e526]: 2025-05-30
                    - strong [ref=e527]: b***********
                    - paragraph [ref=e529]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e531]:
                  - link [ref=e532] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e535]: 2025-06-27
                    - strong [ref=e536]: W******* W*******
                    - paragraph [ref=e538]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e540]:
                  - link [ref=e541] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e544]: 2025-06-16
                    - strong [ref=e545]: K** G*******
                    - paragraph [ref=e547]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e549]:
                  - link [ref=e550] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e553]: 2025-05-19
                    - strong [ref=e554]: N****** W*****
                    - paragraph [ref=e556]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e558]:
                  - link [ref=e559] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e562]: 2025-06-02
                    - strong [ref=e563]: L******
                    - paragraph [ref=e565]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e567]:
                  - link [ref=e568] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e571]: 2025-06-05
                    - strong [ref=e572]: K****
                    - paragraph [ref=e574]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e576]:
                  - link [ref=e577] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e580]: 2025-04-08
                    - strong [ref=e581]: I******
                    - paragraph [ref=e583]: ist echt gut, kann ich nur weiter empfehlen.
                - group [ref=e585]:
                  - link [ref=e586] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e589]: 2025-07-02
                    - strong [ref=e590]: L*** B******
                    - paragraph [ref=e592]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e594]:
                  - link [ref=e595] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e598]: 2025-06-04
                    - strong [ref=e599]: T***
                    - paragraph [ref=e601]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e603]:
                  - link [ref=e604] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e607]: 2025-04-25
                    - strong [ref=e608]: B****** P*************
                    - paragraph [ref=e610]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e612]:
                  - link [ref=e613] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e616]: 2025-01-17
                    - strong [ref=e617]: C********* S******
                    - paragraph [ref=e619]: Nach meiner gestrigen Bewertung hat es heute geklappt, die 50'000.--$ wurden heute meinem Kto. gutgeschrieben.
                - group [ref=e621]:
                  - link [ref=e622] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e625]: 2025-02-24
                    - strong [ref=e626]: f**********************
                    - paragraph [ref=e628]: beste trading platform für anfänger und für erfahrene Traders
                - group [ref=e630]:
                  - link [ref=e631] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e634]: 2025-07-17
                    - strong [ref=e635]: R*** B****
                    - paragraph [ref=e637]: Funktioniert alles wie es soll und für mich als Einsteiger, ist der Demo-Modus wirklich sehr lehrreich!
                - group [ref=e639]:
                  - link [ref=e640] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e643]: 2025-06-05
                    - strong [ref=e644]: T***********
                    - paragraph [ref=e646]: Relativ viel Kosten bei Kryptowährungen und leider gibt es viele potenzielle Newcomer nicht(LUCY, QBTS, IONQ, BNAI, NESTE, ...). Aber sonst ein sehr guter Broker
                - group [ref=e648]:
                  - link [ref=e649] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e652]: 2025-03-02
                    - strong [ref=e653]: C***********
                    - paragraph [ref=e655]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e657]:
                  - link [ref=e658] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e661]: 2025-04-09
                    - strong [ref=e662]: r******
                    - paragraph [ref=e664]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e666]:
                  - link [ref=e667] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e670]: 2025-03-13
                    - strong [ref=e671]: S***** T*
                    - paragraph [ref=e673]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e675]:
                  - link [ref=e676] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e679]: 2025-07-02
                    - strong [ref=e680]: s****************
                    - paragraph [ref=e682]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e684]:
                  - link [ref=e685] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e688]: 2025-05-30
                    - strong [ref=e689]: b***********
                    - paragraph [ref=e691]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e693]:
                  - link [ref=e694] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e697]: 2025-06-27
                    - strong [ref=e698]: W******* W*******
                    - paragraph [ref=e700]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e702]:
                  - link [ref=e703] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e706]: 2025-06-16
                    - strong [ref=e707]: K** G*******
                    - paragraph [ref=e709]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e711]:
                  - link [ref=e712] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e715]: 2025-05-19
                    - strong [ref=e716]: N****** W*****
                    - paragraph [ref=e718]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e720]:
                  - link [ref=e721] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e724]: 2025-06-02
                    - strong [ref=e725]: L******
                    - paragraph [ref=e727]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e729]:
                  - link [ref=e730] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e733]: 2025-06-05
                    - strong [ref=e734]: K****
                    - paragraph [ref=e736]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e738]:
                  - link [ref=e739] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e742]: 2025-04-08
                    - strong [ref=e743]: I******
                    - paragraph [ref=e745]: ist echt gut, kann ich nur weiter empfehlen.
                - group [ref=e747]:
                  - link [ref=e748] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e751]: 2025-07-02
                    - strong [ref=e752]: L*** B******
                    - paragraph [ref=e754]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e756]:
                  - link [ref=e757] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e760]: 2025-06-04
                    - strong [ref=e761]: T***
                    - paragraph [ref=e763]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e765]:
                  - link [ref=e766] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e769]: 2025-04-25
                    - strong [ref=e770]: B****** P*************
                    - paragraph [ref=e772]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e774]:
                  - link [ref=e775] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e778]: 2025-01-17
                    - strong [ref=e779]: C********* S******
                    - paragraph [ref=e781]: Nach meiner gestrigen Bewertung hat es heute geklappt, die 50'000.--$ wurden heute meinem Kto. gutgeschrieben.
                - group [ref=e783]:
                  - link [ref=e784] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e787]: 2025-02-24
                    - strong [ref=e788]: f**********************
                    - paragraph [ref=e790]: beste trading platform für anfänger und für erfahrene Traders
                - group [ref=e792]:
                  - link [ref=e793] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e796]: 2025-07-17
                    - strong [ref=e797]: R*** B****
                    - paragraph [ref=e799]: Funktioniert alles wie es soll und für mich als Einsteiger, ist der Demo-Modus wirklich sehr lehrreich!
                - group [ref=e801]:
                  - link [ref=e802] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e805]: 2025-06-05
                    - strong [ref=e806]: T***********
                    - paragraph [ref=e808]: Relativ viel Kosten bei Kryptowährungen und leider gibt es viele potenzielle Newcomer nicht(LUCY, QBTS, IONQ, BNAI, NESTE, ...). Aber sonst ein sehr guter Broker
              - generic:
                - button "Go to last slide" [ref=e810] [cursor=pointer]
                - button "Next slide" [ref=e811] [cursor=pointer]
            - paragraph [ref=e812]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e814]:
            - link "4.5" [ref=e815] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e818]: "4.5"
            - link "Bewertungen 4.7" [ref=e821] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e823]: Bewertungen
              - strong [ref=e825]: "4.7"
            - link "Bewertungen 4.6" [ref=e828] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e830]: Bewertungen
              - strong [ref=e832]: "4.6"
            - link "4.6" [ref=e835] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e838]: "4.6"
        - generic [ref=e842]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e844]
          - generic [ref=e845]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e847] [cursor=pointer]
            - generic [ref=e850]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e851]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e852]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e854]:
    - generic [ref=e855]:
      - link "Capital.com" [ref=e856] [cursor=pointer]:
        - /url: /de-int
        - img [ref=e857]
      - generic [ref=e861]:
        - link [ref=e862] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e863] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e864] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e865] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e866] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e867] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e868]:
        - link "App Store" [ref=e869] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e870] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e871] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=e30011bc-30f8-452f-953a-8e32237ed782&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e872]:
      - generic [ref=e873]:
        - generic [ref=e874]:
          - generic [ref=e875]:
            - generic [ref=e876]: "Land / Region:"
            - button "Switzerland" [ref=e877] [cursor=pointer]:
              - generic [ref=e879]: Switzerland
          - generic [ref=e880]: •
          - generic [ref=e881]:
            - generic [ref=e882]: "Sprache:"
            - button "German" [ref=e883] [cursor=pointer]:
              - generic [ref=e884]: German
        - generic [ref=e885]:
          - generic [ref=e886]: "Sie können auch uns kontaktieren:"
          - link "+442080899989" [ref=e889] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e890]: "+442080899989"
            - strong
          - generic [ref=e891]: •
          - link "support@capital.com" [ref=e893] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e894]: support@capital.com
      - generic [ref=e895]:
        - generic [ref=e896]:
          - strong [ref=e898]: Handel
          - generic [ref=e899]:
            - generic [ref=e900]:
              - generic [ref=e901]: Handel
              - generic [ref=e902]:
                - link "CFDs traden" [ref=e904] [cursor=pointer]:
                  - /url: /de-int/ways-to-trade/cfd-trading
                - link "Demokonto eröffnen" [ref=e906] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/demo-account
                - link "Pro-Konto eröffnen" [ref=e908] [cursor=pointer]:
                  - /url: /de-int/professional
            - generic [ref=e909]:
              - generic [ref=e910]: Plattformen
              - generic [ref=e911]:
                - link "Web-Plattform" [ref=e913] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/web-platform
                - link "Mobile App" [ref=e915] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/mobile-apps
            - generic [ref=e916]:
              - generic [ref=e917]: Integrationen
              - generic [ref=e918]:
                - link "TradingView" [ref=e920] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/trading-view
                - link "MT4" [ref=e922] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/mt4
                - link "MT5" [ref=e924] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/mt5
                - link "KI-Integration" [ref=e926] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/ai-integration
            - generic [ref=e927]:
              - generic [ref=e928]: Lernen
              - generic [ref=e929]:
                - link "Trading-Strategien" [ref=e931] [cursor=pointer]:
                  - /url: /de-int/learn/trading-strategies
                - link "Technische Analyse" [ref=e933] [cursor=pointer]:
                  - /url: /de-int/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e935] [cursor=pointer]:
                  - /url: /de-int/learn/trading-psychology
                - link "Webinare" [ref=e937] [cursor=pointer]:
                  - /url: /de-int/learn/webinars
                - link "Lernen" [ref=e939] [cursor=pointer]:
                  - /url: /de-int/learn
                - link "Marktleitfäden" [ref=e941] [cursor=pointer]:
                  - /url: /de-int/learn/market-guides
                - link "IPO-Handel" [ref=e943] [cursor=pointer]:
                  - /url: /de-int/learn/ipo
        - generic [ref=e944]:
          - strong [ref=e946]: Märkte
          - generic [ref=e947]:
            - generic [ref=e948]:
              - generic [ref=e949]: Unsere Märkte
              - generic [ref=e950]:
                - link "Märkte" [ref=e952] [cursor=pointer]:
                  - /url: /de-int/markets
                - link "Aktien" [ref=e954] [cursor=pointer]:
                  - /url: /de-int/markets/shares
                - link "Forex" [ref=e956] [cursor=pointer]:
                  - /url: /de-int/markets/forex
                - link "Indizes" [ref=e958] [cursor=pointer]:
                  - /url: /de-int/markets/indices
                - link "Rohstoffe" [ref=e960] [cursor=pointer]:
                  - /url: /de-int/markets/commodities
                - link "Kryptowährungen" [ref=e962] [cursor=pointer]:
                  - /url: /de-int/markets/cryptocurrencies
                - link "Anleihen" [ref=e964] [cursor=pointer]:
                  - /url: /de-int/markets/bonds
                - link "Zinssätze" [ref=e966] [cursor=pointer]:
                  - /url: /de-int/markets/interest-rates
            - generic [ref=e967]:
              - generic [ref=e968]: Marktinformationen
              - link "Marktanalyse" [ref=e971] [cursor=pointer]:
                - /url: /de-int/analysis
        - link "Preisgestaltung" [ref=e974] [cursor=pointer]:
          - /url: /de-int/ways-to-trade/fees-and-charges
          - strong [ref=e975]: Preisgestaltung
        - generic [ref=e976]:
          - strong [ref=e978]: Über uns
          - generic [ref=e979]:
            - generic [ref=e980]:
              - generic [ref=e981]: Über uns
              - generic [ref=e982]:
                - link "Über uns" [ref=e984] [cursor=pointer]:
                  - /url: /de-int/about-us
                - link "Unsere Niederlassungen" [ref=e986] [cursor=pointer]:
                  - /url: /de-int/about-us/our-offices
                - link "Ist Capital.com sicher?" [ref=e988] [cursor=pointer]:
                  - /url: /de-int/security-measures
                - link "Unser Geschäftsmodell" [ref=e990] [cursor=pointer]:
                  - /url: /de-int/about-us/how-capital-makes-money
            - generic [ref=e991]:
              - generic [ref=e992]: Karriere
              - generic [ref=e993]:
                - link "Partnerprogramme" [ref=e995] [cursor=pointer]:
                  - /url: /de-int/partnerships
                - link "Freund empfehlen" [ref=e997] [cursor=pointer]:
                  - /url: /de-int/refer-a-friend
            - generic [ref=e998]:
              - generic [ref=e999]: Hilfe
              - generic [ref=e1000]:
                - link "Hilfe-Center" [ref=e1002] [cursor=pointer]:
                  - /url: /de-int/help
                - link "Kundenvulnerabilität" [ref=e1004] [cursor=pointer]:
                  - /url: /de-int/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e1006] [cursor=pointer]:
                  - /url: /de-int/contact-us
            - generic [ref=e1007]:
              - generic [ref=e1008]: Rechtliches
              - generic [ref=e1009]:
                - link "Bedingungen & Richtlinien" [ref=e1011] [cursor=pointer]:
                  - /url: /de-int/terms-and-policies
                - link "Beschwerden" [ref=e1013] [cursor=pointer]:
                  - /url: /de-int/help/complaints
    - generic [ref=e1015]:
      - paragraph [ref=e1016]:
        - text: CFDs sind komplexe Instrumente und aufgrund des Hebels mit einem hohen Risiko des schnellen Geldverlustes verbunden.
        - generic [ref=e1017]:
          - strong [ref=e1018]: 80.96 % der Kleinanlegerkonten verlieren Geld beim CFD-Handel mit diesem Anbieter.
          - text: Sie sollten abwägen, ob Sie verstehen, wie CFDs funktionieren, und ob Sie es sich leisten können, das hohe Risiko des Geldverlustes einzugehen.
      - paragraph
      - paragraph [ref=e1019]: "Capital Com Online Investments Ltd ist eine Gesellschaft mit beschränkter Haftung mit der Unternehmensnummer 209236B. Capital Com Online Investments Ltd ist ein im Commonwealth der Bahamas eingetragenes Unternehmen, das von der Securities Commission of the Bahamas unter der Lizenznummer SIA-F245 zugelassen ist. Der eingetragene Unternehmenssitz befindet sich in #3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas."
    - generic [ref=e1020]:
      - paragraph [ref=e1021]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e1022]:
        - link "Sitemap" [ref=e1023] [cursor=pointer]:
          - /url: /de-int/sitemap
        - link "Cookie-Einstellungen" [ref=e1024] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /de-int
        - link "Bedingungen und Richtlinien" [ref=e1025] [cursor=pointer]:
          - /url: /de-int/terms-and-policies
        - link "Beschwerdeverfahren (SCB)" [ref=e1026] [cursor=pointer]:
          - /url: /de-int/help/complaints
  - button [ref=e1027] [cursor=pointer]
  - alert [ref=e1029]: Handeln US Treasury Bond Spot - US CFD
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