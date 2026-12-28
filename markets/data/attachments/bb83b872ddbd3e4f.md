# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> markets page | tradingInstrument | shortPositionGoToPlatformBtn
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
        - link "Rohstoffe" [ref=e50] [cursor=pointer]:
          - /url: /de-de/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Handeln Gold Spot CFD" [level=1] [ref=e58]
          - button "Zu Favoriten hinzufügen" [ref=e59] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "3598.56"
                - generic [ref=e65]: "-1.05%"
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
                - img "Gold" [ref=e79]
              - button "Detaillierten Chart anzeigen" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Verkaufen 3598.56" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Verkaufen
                  - generic [ref=e84]: "3598.56"
                - link "Kaufen 3599.06" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Kaufen
                  - generic [ref=e86]: "3599.06"
                - generic [ref=e87]: "0.50"
              - generic [ref=e88]:
                - generic [ref=e89]: "Niedrig: 3591.19"
                - generic [ref=e90]: "Hoch: 3660.08"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Verkäufer:"
                  - generic [ref=e96]: 28.67%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Käufer:"
                  - generic [ref=e99]: 71.33%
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
                                - /url: /de-de/ways-to-trade/cfd-trading
                                - generic [ref=e135]: CFDs
                              - link "Knock-outs" [ref=e136]:
                                - /url: /de-de/ways-to-trade/knock-outs
                                - generic [ref=e137]: Knock-outs
                        - generic [ref=e139]:
                          - button "CFD" [ref=e140]: CFD
                          - button "Knock-out" [ref=e141] [cursor=pointer]: Knock-out
                  - row "Spread 0.5" [ref=e142]:
                    - cell "Spread" [ref=e143]
                    - cell "0.5" [ref=e144]
                  - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01613 % (-$3.23) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~ $19,000.00 Zur Plattform -0.01613%" [ref=e145]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01613 % (-$3.23) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~ $19,000.00 Zur Plattform" [ref=e146]:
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
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.01613 % (-$3.23)" [ref=e164]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e168]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.01613 % (-$3.23)" [ref=e169]:
                                    - generic [ref=e170]: "-0.01613 %"
                                    - generic [ref=e171]: (-$3.23)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Positionsgröße mit Hebelwirkung ~$20,000.00
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Geld aus Hebelwirkung ~ $19,000.00
                          - separator [ref=e176]
                          - link "Zur Plattform" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Zur Plattform
                    - cell "-0.01613%" [ref=e180]:
                      - generic [ref=e181]: "-0.01613%"
                  - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert 0.00791 % ($1.58) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~ $19,000.00 Zur Plattform 0.00791%" [ref=e182]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert 0.00791 % ($1.58) Positionsgröße mit Hebelwirkung ~$20,000.00 Geld aus Hebelwirkung ~ $19,000.00 Zur Plattform" [ref=e183]:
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
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert 0.00791 % ($1.58)" [ref=e201]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e205]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "0.00791 % ($1.58)" [ref=e206]:
                                    - generic [ref=e207]: 0.00791 %
                                    - generic [ref=e208]: ($1.58)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Positionsgröße mit Hebelwirkung ~$20,000.00
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Geld aus Hebelwirkung ~ $19,000.00
                          - separator [ref=e213]
                          - link "Zur Plattform" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Zur Plattform
                    - cell "0.00791%" [ref=e217]:
                      - generic [ref=e218]: 0.00791%
                  - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e219]:
                    - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Währung USD" [ref=e222]:
                    - cell "Währung" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Mind.-Handelsmenge 0.01" [ref=e225]:
                    - cell "Mind.-Handelsmenge" [ref=e226]
                    - cell "0.01" [ref=e227]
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
                  - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.03%" [ref=e239]:
                    - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Garantierte Stop-Prämie
                        - generic [ref=e246]: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details.
                    - cell "0.03%" [ref=e247]:
                      - generic [ref=e248]: 0.03%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den Kosten und Gebühren auf unserer Webseite
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Handeln Gold Spot" [level=2] [ref=e257]
            - heading "Entdecken Sie unseren Gold-Preis-Chart, um über alle aktuellen Informationen zum Gold-Kurs auf dem Laufenden zu bleiben" [level=3] [ref=e258]
            - paragraph [ref=e259]: Gold ist ein glänzendes Edelmetall mit vielen einzigartigen Eigenschaften. Es verfügt über eine attraktive Farbe und Glanz, ist leicht bearbeitbar, beständig und man findet es in der Natur meist in einer relativ reinen Form. Weit über den industriellen Einsatz hinaus geschätzt, ist Gold einer der am häufigsten gehandelten Metallrohstoffe.
            - paragraph [ref=e260]: Gold hat eine geringere Korrelation zu vielen Assetklassen, was es zu einem beliebten Instrument der Diversifizierung macht. Über die Jahrzehnte hat das Metall internationale Investoren angezogen, die ihr Portfolio ausbalancieren und sich gegen jegliche finanzielle Unsicherheit, Inflation, Deflation oder Währungsabwertung absichern wollten. Im Vergleich zu anderen Edelmetallen, die für Investitionen verwendet werden, verfügt Gold über die effektivsten Eigenschaften eines sicheren Hafens in einer Reihe von Ländern.
            - paragraph [ref=e261]: Laut dem historischen Gold-Preis-Chart erreichte der Rohstoff am 5. September 2011 sein Allzeithoch von 1.895 $ pro Unze.
            - paragraph [ref=e262]: Um über den aktuellsten Gold-Preis immer auf dem neuesten Stand zu bleiben, registrieren Sie sich auf Capital.com.
            - paragraph [ref=e263]: Wie die meisten Rohstoffe wird der Gold-Preis von Angebot und Nachfrage bestimmt.
            - paragraph [ref=e264]: Goldvorkommen sind selten und schwer zu finden, was ihre Gewinnung in Minen zu einer zeitaufwendigen und kostspieligen Tätigkeit macht. China, Australien, Russland, die USA, Kanada, Indonesien, Peru und Südafrika sind die weltweit größten Produzenten des Metalls. Der wesentlichste Teil des jemals geförderten Goldes existiert jedoch immer noch in einer zugänglichen Form, wie Schmuck oder Barren, und kann wieder auf den Markt gebracht werden. Angesichts der großen Menge des unter der Erdoberfläche gelagerten Metalls, im Vergleich zu seiner Jahresproduktion, wird der Gold-Preis hauptsächlich von Stimmungsänderungen beeinflusst, die wiederum eine Auswirkung auf Marktangebot und Nachfrage haben. Der weltweite Goldverbrauch setzt sich hauptsächlich aus Schmuck, der etwa 50 % des Gesamtverbrauchs ausmacht, und Investitionen, die 40 % ausmachen, zusammen. Da Gold eine gute Formbarkeit, Duktilität, Korrosionsbeständigkeit und andere einzigartige Eigenschaften aufweist, kommen die restlichen 10 % des Bedarfs aus Industrie, bei der das Metall für technische Geräte, Zahnheilkunde und Hitzeschilden verwendet wird.
            - paragraph [ref=e265]: Beobachten Sie den Gold-Preis-Chart live auf Capital.com, um immer auf dem neuesten Stand der Marktentwicklungen zu bleiben.
            - paragraph [ref=e266]: Der Goldmarkt unterliegt Spekulation und Volatilität wie jeder andere Markt. Die Nachfrage nach Schmuck ist ziemlich konstant. Konjunktureinbrüche können jedoch zu einem vorübergehenden Rückgang der Nachfrage in dieser Branche führen.
            - paragraph [ref=e267]: Auf der anderen Seite neigt die Nachfrage der Anleger, einschließlich der Zentralbanken, dazu, sich invers zur Wirtschafts- und Marktstimmung zu entwickeln. So kaufen Investoren in Zeiten wirtschaftlicher Turbulenzen häufig Gold und erhöhen aufgrund der steigenden Nachfrage den Preis.
            - paragraph [ref=e268]: Bei Investitionen in Gold ist es entscheidend, eine grundlegende Analyse durchzuführen und dabei verschiedene internationale Wirtschaftsindikatoren wie BIP-Wachstumsraten, Zinssätze, Inflation, Produktivität und Energiepreise zu untersuchen.
            - paragraph [ref=e269]: Anhand vom umfangreichen Gold-Preis-Chart auf Capital.com haben Sie immen den Zugang zum aktuellsten Gold-Spot-Preis live und seinem historischen Wert über die Jahre.
          - generic [ref=e271]:
            - heading "Neueste Rohstoff-Artikel" [level=2] [ref=e274]
            - generic [ref=e275]:
              - link [ref=e276] [cursor=pointer]:
                - /url: /de-de/analysis/groenland-konflikt-2026-zwischen-diplomatie-und-us-anspruechen
              - generic [ref=e278]:
                - 'link "Grönland-Konflikt 2026: Zwischen Diplomatie und US-Ansprüchen" [ref=e279] [cursor=pointer]':
                  - /url: /de-de/analysis/groenland-konflikt-2026-zwischen-diplomatie-und-us-anspruechen
                - generic [ref=e280]: Grönland ist seit jeher geopolitisch als auch wirtschaftlich von besonderer Bedeutung. Neben ihren Bodenschätzen ist die Arktisinsel aufgrund ihrer strategisch günstigen Lage von globalem Interesse.
                - generic [ref=e281]: 13:33, 20 Februar 2026
            - generic [ref=e282]:
              - link [ref=e283] [cursor=pointer]:
                - /url: /de-de/analysis/meistgehandelte-assets-in-deutschland-und-oesterreich-2025
              - generic [ref=e285]:
                - link "Meistgehandelte Assets in Deutschland und Österreich 2025 @ Capital.com" [ref=e286] [cursor=pointer]:
                  - /url: /de-de/analysis/meistgehandelte-assets-in-deutschland-und-oesterreich-2025
                - generic [ref=e287]: Die Finanzmärkte in Deutschland und Österreich haben sich in den vergangenen Jahren stark verändert. In den Fokus der Anleger rückten neben Rohstoffen insbesondere Kryptowerte sowie US-Indizes.
                - generic [ref=e288]: 13:18, 20 Februar 2026
            - generic [ref=e289]:
              - 'link "Gold- und Silberpreis: Mögliche Einflussfaktoren im Jahr 2026" [ref=e290] [cursor=pointer]':
                - /url: /de-de/analysis/gold-und-silberpreis
                - 'img "Gold- und Silberpreis: Mögliche Einflussfaktoren im Jahr 2026" [ref=e292]'
              - generic [ref=e293]:
                - 'link "Gold- und Silberpreis: Mögliche Einflussfaktoren im Jahr 2026" [ref=e294] [cursor=pointer]':
                  - /url: /de-de/analysis/gold-und-silberpreis
                - generic [ref=e295]: Gold und Silber haben im Jahr 2025 das Interesse der Anleger auf sich ziehen können.
                - generic [ref=e296]: 15:04, 6 Februar 2026
            - generic [ref=e297]:
              - 'link "Gold-Prognose: Kursziele von Drittanbietern" [ref=e298] [cursor=pointer]':
                - /url: /de-de/analysis/goldpreis-prognose
                - 'img "Gold-Prognose: Kursziele von Drittanbietern" [ref=e300]'
              - generic [ref=e301]:
                - 'link "Goldpreis-Prognose: Kursziele von Drittanbietern" [ref=e302] [cursor=pointer]':
                  - /url: /de-de/analysis/goldpreis-prognose
                - generic [ref=e303]: "Gold (XAU/USD) wird derzeit bei 3.982,94 $ gehandelt (Stand: 18:12 Uhr UTC, 7. Oktober 2025), nachdem es während der Sitzung kurzzeitig erstmals die Marke von 4.000 $ pro Unze überschritten hatte."
                - generic [ref=e304]: 16:03, 26 November 2025
          - generic [ref=e306]:
            - strong [ref=e308]: Ähnliche Nachrichten
            - generic [ref=e310]:
              - generic [ref=e311]:
                - generic [ref=e312]:
                  - generic [ref=e314]: Reuters News
                  - generic [ref=e315]: Vor 4 Stunden
                - link "Dax-Future leicht höher - Bitcoin und Gold unter Druck" [ref=e316] [cursor=pointer]:
                  - /url: /de-de/news/dax-future-leicht-hoher-bitcoin-und-gold-unter-druck
                  - strong [ref=e317]: Dax-Future leicht höher - Bitcoin und Gold unter Druck
              - generic [ref=e318]:
                - generic [ref=e319]:
                  - generic [ref=e321]: Reuters News
                  - generic [ref=e322]: 14:49 (UTC), 24 Dezember 2026
                - link "LBMA stellt nach Untersuchung Zugang zum Datenportal für Edelmetalle wieder her" [ref=e323] [cursor=pointer]:
                  - /url: /de-de/news/lbma-stellt-nach-untersuchung-zugang-zum-datenportal-fur-edelmetalle-wieder
                  - strong [ref=e324]: LBMA stellt nach Untersuchung Zugang zum Datenportal für Edelmetalle wieder her
              - generic [ref=e325]:
                - generic [ref=e326]:
                  - generic [ref=e328]: Reuters News
                  - generic [ref=e329]: 13:16 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Aktien erhalten Weihnachtsschub durch Handelswaffenstillstand zwischen USA und China, Dollar bleibt fest" [ref=e330] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-aktien-erhalten-weihnachtsschub-durch-handelswaffenstillstand-zwischen-usa-und-china
                  - strong [ref=e331]: GLOBALE MÄRKTE-Aktien erhalten Weihnachtsschub durch Handelswaffenstillstand zwischen USA und China, Dollar bleibt fest
              - generic [ref=e332]:
                - generic [ref=e333]:
                  - generic [ref=e335]: Reuters News
                  - generic [ref=e336]: 08:56 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsruhe zwischen den USA und China beschert Aktien Weihnachtsschub" [ref=e337] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-handelsruhe-zwischen-den-usa-und-china-beschert-aktien-weihnachtsschub
                  - strong [ref=e338]: GLOBALE MÄRKTE-Handelsruhe zwischen den USA und China beschert Aktien Weihnachtsschub
              - generic [ref=e339]:
                - generic [ref=e340]:
                  - generic [ref=e342]: Reuters News
                  - generic [ref=e343]: 06:35 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen" [ref=e344] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e345]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen
              - generic [ref=e346]:
                - generic [ref=e347]:
                  - generic [ref=e349]: Reuters News
                  - generic [ref=e350]: 04:35 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Auftrieb an den Börsen" [ref=e351] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e352]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Auftrieb an den Börsen
              - generic [ref=e353]:
                - generic [ref=e354]:
                  - generic [ref=e356]: Reuters News
                  - generic [ref=e357]: 04:25 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen" [ref=e358] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e359]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen
              - generic [ref=e360]:
                - generic [ref=e361]:
                  - generic [ref=e363]: Reuters News
                  - generic [ref=e364]: 01:53 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen" [ref=e365] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e366]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen
              - generic [ref=e367]:
                - generic [ref=e368]:
                  - generic [ref=e370]: Reuters News
                  - generic [ref=e371]: 01:52 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt an Weihnachten für Aufschwung an den Börsen" [ref=e372] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-an-weihnachten
                  - strong [ref=e373]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt an Weihnachten für Aufschwung an den Börsen
              - generic [ref=e374]:
                - generic [ref=e375]:
                  - generic [ref=e377]: Reuters News
                  - generic [ref=e378]: 15:07 (UTC), 23 Dezember 2026
                - link "GLOBALE MÄRKTE-Wall Street und Dollar legen nach US-Inflationsbericht zu, während Zweifel an KI anhalten" [ref=e379] [cursor=pointer]:
                  - /url: /de-de/news/globale-markte-wall-street-und-dollar-legen-nach-us-inflationsbericht-zu-wahrend
                  - strong [ref=e380]: GLOBALE MÄRKTE-Wall Street und Dollar legen nach US-Inflationsbericht zu, während Zweifel an KI anhalten
        - complementary [ref=e381]:
          - generic [ref=e382]:
            - generic [ref=e384]:
              - strong [ref=e385]: Verwandte Märkte
              - generic [ref=e389]:
                - button "Die meistgehandelten" [ref=e390]: Die meistgehandelten
                - button "Top-Aufsteiger" [ref=e391] [cursor=pointer]: Top-Aufsteiger
                - button "Top-Absteiger" [ref=e392] [cursor=pointer]: Top-Absteiger
                - button "Die volatilsten" [ref=e393] [cursor=pointer]: Die volatilsten
              - generic [ref=e394]:
                - generic [ref=e397]:
                  - generic [ref=e399]:
                    - link "Gold" [ref=e400] [cursor=pointer]:
                      - /url: /de-de/markets/commodities/rohstoff-gold-spot
                    - generic [ref=e401]: "3599.06"
                  - button "Handeln" [ref=e402] [cursor=pointer]
                - generic [ref=e404]:
                  - generic [ref=e405]:
                    - generic [ref=e407]:
                      - link "Crude Oil Spot" [ref=e408] [cursor=pointer]:
                        - /url: /de-de/markets/commodities/rohstoff-us-crude-oil-spot-1
                      - generic [ref=e409]: "80.715"
                    - button "Handeln" [ref=e410] [cursor=pointer]
                  - generic [ref=e411]:
                    - generic [ref=e413]: 0.440%
                    - img "US Crude Oil Spot" [ref=e417]
                - generic [ref=e420]:
                  - generic [ref=e422]:
                    - link "Silver" [ref=e423] [cursor=pointer]:
                      - /url: /de-de/markets/commodities/rohstoff-silver-spot
                    - generic [ref=e424]: "41.849"
                  - button "Handeln" [ref=e425] [cursor=pointer]
                - generic [ref=e428]:
                  - generic [ref=e430]:
                    - link "Natural Gas" [ref=e431] [cursor=pointer]:
                      - /url: /de-de/markets/commodities/rohstoff-us-natural-gas-spot-1
                    - generic [ref=e432]: "2.7670"
                  - button "Handeln" [ref=e433] [cursor=pointer]
                - generic [ref=e436]:
                  - generic [ref=e438]:
                    - link "Brent Oil Spot" [ref=e439] [cursor=pointer]:
                      - /url: /de-de/markets/commodities/rohstoff-brent-crude-oil-spot-1
                    - generic [ref=e440]: "88.160"
                  - button "Handeln" [ref=e441] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e442]:
        - generic [ref=e443]:
          - generic [ref=e445]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e446]
            - generic [ref=e447]:
              - text: Feedback unserer Kunden
              - superscript [ref=e448]: "1"
              - text: ", unabhängig von ihrem Erfahrungsstand."
          - generic [ref=e449]:
            - region [ref=e450]:
              - generic [ref=e452]:
                - group [ref=e453]:
                  - link [ref=e454] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e457]: 2025-06-04
                    - strong [ref=e458]: T***
                    - paragraph [ref=e460]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e462]:
                  - link [ref=e463] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e466]: 2025-06-02
                    - strong [ref=e467]: L******
                    - paragraph [ref=e469]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e471]:
                  - link [ref=e472] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e475]: 2025-03-02
                    - strong [ref=e476]: C***********
                    - paragraph [ref=e478]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e480]:
                  - link [ref=e481] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e484]: 2025-04-09
                    - strong [ref=e485]: r******
                    - paragraph [ref=e487]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e489]:
                  - link [ref=e490] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e493]: 2025-06-16
                    - strong [ref=e494]: K** G*******
                    - paragraph [ref=e496]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e498]:
                  - link [ref=e499] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e502]: 2025-06-27
                    - strong [ref=e503]: W******* W*******
                    - paragraph [ref=e505]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e507]:
                  - link [ref=e508] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e511]: 2025-05-30
                    - strong [ref=e512]: b***********
                    - paragraph [ref=e514]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e516]:
                  - link [ref=e517] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e520]: 2025-03-13
                    - strong [ref=e521]: S***** T*
                    - paragraph [ref=e523]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e525]:
                  - link [ref=e526] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e529]: 2025-07-02
                    - strong [ref=e530]: s****************
                    - paragraph [ref=e532]: Reviews for the homepages Reviews for the homepages 100% To comply with policies, fill in missing fields. D2 Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien . Summarize this table Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es
                - group [ref=e534]:
                  - link [ref=e535] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e538]: 2025-05-19
                    - strong [ref=e539]: N****** W*****
                    - paragraph [ref=e541]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e543]:
                  - link [ref=e544] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e547]: 2025-06-05
                    - strong [ref=e548]: K****
                    - paragraph [ref=e550]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e552]:
                  - link [ref=e553] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e556]: 2025-07-02
                    - strong [ref=e557]: L*** B******
                    - paragraph [ref=e559]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e561]:
                  - link [ref=e562] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e565]: 2025-04-25
                    - strong [ref=e566]: B****** P*************
                    - paragraph [ref=e568]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group "1 of 13" [ref=e570]:
                  - link "2025-06-04 T*** Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️" [ref=e571] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e574]: 2025-06-04
                    - strong [ref=e575]: T***
                    - paragraph [ref=e577]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group "2 of 13" [ref=e579]:
                  - link "2025-06-02 L****** Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus." [ref=e580] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e583]: 2025-06-02
                    - strong [ref=e584]: L******
                    - paragraph [ref=e586]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group "3 of 13" [ref=e588]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e589] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e592]: 2025-03-02
                    - strong [ref=e593]: C***********
                    - paragraph [ref=e595]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group "4 of 13" [ref=e597]:
                  - link "2025-04-09 r****** Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare." [ref=e598] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e601]: 2025-04-09
                    - strong [ref=e602]: r******
                    - paragraph [ref=e604]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e606]:
                  - link [ref=e607] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e610]: 2025-06-16
                    - strong [ref=e611]: K** G*******
                    - paragraph [ref=e613]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e615]:
                  - link [ref=e616] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e619]: 2025-06-27
                    - strong [ref=e620]: W******* W*******
                    - paragraph [ref=e622]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e624]:
                  - link [ref=e625] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e628]: 2025-05-30
                    - strong [ref=e629]: b***********
                    - paragraph [ref=e631]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e633]:
                  - link [ref=e634] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e637]: 2025-03-13
                    - strong [ref=e638]: S***** T*
                    - paragraph [ref=e640]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e642]:
                  - link [ref=e643] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e646]: 2025-07-02
                    - strong [ref=e647]: s****************
                    - paragraph [ref=e649]: Reviews for the homepages Reviews for the homepages 100% To comply with policies, fill in missing fields. D2 Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien . Summarize this table Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es
                - group [ref=e651]:
                  - link [ref=e652] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e655]: 2025-05-19
                    - strong [ref=e656]: N****** W*****
                    - paragraph [ref=e658]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e660]:
                  - link [ref=e661] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e664]: 2025-06-05
                    - strong [ref=e665]: K****
                    - paragraph [ref=e667]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e669]:
                  - link [ref=e670] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e673]: 2025-07-02
                    - strong [ref=e674]: L*** B******
                    - paragraph [ref=e676]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e678]:
                  - link [ref=e679] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e682]: 2025-04-25
                    - strong [ref=e683]: B****** P*************
                    - paragraph [ref=e685]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e687]:
                  - link [ref=e688] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e691]: 2025-06-04
                    - strong [ref=e692]: T***
                    - paragraph [ref=e694]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e696]:
                  - link [ref=e697] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e700]: 2025-06-02
                    - strong [ref=e701]: L******
                    - paragraph [ref=e703]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e705]:
                  - link [ref=e706] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e709]: 2025-03-02
                    - strong [ref=e710]: C***********
                    - paragraph [ref=e712]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e714]:
                  - link [ref=e715] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e718]: 2025-04-09
                    - strong [ref=e719]: r******
                    - paragraph [ref=e721]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e723]:
                  - link [ref=e724] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e727]: 2025-06-16
                    - strong [ref=e728]: K** G*******
                    - paragraph [ref=e730]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e732]:
                  - link [ref=e733] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e736]: 2025-06-27
                    - strong [ref=e737]: W******* W*******
                    - paragraph [ref=e739]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e741]:
                  - link [ref=e742] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e745]: 2025-05-30
                    - strong [ref=e746]: b***********
                    - paragraph [ref=e748]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e750]:
                  - link [ref=e751] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e754]: 2025-03-13
                    - strong [ref=e755]: S***** T*
                    - paragraph [ref=e757]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e759]:
                  - link [ref=e760] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e763]: 2025-07-02
                    - strong [ref=e764]: s****************
                    - paragraph [ref=e766]: Reviews for the homepages Reviews for the homepages 100% To comply with policies, fill in missing fields. D2 Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien . Summarize this table Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es
                - group [ref=e768]:
                  - link [ref=e769] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e772]: 2025-05-19
                    - strong [ref=e773]: N****** W*****
                    - paragraph [ref=e775]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e777]:
                  - link [ref=e778] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e781]: 2025-06-05
                    - strong [ref=e782]: K****
                    - paragraph [ref=e784]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e786]:
                  - link [ref=e787] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e790]: 2025-07-02
                    - strong [ref=e791]: L*** B******
                    - paragraph [ref=e793]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e795]:
                  - link [ref=e796] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e799]: 2025-04-25
                    - strong [ref=e800]: B****** P*************
                    - paragraph [ref=e802]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
              - generic:
                - button "Go to last slide" [ref=e804] [cursor=pointer]
                - button "Next slide" [ref=e805] [cursor=pointer]
            - paragraph [ref=e806]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e808]:
            - link "4.5" [ref=e809] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e812]: "4.5"
            - link "Bewertungen 4.7" [ref=e815] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e817]: Bewertungen
              - strong [ref=e819]: "4.7"
            - link "Bewertungen 4.6" [ref=e822] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e824]: Bewertungen
              - strong [ref=e826]: "4.6"
            - link "4.6" [ref=e829] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e832]: "4.6"
        - generic [ref=e836]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e838]
          - generic [ref=e839]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e841] [cursor=pointer]
            - generic [ref=e844]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e845]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e846]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e848]:
    - generic [ref=e849]:
      - link "Capital.com" [ref=e850] [cursor=pointer]:
        - /url: /de-de
        - img [ref=e851]
      - generic [ref=e855]:
        - link [ref=e856] [cursor=pointer]:
          - /url: https://www.facebook.com/profile.php?id=100093678124596
        - link [ref=e857] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e858] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom_de/
        - link [ref=e859] [cursor=pointer]:
          - /url: https://www.youtube.com/channel/UCi0KTKzvmLkDunVCrD2-BAg
      - generic [ref=e860]:
        - link "App Store" [ref=e861] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e862] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e863] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=f56545f3-18aa-4001-b6b1-7a3a8c3b5075&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e864]:
      - generic [ref=e865]:
        - generic [ref=e866]:
          - generic [ref=e867]:
            - generic [ref=e868]: "Land / Region:"
            - button "Germany" [ref=e869] [cursor=pointer]:
              - generic [ref=e871]: Germany
          - generic [ref=e872]: •
          - generic [ref=e873]:
            - generic [ref=e874]: "Anmelden:"
            - button "German" [ref=e875] [cursor=pointer]:
              - generic [ref=e876]: German
        - generic [ref=e877]:
          - generic [ref=e878]: "Unsere Kontakte:"
          - link "+49 3046690292" [ref=e881] [cursor=pointer]:
            - /url: tel:+49 3046690292
            - strong [ref=e882]: +49 3046690292
            - strong
          - generic [ref=e883]: •
          - link "support@capital.com" [ref=e885] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e886]: support@capital.com
      - generic [ref=e887]:
        - generic [ref=e888]:
          - strong [ref=e890]: Handel & Investment
          - generic [ref=e891]:
            - generic [ref=e892]:
              - generic [ref=e893]: Anlegen
              - link "In Aktien investieren" [ref=e896] [cursor=pointer]:
                - /url: /de-de/ways-to-trade/stocks-and-etfs
            - generic [ref=e897]:
              - generic [ref=e898]: Handel
              - generic [ref=e899]:
                - link "CFDs traden" [ref=e901] [cursor=pointer]:
                  - /url: /de-de/ways-to-trade/cfd-trading
                - link "Knock-outs traden" [ref=e903] [cursor=pointer]:
                  - /url: /de-de/ways-to-trade/knock-outs
                - link "Demokonto" [ref=e905] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/demo-account
                - link "Pro-Konto" [ref=e907] [cursor=pointer]:
                  - /url: /de-de/professional-clients
            - generic [ref=e908]:
              - generic [ref=e909]: Handelsplattformen
              - generic [ref=e910]:
                - link "Web-Plattform" [ref=e912] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/web-platform
                - link "Mobile App" [ref=e914] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mobile-apps
                - link "TradingView" [ref=e916] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/trading-view
                - link "MT4" [ref=e918] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mt4
                - link "MT5" [ref=e920] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mt5
            - generic [ref=e921]:
              - generic [ref=e922]: Lernen
              - generic [ref=e923]:
                - link "Trading-Strategien" [ref=e925] [cursor=pointer]:
                  - /url: /de-de/learn/trading-strategies
                - link "Technische Analyse" [ref=e927] [cursor=pointer]:
                  - /url: /de-de/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e929] [cursor=pointer]:
                  - /url: /de-de/learn/trading-psychology
                - link "Webinare" [ref=e931] [cursor=pointer]:
                  - /url: /de-de/learn/webinars
                - link "Lernen" [ref=e933] [cursor=pointer]:
                  - /url: /de-de/learn
                - link "Marktleitfäden" [ref=e935] [cursor=pointer]:
                  - /url: /de-de/learn/market-guides
                - link "Finanzglossar" [ref=e937] [cursor=pointer]:
                  - /url: /de-de/learn/glossary
                - link "IPO-Handel" [ref=e939] [cursor=pointer]:
                  - /url: /de-de/learn/ipo
        - generic [ref=e940]:
          - strong [ref=e942]: Märkte
          - generic [ref=e943]:
            - generic [ref=e944]:
              - generic [ref=e945]: Unsere Märkte
              - generic [ref=e946]:
                - link "Märkte" [ref=e948] [cursor=pointer]:
                  - /url: /de-de/markets
                - link "Forex" [ref=e950] [cursor=pointer]:
                  - /url: /de-de/markets/forex
                - link "Aktien" [ref=e952] [cursor=pointer]:
                  - /url: /de-de/markets/shares
                - link "Indizes" [ref=e954] [cursor=pointer]:
                  - /url: /de-de/markets/indices
                - link "Rohstoffe" [ref=e956] [cursor=pointer]:
                  - /url: /de-de/markets/commodities
                - link "Kryptowährungen" [ref=e958] [cursor=pointer]:
                  - /url: /de-de/markets/cryptocurrencies
                - link "Anleihen" [ref=e960] [cursor=pointer]:
                  - /url: /de-de/markets/bonds
                - link "Zinssätze" [ref=e962] [cursor=pointer]:
                  - /url: /de-de/markets/interest-rates
            - generic [ref=e963]:
              - generic [ref=e964]: Marktinformationen
              - generic [ref=e965]:
                - link "Marktanalyse" [ref=e967] [cursor=pointer]:
                  - /url: /de-de/analysis
                - link "Preisgestaltung der Märkte" [ref=e969] [cursor=pointer]:
                  - /url: /de-de/about-us/how-our-markets-are-priced
        - link "Preisgestaltung" [ref=e972] [cursor=pointer]:
          - /url: /de-de/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e973]: Preisgestaltung
        - generic [ref=e974]:
          - strong [ref=e976]: Über uns
          - generic [ref=e977]:
            - generic [ref=e978]:
              - generic [ref=e979]: Über uns
              - generic [ref=e980]:
                - link "Über uns" [ref=e982] [cursor=pointer]:
                  - /url: /de-de/about-us
                - link "Unsere Niederlassungen" [ref=e984] [cursor=pointer]:
                  - /url: /de-de/about-us/our-offices
                - link "Ist capital.com sicher?" [ref=e986] [cursor=pointer]:
                  - /url: /de-de/security-measures
                - link "Unser Geschäftsmodell" [ref=e988] [cursor=pointer]:
                  - /url: /de-de/about-us/how-capital-makes-money
            - generic [ref=e989]:
              - generic [ref=e990]: Karriere
              - link "Karriere" [ref=e993] [cursor=pointer]:
                - /url: /de-de/about-us/careers
            - generic [ref=e994]:
              - generic [ref=e995]: Hilfe erhalten
              - generic [ref=e996]:
                - link "Hilfe-Center" [ref=e998] [cursor=pointer]:
                  - /url: /de-de/help
                - link "Besonders schutzbedürftige Kunden" [ref=e1000] [cursor=pointer]:
                  - /url: /de-de/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e1002] [cursor=pointer]:
                  - /url: /de-de/contact-us
                - link "Betrugsschutz" [ref=e1004] [cursor=pointer]:
                  - /url: /de-de/help/scam-protection
            - generic [ref=e1005]:
              - generic [ref=e1006]: Rechtliche Dokumentation
              - generic [ref=e1007]:
                - link "Rechtliche Dokumente" [ref=e1009] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies
                - link "Beschwerdeverfahren – Capital Com Group Ltd" [ref=e1011] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies/complaints-procedure-cceu
                - link "Beschwerdeverfahren – Capital Com SV Investments Limited" [ref=e1013] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies/complaints-procedure
                - 'link "Compliance & Rechtliches: CFD-Trading" [ref=e1015] [cursor=pointer]':
                  - /url: /de-de/terms-and-policies/compliance-and-legals
    - generic [ref=e1017]:
      - paragraph [ref=e1018]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFDs sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
        - generic [ref=e1019]:
          - generic [ref=e1020]:
            - strong [ref=e1021]: 73 % der Kleinanlegerkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
            - text: .
          - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e1022] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e1023]:
        - text: "Capital Com Group Ltd:"
        - text: CFD sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
        - strong [ref=e1024]: Zwischen 74 % und 89 % der Kleinanlegerkonten verlieren beim Handel mit CFD Geld.
        - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren.
        - generic [ref=e1025]:
          - text: Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e1026] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e1027]:
        - text: "Risikowarnung: Der Wert von Aktien und ETFs, die über ein Aktienhandelskonto gekauft werden, kann steigen und fallen. Die Wertentwicklung in der Vergangenheit ist keine Garantie für zukünftige Ergebnisse."
        - text: Transaktionen mit nicht lieferbaren außerbörslichen Instrumenten wie Knock-out-Optionen und CFDs sind komplexe Finanzprodukte, die mit einem hohen Risiko verbunden sind, das gesamte investierte Kapital zu verlieren. Derartige Produkte sind nicht für alle Anleger geeignet, da sie sowohl zu Gewinnen als auch zu erheblichen Verlusten führen können. Bevor Sie sich an dieser Art des Handels beteiligen, sollten Sie sollten abwägen, ob Sie die Funktionsweise dieser Instrumente verstehen und ob Sie es sich leisten können, das hohe Risiko des Geldverlusts einzugehen.
        - text: Für professionelle Kunden besteht das Risiko, mehr als die ursprüngliche Einzahlung zu verlieren. Die Informationen auf dieser Website sind allgemein gehalten und berücksichtigen weder Ihre finanzielle Situation noch Ihre Ziele oder Bedürfnisse. Bitte prüfen Sie unsere Rechtsdokumente und vergewissern Sie sich, dass Sie die Risiken vollständig verstehen, bevor Sie eine Handelsentscheidung treffen. Wir ermutigen Sie, die Schulungsdienste unseres Unternehmens in Anspruch zu nehmen, um die Risiken besser zu verstehen, bevor Sie sich an Handelsgeschäften beteiligen.
      - paragraph [ref=e1028]:
        - strong [ref=e1029]: Warnung
        - text: ": capital.com ist die einzige offizielle Website-Domain der beiden oben genannten Unternehmen, wie auf der offiziellen Website der CySEC (www.cysec.gov.cy) überprüft werden kann. Alle offiziellen Webseiten und Services von Capital.com, einschließlich lokaler Sprachversionen (zum Beispiel capital.com/it-it/), werden auf capital.com oder dessen Subdomains gehostet (Webadressen, die auf „.capital.com“ enden, zum Beispiel help.capital.com). Keines der beiden Unternehmen steht mit anderen Domains oder Websites, die vorgeben, das jeweilige Unternehmen zu vertreten, in Verbindung oder ist für diese verantwortlich."
      - paragraph [ref=e1030]: "Capital Com SV Investments Limited ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer HE 354252, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 319/17) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e1031]: "Capital Com Group Ltd ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer ΗΕ 446198, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 463/25) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e1032]: Die Informationen auf dieser Seite richten sich nicht an Personen, die in den Vereinigten Staaten, Kanada und Belgien oder in einem anderen Land außerhalb des EWR leben. Zudem sind sie nicht für die Verbreitung an oder die Nutzung durch Personen in Ländern oder Gerichtsbarkeiten bestimmt, in denen eine solche Verbreitung oder Nutzung gegen die dort geltenden Gesetze oder Regulierungen verstoßen würde.
    - generic [ref=e1033]:
      - paragraph [ref=e1034]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e1035]:
        - link "Sitemap" [ref=e1036] [cursor=pointer]:
          - /url: /de-de/sitemap
        - link "Cookie-Einstellungen" [ref=e1037] [cursor=pointer]:
          - /url: ""
        - link "Richtlinien" [ref=e1038] [cursor=pointer]:
          - /url: /de-de/terms-and-policies/regulations
        - link "Nutzungsbedingungen und Richtlinien" [ref=e1039] [cursor=pointer]:
          - /url: /de-de/terms-and-policies
        - link "Beschwerdeverfahren" [ref=e1040] [cursor=pointer]:
          - /url: /de-de/terms-and-policies/complaints-procedures
  - button [ref=e1041] [cursor=pointer]
  - alert [ref=e1043]: Handeln Gold Spot CFD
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