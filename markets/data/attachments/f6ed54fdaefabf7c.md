# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> markets page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 2000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid ibKxCq_mbXl componentsContainer gHaUCW_gXXl">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid ibKxCq_mbXl componentsContainer gHaUCW_gXXl">…</div> intercepts pointer events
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
      - <div class="gHaUCW_grid ibKxCq_mbXl componentsContainer gHaUCW_gXXl">…</div> intercepts pointer events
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
        - link "Rohstoffe" [ref=e48] [cursor=pointer]:
          - /url: /de-int/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "Handeln Gold Spot CFD" [level=1] [ref=e56]
          - button "Zu Favoriten hinzufügen" [ref=e57] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e58]:
          - generic [ref=e60]:
            - strong [ref=e61]: Der Markt ist momentan nicht verfügbar
            - generic [ref=e62]: Marktinformationen werden dargestellt mit Stand vom 2026-12-24T18:25:47+00:00
          - generic [ref=e67]:
            - strong [ref=e68]: Trading-Bedingungen
            - table [ref=e69]:
              - rowgroup [ref=e70]:
                - 'row "Typ Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung. Erfahren Sie mehr über: CFDs CFD" [ref=e71]':
                  - 'cell "Typ Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung. Erfahren Sie mehr über: CFDs CFD" [ref=e72]':
                    - generic [ref=e73]:
                      - generic [ref=e74] [cursor=pointer]:
                        - generic [ref=e76]: Typ
                        - generic [ref=e79]:
                          - generic [ref=e80]: Dieser Finanzmarkt steht für das CFD-Trading zur Verfügung.
                          - generic [ref=e81]:
                            - generic [ref=e82]: "Erfahren Sie mehr über:"
                            - link "CFDs" [ref=e83]:
                              - /url: /de-int/ways-to-trade/cfd-trading
                              - generic [ref=e84]: CFDs
                      - generic [ref=e85]: CFD
                - row "Spread 0.5" [ref=e86]:
                  - cell "Spread" [ref=e87]
                  - cell "0.5" [ref=e88]
                - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00411 % (-$4.11) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform -0.00411%" [ref=e89]:
                  - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00411 % (-$4.11) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform" [ref=e90]:
                    - generic [ref=e91] [cursor=pointer]:
                      - generic [ref=e93]: Anpassung der Übernachtfinanzierung für eine Long-Position
                      - generic [ref=e95]:
                        - strong [ref=e96]: Anpassung der Übernachtfinanzierung für eine Long-Position
                        - table [ref=e98]
                        - separator [ref=e99]
                        - generic [ref=e100]:
                          - table [ref=e101]:
                            - rowgroup [ref=e102]:
                              - row "Margin. Ihre Investition $1,000.00" [ref=e103]:
                                - cell "Margin. Ihre Investition" [ref=e104]:
                                  - generic [ref=e105]: Margin. Ihre Investition
                                - cell "$1,000.00" [ref=e107]
                              - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00411 % (-$4.11)" [ref=e108]:
                                - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e109]:
                                  - generic [ref=e110]:
                                    - text: Anpassung der Übernachtfinanzierung
                                    - generic [ref=e112]: Gebühren aus fremdfinanzierten Positionswert
                                - cell "-0.00411 % (-$4.11)" [ref=e113]:
                                  - generic [ref=e114]: "-0.00411 %"
                                  - generic [ref=e115]: (-$4.11)
                          - paragraph [ref=e116]:
                            - strong [ref=e117]: Positionsgröße mit Hebelwirkung ~$100,000.00
                          - paragraph [ref=e118]:
                            - strong [ref=e119]: Geld aus Hebelwirkung ~ $$99,000.00
                        - separator [ref=e120]
                        - link "Zur Plattform" [ref=e122]:
                          - /url: ""
                          - generic [ref=e123]: Zur Plattform
                  - cell "-0.00411%" [ref=e124]:
                    - generic [ref=e125]: "-0.00411%"
                - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00411 % (-$4.11) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform -0.00411%" [ref=e126]:
                  - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00411 % (-$4.11) Positionsgröße mit Hebelwirkung ~$100,000.00 Geld aus Hebelwirkung ~ $$99,000.00 Zur Plattform" [ref=e127]:
                    - generic [ref=e128] [cursor=pointer]:
                      - generic [ref=e130]: Anpassung der Übernachtfinanzierung für eine Short-Position
                      - generic [ref=e132]:
                        - strong [ref=e133]: Anpassung der Übernachtfinanzierung für eine Short-Position
                        - table [ref=e135]
                        - separator [ref=e136]
                        - generic [ref=e137]:
                          - table [ref=e138]:
                            - rowgroup [ref=e139]:
                              - row "Margin. Ihre Investition $1,000.00" [ref=e140]:
                                - cell "Margin. Ihre Investition" [ref=e141]:
                                  - generic [ref=e142]: Margin. Ihre Investition
                                - cell "$1,000.00" [ref=e144]
                              - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00411 % (-$4.11)" [ref=e145]:
                                - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e146]:
                                  - generic [ref=e147]:
                                    - text: Anpassung der Übernachtfinanzierung
                                    - generic [ref=e149]: Gebühren aus fremdfinanzierten Positionswert
                                - cell "-0.00411 % (-$4.11)" [ref=e150]:
                                  - generic [ref=e151]: "-0.00411 %"
                                  - generic [ref=e152]: (-$4.11)
                          - paragraph [ref=e153]:
                            - strong [ref=e154]: Positionsgröße mit Hebelwirkung ~$100,000.00
                          - paragraph [ref=e155]:
                            - strong [ref=e156]: Geld aus Hebelwirkung ~ $$99,000.00
                        - separator [ref=e157]
                        - link "Zur Plattform" [ref=e159]:
                          - /url: ""
                          - generic [ref=e160]: Zur Plattform
                  - cell "-0.00411%" [ref=e161]:
                    - generic [ref=e162]: "-0.00411%"
                - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e163]:
                  - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e164]
                  - cell "22:00 (UTC)" [ref=e165]
                - row "Währung USD" [ref=e166]:
                  - cell "Währung" [ref=e167]
                  - cell "USD" [ref=e168]
                - row "Mind.-Handelsmenge 0.01" [ref=e169]:
                  - cell "Mind.-Handelsmenge" [ref=e170]
                  - cell "0.01" [ref=e171]
                - row "Margin 1.00%" [ref=e172]:
                  - cell "Margin" [ref=e173]
                  - cell "1.00%" [ref=e174]:
                    - generic [ref=e175]: 1.00%
                - row "Börse" [ref=e176]:
                  - cell "Börse" [ref=e177]
                  - cell [ref=e178]
                - row "Provision für einen Trade1 0%" [ref=e179]:
                  - cell "Provision für einen Trade1" [ref=e180]:
                    - text: Provision für einen Trade
                    - superscript [ref=e181]: "1"
                  - cell "0%" [ref=e182]
                - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.03%" [ref=e183]:
                  - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e184]:
                    - generic [ref=e185] [cursor=pointer]:
                      - generic [ref=e187]: Garantierte Stop-Prämie
                      - generic [ref=e190]:
                        - text: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich
                        - link "Kosten und Gebühren" [ref=e191]:
                          - /url: /de-int/ways-to-trade/fees-and-charges
                        - text: auf unserer Webseite für weitere Details.
                  - cell "0.03%" [ref=e192]:
                    - generic [ref=e193]: 0.03%
            - paragraph [ref=e194]:
              - generic [ref=e195]:
                - superscript [ref=e196]: "1"
                - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den
                - link "Kosten und Gebühren" [ref=e197] [cursor=pointer]:
                  - /url: https://capital.com/de-int/ways-to-trade/fees-and-charges
                - text: auf unserer Webseite
      - generic [ref=e199]:
        - main [ref=e200]:
          - generic [ref=e202]:
            - heading "Handeln Gold Spot" [level=2] [ref=e203]
            - heading "Entdecken Sie unseren Gold-Preis-Chart, um über alle aktuellen Informationen zum Gold-Kurs auf dem Laufenden zu bleiben" [level=3] [ref=e204]
            - paragraph [ref=e205]: Gold ist ein glänzendes Edelmetall mit vielen einzigartigen Eigenschaften. Es verfügt über eine attraktive Farbe und Glanz, ist leicht bearbeitbar, beständig und man findet es in der Natur meist in einer relativ reinen Form. Weit über den industriellen Einsatz hinaus geschätzt, ist Gold einer der am häufigsten gehandelten Metallrohstoffe.
            - paragraph [ref=e206]: Gold hat eine geringere Korrelation zu vielen Assetklassen, was es zu einem beliebten Instrument der Diversifizierung macht. Über die Jahrzehnte hat das Metall internationale Investoren angezogen, die ihr Portfolio ausbalancieren und sich gegen jegliche finanzielle Unsicherheit, Inflation, Deflation oder Währungsabwertung absichern wollten. Im Vergleich zu anderen Edelmetallen, die für Investitionen verwendet werden, verfügt Gold über die effektivsten Eigenschaften eines sicheren Hafens in einer Reihe von Ländern.
            - paragraph [ref=e207]: Laut dem historischen Gold-Preis-Chart erreichte der Rohstoff am 5. September 2011 sein Allzeithoch von 1.895 $ pro Unze.
            - paragraph [ref=e208]: Um über den aktuellsten Gold-Preis immer auf dem neuesten Stand zu bleiben, registrieren Sie sich auf Capital.com.
            - paragraph [ref=e209]: Wie die meisten Rohstoffe wird der Gold-Preis von Angebot und Nachfrage bestimmt.
            - paragraph [ref=e210]: Goldvorkommen sind selten und schwer zu finden, was ihre Gewinnung in Minen zu einer zeitaufwendigen und kostspieligen Tätigkeit macht. China, Australien, Russland, die USA, Kanada, Indonesien, Peru und Südafrika sind die weltweit größten Produzenten des Metalls. Der wesentlichste Teil des jemals geförderten Goldes existiert jedoch immer noch in einer zugänglichen Form, wie Schmuck oder Barren, und kann wieder auf den Markt gebracht werden. Angesichts der großen Menge des unter der Erdoberfläche gelagerten Metalls, im Vergleich zu seiner Jahresproduktion, wird der Gold-Preis hauptsächlich von Stimmungsänderungen beeinflusst, die wiederum eine Auswirkung auf Marktangebot und Nachfrage haben. Der weltweite Goldverbrauch setzt sich hauptsächlich aus Schmuck, der etwa 50 % des Gesamtverbrauchs ausmacht, und Investitionen, die 40 % ausmachen, zusammen. Da Gold eine gute Formbarkeit, Duktilität, Korrosionsbeständigkeit und andere einzigartige Eigenschaften aufweist, kommen die restlichen 10 % des Bedarfs aus Industrie, bei der das Metall für technische Geräte, Zahnheilkunde und Hitzeschilden verwendet wird.
            - paragraph [ref=e211]: Beobachten Sie den Gold-Preis-Chart live auf Capital.com, um immer auf dem neuesten Stand der Marktentwicklungen zu bleiben.
            - paragraph [ref=e212]: Der Goldmarkt unterliegt Spekulation und Volatilität wie jeder andere Markt. Die Nachfrage nach Schmuck ist ziemlich konstant. Konjunktureinbrüche können jedoch zu einem vorübergehenden Rückgang der Nachfrage in dieser Branche führen.
            - paragraph [ref=e213]: Auf der anderen Seite neigt die Nachfrage der Anleger, einschließlich der Zentralbanken, dazu, sich invers zur Wirtschafts- und Marktstimmung zu entwickeln. So kaufen Investoren in Zeiten wirtschaftlicher Turbulenzen häufig Gold und erhöhen aufgrund der steigenden Nachfrage den Preis.
            - paragraph [ref=e214]: Bei Investitionen in Gold ist es entscheidend, eine grundlegende Analyse durchzuführen und dabei verschiedene internationale Wirtschaftsindikatoren wie BIP-Wachstumsraten, Zinssätze, Inflation, Produktivität und Energiepreise zu untersuchen.
            - paragraph [ref=e215]: Anhand vom umfangreichen Gold-Preis-Chart auf Capital.com haben Sie immen den Zugang zum aktuellsten Gold-Spot-Preis live und seinem historischen Wert über die Jahre.
          - generic [ref=e217]:
            - heading "Neueste Rohstoff-Artikel" [level=2] [ref=e220]
            - generic [ref=e221]:
              - link [ref=e222] [cursor=pointer]:
                - /url: /de-int/analysis/groenland-konflikt-2026-zwischen-diplomatie-und-us-anspruechen
              - generic [ref=e224]:
                - 'link "Grönland-Konflikt 2026: Zwischen Diplomatie und US-Ansprüchen" [ref=e225] [cursor=pointer]':
                  - /url: /de-int/analysis/groenland-konflikt-2026-zwischen-diplomatie-und-us-anspruechen
                - generic [ref=e226]: Grönland ist seit jeher geopolitisch als auch wirtschaftlich von besonderer Bedeutung. Neben ihren Bodenschätzen ist die Arktisinsel aufgrund ihrer strategisch günstigen Lage von globalem Interesse.
                - generic [ref=e227]: 13:24, 20 Februar 2026
            - generic [ref=e228]:
              - link [ref=e229] [cursor=pointer]:
                - /url: /de-int/analysis/meistgehandelte-assets-in-deutschland-und-oesterreich-2025
              - generic [ref=e231]:
                - link "Meistgehandelte Assets in Deutschland und Österreich 2025 @ Capital.com" [ref=e232] [cursor=pointer]:
                  - /url: /de-int/analysis/meistgehandelte-assets-in-deutschland-und-oesterreich-2025
                - generic [ref=e233]: Die Finanzmärkte in Deutschland und Österreich haben sich in den vergangenen Jahren stark verändert. In den Fokus der Anleger rückten neben Rohstoffen insbesondere Kryptowerte sowie US-Indizes.
                - generic [ref=e234]: 12:59, 20 Februar 2026
            - generic [ref=e235]:
              - 'link "Gold- und Silberpreis: Mögliche Einflussfaktoren im Jahr 2026" [ref=e236] [cursor=pointer]':
                - /url: /de-int/analysis/gold-und-silberpreis
                - 'img "Gold- und Silberpreis: Mögliche Einflussfaktoren im Jahr 2026" [ref=e238]'
              - generic [ref=e239]:
                - 'link "Gold- und Silberpreis: Mögliche Einflussfaktoren im Jahr 2026" [ref=e240] [cursor=pointer]':
                  - /url: /de-int/analysis/gold-und-silberpreis
                - generic [ref=e241]: Gold und Silber haben im Jahr 2025 das Interesse der Anleger auf sich ziehen können.
                - generic [ref=e242]: 15:25, 6 Februar 2026
            - generic [ref=e243]:
              - link "Ölfässer" [ref=e244] [cursor=pointer]:
                - /url: /de-int/analysis/from-caracas-to-wall-street-how-the-u-s-venezuela-crisis-could-move-markets
                - img "Ölfässer" [ref=e246]
              - generic [ref=e247]:
                - 'link "Von Caracas zur Wall Street: Wie die US-Venezuela-Krise die Märkte bewegen könnte" [ref=e248] [cursor=pointer]':
                  - /url: /de-int/analysis/from-caracas-to-wall-street-how-the-u-s-venezuela-crisis-could-move-markets
                - generic [ref=e249]: Der Jahresbeginn hat eine dramatische Eskalation in der Konfrontation zwischen den Vereinigten Staaten und Venezuela markiert.
                - generic [ref=e250]: 10:53, 12 Januar 2026
          - generic [ref=e252]:
            - strong [ref=e254]: Ähnliche Nachrichten
            - generic [ref=e256]:
              - generic [ref=e257]:
                - generic [ref=e258]:
                  - generic [ref=e260]: Reuters News
                  - generic [ref=e261]: Vor 18 Stunden
                - link "LBMA stellt nach Untersuchung Zugang zum Datenportal für Edelmetalle wieder her" [ref=e262] [cursor=pointer]:
                  - /url: /de-int/news/lbma-stellt-nach-untersuchung-zugang-zum-datenportal-fur-edelmetalle-wieder
                  - strong [ref=e263]: LBMA stellt nach Untersuchung Zugang zum Datenportal für Edelmetalle wieder her
              - generic [ref=e264]:
                - generic [ref=e265]:
                  - generic [ref=e267]: Reuters News
                  - generic [ref=e268]: Vor 19 Stunden
                - link "GLOBALE MÄRKTE-Aktien erhalten Weihnachtsschub durch Handelswaffenstillstand zwischen USA und China, Dollar bleibt fest" [ref=e269] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-aktien-erhalten-weihnachtsschub-durch-handelswaffenstillstand-zwischen-usa-und-china
                  - strong [ref=e270]: GLOBALE MÄRKTE-Aktien erhalten Weihnachtsschub durch Handelswaffenstillstand zwischen USA und China, Dollar bleibt fest
              - generic [ref=e271]:
                - generic [ref=e272]:
                  - generic [ref=e274]: Reuters News
                  - generic [ref=e275]: Vor 23 Stunden
                - link "GLOBALE MÄRKTE-Handelsruhe zwischen den USA und China beschert Aktien Weihnachtsschub" [ref=e276] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-handelsruhe-zwischen-den-usa-und-china-beschert-aktien-weihnachtsschub
                  - strong [ref=e277]: GLOBALE MÄRKTE-Handelsruhe zwischen den USA und China beschert Aktien Weihnachtsschub
              - generic [ref=e278]:
                - generic [ref=e279]:
                  - generic [ref=e281]: Reuters News
                  - generic [ref=e282]: 06:35 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen" [ref=e283] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e284]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen
              - generic [ref=e285]:
                - generic [ref=e286]:
                  - generic [ref=e288]: Reuters News
                  - generic [ref=e289]: 04:35 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Auftrieb an den Börsen" [ref=e290] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e291]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Auftrieb an den Börsen
              - generic [ref=e292]:
                - generic [ref=e293]:
                  - generic [ref=e295]: Reuters News
                  - generic [ref=e296]: 04:25 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen" [ref=e297] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e298]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen
              - generic [ref=e299]:
                - generic [ref=e300]:
                  - generic [ref=e302]: Reuters News
                  - generic [ref=e303]: 01:53 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen" [ref=e304] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-zu-weihnachten
                  - strong [ref=e305]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt zu Weihnachten für Aufschwung an den Börsen
              - generic [ref=e306]:
                - generic [ref=e307]:
                  - generic [ref=e309]: Reuters News
                  - generic [ref=e310]: 01:52 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt an Weihnachten für Aufschwung an den Börsen" [ref=e311] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-handelsfrieden-zwischen-den-usa-und-china-sorgt-an-weihnachten
                  - strong [ref=e312]: GLOBALE MÄRKTE-Handelsfrieden zwischen den USA und China sorgt an Weihnachten für Aufschwung an den Börsen
              - generic [ref=e313]:
                - generic [ref=e314]:
                  - generic [ref=e316]: Reuters News
                  - generic [ref=e317]: 15:07 (UTC), 23 Dezember 2026
                - link "GLOBALE MÄRKTE-Wall Street und Dollar legen nach US-Inflationsbericht zu, während Zweifel an KI anhalten" [ref=e318] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-wall-street-und-dollar-legen-nach-us-inflationsbericht-zu-wahrend
                  - strong [ref=e319]: GLOBALE MÄRKTE-Wall Street und Dollar legen nach US-Inflationsbericht zu, während Zweifel an KI anhalten
              - generic [ref=e320]:
                - generic [ref=e321]:
                  - generic [ref=e323]: Reuters News
                  - generic [ref=e324]: 12:39 (UTC), 23 Dezember 2026
                - link "GLOBALE MÄRKTE-Weltweite Aktien steigen vor US-Inflationsdaten, während Zweifel an KI anhalten" [ref=e325] [cursor=pointer]:
                  - /url: /de-int/news/globale-markte-weltweite-aktien-steigen-vor-us-inflationsdaten-wahrend-zweifel-an-ki
                  - strong [ref=e326]: GLOBALE MÄRKTE-Weltweite Aktien steigen vor US-Inflationsdaten, während Zweifel an KI anhalten
        - complementary [ref=e327]:
          - generic [ref=e328]:
            - generic [ref=e330]:
              - strong [ref=e331]: Verwandte Märkte
              - generic [ref=e335]:
                - button "Die meistgehandelten" [ref=e336]: Die meistgehandelten
                - button "Top-Aufsteiger" [ref=e337] [cursor=pointer]: Top-Aufsteiger
                - button "Top-Absteiger" [ref=e338] [cursor=pointer]: Top-Absteiger
                - button "Die volatilsten" [ref=e339] [cursor=pointer]: Die volatilsten
              - generic [ref=e340]:
                - generic [ref=e342]:
                  - generic [ref=e343]:
                    - generic [ref=e345]:
                      - link "Gold" [ref=e346] [cursor=pointer]:
                        - /url: /de-int/markets/commodities/gold-preis
                      - generic [ref=e347]: "3637.12"
                    - button "Handeln" [ref=e348] [cursor=pointer]
                  - generic [ref=e351]: 0.32%
                - generic [ref=e356]:
                  - generic [ref=e358]:
                    - link "Crude Oil Spot" [ref=e359] [cursor=pointer]:
                      - /url: /de-int/markets/commodities/us-rohoel-preis
                    - generic [ref=e360]: "80.430"
                  - button "Handeln" [ref=e361] [cursor=pointer]
                - generic [ref=e364]:
                  - generic [ref=e366]:
                    - link "Natural Gas" [ref=e367] [cursor=pointer]:
                      - /url: /de-int/markets/commodities/us-erdgas-preis
                    - generic [ref=e368]: "3.0736"
                  - button "Handeln" [ref=e369] [cursor=pointer]
                - generic [ref=e372]:
                  - generic [ref=e374]:
                    - link "Silver" [ref=e375] [cursor=pointer]:
                      - /url: /de-int/markets/commodities/silber-preis
                    - generic [ref=e376]: "42.662"
                  - button "Handeln" [ref=e377] [cursor=pointer]
                - generic [ref=e380]:
                  - generic [ref=e382]:
                    - link "Brent Oil Spot" [ref=e383] [cursor=pointer]:
                      - /url: /de-int/markets/commodities/brentoel-preis
                    - generic [ref=e384]: "88.268"
                  - button "Handeln" [ref=e385] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e386]:
        - generic [ref=e387]:
          - generic [ref=e389]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e390]
            - generic [ref=e391]: Feedback unserer Kunden, unabhängig von ihrem Erfahrungsstand.
          - generic [ref=e392]:
            - region [ref=e393]:
              - generic [ref=e395]:
                - group [ref=e396]:
                  - link [ref=e397] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e400]: 2025-03-02
                    - strong [ref=e401]: C***********
                    - paragraph [ref=e403]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e405]:
                  - link [ref=e406] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e409]: 2025-04-09
                    - strong [ref=e410]: r******
                    - paragraph [ref=e412]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e414]:
                  - link [ref=e415] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e418]: 2025-03-13
                    - strong [ref=e419]: S***** T*
                    - paragraph [ref=e421]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e423]:
                  - link [ref=e424] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e427]: 2025-07-02
                    - strong [ref=e428]: s****************
                    - paragraph [ref=e430]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e432]:
                  - link [ref=e433] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e436]: 2025-05-30
                    - strong [ref=e437]: b***********
                    - paragraph [ref=e439]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e441]:
                  - link [ref=e442] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e445]: 2025-06-27
                    - strong [ref=e446]: W******* W*******
                    - paragraph [ref=e448]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e450]:
                  - link [ref=e451] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e454]: 2025-06-16
                    - strong [ref=e455]: K** G*******
                    - paragraph [ref=e457]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e459]:
                  - link [ref=e460] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e463]: 2025-05-19
                    - strong [ref=e464]: N****** W*****
                    - paragraph [ref=e466]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e468]:
                  - link [ref=e469] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e472]: 2025-06-02
                    - strong [ref=e473]: L******
                    - paragraph [ref=e475]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e477]:
                  - link [ref=e478] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e481]: 2025-06-05
                    - strong [ref=e482]: K****
                    - paragraph [ref=e484]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e486]:
                  - link [ref=e487] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e490]: 2025-04-08
                    - strong [ref=e491]: I******
                    - paragraph [ref=e493]: ist echt gut, kann ich nur weiter empfehlen.
                - group [ref=e495]:
                  - link [ref=e496] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e499]: 2025-07-02
                    - strong [ref=e500]: L*** B******
                    - paragraph [ref=e502]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e504]:
                  - link [ref=e505] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e508]: 2025-06-04
                    - strong [ref=e509]: T***
                    - paragraph [ref=e511]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e513]:
                  - link [ref=e514] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e517]: 2025-04-25
                    - strong [ref=e518]: B****** P*************
                    - paragraph [ref=e520]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e522]:
                  - link [ref=e523] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e526]: 2025-01-17
                    - strong [ref=e527]: C********* S******
                    - paragraph [ref=e529]: Nach meiner gestrigen Bewertung hat es heute geklappt, die 50'000.--$ wurden heute meinem Kto. gutgeschrieben.
                - group [ref=e531]:
                  - link [ref=e532] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e535]: 2025-02-24
                    - strong [ref=e536]: f**********************
                    - paragraph [ref=e538]: beste trading platform für anfänger und für erfahrene Traders
                - group [ref=e540]:
                  - link [ref=e541] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e544]: 2025-07-17
                    - strong [ref=e545]: R*** B****
                    - paragraph [ref=e547]: Funktioniert alles wie es soll und für mich als Einsteiger, ist der Demo-Modus wirklich sehr lehrreich!
                - group [ref=e549]:
                  - link [ref=e550] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e553]: 2025-06-05
                    - strong [ref=e554]: T***********
                    - paragraph [ref=e556]: Relativ viel Kosten bei Kryptowährungen und leider gibt es viele potenzielle Newcomer nicht(LUCY, QBTS, IONQ, BNAI, NESTE, ...). Aber sonst ein sehr guter Broker
                - group "1 of 18" [ref=e558]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e559] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e562]: 2025-03-02
                    - strong [ref=e563]: C***********
                    - paragraph [ref=e565]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group "2 of 18" [ref=e567]:
                  - link "2025-04-09 r****** Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare." [ref=e568] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e571]: 2025-04-09
                    - strong [ref=e572]: r******
                    - paragraph [ref=e574]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group "3 of 18" [ref=e576]:
                  - link "2025-03-13 S***** T* Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen." [ref=e577] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e580]: 2025-03-13
                    - strong [ref=e581]: S***** T*
                    - paragraph [ref=e583]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group "4 of 18" [ref=e585]:
                  - link "2025-07-02 s**************** Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien ." [ref=e586] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e589]: 2025-07-02
                    - strong [ref=e590]: s****************
                    - paragraph [ref=e592]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e594]:
                  - link [ref=e595] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e598]: 2025-05-30
                    - strong [ref=e599]: b***********
                    - paragraph [ref=e601]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e603]:
                  - link [ref=e604] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e607]: 2025-06-27
                    - strong [ref=e608]: W******* W*******
                    - paragraph [ref=e610]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e612]:
                  - link [ref=e613] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e616]: 2025-06-16
                    - strong [ref=e617]: K** G*******
                    - paragraph [ref=e619]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e621]:
                  - link [ref=e622] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e625]: 2025-05-19
                    - strong [ref=e626]: N****** W*****
                    - paragraph [ref=e628]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e630]:
                  - link [ref=e631] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e634]: 2025-06-02
                    - strong [ref=e635]: L******
                    - paragraph [ref=e637]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e639]:
                  - link [ref=e640] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e643]: 2025-06-05
                    - strong [ref=e644]: K****
                    - paragraph [ref=e646]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e648]:
                  - link [ref=e649] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e652]: 2025-04-08
                    - strong [ref=e653]: I******
                    - paragraph [ref=e655]: ist echt gut, kann ich nur weiter empfehlen.
                - group [ref=e657]:
                  - link [ref=e658] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e661]: 2025-07-02
                    - strong [ref=e662]: L*** B******
                    - paragraph [ref=e664]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e666]:
                  - link [ref=e667] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e670]: 2025-06-04
                    - strong [ref=e671]: T***
                    - paragraph [ref=e673]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e675]:
                  - link [ref=e676] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e679]: 2025-04-25
                    - strong [ref=e680]: B****** P*************
                    - paragraph [ref=e682]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e684]:
                  - link [ref=e685] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e688]: 2025-01-17
                    - strong [ref=e689]: C********* S******
                    - paragraph [ref=e691]: Nach meiner gestrigen Bewertung hat es heute geklappt, die 50'000.--$ wurden heute meinem Kto. gutgeschrieben.
                - group [ref=e693]:
                  - link [ref=e694] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e697]: 2025-02-24
                    - strong [ref=e698]: f**********************
                    - paragraph [ref=e700]: beste trading platform für anfänger und für erfahrene Traders
                - group [ref=e702]:
                  - link [ref=e703] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e706]: 2025-07-17
                    - strong [ref=e707]: R*** B****
                    - paragraph [ref=e709]: Funktioniert alles wie es soll und für mich als Einsteiger, ist der Demo-Modus wirklich sehr lehrreich!
                - group [ref=e711]:
                  - link [ref=e712] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e715]: 2025-06-05
                    - strong [ref=e716]: T***********
                    - paragraph [ref=e718]: Relativ viel Kosten bei Kryptowährungen und leider gibt es viele potenzielle Newcomer nicht(LUCY, QBTS, IONQ, BNAI, NESTE, ...). Aber sonst ein sehr guter Broker
                - group [ref=e720]:
                  - link [ref=e721] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e724]: 2025-03-02
                    - strong [ref=e725]: C***********
                    - paragraph [ref=e727]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e729]:
                  - link [ref=e730] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e733]: 2025-04-09
                    - strong [ref=e734]: r******
                    - paragraph [ref=e736]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e738]:
                  - link [ref=e739] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e742]: 2025-03-13
                    - strong [ref=e743]: S***** T*
                    - paragraph [ref=e745]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e747]:
                  - link [ref=e748] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e751]: 2025-07-02
                    - strong [ref=e752]: s****************
                    - paragraph [ref=e754]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e756]:
                  - link [ref=e757] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e760]: 2025-05-30
                    - strong [ref=e761]: b***********
                    - paragraph [ref=e763]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e765]:
                  - link [ref=e766] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e769]: 2025-06-27
                    - strong [ref=e770]: W******* W*******
                    - paragraph [ref=e772]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e774]:
                  - link [ref=e775] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e778]: 2025-06-16
                    - strong [ref=e779]: K** G*******
                    - paragraph [ref=e781]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e783]:
                  - link [ref=e784] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e787]: 2025-05-19
                    - strong [ref=e788]: N****** W*****
                    - paragraph [ref=e790]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e792]:
                  - link [ref=e793] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e796]: 2025-06-02
                    - strong [ref=e797]: L******
                    - paragraph [ref=e799]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e801]:
                  - link [ref=e802] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e805]: 2025-06-05
                    - strong [ref=e806]: K****
                    - paragraph [ref=e808]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e810]:
                  - link [ref=e811] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e814]: 2025-04-08
                    - strong [ref=e815]: I******
                    - paragraph [ref=e817]: ist echt gut, kann ich nur weiter empfehlen.
                - group [ref=e819]:
                  - link [ref=e820] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e823]: 2025-07-02
                    - strong [ref=e824]: L*** B******
                    - paragraph [ref=e826]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e828]:
                  - link [ref=e829] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e832]: 2025-06-04
                    - strong [ref=e833]: T***
                    - paragraph [ref=e835]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e837]:
                  - link [ref=e838] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e841]: 2025-04-25
                    - strong [ref=e842]: B****** P*************
                    - paragraph [ref=e844]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e846]:
                  - link [ref=e847] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e850]: 2025-01-17
                    - strong [ref=e851]: C********* S******
                    - paragraph [ref=e853]: Nach meiner gestrigen Bewertung hat es heute geklappt, die 50'000.--$ wurden heute meinem Kto. gutgeschrieben.
                - group [ref=e855]:
                  - link [ref=e856] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e859]: 2025-02-24
                    - strong [ref=e860]: f**********************
                    - paragraph [ref=e862]: beste trading platform für anfänger und für erfahrene Traders
                - group [ref=e864]:
                  - link [ref=e865] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e868]: 2025-07-17
                    - strong [ref=e869]: R*** B****
                    - paragraph [ref=e871]: Funktioniert alles wie es soll und für mich als Einsteiger, ist der Demo-Modus wirklich sehr lehrreich!
                - group [ref=e873]:
                  - link [ref=e874] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e877]: 2025-06-05
                    - strong [ref=e878]: T***********
                    - paragraph [ref=e880]: Relativ viel Kosten bei Kryptowährungen und leider gibt es viele potenzielle Newcomer nicht(LUCY, QBTS, IONQ, BNAI, NESTE, ...). Aber sonst ein sehr guter Broker
              - generic:
                - button "Go to last slide" [ref=e882] [cursor=pointer]
                - button "Next slide" [ref=e883] [cursor=pointer]
            - paragraph [ref=e884]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e886]:
            - link "4.5" [ref=e887] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e890]: "4.5"
            - link "Bewertungen 4.7" [ref=e893] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=6be79bba-6996-4ab6-8723-c6fec6a85cce&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e895]: Bewertungen
              - strong [ref=e897]: "4.7"
            - link "Bewertungen 4.6" [ref=e900] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6be79bba-6996-4ab6-8723-c6fec6a85cce&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e902]: Bewertungen
              - strong [ref=e904]: "4.6"
            - link "4.6" [ref=e907] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e910]: "4.6"
        - generic [ref=e914]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e916]
          - generic [ref=e917]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e919] [cursor=pointer]
            - generic [ref=e922]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e923]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e924]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e926]:
    - generic [ref=e927]:
      - link "Capital.com" [ref=e928] [cursor=pointer]:
        - /url: /de-int
        - img [ref=e929]
      - generic [ref=e933]:
        - link [ref=e934] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e935] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e936] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e937] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e938] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e939] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e940]:
        - link "App Store" [ref=e941] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=6be79bba-6996-4ab6-8723-c6fec6a85cce&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e942] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6be79bba-6996-4ab6-8723-c6fec6a85cce&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e943] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=6be79bba-6996-4ab6-8723-c6fec6a85cce&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e944]:
      - generic [ref=e945]:
        - generic [ref=e946]:
          - generic [ref=e947]:
            - generic [ref=e948]: "Land / Region:"
            - button "Switzerland" [ref=e949] [cursor=pointer]:
              - generic [ref=e951]: Switzerland
          - generic [ref=e952]: •
          - generic [ref=e953]:
            - generic [ref=e954]: "Sprache:"
            - button "German" [ref=e955] [cursor=pointer]:
              - generic [ref=e956]: German
        - generic [ref=e957]:
          - generic [ref=e958]: "Sie können auch uns kontaktieren:"
          - link "+442080899989" [ref=e961] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e962]: "+442080899989"
            - strong
          - generic [ref=e963]: •
          - link "support@capital.com" [ref=e965] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e966]: support@capital.com
      - generic [ref=e967]:
        - generic [ref=e968]:
          - strong [ref=e970]: Handel
          - generic [ref=e971]:
            - generic [ref=e972]:
              - generic [ref=e973]: Handel
              - generic [ref=e974]:
                - link "CFDs traden" [ref=e976] [cursor=pointer]:
                  - /url: /de-int/ways-to-trade/cfd-trading
                - link "Demokonto eröffnen" [ref=e978] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/demo-account
                - link "Pro-Konto eröffnen" [ref=e980] [cursor=pointer]:
                  - /url: /de-int/professional
            - generic [ref=e981]:
              - generic [ref=e982]: Plattformen
              - generic [ref=e983]:
                - link "Web-Plattform" [ref=e985] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/web-platform
                - link "Mobile App" [ref=e987] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/mobile-apps
            - generic [ref=e988]:
              - generic [ref=e989]: Integrationen
              - generic [ref=e990]:
                - link "TradingView" [ref=e992] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/trading-view
                - link "MT4" [ref=e994] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/mt4
                - link "MT5" [ref=e996] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/mt5
                - link "KI-Integration" [ref=e998] [cursor=pointer]:
                  - /url: /de-int/trading-platforms/ai-integration
            - generic [ref=e999]:
              - generic [ref=e1000]: Lernen
              - generic [ref=e1001]:
                - link "Trading-Strategien" [ref=e1003] [cursor=pointer]:
                  - /url: /de-int/learn/trading-strategies
                - link "Technische Analyse" [ref=e1005] [cursor=pointer]:
                  - /url: /de-int/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e1007] [cursor=pointer]:
                  - /url: /de-int/learn/trading-psychology
                - link "Webinare" [ref=e1009] [cursor=pointer]:
                  - /url: /de-int/learn/webinars
                - link "Lernen" [ref=e1011] [cursor=pointer]:
                  - /url: /de-int/learn
                - link "Marktleitfäden" [ref=e1013] [cursor=pointer]:
                  - /url: /de-int/learn/market-guides
                - link "IPO-Handel" [ref=e1015] [cursor=pointer]:
                  - /url: /de-int/learn/ipo
        - generic [ref=e1016]:
          - strong [ref=e1018]: Märkte
          - generic [ref=e1019]:
            - generic [ref=e1020]:
              - generic [ref=e1021]: Unsere Märkte
              - generic [ref=e1022]:
                - link "Märkte" [ref=e1024] [cursor=pointer]:
                  - /url: /de-int/markets
                - link "Aktien" [ref=e1026] [cursor=pointer]:
                  - /url: /de-int/markets/shares
                - link "Forex" [ref=e1028] [cursor=pointer]:
                  - /url: /de-int/markets/forex
                - link "Indizes" [ref=e1030] [cursor=pointer]:
                  - /url: /de-int/markets/indices
                - link "Rohstoffe" [ref=e1032] [cursor=pointer]:
                  - /url: /de-int/markets/commodities
                - link "Kryptowährungen" [ref=e1034] [cursor=pointer]:
                  - /url: /de-int/markets/cryptocurrencies
                - link "Anleihen" [ref=e1036] [cursor=pointer]:
                  - /url: /de-int/markets/bonds
                - link "Zinssätze" [ref=e1038] [cursor=pointer]:
                  - /url: /de-int/markets/interest-rates
            - generic [ref=e1039]:
              - generic [ref=e1040]: Marktinformationen
              - link "Marktanalyse" [ref=e1043] [cursor=pointer]:
                - /url: /de-int/analysis
        - link "Preisgestaltung" [ref=e1046] [cursor=pointer]:
          - /url: /de-int/ways-to-trade/fees-and-charges
          - strong [ref=e1047]: Preisgestaltung
        - generic [ref=e1048]:
          - strong [ref=e1050]: Über uns
          - generic [ref=e1051]:
            - generic [ref=e1052]:
              - generic [ref=e1053]: Über uns
              - generic [ref=e1054]:
                - link "Über uns" [ref=e1056] [cursor=pointer]:
                  - /url: /de-int/about-us
                - link "Unsere Niederlassungen" [ref=e1058] [cursor=pointer]:
                  - /url: /de-int/about-us/our-offices
                - link "Ist Capital.com sicher?" [ref=e1060] [cursor=pointer]:
                  - /url: /de-int/security-measures
                - link "Unser Geschäftsmodell" [ref=e1062] [cursor=pointer]:
                  - /url: /de-int/about-us/how-capital-makes-money
            - generic [ref=e1063]:
              - generic [ref=e1064]: Karriere
              - generic [ref=e1065]:
                - link "Partnerprogramme" [ref=e1067] [cursor=pointer]:
                  - /url: /de-int/partnerships
                - link "Freund empfehlen" [ref=e1069] [cursor=pointer]:
                  - /url: /de-int/refer-a-friend
            - generic [ref=e1070]:
              - generic [ref=e1071]: Hilfe
              - generic [ref=e1072]:
                - link "Hilfe-Center" [ref=e1074] [cursor=pointer]:
                  - /url: /de-int/help
                - link "Kundenvulnerabilität" [ref=e1076] [cursor=pointer]:
                  - /url: /de-int/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e1078] [cursor=pointer]:
                  - /url: /de-int/contact-us
            - generic [ref=e1079]:
              - generic [ref=e1080]: Rechtliches
              - generic [ref=e1081]:
                - link "Bedingungen & Richtlinien" [ref=e1083] [cursor=pointer]:
                  - /url: /de-int/terms-and-policies
                - link "Beschwerden" [ref=e1085] [cursor=pointer]:
                  - /url: /de-int/help/complaints
    - generic [ref=e1087]:
      - paragraph [ref=e1088]:
        - text: CFDs sind komplexe Instrumente und aufgrund des Hebels mit einem hohen Risiko des schnellen Geldverlustes verbunden.
        - generic [ref=e1089]:
          - strong [ref=e1090]: 80.96 % der Kleinanlegerkonten verlieren Geld beim CFD-Handel mit diesem Anbieter.
          - text: Sie sollten abwägen, ob Sie verstehen, wie CFDs funktionieren, und ob Sie es sich leisten können, das hohe Risiko des Geldverlustes einzugehen.
      - paragraph
      - paragraph [ref=e1091]: "Capital Com Online Investments Ltd ist eine Gesellschaft mit beschränkter Haftung mit der Unternehmensnummer 209236B. Capital Com Online Investments Ltd ist ein im Commonwealth der Bahamas eingetragenes Unternehmen, das von der Securities Commission of the Bahamas unter der Lizenznummer SIA-F245 zugelassen ist. Der eingetragene Unternehmenssitz befindet sich in #3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas."
    - generic [ref=e1092]:
      - paragraph [ref=e1093]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e1094]:
        - link "Sitemap" [ref=e1095] [cursor=pointer]:
          - /url: /de-int/sitemap
        - link "Cookie-Einstellungen" [ref=e1096] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /de-int
        - link "Bedingungen und Richtlinien" [ref=e1097] [cursor=pointer]:
          - /url: /de-int/terms-and-policies
        - link "Beschwerdeverfahren (SCB)" [ref=e1098] [cursor=pointer]:
          - /url: /de-int/help/complaints
  - button [ref=e1099] [cursor=pointer]
  - alert [ref=e1101]: Handeln Gold Spot CFD
```

# Test source

```ts
  28  |         `Invalid locator type: ${typeof locatorConfig}. Value: ${JSON.stringify(locatorConfig)}`,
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
  75  |     });
  76  | 
  77  |     // console.log("ACTION SETUP DONE:", actionName);
  78  |     // console.log("URL:", this.page.url());
  79  |   }
  80  | 
  81  |   async click(actionName, { waitForNewPage = false } = {}) {
  82  |     console.log("START CLICK", actionName);
  83  | 
  84  |     await this.runSetup();
  85  |     await this.runActionSetup(actionName);
  86  | 
  87  |     const action = this.actions[actionName];
  88  |     let locator = this.getActionLocator(actionName);
  89  | 
  90  |     if (action.locatorIndex !== undefined) {
  91  |       locator = locator.nth(action.locatorIndex);
  92  |     }
  93  | 
  94  |     const count = await locator.count();
  95  |     console.log("COUNT", actionName, count);
  96  | 
  97  |     if (action.optional && count === 0) {
  98  |       return { skipped: true };
  99  |     }
  100 | 
  101 |     await expect(locator).toBeVisible();
  102 |     await expect(locator).toBeEnabled();
  103 | 
  104 |     let newPagePromise;
  105 | 
  106 |     if (waitForNewPage) {
  107 |       // newPagePromise = this.page.context().waitForEvent("page");
  108 |       newPagePromise = this.page.waitForEvent("popup");
  109 |     }
  110 | 
  111 |     // console.log(
  112 |     //   await locator.evaluate((el) => {
  113 |     //     const rect = el.getBoundingClientRect();
  114 |     //     const center = {
  115 |     //       x: rect.left + rect.width / 2,
  116 |     //       y: rect.top + rect.height / 2,
  117 |     //     };
  118 | 
  119 |     //     return {
  120 |     //       text: el.textContent,
  121 |     //       center,
  122 |     //       elementAtPoint: document.elementFromPoint(center.x, center.y)
  123 |     //         ?.outerHTML,
  124 |     //     };
  125 |     //   }),
  126 |     // );
  127 | 
> 128 |     await locator.click({ timeout: 2000 });
      |                   ^ TimeoutError: locator.click: Timeout 2000ms exceeded.
  129 |     const newPage = newPagePromise ? await newPagePromise : null;
  130 | 
  131 |     return { skipped: false, locator, newPage };
  132 |   }
  133 | }
  134 | 
```