# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> bonds page | tradingInstrument | shortPositionGoToPlatformBtn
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
        - link "Anleihen" [ref=e50] [cursor=pointer]:
          - /url: /de-at/markets/bonds
        - text: •
      - text: US Treasury Bond Spot
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Handeln US Treasury Bond Spot - US CFD" [level=1] [ref=e58]
          - button "Zu Favoriten hinzufügen" [ref=e59] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "105.31"
                - generic [ref=e65]: "-0.3%"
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
                - img "US" [ref=e79]
              - button "Detaillierten Chart anzeigen" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Verkaufen 105.31" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=7096806391502020
                  - text: Verkaufen
                  - generic [ref=e84]: "105.31"
                - link "Kaufen 105.37" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=7096806391502020
                  - text: Kaufen
                  - generic [ref=e86]: "105.37"
                - generic [ref=e87]: "0.06"
              - generic [ref=e88]:
                - generic [ref=e89]: "Niedrig: 105.28"
                - generic [ref=e90]: "Hoch: 106.09"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Verkäufer:"
                  - generic [ref=e96]: 13.33%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Käufer:"
                  - generic [ref=e99]: 86.67%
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
                  - row "Spread 0.06" [ref=e142]:
                    - cell "Spread" [ref=e143]
                    - cell "0.06" [ref=e144]
                  - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$0.55) Positionsgröße mit Hebelwirkung ~$5,000.00 Geld aus Hebelwirkung ~$4,000.00 Zur Plattform -0.01096%" [ref=e145]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$0.55) Positionsgröße mit Hebelwirkung ~$5,000.00 Geld aus Hebelwirkung ~$4,000.00 Zur Plattform" [ref=e146]:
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
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$0.55)" [ref=e164]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e168]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01096 % (-$0.55)" [ref=e169]:
                                    - generic [ref=e170]: "-0.01096 %"
                                    - generic [ref=e171]: (-$0.55)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Positionsgröße mit Hebelwirkung ~$5,000.00
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Geld aus Hebelwirkung ~$4,000.00
                          - separator [ref=e176]
                          - link "Zur Plattform" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Zur Plattform
                    - cell "-0.01096%" [ref=e180]:
                      - generic [ref=e181]: "-0.01096%"
                  - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$0.55) Positionsgröße mit Hebelwirkung ~$5,000.00 Geld aus Hebelwirkung ~$4,000.00 Zur Plattform -0.01096%" [ref=e182]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$0.55) Positionsgröße mit Hebelwirkung ~$5,000.00 Geld aus Hebelwirkung ~$4,000.00 Zur Plattform" [ref=e183]:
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
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01096 % (-$0.55)" [ref=e201]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e205]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01096 % (-$0.55)" [ref=e206]:
                                    - generic [ref=e207]: "-0.01096 %"
                                    - generic [ref=e208]: (-$0.55)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Positionsgröße mit Hebelwirkung ~$5,000.00
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Geld aus Hebelwirkung ~$4,000.00
                          - separator [ref=e213]
                          - link "Zur Plattform" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Zur Plattform
                    - cell "-0.01096%" [ref=e217]:
                      - generic [ref=e218]: "-0.01096%"
                  - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e219]:
                    - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Währung USD" [ref=e222]:
                    - cell "Währung" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Mind.-Handelsmenge 0.1" [ref=e225]:
                    - cell "Mind.-Handelsmenge" [ref=e226]
                    - cell "0.1" [ref=e227]
                  - row "Margin 20.00%" [ref=e228]:
                    - cell "Margin" [ref=e229]
                    - cell "20.00%" [ref=e230]:
                      - generic [ref=e231]: 20.00%
                  - row "Börse" [ref=e232]:
                    - cell "Börse" [ref=e233]
                    - cell [ref=e234]
                  - row "Provision auf Trade1 0%" [ref=e235]:
                    - cell "Provision auf Trade1" [ref=e236]:
                      - text: Provision auf Trade
                      - superscript [ref=e237]: "1"
                    - cell "0%" [ref=e238]
                  - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.1%" [ref=e239]:
                    - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Garantierte Stop-Prämie
                        - generic [ref=e246]: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details.
                    - cell "0.1%" [ref=e247]:
                      - generic [ref=e248]: 0.1%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den Kosten und Gebühren auf unserer Webseite
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Handeln US Treasury Bond Spot - US" [level=2] [ref=e257]
            - text: Price constructed using front two months of US Treasury Bond futures.
            - text: Each day at 21:59:55 UTC, the undated commodity price is adjusted to reflect the difference between the settlement price of front- and back-month futures. At the same time, a matching cash adjustment is applied — ensuring the overall position remains neutral as the roll progresses. This cash adjustment is fully offset by the running profit or loss on the position.
            - text: US T-Bond (30 year)
        - complementary [ref=e258]:
          - generic [ref=e259]:
            - generic [ref=e261]:
              - strong [ref=e262]: Verwandte Märkte
              - generic [ref=e266]:
                - button "Die meistgehandelten" [ref=e267]: Die meistgehandelten
                - button "Top-Aufsteiger" [ref=e268] [cursor=pointer]: Top-Aufsteiger
                - button "Top-Absteiger" [ref=e269] [cursor=pointer]: Top-Absteiger
                - button "Die volatilsten" [ref=e270] [cursor=pointer]: Die volatilsten
              - generic [ref=e271]:
                - generic [ref=e274]:
                  - generic [ref=e276]:
                    - link "US Treasury Bond" [ref=e277] [cursor=pointer]:
                      - /url: /de-at/markets/bonds/us-treasury-bond-spot
                    - generic [ref=e278]: "105.37"
                  - button "Handeln" [ref=e279] [cursor=pointer]
                - generic [ref=e281]:
                  - generic [ref=e282]:
                    - generic [ref=e284]:
                      - link "US 10-Year T-Note" [ref=e285] [cursor=pointer]:
                        - /url: /de-at/markets/bonds/us-10-year-t-note-spot
                      - generic [ref=e286]: "105.87"
                    - button "Handeln" [ref=e287] [cursor=pointer]
                  - generic [ref=e288]:
                    - generic [ref=e290]: "-0.08%"
                    - img "US 10-Year T-Note Spot" [ref=e294]
                - generic [ref=e297]:
                  - generic [ref=e299]:
                    - link "Italian Long-Term BTP - Mar 2027" [ref=e300] [cursor=pointer]:
                      - /url: /de-at/markets/bonds/italian-long-term-btp-mar-2027
                    - generic [ref=e301]: "112.81"
                  - button "Handeln" [ref=e302] [cursor=pointer]
                - generic [ref=e305]:
                  - generic [ref=e307]:
                    - link "US Treasury Bond - Mar 2027" [ref=e308] [cursor=pointer]:
                      - /url: /de-at/markets/bonds/us-treasury-bond-mar-2027
                    - generic [ref=e309]: "105.49"
                  - button "Handeln" [ref=e310] [cursor=pointer]
                - generic [ref=e313]:
                  - generic [ref=e315]:
                    - link "German Schatz - Mar 2027" [ref=e316] [cursor=pointer]:
                      - /url: /de-at/markets/bonds/german-schatz-mar-2027
                    - generic [ref=e317]: "105.01"
                  - button "Handeln" [ref=e318] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e319]:
        - generic [ref=e320]:
          - generic [ref=e322]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e323]
            - generic [ref=e324]:
              - text: Feedback unserer Kunden
              - superscript [ref=e325]: "1"
              - text: ", unabhängig von ihrem Erfahrungsstand."
          - generic [ref=e326]:
            - region [ref=e327]:
              - generic [ref=e329]:
                - group [ref=e330]:
                  - link [ref=e331] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e334]: 2025-06-27
                    - strong [ref=e335]: W******* W*******
                    - paragraph [ref=e337]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e339]:
                  - link [ref=e340] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e343]: 2025-06-02
                    - strong [ref=e344]: L******
                    - paragraph [ref=e346]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e348]:
                  - link [ref=e349] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e352]: 2025-06-05
                    - strong [ref=e353]: K****
                    - paragraph [ref=e355]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e357]:
                  - link [ref=e358] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e361]: 2025-03-02
                    - strong [ref=e362]: C***********
                    - paragraph [ref=e364]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e366]:
                  - link [ref=e367] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e370]: 2025-06-16
                    - strong [ref=e371]: K** G*******
                    - paragraph [ref=e373]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e375]:
                  - link [ref=e376] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e379]: 2025-07-02
                    - strong [ref=e380]: L*** B******
                    - paragraph [ref=e382]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e384]:
                  - link [ref=e385] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e388]: 2025-04-09
                    - strong [ref=e389]: r******
                    - paragraph [ref=e391]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e393]:
                  - link [ref=e394] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e397]: 2025-03-13
                    - strong [ref=e398]: S***** T*
                    - paragraph [ref=e400]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e402]:
                  - link [ref=e403] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e406]: 2025-07-02
                    - strong [ref=e407]: s****************
                    - paragraph [ref=e409]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e411]:
                  - link [ref=e412] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e415]: 2025-05-19
                    - strong [ref=e416]: N****** W*****
                    - paragraph [ref=e418]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e420]:
                  - link [ref=e421] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e424]: 2025-06-04
                    - strong [ref=e425]: T***
                    - paragraph [ref=e427]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e429]:
                  - link [ref=e430] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e433]: 2025-05-30
                    - strong [ref=e434]: b***********
                    - paragraph [ref=e436]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e438]:
                  - link [ref=e439] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e442]: 2025-04-25
                    - strong [ref=e443]: B****** P*************
                    - paragraph [ref=e445]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group "1 of 13" [ref=e447]:
                  - 'link "2025-06-27 W******* W******* Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert." [ref=e448] [cursor=pointer]':
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e451]: 2025-06-27
                    - strong [ref=e452]: W******* W*******
                    - paragraph [ref=e454]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group "2 of 13" [ref=e456]:
                  - link "2025-06-02 L****** Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus." [ref=e457] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e460]: 2025-06-02
                    - strong [ref=e461]: L******
                    - paragraph [ref=e463]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group "3 of 13" [ref=e465]:
                  - link "2025-06-05 K**** Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!" [ref=e466] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e469]: 2025-06-05
                    - strong [ref=e470]: K****
                    - paragraph [ref=e472]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group "4 of 13" [ref=e474]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e475] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e478]: 2025-03-02
                    - strong [ref=e479]: C***********
                    - paragraph [ref=e481]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e483]:
                  - link [ref=e484] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e487]: 2025-06-16
                    - strong [ref=e488]: K** G*******
                    - paragraph [ref=e490]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e492]:
                  - link [ref=e493] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e496]: 2025-07-02
                    - strong [ref=e497]: L*** B******
                    - paragraph [ref=e499]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e501]:
                  - link [ref=e502] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e505]: 2025-04-09
                    - strong [ref=e506]: r******
                    - paragraph [ref=e508]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e510]:
                  - link [ref=e511] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e514]: 2025-03-13
                    - strong [ref=e515]: S***** T*
                    - paragraph [ref=e517]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e519]:
                  - link [ref=e520] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e523]: 2025-07-02
                    - strong [ref=e524]: s****************
                    - paragraph [ref=e526]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e528]:
                  - link [ref=e529] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e532]: 2025-05-19
                    - strong [ref=e533]: N****** W*****
                    - paragraph [ref=e535]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e537]:
                  - link [ref=e538] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e541]: 2025-06-04
                    - strong [ref=e542]: T***
                    - paragraph [ref=e544]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e546]:
                  - link [ref=e547] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e550]: 2025-05-30
                    - strong [ref=e551]: b***********
                    - paragraph [ref=e553]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e555]:
                  - link [ref=e556] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e559]: 2025-04-25
                    - strong [ref=e560]: B****** P*************
                    - paragraph [ref=e562]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e564]:
                  - link [ref=e565] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e568]: 2025-06-27
                    - strong [ref=e569]: W******* W*******
                    - paragraph [ref=e571]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e573]:
                  - link [ref=e574] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e577]: 2025-06-02
                    - strong [ref=e578]: L******
                    - paragraph [ref=e580]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e582]:
                  - link [ref=e583] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e586]: 2025-06-05
                    - strong [ref=e587]: K****
                    - paragraph [ref=e589]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e591]:
                  - link [ref=e592] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e595]: 2025-03-02
                    - strong [ref=e596]: C***********
                    - paragraph [ref=e598]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e600]:
                  - link [ref=e601] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e604]: 2025-06-16
                    - strong [ref=e605]: K** G*******
                    - paragraph [ref=e607]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e609]:
                  - link [ref=e610] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e613]: 2025-07-02
                    - strong [ref=e614]: L*** B******
                    - paragraph [ref=e616]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e618]:
                  - link [ref=e619] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e622]: 2025-04-09
                    - strong [ref=e623]: r******
                    - paragraph [ref=e625]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e627]:
                  - link [ref=e628] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e631]: 2025-03-13
                    - strong [ref=e632]: S***** T*
                    - paragraph [ref=e634]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e636]:
                  - link [ref=e637] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e640]: 2025-07-02
                    - strong [ref=e641]: s****************
                    - paragraph [ref=e643]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e645]:
                  - link [ref=e646] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e649]: 2025-05-19
                    - strong [ref=e650]: N****** W*****
                    - paragraph [ref=e652]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e654]:
                  - link [ref=e655] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e658]: 2025-06-04
                    - strong [ref=e659]: T***
                    - paragraph [ref=e661]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e663]:
                  - link [ref=e664] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e667]: 2025-05-30
                    - strong [ref=e668]: b***********
                    - paragraph [ref=e670]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e672]:
                  - link [ref=e673] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e676]: 2025-04-25
                    - strong [ref=e677]: B****** P*************
                    - paragraph [ref=e679]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
              - generic:
                - button "Go to last slide" [ref=e681] [cursor=pointer]
                - button "Next slide" [ref=e682] [cursor=pointer]
            - paragraph [ref=e683]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e685]:
            - link "4.5" [ref=e686] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e689]: "4.5"
            - link "Bewertungen 4.7" [ref=e692] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e694]: Bewertungen
              - strong [ref=e696]: "4.7"
            - link "Bewertungen 4.6" [ref=e699] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e701]: Bewertungen
              - strong [ref=e703]: "4.6"
            - link "4.6" [ref=e706] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e709]: "4.6"
        - generic [ref=e713]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e715]
          - generic [ref=e716]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e718] [cursor=pointer]
            - generic [ref=e721]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e722]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e723]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e725]:
    - generic [ref=e726]:
      - link "Capital.com" [ref=e727] [cursor=pointer]:
        - /url: /de-at
        - img [ref=e728]
      - generic [ref=e732]:
        - link [ref=e733] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e734] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e735]:
        - link "App Store" [ref=e736] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e737] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e738] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=36573241-0e2a-41be-acc4-007db99b8600&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e739]:
      - generic [ref=e740]:
        - generic [ref=e741]:
          - generic [ref=e742]:
            - generic [ref=e743]: "Land / Region:"
            - button "Austria" [ref=e744] [cursor=pointer]:
              - generic [ref=e746]: Austria
          - generic [ref=e747]: •
          - generic [ref=e748]:
            - generic [ref=e749]: "Sprache:"
            - button "German" [ref=e750] [cursor=pointer]:
              - generic [ref=e751]: German
        - generic [ref=e752]:
          - generic [ref=e753]: "Unsere Kontakte:"
          - link "+49 3046690292" [ref=e756] [cursor=pointer]:
            - /url: tel:+49 3046690292
            - strong [ref=e757]: +49 3046690292
            - strong
          - generic [ref=e758]: •
          - link "support@capital.com" [ref=e760] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e761]: support@capital.com
      - generic [ref=e762]:
        - generic [ref=e763]:
          - strong [ref=e765]: Handel & Investment
          - generic [ref=e766]:
            - generic [ref=e767]:
              - generic [ref=e768]: Anlegen
              - link "In Aktien investieren" [ref=e771] [cursor=pointer]:
                - /url: /de-at/ways-to-trade/stocks-and-etfs
            - generic [ref=e772]:
              - generic [ref=e773]: Trading
              - generic [ref=e774]:
                - link "CFDs traden" [ref=e776] [cursor=pointer]:
                  - /url: /de-at/ways-to-trade/cfd-trading
                - link "Knock-outs traden" [ref=e778] [cursor=pointer]:
                  - /url: /de-at/ways-to-trade/knock-outs
                - link "Demokonto" [ref=e780] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/demo-account
                - link "Pro-Konto" [ref=e782] [cursor=pointer]:
                  - /url: /de-at/professional-clients
            - generic [ref=e783]:
              - generic [ref=e784]: Handelsplattformen
              - generic [ref=e785]:
                - link "Web-Plattform" [ref=e787] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/web-platform
                - link "Mobile App" [ref=e789] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mobile-apps
                - link "TradingView" [ref=e791] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/trading-view
                - link "MT4" [ref=e793] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mt4
                - link "MT5" [ref=e795] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mt5
            - generic [ref=e796]:
              - generic [ref=e797]: Lernen
              - generic [ref=e798]:
                - link "Trading-Strategien" [ref=e800] [cursor=pointer]:
                  - /url: /de-at/learn/trading-strategies
                - link "Technische Analyse" [ref=e802] [cursor=pointer]:
                  - /url: /de-at/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e804] [cursor=pointer]:
                  - /url: /de-at/learn/trading-psychology
                - link "Webinare" [ref=e806] [cursor=pointer]:
                  - /url: /de-at/learn/webinars
                - link "Lernen" [ref=e808] [cursor=pointer]:
                  - /url: /de-at/learn
                - link "Marktleitfäden" [ref=e810] [cursor=pointer]:
                  - /url: /de-at/learn/market-guides
                - link "IPO-Handel" [ref=e812] [cursor=pointer]:
                  - /url: /de-at/learn/ipo
        - generic [ref=e813]:
          - strong [ref=e815]: Märkte
          - generic [ref=e816]:
            - generic [ref=e817]:
              - generic [ref=e818]: Unsere Märkte
              - generic [ref=e819]:
                - link "Märkte" [ref=e821] [cursor=pointer]:
                  - /url: /de-at/markets
                - link "Forex" [ref=e823] [cursor=pointer]:
                  - /url: /de-at/markets/forex
                - link "Aktien" [ref=e825] [cursor=pointer]:
                  - /url: /de-at/markets/shares
                - link "Indizes" [ref=e827] [cursor=pointer]:
                  - /url: /de-at/markets/indices
                - link "Rohstoffe" [ref=e829] [cursor=pointer]:
                  - /url: /de-at/markets/commodities
                - link "Kryptowährungen" [ref=e831] [cursor=pointer]:
                  - /url: /de-at/markets/cryptocurrencies
                - link "Anleihen" [ref=e833] [cursor=pointer]:
                  - /url: /de-at/markets/bonds
                - link "Zinssätze" [ref=e835] [cursor=pointer]:
                  - /url: /de-at/markets/interest-rates
            - generic [ref=e836]:
              - generic [ref=e837]: Marktinformationen
              - generic [ref=e838]:
                - link "Marktanalyse" [ref=e840] [cursor=pointer]:
                  - /url: /de-at/analysis
                - link "Preisgestaltung der Märkte" [ref=e842] [cursor=pointer]:
                  - /url: /de-at/about-us/how-our-markets-are-priced
        - link "Preisgestaltung" [ref=e845] [cursor=pointer]:
          - /url: /de-at/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e846]: Preisgestaltung
        - generic [ref=e847]:
          - strong [ref=e849]: Über uns
          - generic [ref=e850]:
            - generic [ref=e851]:
              - generic [ref=e852]: Über uns
              - generic [ref=e853]:
                - link "Über uns" [ref=e855] [cursor=pointer]:
                  - /url: /de-at/about-us
                - link "Unsere Niederlassungen" [ref=e857] [cursor=pointer]:
                  - /url: /de-at/about-us/our-offices
                - link "Ist capital.com sicher?" [ref=e859] [cursor=pointer]:
                  - /url: /de-at/security-measures
                - link "Unser Geschäftsmodell" [ref=e861] [cursor=pointer]:
                  - /url: /de-at/about-us/how-capital-makes-money
            - generic [ref=e862]:
              - generic [ref=e863]: Karriere
              - link "Karriere" [ref=e866] [cursor=pointer]:
                - /url: /de-at/about-us/careers
            - generic [ref=e867]:
              - generic [ref=e868]: Hilfe erhalten
              - generic [ref=e869]:
                - link "Hilfe-Center" [ref=e871] [cursor=pointer]:
                  - /url: /de-at/help
                - link "Besonders schutzbedürftige Kunden" [ref=e873] [cursor=pointer]:
                  - /url: /de-at/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e875] [cursor=pointer]:
                  - /url: /de-at/contact-us
                - link "Betrugsschutz" [ref=e877] [cursor=pointer]:
                  - /url: /de-at/help/scam-protection
            - generic [ref=e878]:
              - generic [ref=e879]: Rechtliche Dokumentation
              - generic [ref=e880]:
                - link "Rechtliche Dokumente" [ref=e882] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies
                - link "Beschwerdeverfahren – Capital Com Group Ltd" [ref=e884] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies/complaints-procedure-cceu
                - link "Beschwerdeverfahren – Capital Com SV Investments Limited" [ref=e886] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies/complaints-procedure
                - 'link "Compliance & rechtliches: CFD-trading" [ref=e888] [cursor=pointer]':
                  - /url: /de-at/terms-and-policies/compliance-and-legals
    - generic [ref=e890]:
      - paragraph [ref=e891]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
        - generic [ref=e892]:
          - generic [ref=e893]:
            - strong [ref=e894]: 73 % der Privatkundenkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
            - text: .
          - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e895] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e896]:
        - text: "Capital Com Group Ltd:"
        - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
        - generic [ref=e897]:
          - generic:
            - strong
        - strong [ref=e898]: Der überwiegende Anteil der Privatkundenkonten verliert Geld beim CFD-Handel
        - generic [ref=e899]:
          - text: . Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e900] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
      - paragraph [ref=e901]:
        - text: "Risikowarnung: Der Wert von Aktien und ETFs, die über ein Aktienhandelskonto gekauft werden, kann steigen und fallen. Die Wertentwicklung in der Vergangenheit ist keine Garantie für zukünftige Ergebnisse."
        - text: Transaktionen mit nicht lieferbaren außerbörslichen Instrumenten wie Knock-out-Optionen und CFDs sind komplexe Finanzprodukte, die mit einem hohen Risiko verbunden sind, das gesamte investierte Kapital zu verlieren. Derartige Produkte sind nicht für alle Anleger geeignet, da sie sowohl zu Gewinnen als auch zu erheblichen Verlusten führen können. Bevor Sie sich an dieser Art des Handels beteiligen, sollten Sie sollten abwägen, ob Sie die Funktionsweise dieser Instrumente verstehen und ob Sie es sich leisten können, das hohe Risiko des Geldverlusts einzugehen.
        - text: Für professionelle Kunden besteht das Risiko, mehr als die ursprüngliche Einzahlung zu verlieren. Die Informationen auf dieser Website sind allgemein gehalten und berücksichtigen weder Ihre finanzielle Situation noch Ihre Ziele oder Bedürfnisse. Bitte prüfen Sie unsere Rechtsdokumente und vergewissern Sie sich, dass Sie die Risiken vollständig verstehen, bevor Sie eine Handelsentscheidung treffen. Wir ermutigen Sie, die Schulungsdienste unseres Unternehmens in Anspruch zu nehmen, um die Risiken besser zu verstehen, bevor Sie sich an Handelsgeschäften beteiligen.
      - paragraph [ref=e902]:
        - strong [ref=e903]: Warnung
        - text: ": capital.com ist die einzige offizielle Website-Domain der beiden oben genannten Unternehmen, wie auf der offiziellen Website der CySEC (www.cysec.gov.cy) überprüft werden kann. Alle offiziellen Webseiten und Services von Capital.com, einschließlich lokaler Sprachversionen (zum Beispiel capital.com/it-it/), werden auf capital.com oder dessen Subdomains gehostet (Webadressen, die auf „.capital.com“ enden, zum Beispiel help.capital.com). Keines der beiden Unternehmen steht mit anderen Domains oder Websites, die vorgeben, das jeweilige Unternehmen zu vertreten, in Verbindung oder ist für diese verantwortlich."
      - paragraph [ref=e904]: "Capital Com SV Investments Limited ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer HE 354252, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 319/17) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e905]: "Capital Com Group Ltd ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer ΗΕ 446198, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 463/25) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e906]: Die Informationen auf dieser Seite richten sich nicht an Personen, die in den Vereinigten Staaten, Kanada und Belgien oder in einem anderen Land außerhalb des EWR leben. Zudem sind sie nicht für die Verbreitung an oder die Nutzung durch Personen in Ländern oder Gerichtsbarkeiten bestimmt, in denen eine solche Verbreitung oder Nutzung gegen die dort geltenden Gesetze oder Regulierungen verstoßen würde.
    - generic [ref=e907]:
      - paragraph [ref=e908]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e909]:
        - link "Sitemap" [ref=e910] [cursor=pointer]:
          - /url: /de-at/sitemap
        - link "Cookie-Einstellungen" [ref=e911] [cursor=pointer]:
          - /url: ""
        - link "Richtlinien" [ref=e912] [cursor=pointer]:
          - /url: /de-at/terms-and-policies/regulations
        - link "Nutzungsbedingungen und Richtlinien" [ref=e913] [cursor=pointer]:
          - /url: /de-at/terms-and-policies
        - link "Beschwerdeverfahren" [ref=e914] [cursor=pointer]:
          - /url: /de-at/terms-and-policies/complaints-procedures
  - button [ref=e915] [cursor=pointer]
  - alert [ref=e917]: Handeln US Treasury Bond Spot - US CFD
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