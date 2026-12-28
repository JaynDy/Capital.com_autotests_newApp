# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> forex page | tradingInstrument | shortPositionGoToPlatformBtn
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
        - link "Forex" [ref=e50] [cursor=pointer]:
          - /url: /de-at/markets/forex
        - text: •
      - text: Euro / US Dollar
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Handeln Euro / US Dollar CFD" [level=1] [ref=e58]
          - button "Zu Favoriten hinzufügen" [ref=e59] [cursor=pointer]: Zu Favoriten hinzufügen
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "1.06885"
                - generic [ref=e65]: "-0.13%"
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
                - img "EUR/USD" [ref=e79]
              - button "Detaillierten Chart anzeigen" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Verkaufen 1.06885" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=93810675766468
                  - text: Verkaufen
                  - generic [ref=e84]: "1.06885"
                - link "Kaufen 1.06892" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=93810675766468
                  - text: Kaufen
                  - generic [ref=e86]: "1.06892"
                - generic [ref=e87]: "0.00007"
              - generic [ref=e88]:
                - generic [ref=e89]: "Niedrig: 1.06726"
                - generic [ref=e90]: "Hoch: 1.07165"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Verkäufer:"
                  - generic [ref=e96]: 32.32%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Käufer:"
                  - generic [ref=e99]: 67.68%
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
                  - row "Spread 0.00007" [ref=e142]:
                    - cell "Spread" [ref=e143]
                    - cell "0.00007" [ref=e144]
                  - row "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00783 % (-$2.35) Positionsgröße mit Hebelwirkung ~$30,000.03 Geld aus Hebelwirkung ~$29,000.03 Zur Plattform -0.00783%" [ref=e145]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Long-Position Anpassung der Übernachtfinanzierung für eine Long-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00783 % (-$2.35) Positionsgröße mit Hebelwirkung ~$30,000.03 Geld aus Hebelwirkung ~$29,000.03 Zur Plattform" [ref=e146]:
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
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00783 % (-$2.35)" [ref=e164]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e168]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.00783 % (-$2.35)" [ref=e169]:
                                    - generic [ref=e170]: "-0.00783 %"
                                    - generic [ref=e171]: (-$2.35)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Positionsgröße mit Hebelwirkung ~$30,000.03
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Geld aus Hebelwirkung ~$29,000.03
                          - separator [ref=e176]
                          - link "Zur Plattform" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Zur Plattform
                    - cell "-0.00783%" [ref=e180]:
                      - generic [ref=e181]: "-0.00783%"
                  - row "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00039 % (-$0.12) Positionsgröße mit Hebelwirkung ~$30,000.03 Geld aus Hebelwirkung ~$29,000.03 Zur Plattform -0.00039%" [ref=e182]:
                    - cell "Anpassung der Übernachtfinanzierung für eine Short-Position Anpassung der Übernachtfinanzierung für eine Short-Position Margin. Ihre Investition $1,000.00 Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00039 % (-$0.12) Positionsgröße mit Hebelwirkung ~$30,000.03 Geld aus Hebelwirkung ~$29,000.03 Zur Plattform" [ref=e183]:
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
                                - row "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert -0.00039 % (-$0.12)" [ref=e201]:
                                  - cell "Anpassung der Übernachtfinanzierung Gebühren aus fremdfinanzierten Positionswert" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Anpassung der Übernachtfinanzierung
                                      - generic [ref=e205]: Gebühren aus fremdfinanzierten Positionswert
                                  - cell "-0.00039 % (-$0.12)" [ref=e206]:
                                    - generic [ref=e207]: "-0.00039 %"
                                    - generic [ref=e208]: (-$0.12)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Positionsgröße mit Hebelwirkung ~$30,000.03
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Geld aus Hebelwirkung ~$29,000.03
                          - separator [ref=e213]
                          - link "Zur Plattform" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Zur Plattform
                    - cell "-0.00039%" [ref=e217]:
                      - generic [ref=e218]: "-0.00039%"
                  - row "Zeit für die Anpassung der Übernachtfinanzierung 22:00 (UTC)" [ref=e219]:
                    - cell "Zeit für die Anpassung der Übernachtfinanzierung" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Währung USD" [ref=e222]:
                    - cell "Währung" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Mind.-Handelsmenge 100" [ref=e225]:
                    - cell "Mind.-Handelsmenge" [ref=e226]
                    - cell "100" [ref=e227]
                  - row "Margin 3.33%" [ref=e228]:
                    - cell "Margin" [ref=e229]
                    - cell "3.33%" [ref=e230]:
                      - generic [ref=e231]: 3.33%
                  - row "Börse" [ref=e232]:
                    - cell "Börse" [ref=e233]
                    - cell [ref=e234]
                  - row "Provision auf Trade1 0%" [ref=e235]:
                    - cell "Provision auf Trade1" [ref=e236]:
                      - text: Provision auf Trade
                      - superscript [ref=e237]: "1"
                    - cell "0%" [ref=e238]
                  - row "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details. 0.01%" [ref=e239]:
                    - cell "Garantierte Stop-Prämie Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Garantierte Stop-Prämie
                        - generic [ref=e246]: Eine Gebühr für den garantierten Stop-Loss (GSL) wird nur berechnet, wenn der GSL ausgelöst wird. Bitte beachten Sie den Bereich Kosten und Gebühren auf unserer Webseite für weitere Details.
                    - cell "0.01%" [ref=e247]:
                      - generic [ref=e248]: 0.01%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: Unsere Gebühr für die Ausführung Ihres Trades ist der Spread, die Differenz zwischen dem Kauf- und Verkaufspreis. Weitere Informationen finden Sie im Abschnitt zu den Kosten und Gebühren auf unserer Webseite
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Handeln Euro / US Dollar" [level=2] [ref=e257]
            - paragraph [ref=e258]: Der US-Dollar (USD) ist die offizielle Währung der USA und in einigen anderen Ländern als gesetzliches Zahlungsmittel anerkannt. Eingeführt im Jahr 1785, war der US-Dollar ursprünglich an den Silberpreis gebunden und später an den Goldstandard gekoppelt. Die Währung unterteilt sich in Dollar und Cent, wobei 1 US-Dollar 100 Cents entspricht. Mit der Einführung des Euro hat der US-Dollar seit 1999 einen starken Wettbewerber, und der Wechselkurs zwischen den Währungen beeinflusst auch die Preise für Heizöl und Benzin. Der Dollarkurs (EUR-USD) wird täglich an den Devisenmärkten ermittelt.
          - generic [ref=e260]:
            - heading "Neueste Währungsartikel" [level=2] [ref=e263]
            - generic [ref=e264]:
              - link [ref=e265] [cursor=pointer]:
                - /url: /de-at/analysis/euro-forecast
              - generic [ref=e267]:
                - 'link "Euro Dollar Prognose 2025-2030: Ziele von Dritten" [ref=e268] [cursor=pointer]':
                  - /url: /de-at/analysis/euro-forecast
                - generic [ref=e269]: EUR/USD wird am 9. September 2025 um 10:26 UTC bei 1,17648 gehandelt und hält sich nahe dem oberen Ende seiner Intraday-Spanne von 1,1706-1,1779 inmitten einer breit angelegten US-Dollar-Schwäche.
                - generic [ref=e270]: 16:30, 25 November 2025
            - generic [ref=e271]:
              - 'link "EUR/CHF-Prognose: Kursziele von Drittanbietern" [ref=e272] [cursor=pointer]':
                - /url: /de-at/analysis/eur-to-chf-forecast
                - 'img "EUR/CHF-Prognose: Kursziele von Drittanbietern" [ref=e274]'
              - generic [ref=e275]:
                - 'link "EUR/CHF-Prognose: Kursziele von Drittanbietern" [ref=e276] [cursor=pointer]':
                  - /url: /de-at/analysis/eur-to-chf-forecast
                - generic [ref=e277]: EUR/CHF wird am 4. Dezember 2025 um 11:28 Uhr UTC bei etwa 0,93384 gehandelt, innerhalb einer Intraday-Spanne von 0,93277–0,93430 auf der Capital.com-Plattform.
                - generic [ref=e278]: 17:21, 15 Dezember 2025
            - generic [ref=e279]:
              - link "null" [ref=e280] [cursor=pointer]:
                - /url: /de-at/analysis/eur-jpy-forecast
                - img "null" [ref=e282]
              - generic [ref=e283]:
                - 'link "EUR/JPY-Prognose: Kursziele von Drittanbietern" [ref=e284] [cursor=pointer]':
                  - /url: /de-at/analysis/eur-jpy-forecast
                - generic [ref=e285]: Euro / Japanischer Yen (EUR/JPY) wird am 4. Dezember 2025 um 13:26 Uhr UTC bei etwa 180,63 gehandelt und bewegt sich innerhalb einer Intraday-Spanne von 180,46–181,36 im Forex-CFD-Feed von Capital.com.
                - generic [ref=e286]: 16:59, 15 Dezember 2025
            - generic [ref=e287]:
              - link "EUR/TRY-Prognose" [ref=e288] [cursor=pointer]:
                - /url: /de-at/analysis/eur-try-forecast
                - img "EUR/TRY-Prognose" [ref=e290]
              - generic [ref=e291]:
                - 'link "EUR/TRY-Prognose: Kursziele von Drittanbietern" [ref=e292] [cursor=pointer]':
                  - /url: /de-at/analysis/eur-try-forecast
                - generic [ref=e293]: Euro / Türkische Lira (EUR/TRY) notierte am 4. Dezember 2025 um 11:58 (UTC) im Capital.com-Feed bei 49,68 und bewegte sich damit nahe der Obergrenze seiner Intraday-Spanne zwischen 49,21 und 49,70. Die Wertentwicklung in der Vergangenheit ist kein verlässlicher Indikator für zukünftige Ergebnisse.
                - generic [ref=e294]: 11:56, 11 Dezember 2025
          - generic [ref=e296]:
            - strong [ref=e298]: Ähnliche Nachrichten
            - generic [ref=e300]:
              - generic [ref=e301]:
                - generic [ref=e302]:
                  - generic [ref=e304]: Reuters News
                  - generic [ref=e305]: Vor 2 Stunden
                - link "Sorgen über Handelspolitik belasten Börsen in Asien" [ref=e306] [cursor=pointer]:
                  - /url: /de-at/news/sorgen-uber-handelspolitik-belasten-borsen-in-asien
                  - strong [ref=e307]: Sorgen über Handelspolitik belasten Börsen in Asien
              - generic [ref=e308]:
                - generic [ref=e309]:
                  - generic [ref=e311]: Reuters News
                  - generic [ref=e312]: 14:13 (UTC), 26 Dezember 2026
                - link "Dollar-Rally könnte 2027 in die Verlängerung gehen" [ref=e313] [cursor=pointer]:
                  - /url: /de-at/news/dollar-rally-konnte-2027-in-die-verlangerung-gehen
                  - strong [ref=e314]: Dollar-Rally könnte 2027 in die Verlängerung gehen
              - generic [ref=e315]:
                - generic [ref=e316]:
                  - generic [ref=e318]: Reuters News
                  - generic [ref=e319]: 04:06 (UTC), 25 Dezember 2026
                - link "Asiens Börsen geben nach - US-Gesetz zu KI-Chips belastet" [ref=e320] [cursor=pointer]:
                  - /url: /de-at/news/asiens-borsen-geben-nach-us-gesetz-zu-ki-chips-belastet
                  - strong [ref=e321]: Asiens Börsen geben nach - US-Gesetz zu KI-Chips belastet
              - generic [ref=e322]:
                - generic [ref=e323]:
                  - generic [ref=e325]: Reuters News
                  - generic [ref=e326]: 19:40 (UTC), 24 Dezember 2026
                - link "GLOBALE MÄRKTE-Wall Street legt zu, Dollar gibt nach – Trump will Gesetz zu Chip-Beschränkungen unterzeichnen" [ref=e327] [cursor=pointer]:
                  - /url: /de-at/news/globale-markte-wall-street-legt-zu-dollar-gibt-nach-trump
                  - strong [ref=e328]: GLOBALE MÄRKTE-Wall Street legt zu, Dollar gibt nach – Trump will Gesetz zu Chip-Beschränkungen unterzeichnen
              - generic [ref=e329]:
                - generic [ref=e330]:
                  - generic [ref=e332]: Reuters News
                  - generic [ref=e333]: 07:59 (UTC), 23 Dezember 2026
                - link "Asiens Börsen uneinheitlich - Rätseln um US-Exportbeschränkungen" [ref=e334] [cursor=pointer]:
                  - /url: /de-at/news/asiens-borsen-uneinheitlich-ratseln-um-us-exportbeschrankungen
                  - strong [ref=e335]: Asiens Börsen uneinheitlich - Rätseln um US-Exportbeschränkungen
              - generic [ref=e336]:
                - generic [ref=e337]:
                  - generic [ref=e339]: Reuters News
                  - generic [ref=e340]: 07:48 (UTC), 22 Dezember 2026
                - link "Exportbeschränkungen für KI-Chips belasten Asiens Börsen" [ref=e341] [cursor=pointer]:
                  - /url: /de-at/news/exportbeschrankungen-fur-ki-chips-belasten-asiens-borsen
                  - strong [ref=e342]: Exportbeschränkungen für KI-Chips belasten Asiens Börsen
              - generic [ref=e343]:
                - generic [ref=e344]:
                  - generic [ref=e346]: Reuters News
                  - generic [ref=e347]: 07:52 (UTC), 21 Dezember 2026
                - link "Börsen in Asien folgen Wall Street ins Plus" [ref=e348] [cursor=pointer]:
                  - /url: /de-at/news/borsen-in-asien-folgen-wall-street-ins-plus
                  - strong [ref=e349]: Börsen in Asien folgen Wall Street ins Plus
              - generic [ref=e350]:
                - generic [ref=e351]:
                  - generic [ref=e353]: Reuters News
                  - generic [ref=e354]: 01:45 (UTC), 18 Dezember 2026
                - link "GLOBALE MÄRKTE-Asiatische Aktien legen nach Rallye der US-Technologieaktien zu, Yen schwach vor BOJ-Sitzung" [ref=e355] [cursor=pointer]:
                  - /url: /de-at/news/globale-markte-asiatische-aktien-legen-nach-rallye-der-us-technologieaktien-zu-yen
                  - strong [ref=e356]: GLOBALE MÄRKTE-Asiatische Aktien legen nach Rallye der US-Technologieaktien zu, Yen schwach vor BOJ-Sitzung
              - generic [ref=e357]:
                - generic [ref=e358]:
                  - generic [ref=e360]: Reuters News
                  - generic [ref=e361]: 08:08 (UTC), 17 Dezember 2026
                - link "Japanische Börse legt deutlich zu - Tech-Werte erholen sich" [ref=e362] [cursor=pointer]:
                  - /url: /de-at/news/japanische-borse-legt-deutlich-zu-tech-werte-erholen-sich
                  - strong [ref=e363]: Japanische Börse legt deutlich zu - Tech-Werte erholen sich
              - generic [ref=e364]:
                - generic [ref=e365]:
                  - generic [ref=e367]: Reuters News
                  - generic [ref=e368]: 07:31 (UTC), 17 Dezember 2026
                - link "Euro vor EZB-Zinsentscheid etwas fester" [ref=e369] [cursor=pointer]:
                  - /url: /de-at/news/euro-vor-ezb-zinsentscheid-etwas-fester
                  - strong [ref=e370]: Euro vor EZB-Zinsentscheid etwas fester
        - complementary [ref=e371]:
          - generic [ref=e372]:
            - generic [ref=e374]:
              - strong [ref=e375]: Verwandte Märkte
              - generic [ref=e379]:
                - button "Die meistgehandelten" [ref=e380]: Die meistgehandelten
                - button "Top-Aufsteiger" [ref=e381] [cursor=pointer]: Top-Aufsteiger
                - button "Top-Absteiger" [ref=e382] [cursor=pointer]: Top-Absteiger
                - button "Die volatilsten" [ref=e383] [cursor=pointer]: Die volatilsten
              - generic [ref=e384]:
                - generic [ref=e387]:
                  - generic [ref=e389]:
                    - link "EUR/USD" [ref=e390] [cursor=pointer]:
                      - /url: /de-at/markets/forex/euro-us-dollar-kurs-2
                    - generic [ref=e391]: "1.06892"
                  - button "Handeln" [ref=e392] [cursor=pointer]
                - generic [ref=e394]:
                  - generic [ref=e395]:
                    - generic [ref=e397]:
                      - link "USD/JPY" [ref=e398] [cursor=pointer]:
                        - /url: /de-at/markets/forex/us-dollar-japanese-yen-kurs-1
                      - generic [ref=e399]: "162.858"
                    - button "Handeln" [ref=e400] [cursor=pointer]
                  - generic [ref=e401]:
                    - generic [ref=e403]: 0.560%
                    - img "US Dollar / Japanese Yen" [ref=e407]
                - generic [ref=e410]:
                  - generic [ref=e412]:
                    - link "GBP/USD" [ref=e413] [cursor=pointer]:
                      - /url: /de-at/markets/forex/british-pound-us-dollar-kurs-2
                    - generic [ref=e414]: "1.27747"
                  - button "Handeln" [ref=e415] [cursor=pointer]
                - generic [ref=e418]:
                  - generic [ref=e420]:
                    - link "AUD/USD" [ref=e421] [cursor=pointer]:
                      - /url: /de-at/markets/forex/australian-dollar-us-dollar-kurs-2-1
                    - generic [ref=e422]: "0.64939"
                  - button "Handeln" [ref=e423] [cursor=pointer]
                - generic [ref=e426]:
                  - generic [ref=e428]:
                    - link "TRY/JPY" [ref=e429] [cursor=pointer]:
                      - /url: /de-at/markets/forex/turkish-lira-japanese-yen-kurs
                    - generic [ref=e430]: "3.161"
                  - button "Handeln" [ref=e431] [cursor=pointer]
            - text: Die Aktienkurse sind indikativ und können von den aktuellen Marktpreisen abweichen.
      - generic [ref=e432]:
        - generic [ref=e433]:
          - generic [ref=e435]:
            - heading "Nutzerfeedback und Bewertungen" [level=2] [ref=e436]
            - generic [ref=e437]:
              - text: Feedback unserer Kunden
              - superscript [ref=e438]: "1"
              - text: ", unabhängig von ihrem Erfahrungsstand."
          - generic [ref=e439]:
            - region [ref=e440]:
              - generic [ref=e442]:
                - group [ref=e443]:
                  - link [ref=e444] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e447]: 2025-06-27
                    - strong [ref=e448]: W******* W*******
                    - paragraph [ref=e450]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e452]:
                  - link [ref=e453] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e456]: 2025-06-02
                    - strong [ref=e457]: L******
                    - paragraph [ref=e459]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e461]:
                  - link [ref=e462] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e465]: 2025-06-05
                    - strong [ref=e466]: K****
                    - paragraph [ref=e468]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e470]:
                  - link [ref=e471] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e474]: 2025-03-02
                    - strong [ref=e475]: C***********
                    - paragraph [ref=e477]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e479]:
                  - link [ref=e480] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e483]: 2025-06-16
                    - strong [ref=e484]: K** G*******
                    - paragraph [ref=e486]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e488]:
                  - link [ref=e489] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e492]: 2025-07-02
                    - strong [ref=e493]: L*** B******
                    - paragraph [ref=e495]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e497]:
                  - link [ref=e498] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e501]: 2025-04-09
                    - strong [ref=e502]: r******
                    - paragraph [ref=e504]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e506]:
                  - link [ref=e507] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e510]: 2025-03-13
                    - strong [ref=e511]: S***** T*
                    - paragraph [ref=e513]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e515]:
                  - link [ref=e516] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e519]: 2025-07-02
                    - strong [ref=e520]: s****************
                    - paragraph [ref=e522]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e524]:
                  - link [ref=e525] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e528]: 2025-05-19
                    - strong [ref=e529]: N****** W*****
                    - paragraph [ref=e531]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e533]:
                  - link [ref=e534] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e537]: 2025-06-04
                    - strong [ref=e538]: T***
                    - paragraph [ref=e540]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e542]:
                  - link [ref=e543] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e546]: 2025-05-30
                    - strong [ref=e547]: b***********
                    - paragraph [ref=e549]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e551]:
                  - link [ref=e552] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e555]: 2025-04-25
                    - strong [ref=e556]: B****** P*************
                    - paragraph [ref=e558]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group "1 of 13" [ref=e560]:
                  - 'link "2025-06-27 W******* W******* Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert." [ref=e561] [cursor=pointer]':
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e564]: 2025-06-27
                    - strong [ref=e565]: W******* W*******
                    - paragraph [ref=e567]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group "2 of 13" [ref=e569]:
                  - link "2025-06-02 L****** Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus." [ref=e570] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e573]: 2025-06-02
                    - strong [ref=e574]: L******
                    - paragraph [ref=e576]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group "3 of 13" [ref=e578]:
                  - link "2025-06-05 K**** Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!" [ref=e579] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e582]: 2025-06-05
                    - strong [ref=e583]: K****
                    - paragraph [ref=e585]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group "4 of 13" [ref=e587]:
                  - link "2025-03-02 C*********** Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle." [ref=e588] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e591]: 2025-03-02
                    - strong [ref=e592]: C***********
                    - paragraph [ref=e594]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e596]:
                  - link [ref=e597] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e600]: 2025-06-16
                    - strong [ref=e601]: K** G*******
                    - paragraph [ref=e603]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e605]:
                  - link [ref=e606] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e609]: 2025-07-02
                    - strong [ref=e610]: L*** B******
                    - paragraph [ref=e612]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e614]:
                  - link [ref=e615] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e618]: 2025-04-09
                    - strong [ref=e619]: r******
                    - paragraph [ref=e621]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e623]:
                  - link [ref=e624] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e627]: 2025-03-13
                    - strong [ref=e628]: S***** T*
                    - paragraph [ref=e630]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e632]:
                  - link [ref=e633] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e636]: 2025-07-02
                    - strong [ref=e637]: s****************
                    - paragraph [ref=e639]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e641]:
                  - link [ref=e642] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e645]: 2025-05-19
                    - strong [ref=e646]: N****** W*****
                    - paragraph [ref=e648]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e650]:
                  - link [ref=e651] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e654]: 2025-06-04
                    - strong [ref=e655]: T***
                    - paragraph [ref=e657]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e659]:
                  - link [ref=e660] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e663]: 2025-05-30
                    - strong [ref=e664]: b***********
                    - paragraph [ref=e666]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e668]:
                  - link [ref=e669] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e672]: 2025-04-25
                    - strong [ref=e673]: B****** P*************
                    - paragraph [ref=e675]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
                - group [ref=e677]:
                  - link [ref=e678] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e681]: 2025-06-27
                    - strong [ref=e682]: W******* W*******
                    - paragraph [ref=e684]: "Trade seit 3 Jahren und habe schon viele Trading Apps getestet. Für mich die beste App und der beste Broker. Was mir wichtig ist: Ein und Auszahlungen per Kreditkarte möglich. Auszahlungen immer schnell und problemlos. Hedgen möglich. Berichte, Auszüge OK. Eine Diagrammfunktion wie es bei Naga ist wäre wünschenswert."
                - group [ref=e686]:
                  - link [ref=e687] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e690]: 2025-06-02
                    - strong [ref=e691]: L******
                    - paragraph [ref=e693]: Nutze es nur auf dem handy, läuft flüssig. Charts sehen gut aus.
                - group [ref=e695]:
                  - link [ref=e696] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e699]: 2025-06-05
                    - strong [ref=e700]: K****
                    - paragraph [ref=e702]: Die Plattform ist sehr zu empfehlen, wenn man nach einem CFD-Broker sucht. Und der Service reagiert sehr schnell, kompetent und freundlich, wenn man Fragen hat. Insofern kann ich den Dienstleister uneingeschränkt empfehlen, sofern man sich der Risken des Tradens bewusst ist und vorher im Demokonto geübt hat. Ein kleiner Verbesserungsvorschlag für die App wäre es, die Schriftarten zu vergrößern!
                - group [ref=e704]:
                  - link [ref=e705] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e708]: 2025-03-02
                    - strong [ref=e709]: C***********
                    - paragraph [ref=e711]: Die Übersichtlichkeit lässt nichts zu wünschen übrig. Man erkennt sofort alle Parameter in der jeweils eingestellten Währung. Ein absoluter Pluspunkt an dieser Stelle.
                - group [ref=e713]:
                  - link [ref=e714] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e717]: 2025-06-16
                    - strong [ref=e718]: K** G*******
                    - paragraph [ref=e720]: "Ich bin begeistert vom neuen Design der Android App. Ich lobe besonders die neuen Einstellungsmöglichkeiten was Charts sowie Indikatoren betrifft. Seit dem neuesten Update sehe ich das man im 1Sekunden Timeframe Handeln kann, aber nur auf sein live Konto, ist das gewollt? Insgesamt für mich weiterhin der beste Broker, der ständig Verbesserungen erhält. Ein Vorschlag: Das ändern des Stopplos/Take Profit auch auf dem Chart, wie bei der Web Plattform."
                - group [ref=e722]:
                  - link [ref=e723] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e726]: 2025-07-02
                    - strong [ref=e727]: L*** B******
                    - paragraph [ref=e729]: Der Wechsel von einem Hebel von 1:50 zu 1:200 hat meine Handelsstrategie komplett verändert. Die Risikomanagement-Tools sind solide und helfen dabei, eine übermäßige Risikoexposition bei volatilen Marktbedingungen zu vermeiden.
                - group [ref=e731]:
                  - link [ref=e732] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e735]: 2025-04-09
                    - strong [ref=e736]: r******
                    - paragraph [ref=e738]: Gute Handhabung, Mit Traiding View kombinierbar und geringe kosten. Kostenfreie Webinare.
                - group [ref=e740]:
                  - link [ref=e741] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e744]: 2025-03-13
                    - strong [ref=e745]: S***** T*
                    - paragraph [ref=e747]: Sehr cooles Design. Einfach zu verstehen und anfängerfreundlich. Hatte keine Probleme im Kundenservice und alles funktioniert so wie es soll. Kann ich nur weiterempfehlen.
                - group [ref=e749]:
                  - link [ref=e750] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e753]: 2025-07-02
                    - strong [ref=e754]: s****************
                    - paragraph [ref=e756]: Ist einfach zum bedienen, keine Probleme beim Einzahlung und Auszahlung ist eine Sekunde. Ich bin sehr glücklich das ich die App gefunden habe. Ich empfehle es gerne weiter meine Freunde, Familien .
                - group [ref=e758]:
                  - link [ref=e759] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e762]: 2025-05-19
                    - strong [ref=e763]: N****** W*****
                    - paragraph [ref=e765]: Es wurde mir sehr schnell bei meinem Verkaufs Problem über WhatsApp geholfen. Ich bedanke mich nochmals für eure Hilfe
                - group [ref=e767]:
                  - link [ref=e768] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e771]: 2025-06-04
                    - strong [ref=e772]: T***
                    - paragraph [ref=e774]: Für Einsteiger die perfekte App, um sich mal mit der Materie vertraut zu machen, auch der Support funktiont super!!!! 5⭐️
                - group [ref=e776]:
                  - link [ref=e777] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e780]: 2025-05-30
                    - strong [ref=e781]: b***********
                    - paragraph [ref=e783]: Klasse App! Die Watchlists sind übersichtlich, Alarme in meinem Tarif etwas etwas dünne. Ich kann die App auf meinem Handy inkl. Dauerlogin auf Capital den ganzen Tag im Hintergrund und stets verfügbar halten. Perfekt!
                - group [ref=e785]:
                  - link [ref=e786] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e789]: 2025-04-25
                    - strong [ref=e790]: B****** P*************
                    - paragraph [ref=e792]: wunderbare App, Top Support alles klappt und mega Team sogar die App hat keine Bugs plus Mann kann Lang Zeit Investor werden.
              - generic:
                - button "Go to last slide" [ref=e794] [cursor=pointer]
                - button "Next slide" [ref=e795] [cursor=pointer]
            - paragraph [ref=e796]: Unsere 4- und 5-Sterne-Bewertungen werden angezeigt. Die genauen Benutzerdaten wurden absichtlich anonymisiert, um die Privatsphäre gemäß den Anforderungen der DSGVO zu schützen.
          - generic [ref=e798]:
            - link "4.5" [ref=e799] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e802]: "4.5"
            - link "Bewertungen 4.7" [ref=e805] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e807]: Bewertungen
              - strong [ref=e809]: "4.7"
            - link "Bewertungen 4.6" [ref=e812] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e814]: Bewertungen
              - strong [ref=e816]: "4.6"
            - link "4.6" [ref=e819] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e822]: "4.6"
        - generic [ref=e826]:
          - heading "Drei Schritte für den Einstieg" [level=2] [ref=e828]
          - generic [ref=e829]:
            - button "1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)" [ref=e831] [cursor=pointer]
            - generic [ref=e834]: 1. Erstellen Sie Ihr Konto (vorbehaltlich der Eignung)
            - generic [ref=e835]: 2. Zahlen Sie zu Ihren Bedingungen ein
            - generic [ref=e836]: 3. Starten Sie, wenn Sie bereit sind
  - contentinfo [ref=e838]:
    - generic [ref=e839]:
      - link "Capital.com" [ref=e840] [cursor=pointer]:
        - /url: /de-at
        - img [ref=e841]
      - generic [ref=e845]:
        - link [ref=e846] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e847] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e848]:
        - link "App Store" [ref=e849] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e850] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e851] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=68772dac-7003-4b6c-b32e-07aa0fa103ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e852]:
      - generic [ref=e853]:
        - generic [ref=e854]:
          - generic [ref=e855]:
            - generic [ref=e856]: "Land / Region:"
            - button "Austria" [ref=e857] [cursor=pointer]:
              - generic [ref=e859]: Austria
          - generic [ref=e860]: •
          - generic [ref=e861]:
            - generic [ref=e862]: "Sprache:"
            - button "German" [ref=e863] [cursor=pointer]:
              - generic [ref=e864]: German
        - generic [ref=e865]:
          - generic [ref=e866]: "Unsere Kontakte:"
          - link "+49 3046690292" [ref=e869] [cursor=pointer]:
            - /url: tel:+49 3046690292
            - strong [ref=e870]: +49 3046690292
            - strong
          - generic [ref=e871]: •
          - link "support@capital.com" [ref=e873] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e874]: support@capital.com
      - generic [ref=e875]:
        - generic [ref=e876]:
          - strong [ref=e878]: Handel & Investment
          - generic [ref=e879]:
            - generic [ref=e880]:
              - generic [ref=e881]: Anlegen
              - link "In Aktien investieren" [ref=e884] [cursor=pointer]:
                - /url: /de-at/ways-to-trade/stocks-and-etfs
            - generic [ref=e885]:
              - generic [ref=e886]: Trading
              - generic [ref=e887]:
                - link "CFDs traden" [ref=e889] [cursor=pointer]:
                  - /url: /de-at/ways-to-trade/cfd-trading
                - link "Knock-outs traden" [ref=e891] [cursor=pointer]:
                  - /url: /de-at/ways-to-trade/knock-outs
                - link "Demokonto" [ref=e893] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/demo-account
                - link "Pro-Konto" [ref=e895] [cursor=pointer]:
                  - /url: /de-at/professional-clients
            - generic [ref=e896]:
              - generic [ref=e897]: Handelsplattformen
              - generic [ref=e898]:
                - link "Web-Plattform" [ref=e900] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/web-platform
                - link "Mobile App" [ref=e902] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mobile-apps
                - link "TradingView" [ref=e904] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/trading-view
                - link "MT4" [ref=e906] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mt4
                - link "MT5" [ref=e908] [cursor=pointer]:
                  - /url: /de-at/trading-platforms/mt5
            - generic [ref=e909]:
              - generic [ref=e910]: Lernen
              - generic [ref=e911]:
                - link "Trading-Strategien" [ref=e913] [cursor=pointer]:
                  - /url: /de-at/learn/trading-strategies
                - link "Technische Analyse" [ref=e915] [cursor=pointer]:
                  - /url: /de-at/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e917] [cursor=pointer]:
                  - /url: /de-at/learn/trading-psychology
                - link "Webinare" [ref=e919] [cursor=pointer]:
                  - /url: /de-at/learn/webinars
                - link "Lernen" [ref=e921] [cursor=pointer]:
                  - /url: /de-at/learn
                - link "Marktleitfäden" [ref=e923] [cursor=pointer]:
                  - /url: /de-at/learn/market-guides
                - link "IPO-Handel" [ref=e925] [cursor=pointer]:
                  - /url: /de-at/learn/ipo
        - generic [ref=e926]:
          - strong [ref=e928]: Märkte
          - generic [ref=e929]:
            - generic [ref=e930]:
              - generic [ref=e931]: Unsere Märkte
              - generic [ref=e932]:
                - link "Märkte" [ref=e934] [cursor=pointer]:
                  - /url: /de-at/markets
                - link "Forex" [ref=e936] [cursor=pointer]:
                  - /url: /de-at/markets/forex
                - link "Aktien" [ref=e938] [cursor=pointer]:
                  - /url: /de-at/markets/shares
                - link "Indizes" [ref=e940] [cursor=pointer]:
                  - /url: /de-at/markets/indices
                - link "Rohstoffe" [ref=e942] [cursor=pointer]:
                  - /url: /de-at/markets/commodities
                - link "Kryptowährungen" [ref=e944] [cursor=pointer]:
                  - /url: /de-at/markets/cryptocurrencies
                - link "Anleihen" [ref=e946] [cursor=pointer]:
                  - /url: /de-at/markets/bonds
                - link "Zinssätze" [ref=e948] [cursor=pointer]:
                  - /url: /de-at/markets/interest-rates
            - generic [ref=e949]:
              - generic [ref=e950]: Marktinformationen
              - generic [ref=e951]:
                - link "Marktanalyse" [ref=e953] [cursor=pointer]:
                  - /url: /de-at/analysis
                - link "Preisgestaltung der Märkte" [ref=e955] [cursor=pointer]:
                  - /url: /de-at/about-us/how-our-markets-are-priced
        - link "Preisgestaltung" [ref=e958] [cursor=pointer]:
          - /url: /de-at/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e959]: Preisgestaltung
        - generic [ref=e960]:
          - strong [ref=e962]: Über uns
          - generic [ref=e963]:
            - generic [ref=e964]:
              - generic [ref=e965]: Über uns
              - generic [ref=e966]:
                - link "Über uns" [ref=e968] [cursor=pointer]:
                  - /url: /de-at/about-us
                - link "Unsere Niederlassungen" [ref=e970] [cursor=pointer]:
                  - /url: /de-at/about-us/our-offices
                - link "Ist capital.com sicher?" [ref=e972] [cursor=pointer]:
                  - /url: /de-at/security-measures
                - link "Unser Geschäftsmodell" [ref=e974] [cursor=pointer]:
                  - /url: /de-at/about-us/how-capital-makes-money
            - generic [ref=e975]:
              - generic [ref=e976]: Karriere
              - link "Karriere" [ref=e979] [cursor=pointer]:
                - /url: /de-at/about-us/careers
            - generic [ref=e980]:
              - generic [ref=e981]: Hilfe erhalten
              - generic [ref=e982]:
                - link "Hilfe-Center" [ref=e984] [cursor=pointer]:
                  - /url: /de-at/help
                - link "Besonders schutzbedürftige Kunden" [ref=e986] [cursor=pointer]:
                  - /url: /de-at/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e988] [cursor=pointer]:
                  - /url: /de-at/contact-us
                - link "Betrugsschutz" [ref=e990] [cursor=pointer]:
                  - /url: /de-at/help/scam-protection
            - generic [ref=e991]:
              - generic [ref=e992]: Rechtliche Dokumentation
              - generic [ref=e993]:
                - link "Rechtliche Dokumente" [ref=e995] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies
                - link "Beschwerdeverfahren – Capital Com Group Ltd" [ref=e997] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies/complaints-procedure-cceu
                - link "Beschwerdeverfahren – Capital Com SV Investments Limited" [ref=e999] [cursor=pointer]:
                  - /url: /de-at/terms-and-policies/complaints-procedure
                - 'link "Compliance & rechtliches: CFD-trading" [ref=e1001] [cursor=pointer]':
                  - /url: /de-at/terms-and-policies/compliance-and-legals
    - generic [ref=e1003]:
      - paragraph [ref=e1004]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
        - generic [ref=e1005]:
          - generic [ref=e1006]:
            - strong [ref=e1007]: 73 % der Privatkundenkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
            - text: .
          - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e1008] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e1009]:
        - text: "Capital Com Group Ltd:"
        - text: CFDs sind komplexe Instrumente und gehen wegen der Hebelwirkung mit dem hohen Risiko einher, schnell Geld zu verlieren.
        - generic [ref=e1010]:
          - generic:
            - strong
        - strong [ref=e1011]: Der überwiegende Anteil der Privatkundenkonten verliert Geld beim CFD-Handel
        - generic [ref=e1012]:
          - text: . Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren, und ob Sie es sich leisten können, das hohe Risiko einzugehen Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e1013] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
      - paragraph [ref=e1014]:
        - text: "Risikowarnung: Der Wert von Aktien und ETFs, die über ein Aktienhandelskonto gekauft werden, kann steigen und fallen. Die Wertentwicklung in der Vergangenheit ist keine Garantie für zukünftige Ergebnisse."
        - text: Transaktionen mit nicht lieferbaren außerbörslichen Instrumenten wie Knock-out-Optionen und CFDs sind komplexe Finanzprodukte, die mit einem hohen Risiko verbunden sind, das gesamte investierte Kapital zu verlieren. Derartige Produkte sind nicht für alle Anleger geeignet, da sie sowohl zu Gewinnen als auch zu erheblichen Verlusten führen können. Bevor Sie sich an dieser Art des Handels beteiligen, sollten Sie sollten abwägen, ob Sie die Funktionsweise dieser Instrumente verstehen und ob Sie es sich leisten können, das hohe Risiko des Geldverlusts einzugehen.
        - text: Für professionelle Kunden besteht das Risiko, mehr als die ursprüngliche Einzahlung zu verlieren. Die Informationen auf dieser Website sind allgemein gehalten und berücksichtigen weder Ihre finanzielle Situation noch Ihre Ziele oder Bedürfnisse. Bitte prüfen Sie unsere Rechtsdokumente und vergewissern Sie sich, dass Sie die Risiken vollständig verstehen, bevor Sie eine Handelsentscheidung treffen. Wir ermutigen Sie, die Schulungsdienste unseres Unternehmens in Anspruch zu nehmen, um die Risiken besser zu verstehen, bevor Sie sich an Handelsgeschäften beteiligen.
      - paragraph [ref=e1015]:
        - strong [ref=e1016]: Warnung
        - text: ": capital.com ist die einzige offizielle Website-Domain der beiden oben genannten Unternehmen, wie auf der offiziellen Website der CySEC (www.cysec.gov.cy) überprüft werden kann. Alle offiziellen Webseiten und Services von Capital.com, einschließlich lokaler Sprachversionen (zum Beispiel capital.com/it-it/), werden auf capital.com oder dessen Subdomains gehostet (Webadressen, die auf „.capital.com“ enden, zum Beispiel help.capital.com). Keines der beiden Unternehmen steht mit anderen Domains oder Websites, die vorgeben, das jeweilige Unternehmen zu vertreten, in Verbindung oder ist für diese verantwortlich."
      - paragraph [ref=e1017]: "Capital Com SV Investments Limited ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer HE 354252, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 319/17) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e1018]: "Capital Com Group Ltd ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer ΗΕ 446198, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 463/25) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e1019]: Die Informationen auf dieser Seite richten sich nicht an Personen, die in den Vereinigten Staaten, Kanada und Belgien oder in einem anderen Land außerhalb des EWR leben. Zudem sind sie nicht für die Verbreitung an oder die Nutzung durch Personen in Ländern oder Gerichtsbarkeiten bestimmt, in denen eine solche Verbreitung oder Nutzung gegen die dort geltenden Gesetze oder Regulierungen verstoßen würde.
    - generic [ref=e1020]:
      - paragraph [ref=e1021]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e1022]:
        - link "Sitemap" [ref=e1023] [cursor=pointer]:
          - /url: /de-at/sitemap
        - link "Cookie-Einstellungen" [ref=e1024] [cursor=pointer]:
          - /url: ""
        - link "Richtlinien" [ref=e1025] [cursor=pointer]:
          - /url: /de-at/terms-and-policies/regulations
        - link "Nutzungsbedingungen und Richtlinien" [ref=e1026] [cursor=pointer]:
          - /url: /de-at/terms-and-policies
        - link "Beschwerdeverfahren" [ref=e1027] [cursor=pointer]:
          - /url: /de-at/terms-and-policies/complaints-procedures
  - button [ref=e1028] [cursor=pointer]
  - alert [ref=e1030]: Handeln Euro / US Dollar CFD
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