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
      - <span>Kontrakty CFD są złożonymi instrumentami i wiążą …</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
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
      - text: Kontrakty CFD są złożonymi instrumentami i wiążą się z dużym ryzykiem szybkiej utraty środków pieniężnych z powodu dźwigni finansowej.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: 74–89 % rachunków inwestorów detalicznych odnotowuje straty pieniężne w wyniku handlu kontraktami CFD.
          - text: .
        - text: Zastanów się, czy rozumiesz, jak działają kontrakty CFD i czy możesz pozwolić sobie na wysokie ryzyko utraty twoich pieniędzy. Prosimy o zapoznanie się z naszym
        - link "Oświadczeniem o ryzyku" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
        - text: .
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /pl-pl
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Handel i inwestowanie" [ref=e22]:
            - button "Handel i inwestowanie" [ref=e23]:
              - generic [ref=e24]: Handel i inwestowanie
          - button "Rynki" [ref=e25]:
            - button "Rynki" [ref=e26]:
              - generic [ref=e27]: Rynki
          - link "Cennik" [ref=e30] [cursor=pointer]:
            - /url: /pl-pl/ways-to-trade/fees-and-charges/stocks
          - button "O nas" [ref=e31]:
            - button "O nas" [ref=e32]:
              - generic [ref=e33]: O nas
        - button "pl" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: pl
      - generic [ref=e38]:
        - button "Zaloguj się" [ref=e39] [cursor=pointer]: Zaloguj się
        - button "Otwórz konto" [ref=e40] [cursor=pointer]: Otwórz konto
  - generic [ref=e41]:
    - paragraph [ref=e44]:
      - generic [ref=e45]:
        - link "Strona główna" [ref=e46] [cursor=pointer]:
          - /url: /pl-pl
        - text: •
      - generic [ref=e47]:
        - link "Rynki" [ref=e48] [cursor=pointer]:
          - /url: /pl-pl/markets
        - text: •
      - generic [ref=e49]:
        - link "Towary" [ref=e50] [cursor=pointer]:
          - /url: /pl-pl/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Handel Gold Spot CFD" [level=1] [ref=e58]
          - button "Dodaj do ulubionych" [ref=e59] [cursor=pointer]: Dodaj do ulubionych
        - generic [ref=e60]:
          - generic [ref=e62]:
            - strong [ref=e63]: Rynek jest obecnie niedostępny
            - generic [ref=e64]: Dane rynkowe są przedstawiane według stanu z 2026-12-24T18:25:47+00:00
          - generic [ref=e69]:
            - strong [ref=e70]: Warunki handlu
            - table [ref=e71]:
              - rowgroup [ref=e72]:
                - 'row "Typ Ten instrument finansowy jest dostępny do handlu poprzez CFD i opcje knock-out Więcej informacji: Kontrakty CFD Opcje knock-out CFD Knock-out" [ref=e73]':
                  - 'cell "Typ Ten instrument finansowy jest dostępny do handlu poprzez CFD i opcje knock-out Więcej informacji: Kontrakty CFD Opcje knock-out CFD Knock-out" [ref=e74]':
                    - generic [ref=e75]:
                      - generic [ref=e76] [cursor=pointer]:
                        - generic [ref=e78]: Typ
                        - generic [ref=e81]:
                          - generic [ref=e82]: Ten instrument finansowy jest dostępny do handlu poprzez CFD i opcje knock-out
                          - generic [ref=e83]:
                            - generic [ref=e84]: "Więcej informacji:"
                            - link "Kontrakty CFD" [ref=e85]:
                              - /url: /pl-pl/ways-to-trade/cfd-trading
                              - generic [ref=e86]: Kontrakty CFD
                            - link "Opcje knock-out" [ref=e87]:
                              - /url: /pl-pl/ways-to-trade/knock-outs
                              - generic [ref=e88]: Opcje knock-out
                      - generic [ref=e90]:
                        - button "CFD" [ref=e91]: CFD
                        - button "Knock-out" [ref=e92] [cursor=pointer]: Knock-out
                - row "Spread 0.5" [ref=e93]:
                  - cell "Spread" [ref=e94]
                  - cell "0.5" [ref=e95]
                - row "Korekta finansowania pozycji długiej overnight Korekta finansowania pozycji długiej overnight Depozyt zabezpieczający. Twoja inwestycja $1,000.00 Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji -0.00411 % (-$0.82) Rozmiar transakcji z dźwignią ~$20,000.00 Środki z dźwigni ~$19,000.00 Idź do platformy -0.00411%" [ref=e96]:
                  - cell "Korekta finansowania pozycji długiej overnight Korekta finansowania pozycji długiej overnight Depozyt zabezpieczający. Twoja inwestycja $1,000.00 Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji -0.00411 % (-$0.82) Rozmiar transakcji z dźwignią ~$20,000.00 Środki z dźwigni ~$19,000.00 Idź do platformy" [ref=e97]:
                    - generic [ref=e98] [cursor=pointer]:
                      - generic [ref=e100]: Korekta finansowania pozycji długiej overnight
                      - generic [ref=e102]:
                        - strong [ref=e103]: Korekta finansowania pozycji długiej overnight
                        - table [ref=e105]
                        - separator [ref=e106]
                        - generic [ref=e107]:
                          - table [ref=e108]:
                            - rowgroup [ref=e109]:
                              - row "Depozyt zabezpieczający. Twoja inwestycja $1,000.00" [ref=e110]:
                                - cell "Depozyt zabezpieczający. Twoja inwestycja" [ref=e111]:
                                  - generic [ref=e112]: Depozyt zabezpieczający. Twoja inwestycja
                                - cell "$1,000.00" [ref=e114]
                              - row "Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji -0.00411 % (-$0.82)" [ref=e115]:
                                - cell "Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji" [ref=e116]:
                                  - generic [ref=e117]:
                                    - text: Opłata overnight za utrzymanie pozycji
                                    - generic [ref=e119]: Opłaty od pełnej wartości pozycji
                                - cell "-0.00411 % (-$0.82)" [ref=e120]:
                                  - generic [ref=e121]: "-0.00411 %"
                                  - generic [ref=e122]: (-$0.82)
                          - paragraph [ref=e123]:
                            - strong [ref=e124]: Rozmiar transakcji z dźwignią ~$20,000.00
                          - paragraph [ref=e125]:
                            - strong [ref=e126]: Środki z dźwigni ~$19,000.00
                        - separator [ref=e127]
                        - link "Idź do platformy" [ref=e129]:
                          - /url: ""
                          - generic [ref=e130]: Idź do platformy
                  - cell "-0.00411%" [ref=e131]:
                    - generic [ref=e132]: "-0.00411%"
                - row "Korekta finansowania pozycji krótkiej overnight Korekta finansowania pozycji krótkiej overnight Depozyt zabezpieczający. Twoja inwestycja $1,000.00 Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji -0.00411 % (-$0.82) Rozmiar transakcji z dźwignią ~$20,000.00 Środki z dźwigni ~$19,000.00 Idź do platformy -0.00411%" [ref=e133]:
                  - cell "Korekta finansowania pozycji krótkiej overnight Korekta finansowania pozycji krótkiej overnight Depozyt zabezpieczający. Twoja inwestycja $1,000.00 Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji -0.00411 % (-$0.82) Rozmiar transakcji z dźwignią ~$20,000.00 Środki z dźwigni ~$19,000.00 Idź do platformy" [ref=e134]:
                    - generic [ref=e135] [cursor=pointer]:
                      - generic [ref=e137]: Korekta finansowania pozycji krótkiej overnight
                      - generic [ref=e139]:
                        - strong [ref=e140]: Korekta finansowania pozycji krótkiej overnight
                        - table [ref=e142]
                        - separator [ref=e143]
                        - generic [ref=e144]:
                          - table [ref=e145]:
                            - rowgroup [ref=e146]:
                              - row "Depozyt zabezpieczający. Twoja inwestycja $1,000.00" [ref=e147]:
                                - cell "Depozyt zabezpieczający. Twoja inwestycja" [ref=e148]:
                                  - generic [ref=e149]: Depozyt zabezpieczający. Twoja inwestycja
                                - cell "$1,000.00" [ref=e151]
                              - row "Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji -0.00411 % (-$0.82)" [ref=e152]:
                                - cell "Opłata overnight za utrzymanie pozycji Opłaty od pełnej wartości pozycji" [ref=e153]:
                                  - generic [ref=e154]:
                                    - text: Opłata overnight za utrzymanie pozycji
                                    - generic [ref=e156]: Opłaty od pełnej wartości pozycji
                                - cell "-0.00411 % (-$0.82)" [ref=e157]:
                                  - generic [ref=e158]: "-0.00411 %"
                                  - generic [ref=e159]: (-$0.82)
                          - paragraph [ref=e160]:
                            - strong [ref=e161]: Rozmiar transakcji z dźwignią ~$20,000.00
                          - paragraph [ref=e162]:
                            - strong [ref=e163]: Środki z dźwigni ~$19,000.00
                        - separator [ref=e164]
                        - link "Idź do platformy" [ref=e166]:
                          - /url: ""
                          - generic [ref=e167]: Idź do platformy
                  - cell "-0.00411%" [ref=e168]:
                    - generic [ref=e169]: "-0.00411%"
                - row "Korekta finansowania overnight 22:00 (UTC)" [ref=e170]:
                  - cell "Korekta finansowania overnight" [ref=e171]
                  - cell "22:00 (UTC)" [ref=e172]
                - row "Waluta USD" [ref=e173]:
                  - cell "Waluta" [ref=e174]
                  - cell "USD" [ref=e175]
                - row "Min. wielkość handlu 0.01" [ref=e176]:
                  - cell "Min. wielkość handlu" [ref=e177]
                  - cell "0.01" [ref=e178]
                - row "Depozyt zabezpieczający 5.00%" [ref=e179]:
                  - cell "Depozyt zabezpieczający" [ref=e180]
                  - cell "5.00%" [ref=e181]:
                    - generic [ref=e182]: 5.00%
                - row "Giełda papierów wartościowych" [ref=e183]:
                  - cell "Giełda papierów wartościowych" [ref=e184]
                  - cell [ref=e185]
                - row "Prowizja od transakcji1 0%" [ref=e186]:
                  - cell "Prowizja od transakcji1" [ref=e187]:
                    - text: Prowizja od transakcji
                    - superscript [ref=e188]: "1"
                  - cell "0%" [ref=e189]
                - row "Opłata za gwarantowany stop Opłata za gwarantowany stop loss (GSL) jest naliczana tylko w przypadku aktywacji GSL. Więcej informacji można znaleźć w sekcji Opłaty i Prowizje naszej witryny. 0.03%" [ref=e190]:
                  - cell "Opłata za gwarantowany stop Opłata za gwarantowany stop loss (GSL) jest naliczana tylko w przypadku aktywacji GSL. Więcej informacji można znaleźć w sekcji Opłaty i Prowizje naszej witryny." [ref=e191]:
                    - generic [ref=e192] [cursor=pointer]:
                      - generic [ref=e194]: Opłata za gwarantowany stop
                      - generic [ref=e197]: Opłata za gwarantowany stop loss (GSL) jest naliczana tylko w przypadku aktywacji GSL. Więcej informacji można znaleźć w sekcji Opłaty i Prowizje naszej witryny.
                  - cell "0.03%" [ref=e198]:
                    - generic [ref=e199]: 0.03%
            - paragraph [ref=e200]:
              - generic [ref=e201]:
                - superscript [ref=e202]: "1"
                - text: Naszą opłatą za realizację transakcji jest spread, czyli różnica między ceną kupna i sprzedaży. Więcej informacji można znaleźć w sekcji Opłaty i prowizje na naszej stronie internetowej
      - generic [ref=e204]:
        - main [ref=e205]:
          - generic [ref=e207]:
            - heading "Handel Gold Spot" [level=2] [ref=e208]
            - paragraph [ref=e209]: Złoto to lśniący metal szlachetny o wielu unikalnych właściwościach. Jest atrakcyjne pod względem koloru i blasku, wysoce podatne na obróbkę plastyczną, trwałe i zwykle występuje w naturze w stosunkowo czystej formie. Cenione znacznie ponad swoje zastosowanie przemysłowe, złoto jest jednym z najczęściej notowanych surowców metalowych.
            - paragraph [ref=e210]: Złoto charakteryzuje się niższą korelacją z wieloma klasami aktywów, co sprawia, że bywa wykorzystywane w ramach strategii dywersyfikacji. Przez dziesięciolecia metal ten przyciągał inwestorów z całego świata, którzy chcieli zrównoważyć swoje portfele i zabezpieczyć się w różnych warunkach rynkowych, zwłaszcza w okresach niepewności finansowej, inflacji, deflacji lub dewaluacji waluty. W porównaniu z innymi metalami szlachetnymi wykorzystywanymi do inwestycji, złoto jest często postrzegane jako bezpieczna przystań, choć jego cena również może spadać, a ta cecha nie gwarantuje ochrony przed stratami.
            - paragraph [ref=e211]: Podobnie jak w przypadku większości surowców, cenę spot złota kształtują prawa podaży i popytu.
            - paragraph [ref=e212]: Złoża złota są rzadkie i trudne do znalezienia, co sprawia, że jego wydobycie jest czasochłonne i kosztowne. Chiny, Australia, Rosja, USA, Kanada, Indonezja, Peru i Republika Południowej Afryki są największymi producentami tego metalu na świecie.
            - paragraph [ref=e213]: Jednak większość złota, które kiedykolwiek wydobyto, wciąż istnieje w dostępnej formie, takiej jak biżuteria czy sztabki, i może zostać ponownie wprowadzona na rynek. Ze względu na dużą ilość metalu przechowywanego nad ziemią w porównaniu z jego roczną produkcją, cena złota jest kształtowana między innymi przez zmiany nastrojów rynkowych, a także przez podaż, popyt i inne czynniki rynkowe.
            - paragraph [ref=e214]: Rynek złota, jak każdy inny, podlega spekulacji i zmienności. Popyt na biżuterię jest stosunkowo stały. Jednak spowolnienia gospodarcze mogą prowadzić do tymczasowego spadku popytu z tej branży.
            - heading "Handel kontraktami CFD na Gold Spot (Gold)" [level=3] [ref=e215]
            - paragraph [ref=e216]: "Gold Spot (ticker: Gold) to instrument rynku towarowego, który odzwierciedla cenę określonego surowca lub zasobu naturalnego. Na Capital.com można nim handlować w formie kontraktu na różnicę (CFD), który pozwala spekulować na zmianach ceny bez konieczności fizycznego posiadania aktywa. Oznacza to, że można zająć pozycję długą lub krótką, w zależności od przewidywanego kierunku ruchu rynku.*"
            - paragraph [ref=e217]: Wielu traderów śledzi aktualną cenę Gold Spot, aby być na bieżąco z krótkoterminowymi zmianami nastrojów rynkowych.
            - paragraph [ref=e218]: "*Kontrakty CFD są przedmiotem obrotu z wykorzystaniem depozytu zabezpieczającego (margin). Lewarowanie zwiększa zarówno potencjalne zyski, jak i straty."
            - heading "Cena Gold Spot dzisiaj" [level=3] [ref=e219]
            - paragraph [ref=e220]: Instrument jest kwotowany w $ i obecnie notowany jest na poziomie około 4137.48.
            - heading "Przegląd ceny na żywo" [level=3] [ref=e221]
            - paragraph [ref=e222]: Poniżej znajduje się przegląd aktualnej ceny Gold Spot oraz jej ostatnich zakresów notowań.
            - list [ref=e223]:
              - listitem [ref=e224]: "• Zakres dzienny: 4131.08 – 4169.76"
              - listitem [ref=e225]: "• Zmiana dzienna: -30.13 (-0.7236%)"
              - listitem [ref=e226]: "• Zakres tygodniowy: 4103.38 – 4226.14"
              - listitem [ref=e227]: "• Zakres miesięczny: 4103.38 – 4442.8"
              - listitem [ref=e228]: "• Zakres roczny: 3886.57 – 5595.25"
            - heading "Dlaczego warto handlować kontraktami CFD na surowce w oparciu o cenę Gold Spot z Capital.com?" [level=3] [ref=e229]
            - paragraph [ref=e230]: Capital.com udostępnia narzędzia i funkcje do analizy aktualnych cen rynkowych.
            - heading "Zaawansowane wykresy i analiza" [level=3] [ref=e231]
            - paragraph [ref=e232]: Korzystaj z interaktywnych narzędzi, aby szczegółowo analizować wykres ceny Gold Spot.
            - list [ref=e233]:
              - listitem [ref=e234]: • Dostęp do 100 wskaźników technicznych
              - listitem [ref=e235]: • Wybór z 12 typów wykresów
              - listitem [ref=e236]: • Analiza przy użyciu szybkich, interaktywnych narzędzi do tworzenia wykresów
            - heading "Szeroka oferta rynkowa" [level=3] [ref=e237]
            - paragraph [ref=e238]: "Przyłącz się do ponad 880,000 traderów na całym świecie i odkryj ponad:"
            - list [ref=e239]:
              - listitem [ref=e240]: • 4,500 kontraktów CFD na akcje
              - listitem [ref=e241]: • 65 kontraktów CFD na surowce
              - listitem [ref=e242]: • 35 kontraktów CFD na indeksy
              - listitem [ref=e243]: • 120 par walutowych (forex)
            - heading "Platformy oceniane przez użytkowników" [level=3] [ref=e244]
            - list [ref=e245]:
              - listitem [ref=e246]: "• Ocena TradingView: 4.6"
              - listitem [ref=e247]: "• Ocena App Store: 4.7"
              - listitem [ref=e248]: "• Ocena Google Play: 4.6"
              - listitem [ref=e249]: "• Wynik Trustpilot: 4.6"
            - heading "Co wpływa na cenę Gold Spot?" [level=3] [ref=e250]
            - paragraph [ref=e251]: "Na cenę Gold Spot (Gold) może wpływać kilka czynników rynkowych, w tym:"
            - list [ref=e252]:
              - listitem [ref=e253]: • Dynamika podaży i popytu
              - listitem [ref=e254]: • Globalne warunki gospodarcze
              - listitem [ref=e255]: • Wydarzenia geopolityczne wpływające na produkcję lub transport
              - listitem [ref=e256]: • Trendy sezonowe
              - listitem [ref=e257]: • Nastroje rynkowe i apetyt na ryzyko
              - listitem [ref=e258]: • Wahania kursów walut
            - paragraph [ref=e259]: Czynniki te mogą wzajemnie na siebie wpływać w złożony sposób, przyczyniając się zarówno do krótkoterminowych wahań, jak i do długoterminowych trendów.
            - heading "Prognozy cen Gold Spot" [level=3] [ref=e260]
            - paragraph [ref=e261]: Prognozy cen Gold Spot zazwyczaj odnoszą się do ostatnich wiadomości, aktualizacji spółek i szerszych czynników gospodarczych, a nie do stałych celów cenowych. Niektórzy traderzy wykorzystują połączenie analizy technicznej i fundamentalnej, aby ocenić potencjalne przyszłe zmiany cen. Jednak prognozy analityków są często nieprecyzyjne, a wyniki historyczne nie są wiarygodnym wskaźnikiem wyników przyszłych.
            - paragraph [ref=e262]: Zamiast polegać na jednej prognozie, niektórzy traderzy monitorują bieżące analizy i dane w czasie rzeczywistym. Analizy i dane rynkowe mogą zmieniać się w czasie i nie stanowią wiarygodnego wskaźnika przyszłych wyników.
            - heading "Jak handlować kontraktami CFD na surowiec Gold Spot" [level=3] [ref=e263]
            - paragraph [ref=e264]: "Dzięki CFD można handlować bez posiadania bazowego surowca fizycznego:"
            - list [ref=e265]:
              - listitem [ref=e266]: • Pozycja długa (kupno) zyskuje na wartości, gdy cena rośnie
              - listitem [ref=e267]: • Pozycja krótka (sprzedaż) zyskuje na wartości, gdy cena spada
            - paragraph [ref=e268]: Lewarowanie zwiększa zarówno potencjalne zyski, jak i straty.
            - heading "Ryzyka związane z handlem kontraktami CFD na surowce" [level=3] [ref=e269]
            - paragraph [ref=e270]: "Kluczowe ryzyka obejmują:"
            - list [ref=e271]:
              - listitem [ref=e272]: • Wysoką zmienność rynkową
              - listitem [ref=e273]: • Lewarowanie zwiększające zarówno straty, jak i zyski
              - listitem [ref=e274]: • Koszty finansowania za utrzymywanie pozycji przez noc (overnight)
              - listitem [ref=e275]: • Brak posiadania bazowego surowca
          - generic [ref=e277]:
            - heading "Najnowsze artykuły o towarach" [level=2] [ref=e280]
            - generic [ref=e281]:
              - link "Prognoza ceny aluminium" [ref=e282] [cursor=pointer]:
                - /url: /pl-pl/analysis/prognoza-ceny-aluminium
                - img "Prognoza ceny aluminium" [ref=e284]
              - generic [ref=e285]:
                - 'link "Prognoza ceny aluminium: co dalej po 10-letnich wzrostach?" [ref=e286] [cursor=pointer]':
                  - /url: /pl-pl/analysis/prognoza-ceny-aluminium
                - generic [ref=e287]: Czy silne ograniczenia popytu i podaży w Chinach będą nadal powodować wzrost cen aluminium?
                - generic [ref=e288]: 05:14, 2 grudnia 2021
        - complementary [ref=e289]:
          - generic [ref=e290]:
            - generic [ref=e292]:
              - strong [ref=e293]: Powiązane rynki
              - generic [ref=e297]:
                - button "Najczęściej handlowane" [ref=e298]: Najczęściej handlowane
                - button "Największe wzrosty" [ref=e299] [cursor=pointer]: Największe wzrosty
                - button "Największe spadki" [ref=e300] [cursor=pointer]: Największe spadki
                - button "Najbardziej zmienne" [ref=e301] [cursor=pointer]: Najbardziej zmienne
              - generic [ref=e302]:
                - generic [ref=e304]:
                  - generic [ref=e305]:
                    - generic [ref=e307]:
                      - link "Gold" [ref=e308] [cursor=pointer]:
                        - /url: /pl-pl/markets/commodities/gold-spot-towar
                      - generic [ref=e309]: "3637.12"
                    - button "Handel" [ref=e310] [cursor=pointer]
                  - generic [ref=e313]: 0.32%
                - generic [ref=e318]:
                  - generic [ref=e320]:
                    - link "Crude Oil Spot" [ref=e321] [cursor=pointer]:
                      - /url: /pl-pl/markets/commodities/us-crude-oil-spot-towar-1
                    - generic [ref=e322]: "80.430"
                  - button "Handel" [ref=e323] [cursor=pointer]
                - generic [ref=e326]:
                  - generic [ref=e328]:
                    - link "Natural Gas" [ref=e329] [cursor=pointer]:
                      - /url: /pl-pl/markets/commodities/us-natural-gas-spot-towar-1
                    - generic [ref=e330]: "3.0736"
                  - button "Handel" [ref=e331] [cursor=pointer]
                - generic [ref=e334]:
                  - generic [ref=e336]:
                    - link "Silver" [ref=e337] [cursor=pointer]:
                      - /url: /pl-pl/markets/commodities/silver-spot-towar
                    - generic [ref=e338]: "42.662"
                  - button "Handel" [ref=e339] [cursor=pointer]
                - generic [ref=e342]:
                  - generic [ref=e344]:
                    - link "Brent Oil Spot" [ref=e345] [cursor=pointer]:
                      - /url: /pl-pl/markets/commodities/brent-crude-oil-spot-towar-1
                    - generic [ref=e346]: "88.268"
                  - button "Handel" [ref=e347] [cursor=pointer]
            - text: Ceny akcji są orientacyjne i mogą różnić się od aktualnych cen rynkowych.
      - generic [ref=e348]:
        - generic [ref=e349]:
          - generic [ref=e351]:
            - heading "Opinie i oceny użytkowników" [level=2] [ref=e352]
            - generic [ref=e353]:
              - text: Przeczytaj opinie naszych klientów
              - superscript [ref=e354]: "1"
              - text: ", niezależnie od ich poziomu doświadczenia."
          - generic [ref=e355]:
            - generic [ref=e357]:
              - link "2024-06-07 M***** S******** Działa ok prawie żadnych zastrzeżeń szybkie wypłaty i wpłaty porostu ok" [ref=e358] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e361]: 2024-06-07
                - strong [ref=e362]: M***** S********
                - paragraph [ref=e364]: Działa ok prawie żadnych zastrzeżeń szybkie wypłaty i wpłaty porostu ok
              - link "2024-03-18 A*** R***** Dopiero się uczę ale widzę że ta aplikacja jest prosta i łatwa w obsłudze już na wersji demo zarobiłem kilkanaście zł polecam bardzo" [ref=e366] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e369]: 2024-03-18
                - strong [ref=e370]: A*** R*****
                - paragraph [ref=e372]: Dopiero się uczę ale widzę że ta aplikacja jest prosta i łatwa w obsłudze już na wersji demo zarobiłem kilkanaście zł polecam bardzo
              - link "2025-02-15 M****** G Jak na start z inwestowaniem w giełdę, to jest dobry wybór" [ref=e374] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e377]: 2025-02-15
                - strong [ref=e378]: M****** G
                - paragraph [ref=e380]: Jak na start z inwestowaniem w giełdę, to jest dobry wybór
              - link "2025-03-03 T***** W************ Daje możliwość poznania jak działa rynek" [ref=e382] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e385]: 2025-03-03
                - strong [ref=e386]: T***** W************
                - paragraph [ref=e388]: Daje możliwość poznania jak działa rynek
              - link "2024-04-16 P********* M**** Działa i to się liczy. Obsługa pomaga zawsze na czas." [ref=e390] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e393]: 2024-04-16
                - strong [ref=e394]: P********* M****
                - paragraph [ref=e396]: Działa i to się liczy. Obsługa pomaga zawsze na czas.
              - link "2024-12-27 E******* B******-S***** Świetna platforma do tredingu polecam" [ref=e398] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e401]: 2024-12-27
                - strong [ref=e402]: E******* B******-S*****
                - paragraph [ref=e404]: Świetna platforma do tredingu polecam
              - link "2025-07-06 P**** M***** łatwa w obsłudze aplikacja dla inwestorów" [ref=e406] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e409]: 2025-07-06
                - strong [ref=e410]: P**** M*****
                - paragraph [ref=e412]: łatwa w obsłudze aplikacja dla inwestorów
              - link "2025-06-02 M***** Naprawdę polecam capitala nawet przy tylu innych apek. Warto spróbować." [ref=e414] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e417]: 2025-06-02
                - strong [ref=e418]: M*****
                - paragraph [ref=e420]: Naprawdę polecam capitala nawet przy tylu innych apek. Warto spróbować.
              - link "2025-02-05 A****** C********** Przejrzyste wykresy, łatwe intuicyjne menu" [ref=e422] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e425]: 2025-02-05
                - strong [ref=e426]: A****** C**********
                - paragraph [ref=e428]: Przejrzyste wykresy, łatwe intuicyjne menu
              - link "2025-02-11 R**** Bardzo polecam tą platformę. Bardzo profesjonalne podejscie pracowników szczególnie Pani Iwony. Zawsze mogę na nią liczyć w każdej problematycznej dla mnie sprawie." [ref=e430] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e433]: 2025-02-11
                - strong [ref=e434]: R****
                - paragraph [ref=e436]: Bardzo polecam tą platformę. Bardzo profesjonalne podejscie pracowników szczególnie Pani Iwony. Zawsze mogę na nią liczyć w każdej problematycznej dla mnie sprawie.
            - paragraph [ref=e438]: Wyświetlanie naszych 4 i 5-gwiazdkowych recenzji. Konkretne dane użytkownika pozostały celowo anonimowe, aby chronić jego prywatność zgodnie z wymogami RODO.
          - generic [ref=e440]:
            - link "4.5" [ref=e441] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e444]: "4.5"
            - link "Oceny i recenzje 4.7" [ref=e447] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e449]: Oceny i recenzje
              - strong [ref=e451]: "4.7"
            - link "Oceny i recenzje 4.6" [ref=e454] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e456]: Oceny i recenzje
              - strong [ref=e458]: "4.6"
            - link "4.6" [ref=e461] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e464]: "4.6"
        - generic [ref=e468]:
          - heading "Trzy kroki, by zacząć" [level=2] [ref=e470]
          - generic [ref=e471]:
            - button "1. Utwórz konto (z zastrzeżeniem spełnienia warunków)" [ref=e473] [cursor=pointer]
            - generic [ref=e476]: 1. Utwórz konto (z zastrzeżeniem spełnienia warunków)
            - generic [ref=e477]: 2. Wpłać depozyt na własnych warunkach
            - generic [ref=e478]: 3. Zacznij, gdy będziesz gotowy
  - contentinfo [ref=e480]:
    - generic [ref=e481]:
      - link "Capital.com" [ref=e482] [cursor=pointer]:
        - /url: /pl-pl
        - img [ref=e483]
      - generic [ref=e487]:
        - link [ref=e488] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e489] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e490]:
        - link "App Store" [ref=e491] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e492] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e493] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=9f913b98-158c-4f6e-944b-75fe651e21e6&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e494]:
      - generic [ref=e495]:
        - generic [ref=e496]:
          - generic [ref=e497]:
            - generic [ref=e498]: "Kraj / Region:"
            - button "Poland" [ref=e499] [cursor=pointer]:
              - generic [ref=e501]: Poland
          - generic [ref=e502]: •
          - generic [ref=e503]:
            - generic [ref=e504]: "Język:"
            - button "Polish" [ref=e505] [cursor=pointer]:
              - generic [ref=e506]: Polish
        - generic [ref=e507]:
          - generic [ref=e508]: "Możesz również skontaktować się z nami:"
          - link "+48 222304455" [ref=e511] [cursor=pointer]:
            - /url: tel:+48 222304455
            - strong [ref=e512]: +48 222304455
            - strong
          - generic [ref=e513]: •
          - link "support@capital.com" [ref=e515] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e516]: support@capital.com
      - generic [ref=e517]:
        - generic [ref=e518]:
          - strong [ref=e520]: Handel i inwestowanie
          - generic [ref=e521]:
            - generic [ref=e522]:
              - generic [ref=e523]: Inwestowanie
              - link "Inwestuj w akcje" [ref=e526] [cursor=pointer]:
                - /url: /pl-pl/ways-to-trade/stocks-and-etfs
            - generic [ref=e527]:
              - generic [ref=e528]: Handel
              - generic [ref=e529]:
                - link "Handel kontraktami CFD" [ref=e531] [cursor=pointer]:
                  - /url: /pl-pl/ways-to-trade/cfd-trading
                - link "Opcje knock-out" [ref=e533] [cursor=pointer]:
                  - /url: /pl-pl/ways-to-trade/knock-outs
                - link "Konto demo" [ref=e535] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/demo-account
                - link "Konto pro" [ref=e537] [cursor=pointer]:
                  - /url: /pl-pl/professional-clients
                - link "Doświadczony klient detaliczny" [ref=e539] [cursor=pointer]:
                  - /url: /pl-pl/ways-to-trade/experienced-retail-trader
            - generic [ref=e540]:
              - generic [ref=e541]: Platforma handlowa
              - generic [ref=e542]:
                - link "Platforma internetowa" [ref=e544] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/web-platform
                - link "Aplikacja mobilna" [ref=e546] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/mobile-apps
                - link "TradingView" [ref=e548] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/trading-view
                - link "MT4" [ref=e550] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/mt4
                - link "MT5" [ref=e552] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/mt5
            - generic [ref=e553]:
              - generic [ref=e554]: Ucz się
              - generic [ref=e555]:
                - link "Strategie handlu" [ref=e557] [cursor=pointer]:
                  - /url: /pl-pl/learn/trading-strategies
                - link "Analiza techniczna" [ref=e559] [cursor=pointer]:
                  - /url: /pl-pl/learn/technical-analysis
                - link "Psychologia handlu" [ref=e561] [cursor=pointer]:
                  - /url: /pl-pl/learn/trading-psychology
                - link "Ucz się" [ref=e563] [cursor=pointer]:
                  - /url: /pl-pl/learn
                - link "Przewodniki po rynkach" [ref=e565] [cursor=pointer]:
                  - /url: /pl-pl/learn/market-guides
                - link "Słownik finansowy" [ref=e567] [cursor=pointer]:
                  - /url: /pl-pl/learn/glossary
                - link "Handel na IPO" [ref=e569] [cursor=pointer]:
                  - /url: /pl-pl/learn/ipo
        - generic [ref=e570]:
          - strong [ref=e572]: Rynki
          - generic [ref=e573]:
            - generic [ref=e574]:
              - generic [ref=e575]: Nasze rynki
              - generic [ref=e576]:
                - link "Rynki" [ref=e578] [cursor=pointer]:
                  - /url: /pl-pl/markets
                - link "Forex" [ref=e580] [cursor=pointer]:
                  - /url: /pl-pl/markets/forex
                - link "Akcje" [ref=e582] [cursor=pointer]:
                  - /url: /pl-pl/markets/shares
                - link "Indeksy" [ref=e584] [cursor=pointer]:
                  - /url: /pl-pl/markets/indices
                - link "Towary" [ref=e586] [cursor=pointer]:
                  - /url: /pl-pl/markets/commodities
                - link "Kryptowaluty" [ref=e588] [cursor=pointer]:
                  - /url: /pl-pl/markets/cryptocurrencies
                - link "Obligacje" [ref=e590] [cursor=pointer]:
                  - /url: /pl-pl/markets/bonds
                - link "Stopy procentowe" [ref=e592] [cursor=pointer]:
                  - /url: /pl-pl/markets/interest-rates
            - generic [ref=e593]:
              - generic [ref=e594]: Informacje rynkowe
              - generic [ref=e595]:
                - link "Analiza Rynku" [ref=e597] [cursor=pointer]:
                  - /url: /pl-pl/analysis
                - link "Ceny rynkowe" [ref=e599] [cursor=pointer]:
                  - /url: /pl-pl/about-us/how-our-markets-are-priced
        - link "Cennik" [ref=e602] [cursor=pointer]:
          - /url: /pl-pl/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e603]: Cennik
        - generic [ref=e604]:
          - strong [ref=e606]: O nas
          - generic [ref=e607]:
            - generic [ref=e608]:
              - generic [ref=e609]: Kim jesteśmy
              - generic [ref=e610]:
                - link "O nas" [ref=e612] [cursor=pointer]:
                  - /url: /pl-pl/about-us
                - link "Nasze biura" [ref=e614] [cursor=pointer]:
                  - /url: /pl-pl/about-us/our-offices
                - link "Czy capital.com jest bezpieczny?" [ref=e616] [cursor=pointer]:
                  - /url: /pl-pl/security-measures
                - link "Nasz model biznesowy" [ref=e618] [cursor=pointer]:
                  - /url: /pl-pl/about-us/how-capital-makes-money
            - generic [ref=e619]:
              - generic [ref=e620]: Dołącz do nas
              - link "Kariera" [ref=e623] [cursor=pointer]:
                - /url: /pl-pl/about-us/careers
            - generic [ref=e624]:
              - generic [ref=e625]: Uzyskaj pomoc
              - generic [ref=e626]:
                - link "Centrum pomocy" [ref=e628] [cursor=pointer]:
                  - /url: /pl-pl/help
                - link "Obszary szczególnego narażenia" [ref=e630] [cursor=pointer]:
                  - /url: /pl-pl/help/client-vulnerability
                - link "Skontaktuj się z nami" [ref=e632] [cursor=pointer]:
                  - /url: /pl-pl/contact-us
                - link "Ochrona przed oszustwami" [ref=e634] [cursor=pointer]:
                  - /url: /pl-pl/help/scam-protection
            - generic [ref=e635]:
              - generic [ref=e636]: Dokumentacja prawna
              - generic [ref=e637]:
                - link "Dokumenty prawne" [ref=e639] [cursor=pointer]:
                  - /url: /pl-pl/terms-and-policies
                - link "Procedura składania skarg — Capital Com Group Ltd" [ref=e641] [cursor=pointer]:
                  - /url: /pl-pl/terms-and-policies/complaints-procedure-cceu
                - link "Procedura rozpatrywania skarg - Capital Com SV Investments Limited" [ref=e643] [cursor=pointer]:
                  - /url: /pl-pl/terms-and-policies/complaints-procedure
                - 'link "Zgodność z przepisami i kwestie prawne: handel kontraktami CFD" [ref=e645] [cursor=pointer]':
                  - /url: /pl-pl/terms-and-policies/compliance-and-legals
    - generic [ref=e647]:
      - paragraph [ref=e648]:
        - text: "Capital Com SV Investments Limited:"
        - text: Kontrakty CFD są złożonymi instrumentami i wiążą się z dużym ryzykiem szybkiej utraty środków pieniężnych z powodu dźwigni finansowej.
        - strong [ref=e649]: 73% rachunków inwestorów detalicznych odnotowuje straty pieniężne w wyniku handlu kontraktami CFD u niniejszego dostawcy CFD.
        - text: Zastanów się, czy rozumiesz, jak działają kontrakty CFD i czy możesz pozwolić sobie na wysokie ryzyko utraty pieniędzy. Prosimy o zapoznanie się z naszym
        - link "Oświadczeniem o ryzyku" [ref=e650] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy
        - text: .
      - paragraph [ref=e651]:
        - text: "Capital Com Group Ltd:"
        - text: Kontrakty CFD są złożonymi instrumentami i wiążą się z dużym ryzykiem szybkiej utraty środków pieniężnych z powodu dźwigni finansowej.
        - strong [ref=e652]: 74–89 % rachunków inwestorów detalicznych odnotowuje straty pieniężne w wyniku handlu kontraktami CFD.
        - text: Zastanów się, czy rozumiesz, jak działają kontrakty CFD i czy możesz pozwolić sobie na wysokie ryzyko utraty twoich pieniędzy. Prosimy o zapoznanie się z naszym
        - link "Oświadczeniem o ryzyku" [ref=e653] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
        - text: .
      - paragraph [ref=e654]:
        - text: "Ostrzeżenie o ryzyku: wartość akcji i funduszy ETF nabytych za pośrednictwem rachunku transakcyjnego może rosnąć lub spadać, co może oznaczać, że zwrot z inwestycji będzie niższy od jej pierwotnej kwoty. Wyniki historyczne nie są gwarancją przyszłych rezultatów."
        - text: Transakcje na pozagiełdowych instrumentach niepodlegających dostawie, takich jak opcje knock-out i kontrakty CFD, są złożonymi produktami finansowymi, które wiążą się z wysokim ryzykiem utraty całego zainwestowanego kapitału. Tego typu produkty nie są odpowiednie dla wszystkich inwestorów, ponieważ mogą przynosić zarówno zyski, jak i znaczne straty. Przed rozpoczęciem tego rodzaju handlu powinieneś dokładnie rozważyć, czy rozumiesz sposób działania tych instrumentów i czy możesz zaakceptować wysokie ryzyko straty pieniędzy.
        - text: W przypadku klientów profesjonalnych istnieje ryzyko poniesienia straty przekraczającej początkowy depozyt. Informacje zawarte w tej witrynie mają charakter ogólny i nie uwzględniają sytuacji finansowej, celów ani potrzeb indywidualnego klienta. Przed podjęciem jakichkolwiek decyzji handlowych prosimy o zapoznanie się z naszymi dokumentami prawnymi i upewnienie się, że w pełni rozumiesz związane z nimi ryzyko. Zachęcamy do skorzystania z usług szkoleniowych naszej firmy, aby lepiej zrozumieć ryzyko przed przystąpieniem do operacji handlowych.
      - paragraph [ref=e655]:
        - strong [ref=e656]: Ostrzeżenie
        - text: ": capital.com jest jedyną oficjalną domeną internetową obu wyżej wymienionych firm, co można zweryfikować na oficjalnej stronie internetowej CySEC (www.cysec.gov.cy). Wszystkie oficjalne strony internetowe i usługi Capital.com, w tym wersje w językach lokalnych (na przykład capital.com/it-it/), są hostowane na domenie capital.com lub jej subdomenach (adresy internetowe kończące się na „.capital.com”, na przykład help.capital.com). Żadna z tych firm nie jest powiązana z żadną inną domeną ani stroną internetową podającą się za jej przedstawiciela, ani nie ponosi za nie odpowiedzialności."
      - paragraph [ref=e657]: "Capital Com SV Investments Limited jest spółką zarejestrowaną w Republice Cypru pod numerem wpisu HE 354252. Spółka posiada upoważnienie i podlega nadzorowi regulacyjnemu cypryjskiej Securities and Exchange Commission (numer licencji 319/17). Adres siedziby: 66 Christaki Kranou, 7. piętro, City Tower, 4042, Germasogeia, Limassol, Cypr."
      - paragraph [ref=e658]: "Capital Com Group Ltd jest spółką zarejestrowaną w Republice Cypru pod numerem wpisu ΗΕ 446198. Spółka posiada upoważnienie i podlega nadzorowi regulacyjnemu cypryjskiej Securities and Exchange Commission (numer licencji 463/25). Adres siedziby: 66 Christaki Kranou, 7. piętro, City Tower, 4042, Germasogeia, Limassol, Cypr."
      - paragraph [ref=e659]: Informacje zawarte na tej stronie nie są kierowane do mieszkańców Stanów Zjednoczonych, Kanady, Belgii, ani żadnego innego kraju spoza EOG i nie są przeznaczone do rozpowszechniania ani wykorzystywania przez osoby w dowolnym kraju lub jurysdykcji, w których takie rozpowszechnianie lub wykorzystywanie byłoby sprzeczne z lokalnymi przepisami lub regulacjami.
    - generic [ref=e660]:
      - paragraph [ref=e661]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e662]:
        - link "Mapa witryny" [ref=e663] [cursor=pointer]:
          - /url: /pl-pl/sitemap
        - link "Ustawienia plików cookie" [ref=e664] [cursor=pointer]:
          - /url: ""
        - link "Przepisy prawne" [ref=e665] [cursor=pointer]:
          - /url: /pl-pl/terms-and-policies/regulations
        - link "Regulamin i zasady" [ref=e666] [cursor=pointer]:
          - /url: /pl-pl/terms-and-policies
        - link "Procedura rozpatrywania skarg" [ref=e667] [cursor=pointer]:
          - /url: /pl-pl/terms-and-policies/complaints-procedures
  - button [ref=e668] [cursor=pointer]
  - alert [ref=e670]: Handel Gold Spot CFD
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