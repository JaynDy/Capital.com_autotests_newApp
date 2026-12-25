# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | getGooglePlayBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/com.capital.trading"
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
  - generic [ref=e43]:
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e50]:
          - generic [ref=e52]:
            - heading "W świecie rynkowego szumu stawiamy na świadome decyzje" [level=1] [ref=e53]
            - generic [ref=e55]: Globalna platforma handlowa i inwestycyjna
            - button "Otwórz konto" [ref=e56] [cursor=pointer]: Otwórz konto
          - generic [ref=e57]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e59]:
            - link "Android" [ref=e60] [cursor=pointer]:
              - /url: /pl-pl/trading-platforms/mobile-apps
            - link "IOS" [ref=e61] [cursor=pointer]:
              - /url: /pl-pl/trading-platforms/mobile-apps
            - link "MT4" [ref=e62] [cursor=pointer]:
              - /url: /pl-pl/trading-platforms/mt4
            - link "MT5" [ref=e63] [cursor=pointer]:
              - /url: /pl-pl/trading-platforms/mt5
            - link "TradingView" [ref=e64] [cursor=pointer]:
              - /url: /pl-pl/trading-platforms/trading-view
            - link "Terminal internetowy" [ref=e65] [cursor=pointer]:
              - /url: /pl-pl/trading-platforms/web-platform
        - generic [ref=e68]:
          - heading "Lokalna obsługa. Globalny zasięg." [level=2] [ref=e69]:
            - generic [ref=e70]: Lokalna obsługa.
            - text: Globalny zasięg.
          - paragraph [ref=e72]: Podmiotem udzielającym uprawnień i sprawującym nadzór regulacyjny jest Cyprus Securities and Exchange Commission (CySEC)
      - generic [ref=e74]:
        - heading "Jedno konto. Wszystkie produkty." [level=2] [ref=e75]
        - generic [ref=e76]:
          - link "Akcje i fundusze ETF Własność aktywów bazowych" [ref=e77] [cursor=pointer]:
            - /url: /pl-pl/ways-to-trade/stocks-and-etfs
            - generic [ref=e78]:
              - heading "Akcje i fundusze ETF" [level=2] [ref=e79]
              - generic [ref=e80]: Własność aktywów bazowych
          - link "Kontrakty CFD Pozycje wykorzystujące dźwignię finansową na zmiany cen, długie lub krótkie" [ref=e82] [cursor=pointer]:
            - /url: /pl-pl/ways-to-trade/cfd-trading
            - generic [ref=e83]:
              - heading "Kontrakty CFD" [level=2] [ref=e84]
              - generic [ref=e85]: Pozycje wykorzystujące dźwignię finansową na zmiany cen, długie lub krótkie
          - link "Opcje knock-out Maksymalna strata określona przed otwarciem pozycji, a nie po" [ref=e87] [cursor=pointer]:
            - /url: /pl-pl/ways-to-trade/knock-outs
            - generic [ref=e88]:
              - heading "Opcje knock-out" [level=2] [ref=e89]
              - generic [ref=e90]: Maksymalna strata określona przed otwarciem pozycji, a nie po
      - generic [ref=e93]:
        - img "MarketsFeature background" [ref=e95]
        - generic [ref=e96]:
          - generic [ref=e97]:
            - heading "Dostęp do ponad 6500 rynków globalnych" [level=2] [ref=e98]:
              - text: Dostęp do ponad 6500
              - text: rynków globalnych
            - link "Przeglądaj rynki CFD" [ref=e99] [cursor=pointer]:
              - /url: /pl-pl/markets
          - list [ref=e103]:
            - listitem [ref=e104]:
              - button "Towary" [ref=e105] [cursor=pointer]:
                - heading "Towary" [level=3] [ref=e108]
            - listitem [ref=e109]:
              - button "Kryptowaluty" [ref=e110] [cursor=pointer]:
                - heading "Kryptowaluty" [level=3] [ref=e113]
            - listitem [ref=e114]:
              - button "Waluty" [ref=e115] [cursor=pointer]:
                - heading "Waluty" [level=3] [ref=e118]
            - listitem [ref=e119]:
              - button "Akcje" [ref=e120] [cursor=pointer]:
                - heading "Akcje" [level=3] [ref=e123]
            - listitem [ref=e124]:
              - button "Obligacje" [ref=e125] [cursor=pointer]:
                - heading "Obligacje" [level=3] [ref=e128]
            - listitem [ref=e129]:
              - button "Fundusze ETF" [ref=e130] [cursor=pointer]:
                - heading "Fundusze ETF" [level=3] [ref=e133]
            - listitem [ref=e134]:
              - button "Indeksy" [ref=e135] [cursor=pointer]:
                - heading "Indeksy" [level=3] [ref=e138]
            - listitem [ref=e139]:
              - button "Stopy procentowe" [ref=e140] [cursor=pointer]:
                - heading "Stopy procentowe" [level=3] [ref=e143]
            - listitem [ref=e144]:
              - button "Towary" [ref=e145] [cursor=pointer]:
                - heading "Towary" [level=3] [ref=e148]
            - listitem [ref=e149]:
              - button "Kryptowaluty" [ref=e150] [cursor=pointer]:
                - heading "Kryptowaluty" [level=3] [ref=e153]
            - listitem [ref=e154]:
              - button "Waluty" [ref=e155] [cursor=pointer]:
                - heading "Waluty" [level=3] [ref=e158]
            - listitem [ref=e159]:
              - button "Akcje" [ref=e160] [cursor=pointer]:
                - heading "Akcje" [level=3] [ref=e163]
            - listitem [ref=e164]:
              - button "Obligacje" [ref=e165] [cursor=pointer]:
                - heading "Obligacje" [level=3] [ref=e168]
            - listitem [ref=e169]:
              - button "Fundusze ETF" [ref=e170] [cursor=pointer]:
                - heading "Fundusze ETF" [level=3] [ref=e173]
            - listitem [ref=e174]:
              - button "Indeksy" [ref=e175] [cursor=pointer]:
                - heading "Indeksy" [level=3] [ref=e178]
            - listitem [ref=e179]:
              - button "Stopy procentowe" [ref=e180] [cursor=pointer]:
                - heading "Stopy procentowe" [level=3] [ref=e183]
            - listitem [ref=e184]:
              - button "Towary" [ref=e185] [cursor=pointer]:
                - heading "Towary" [level=3] [ref=e188]
            - listitem [ref=e189]:
              - button "Kryptowaluty" [ref=e190] [cursor=pointer]:
                - heading "Kryptowaluty" [level=3] [ref=e193]
            - listitem [ref=e194]:
              - button "Waluty" [ref=e195] [cursor=pointer]:
                - heading "Waluty" [level=3] [ref=e198]
            - listitem [ref=e199]:
              - button "Akcje" [ref=e200] [cursor=pointer]:
                - heading "Akcje" [level=3] [ref=e203]
            - listitem [ref=e204]:
              - button "Obligacje" [ref=e205] [cursor=pointer]:
                - heading "Obligacje" [level=3] [ref=e208]
            - listitem [ref=e209]:
              - button "Fundusze ETF" [ref=e210] [cursor=pointer]:
                - heading "Fundusze ETF" [level=3] [ref=e213]
            - listitem [ref=e214]:
              - button "Indeksy" [ref=e215] [cursor=pointer]:
                - heading "Indeksy" [level=3] [ref=e218]
            - listitem [ref=e219]:
              - button "Stopy procentowe" [ref=e220] [cursor=pointer]:
                - heading "Stopy procentowe" [level=3] [ref=e223]
    - generic [ref=e224]:
      - generic [ref=e226]:
        - heading "Na każdym ekranie. Jeden system." [level=2] [ref=e227]:
          - text: Na każdym ekranie.
          - generic [ref=e228]: Jeden system.
        - paragraph [ref=e230]: Wiele platform, wszystkie rynki, każde urządzenie. Twoja infrastruktura transakcyjna.
        - generic [ref=e232]:
          - button "Pobierz aplikację" [ref=e233] [cursor=pointer]: Pobierz aplikację
          - link "Handluj na komputerze" [ref=e234] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e235]:
      - img "PricingScreen background" [ref=e237]
      - generic [ref=e239]:
        - heading "Przejrzyste koszty znane przed podjęciem decyzji" [level=2] [ref=e240]
        - generic [ref=e241]:
          - list [ref=e242]:
            - listitem [ref=e243]:
              - heading "Zarabiamy na spreadach realizowanych transakcji" [level=3] [ref=e244]
              - paragraph [ref=e246]: Pełna przejrzystość przed otwarciem pozycji.
            - listitem [ref=e247]:
              - heading "Brak prowizji za wpłaty i wypłaty" [level=3] [ref=e248]
              - paragraph [ref=e250]: Bezpieczne płatności. Przelewy, karty, portfele elektroniczne. Obowiązują inne opłaty.
            - listitem [ref=e251]:
              - heading "Brak prowizji od akcji i funduszy ETF" [level=3] [ref=e252]
              - paragraph [ref=e254]: Mogą obowiązywać opłaty za przewalutowanie oraz inne opłaty.
          - generic [ref=e256]:
            - paragraph [ref=e257]: Pełna struktura opłat jest dostępna na naszej
            - paragraph [ref=e258]:
              - link "stronie Opłaty i prowizje." [ref=e259] [cursor=pointer]:
                - /url: /pl-pl/ways-to-trade/fees-and-charges/stocks
    - generic [ref=e260]:
      - generic [ref=e262]:
        - img "risk graph 1" [ref=e264]
        - img "risk graph 2" [ref=e266]
      - generic [ref=e267]:
        - generic [ref=e269]:
          - heading "Większość traderów ponosi straty" [level=2] [ref=e271]
          - heading "Rynki podążają własnym kursem" [level=2] [ref=e273]
          - heading "Decyzje mają znaczenie" [level=2] [ref=e275]
        - generic [ref=e276]:
          - generic [ref=e278]:
            - heading "Skupiony w chwili spokoju." [level=2] [ref=e279]
            - heading "Aktywny pod presją." [level=2] [ref=e280]
          - generic [ref=e281]:
            - generic [ref=e282]:
              - heading "Ustaw stop loss przed transakcją" [level=3] [ref=e283]
              - img "trading" [ref=e285]
            - generic [ref=e286]:
              - heading "Określ dźwignię" [level=3] [ref=e287]
              - img "cfd" [ref=e289]
              - img "leverage" [ref=e291]
            - generic [ref=e292]:
              - heading "Potwierdź zlecenie" [level=3] [ref=e293]
              - img "bottomSheet" [ref=e295]
    - generic [ref=e296]:
      - generic [ref=e297]:
        - heading "Dyscyplina jest zauważalna. Podobnie jak zaufanie." [level=2] [ref=e299]:
          - text: Dyscyplina jest zauważalna.
          - text: Podobnie jak zaufanie.
        - generic [ref=e300]:
          - img "Award" [ref=e303]
          - generic [ref=e304]:
            - img "Secondary phone" [ref=e307]
            - img "Main phone" [ref=e310]
      - list [ref=e316]:
        - listitem [ref=e317]:
          - link "4.7 App Store 1000+ recenzji" [ref=e318] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e319]:
              - generic [ref=e320]:
                - generic [ref=e321]: "4.7"
                - generic [ref=e322]: App Store
              - generic [ref=e323]: 1000+ recenzji
        - listitem [ref=e324]:
          - link "4.6 Google Play 79 000+ recenzji" [ref=e325] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e326]:
              - generic [ref=e327]:
                - generic [ref=e328]: "4.6"
                - generic [ref=e329]: Google Play
              - generic [ref=e330]: 79 000+ recenzji
        - listitem [ref=e331]:
          - link "4.5 TradingView 29 000+ recenzji" [ref=e332] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e333]:
              - generic [ref=e334]:
                - generic [ref=e335]: "4.5"
                - generic [ref=e336]: TradingView
              - generic [ref=e337]: 29 000+ recenzji
        - listitem [ref=e338]:
          - link "4.6 Trustpilot 15 000+ recenzji" [ref=e339] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e340]:
              - generic [ref=e341]:
                - generic [ref=e342]: "4.6"
                - generic [ref=e343]: Trustpilot
              - generic [ref=e344]: 15 000+ recenzji
        - listitem [ref=e345]:
          - link "4.7 App Store 1000+ recenzji" [ref=e346] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e347]:
              - generic [ref=e348]:
                - generic [ref=e349]: "4.7"
                - generic [ref=e350]: App Store
              - generic [ref=e351]: 1000+ recenzji
        - listitem [ref=e352]:
          - link "4.6 Google Play 79 000+ recenzji" [ref=e353] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e354]:
              - generic [ref=e355]:
                - generic [ref=e356]: "4.6"
                - generic [ref=e357]: Google Play
              - generic [ref=e358]: 79 000+ recenzji
        - listitem [ref=e359]:
          - link "4.5 TradingView 29 000+ recenzji" [ref=e360] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e361]:
              - generic [ref=e362]:
                - generic [ref=e363]: "4.5"
                - generic [ref=e364]: TradingView
              - generic [ref=e365]: 29 000+ recenzji
        - listitem [ref=e366]:
          - link "4.6 Trustpilot 15 000+ recenzji" [ref=e367] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e368]:
              - generic [ref=e369]:
                - generic [ref=e370]: "4.6"
                - generic [ref=e371]: Trustpilot
              - generic [ref=e372]: 15 000+ recenzji
        - listitem [ref=e373]:
          - link "4.7 App Store 1000+ recenzji" [ref=e374] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e375]:
              - generic [ref=e376]:
                - generic [ref=e377]: "4.7"
                - generic [ref=e378]: App Store
              - generic [ref=e379]: 1000+ recenzji
        - listitem [ref=e380]:
          - link "4.6 Google Play 79 000+ recenzji" [ref=e381] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e382]:
              - generic [ref=e383]:
                - generic [ref=e384]: "4.6"
                - generic [ref=e385]: Google Play
              - generic [ref=e386]: 79 000+ recenzji
        - listitem [ref=e387]:
          - link "4.5 TradingView 29 000+ recenzji" [ref=e388] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e389]:
              - generic [ref=e390]:
                - generic [ref=e391]: "4.5"
                - generic [ref=e392]: TradingView
              - generic [ref=e393]: 29 000+ recenzji
        - listitem [ref=e394]:
          - link "4.6 Trustpilot 15 000+ recenzji" [ref=e395] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e396]:
              - generic [ref=e397]:
                - generic [ref=e398]: "4.6"
                - generic [ref=e399]: Trustpilot
              - generic [ref=e400]: 15 000+ recenzji
  - contentinfo [ref=e402]:
    - generic [ref=e403]:
      - link "Capital.com" [ref=e404] [cursor=pointer]:
        - /url: /pl-pl
        - img [ref=e405]
      - generic [ref=e409]:
        - link [ref=e410] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e411] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e412]:
        - link "App Store" [ref=e413] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e414] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e415] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e416]:
      - generic [ref=e417]:
        - generic [ref=e418]:
          - generic [ref=e419]:
            - generic [ref=e420]: "Kraj / Region:"
            - button "Poland" [ref=e421] [cursor=pointer]:
              - generic [ref=e423]: Poland
          - generic [ref=e424]: •
          - generic [ref=e425]:
            - generic [ref=e426]: "Język:"
            - button "Polish" [ref=e427] [cursor=pointer]:
              - generic [ref=e428]: Polish
        - generic [ref=e429]:
          - generic [ref=e430]: "Możesz również skontaktować się z nami:"
          - link "+48 222304455" [ref=e433] [cursor=pointer]:
            - /url: tel:+48 222304455
            - strong [ref=e434]: +48 222304455
            - strong
          - generic [ref=e435]: •
          - link "support@capital.com" [ref=e437] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e438]: support@capital.com
      - generic [ref=e439]:
        - generic [ref=e440]:
          - strong [ref=e442]: Handel i inwestowanie
          - generic [ref=e443]:
            - generic [ref=e444]:
              - generic [ref=e445]: Inwestowanie
              - link "Inwestuj w akcje" [ref=e448] [cursor=pointer]:
                - /url: /pl-pl/ways-to-trade/stocks-and-etfs
            - generic [ref=e449]:
              - generic [ref=e450]: Handel
              - generic [ref=e451]:
                - link "Handel kontraktami CFD" [ref=e453] [cursor=pointer]:
                  - /url: /pl-pl/ways-to-trade/cfd-trading
                - link "Opcje knock-out" [ref=e455] [cursor=pointer]:
                  - /url: /pl-pl/ways-to-trade/knock-outs
                - link "Konto demo" [ref=e457] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/demo-account
                - link "Konto pro" [ref=e459] [cursor=pointer]:
                  - /url: /pl-pl/professional-clients
                - link "Doświadczony klient detaliczny" [ref=e461] [cursor=pointer]:
                  - /url: /pl-pl/ways-to-trade/experienced-retail-trader
            - generic [ref=e462]:
              - generic [ref=e463]: Platforma handlowa
              - generic [ref=e464]:
                - link "Platforma internetowa" [ref=e466] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/web-platform
                - link "Aplikacja mobilna" [ref=e468] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/mobile-apps
                - link "TradingView" [ref=e470] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/trading-view
                - link "MT4" [ref=e472] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/mt4
                - link "MT5" [ref=e474] [cursor=pointer]:
                  - /url: /pl-pl/trading-platforms/mt5
            - generic [ref=e475]:
              - generic [ref=e476]: Ucz się
              - generic [ref=e477]:
                - link "Strategie handlu" [ref=e479] [cursor=pointer]:
                  - /url: /pl-pl/learn/trading-strategies
                - link "Analiza techniczna" [ref=e481] [cursor=pointer]:
                  - /url: /pl-pl/learn/technical-analysis
                - link "Psychologia handlu" [ref=e483] [cursor=pointer]:
                  - /url: /pl-pl/learn/trading-psychology
                - link "Ucz się" [ref=e485] [cursor=pointer]:
                  - /url: /pl-pl/learn
                - link "Przewodniki po rynkach" [ref=e487] [cursor=pointer]:
                  - /url: /pl-pl/learn/market-guides
                - link "Słownik finansowy" [ref=e489] [cursor=pointer]:
                  - /url: /pl-pl/learn/glossary
                - link "Handel na IPO" [ref=e491] [cursor=pointer]:
                  - /url: /pl-pl/learn/ipo
        - generic [ref=e492]:
          - strong [ref=e494]: Rynki
          - generic [ref=e495]:
            - generic [ref=e496]:
              - generic [ref=e497]: Nasze rynki
              - generic [ref=e498]:
                - link "Rynki" [ref=e500] [cursor=pointer]:
                  - /url: /pl-pl/markets
                - link "Forex" [ref=e502] [cursor=pointer]:
                  - /url: /pl-pl/markets/forex
                - link "Akcje" [ref=e504] [cursor=pointer]:
                  - /url: /pl-pl/markets/shares
                - link "Indeksy" [ref=e506] [cursor=pointer]:
                  - /url: /pl-pl/markets/indices
                - link "Towary" [ref=e508] [cursor=pointer]:
                  - /url: /pl-pl/markets/commodities
                - link "Kryptowaluty" [ref=e510] [cursor=pointer]:
                  - /url: /pl-pl/markets/cryptocurrencies
                - link "Obligacje" [ref=e512] [cursor=pointer]:
                  - /url: /pl-pl/markets/bonds
                - link "Stopy procentowe" [ref=e514] [cursor=pointer]:
                  - /url: /pl-pl/markets/interest-rates
            - generic [ref=e515]:
              - generic [ref=e516]: Informacje rynkowe
              - generic [ref=e517]:
                - link "Analiza Rynku" [ref=e519] [cursor=pointer]:
                  - /url: /pl-pl/analysis
                - link "Ceny rynkowe" [ref=e521] [cursor=pointer]:
                  - /url: /pl-pl/about-us/how-our-markets-are-priced
        - link "Cennik" [ref=e524] [cursor=pointer]:
          - /url: /pl-pl/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e525]: Cennik
        - generic [ref=e526]:
          - strong [ref=e528]: O nas
          - generic [ref=e529]:
            - generic [ref=e530]:
              - generic [ref=e531]: Kim jesteśmy
              - generic [ref=e532]:
                - link "O nas" [ref=e534] [cursor=pointer]:
                  - /url: /pl-pl/about-us
                - link "Nasze biura" [ref=e536] [cursor=pointer]:
                  - /url: /pl-pl/about-us/our-offices
                - link "Czy capital.com jest bezpieczny?" [ref=e538] [cursor=pointer]:
                  - /url: /pl-pl/security-measures
                - link "Nasz model biznesowy" [ref=e540] [cursor=pointer]:
                  - /url: /pl-pl/about-us/how-capital-makes-money
            - generic [ref=e541]:
              - generic [ref=e542]: Dołącz do nas
              - link "Kariera" [ref=e545] [cursor=pointer]:
                - /url: /pl-pl/about-us/careers
            - generic [ref=e546]:
              - generic [ref=e547]: Uzyskaj pomoc
              - generic [ref=e548]:
                - link "Centrum pomocy" [ref=e550] [cursor=pointer]:
                  - /url: /pl-pl/help
                - link "Obszary szczególnego narażenia" [ref=e552] [cursor=pointer]:
                  - /url: /pl-pl/help/client-vulnerability
                - link "Skontaktuj się z nami" [ref=e554] [cursor=pointer]:
                  - /url: /pl-pl/contact-us
                - link "Ochrona przed oszustwami" [ref=e556] [cursor=pointer]:
                  - /url: /pl-pl/help/scam-protection
            - generic [ref=e557]:
              - generic [ref=e558]: Dokumentacja prawna
              - generic [ref=e559]:
                - link "Dokumenty prawne" [ref=e561] [cursor=pointer]:
                  - /url: /pl-pl/terms-and-policies
                - link "Procedura składania skarg — Capital Com Group Ltd" [ref=e563] [cursor=pointer]:
                  - /url: /pl-pl/terms-and-policies/complaints-procedure-cceu
                - link "Procedura rozpatrywania skarg - Capital Com SV Investments Limited" [ref=e565] [cursor=pointer]:
                  - /url: /pl-pl/terms-and-policies/complaints-procedure
                - 'link "Zgodność z przepisami i kwestie prawne: handel kontraktami CFD" [ref=e567] [cursor=pointer]':
                  - /url: /pl-pl/terms-and-policies/compliance-and-legals
    - generic [ref=e569]:
      - paragraph [ref=e570]:
        - text: "Capital Com SV Investments Limited:"
        - text: Kontrakty CFD są złożonymi instrumentami i wiążą się z dużym ryzykiem szybkiej utraty środków pieniężnych z powodu dźwigni finansowej.
        - strong [ref=e571]: 73% rachunków inwestorów detalicznych odnotowuje straty pieniężne w wyniku handlu kontraktami CFD u niniejszego dostawcy CFD.
        - text: Zastanów się, czy rozumiesz, jak działają kontrakty CFD i czy możesz pozwolić sobie na wysokie ryzyko utraty pieniędzy. Prosimy o zapoznanie się z naszym
        - link "Oświadczeniem o ryzyku" [ref=e572] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy
        - text: .
      - paragraph [ref=e573]:
        - text: "Capital Com Group Ltd:"
        - text: Kontrakty CFD są złożonymi instrumentami i wiążą się z dużym ryzykiem szybkiej utraty środków pieniężnych z powodu dźwigni finansowej.
        - strong [ref=e574]: 74–89 % rachunków inwestorów detalicznych odnotowuje straty pieniężne w wyniku handlu kontraktami CFD.
        - text: Zastanów się, czy rozumiesz, jak działają kontrakty CFD i czy możesz pozwolić sobie na wysokie ryzyko utraty twoich pieniędzy. Prosimy o zapoznanie się z naszym
        - link "Oświadczeniem o ryzyku" [ref=e575] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
        - text: .
      - paragraph [ref=e576]:
        - text: "Ostrzeżenie o ryzyku: wartość akcji i funduszy ETF nabytych za pośrednictwem rachunku transakcyjnego może rosnąć lub spadać, co może oznaczać, że zwrot z inwestycji będzie niższy od jej pierwotnej kwoty. Wyniki historyczne nie są gwarancją przyszłych rezultatów."
        - text: Transakcje na pozagiełdowych instrumentach niepodlegających dostawie, takich jak opcje knock-out i kontrakty CFD, są złożonymi produktami finansowymi, które wiążą się z wysokim ryzykiem utraty całego zainwestowanego kapitału. Tego typu produkty nie są odpowiednie dla wszystkich inwestorów, ponieważ mogą przynosić zarówno zyski, jak i znaczne straty. Przed rozpoczęciem tego rodzaju handlu powinieneś dokładnie rozważyć, czy rozumiesz sposób działania tych instrumentów i czy możesz zaakceptować wysokie ryzyko straty pieniędzy.
        - text: W przypadku klientów profesjonalnych istnieje ryzyko poniesienia straty przekraczającej początkowy depozyt. Informacje zawarte w tej witrynie mają charakter ogólny i nie uwzględniają sytuacji finansowej, celów ani potrzeb indywidualnego klienta. Przed podjęciem jakichkolwiek decyzji handlowych prosimy o zapoznanie się z naszymi dokumentami prawnymi i upewnienie się, że w pełni rozumiesz związane z nimi ryzyko. Zachęcamy do skorzystania z usług szkoleniowych naszej firmy, aby lepiej zrozumieć ryzyko przed przystąpieniem do operacji handlowych.
      - paragraph [ref=e577]:
        - strong [ref=e578]: Ostrzeżenie
        - text: ": capital.com jest jedyną oficjalną domeną internetową obu wyżej wymienionych firm, co można zweryfikować na oficjalnej stronie internetowej CySEC (www.cysec.gov.cy). Wszystkie oficjalne strony internetowe i usługi Capital.com, w tym wersje w językach lokalnych (na przykład capital.com/it-it/), są hostowane na domenie capital.com lub jej subdomenach (adresy internetowe kończące się na „.capital.com”, na przykład help.capital.com). Żadna z tych firm nie jest powiązana z żadną inną domeną ani stroną internetową podającą się za jej przedstawiciela, ani nie ponosi za nie odpowiedzialności."
      - paragraph [ref=e579]: "Capital Com SV Investments Limited jest spółką zarejestrowaną w Republice Cypru pod numerem wpisu HE 354252. Spółka posiada upoważnienie i podlega nadzorowi regulacyjnemu cypryjskiej Securities and Exchange Commission (numer licencji 319/17). Adres siedziby: 66 Christaki Kranou, 7. piętro, City Tower, 4042, Germasogeia, Limassol, Cypr."
      - paragraph [ref=e580]: "Capital Com Group Ltd jest spółką zarejestrowaną w Republice Cypru pod numerem wpisu ΗΕ 446198. Spółka posiada upoważnienie i podlega nadzorowi regulacyjnemu cypryjskiej Securities and Exchange Commission (numer licencji 463/25). Adres siedziby: 66 Christaki Kranou, 7. piętro, City Tower, 4042, Germasogeia, Limassol, Cypr."
      - paragraph [ref=e581]: Informacje zawarte na tej stronie nie są kierowane do mieszkańców Stanów Zjednoczonych, Kanady, Belgii, ani żadnego innego kraju spoza EOG i nie są przeznaczone do rozpowszechniania ani wykorzystywania przez osoby w dowolnym kraju lub jurysdykcji, w których takie rozpowszechnianie lub wykorzystywanie byłoby sprzeczne z lokalnymi przepisami lub regulacjami.
    - generic [ref=e582]:
      - paragraph [ref=e583]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e584]:
        - link "Mapa witryny" [ref=e585] [cursor=pointer]:
          - /url: /pl-pl/sitemap
        - link "Ustawienia plików cookie" [ref=e586] [cursor=pointer]:
          - /url: ""
        - link "Przepisy prawne" [ref=e587] [cursor=pointer]:
          - /url: /pl-pl/terms-and-policies/regulations
        - link "Regulamin i zasady" [ref=e588] [cursor=pointer]:
          - /url: /pl-pl/terms-and-policies
        - link "Procedura rozpatrywania skarg" [ref=e589] [cursor=pointer]:
          - /url: /pl-pl/terms-and-policies/complaints-procedures
  - button [ref=e590] [cursor=pointer]
  - alert [ref=e592]
```

# Test source

```ts
  1   | import { expect } from "@playwright/test";
  2   | import { ctaRegistry } from "../test_data/CTA/pages.cta.registry";
  3   | import { expectNoPageError } from "../helpers/expectNoPageError";
  4   | 
  5   | export async function expectPageState(
  6   |   page,
  7   |   action,
  8   |   expectation,
  9   |   testInfo,
  10  |   locator,
  11  |   newPage,
  12  | ) {
  13  |   console.log("EXPECTATION ASSERTIONS", expectation);
  14  |   const currentUrl = testInfo.project.use.baseURL;
  15  |   const currentLicense = testInfo.project.use.licenseName;
  16  |   const currentLang = testInfo.project.use.langName;
  17  |   // console.log("Current URL: ", currentUrl);
  18  | 
  19  |   const expectationType =
  20  |     typeof expectation === "string" ? expectation : expectation.type;
  21  | 
  22  |   switch (expectationType) {
  23  |     case "redirects to platform":
  24  |       await expect(page).toHaveURL(/trading\/platform/);
  25  |       await expectNoPageError(page);
  26  |       break;
  27  | 
  28  |     case "shows signup form":
  29  |       await expect(
  30  |         // page.locator('form[data-sentry-component="SignUp"]'),
  31  |         page.locator('[data-type="SIGN_UP_close"]'),
  32  |       ).toBeVisible();
  33  |       break;
  34  | 
  35  |     case "shows login form":
  36  |       await expect(page.locator('[data-testid="modal-title"]'));
  37  |       break;
  38  | 
  39  |     case "redirect": {
  40  |       const pageConfig = ctaRegistry[expectation.page].path;
  41  | 
  42  |       // const pagePath = ctaRegistry[expectation.page].path;
  43  |       const pagePath =
  44  |         typeof pageConfig === "function"
  45  |           ? pageConfig(currentLicense)
  46  |           : pageConfig;
  47  | 
  48  |       const expectedURL = pagePath ? `${currentUrl}/${pagePath}` : currentUrl;
  49  |       await expect(page).toHaveURL(new RegExp(`${expectedURL}/?$`));
  50  |       await expectNoPageError(page);
  51  |       break;
  52  |     }
  53  | 
  54  |     case "opens external link": {
  55  |       const href = await locator.getAttribute("href");
> 56  |       expect(href).toContain(action.expectedHrefContains);
      |                    ^ Error: expect(received).toContain(expected) // indexOf
  57  |       await expect(locator).toHaveAttribute("target", "_blank");
  58  | 
  59  |       expect(newPage, "External link did not open a new page").toBeTruthy();
  60  | 
  61  |       await newPage
  62  |         .waitForLoadState("domcontentloaded", {
  63  |           timeout: 5000,
  64  |         })
  65  |         .catch(() => {});
  66  |       // expect(newPage.url()).toContain(action.expectedHrefContains);
  67  |       await expectNoPageError(newPage);
  68  |       break;
  69  |     }
  70  | 
  71  |     case "opens regional settings window": {
  72  |       await expect(page.locator('[data-sentry-component="CountryLangSelect"]'));
  73  |       await expectNoPageError(page);
  74  |       break;
  75  |     }
  76  | 
  77  |     case "exist corresponding license": {
  78  |       const expectedLicenses = action.licenseText?.[currentLicense];
  79  | 
  80  |       if (expectedLicenses?.length) {
  81  |         for (const text of expectedLicenses) {
  82  |           await expect(locator).toContainText(text);
  83  |         }
  84  |       } else {
  85  |         await expect(locator).toContainText(currentLicense);
  86  |       }
  87  | 
  88  |       break;
  89  |     }
  90  | 
  91  |     case "opens cookie menu": {
  92  |       await expect(page.locator(".consent-pc-modal__content"));
  93  |       await expectNoPageError(page);
  94  |       break;
  95  |     }
  96  | 
  97  |     case "opens pdf document": {
  98  |       const href = await locator.getAttribute("href");
  99  | 
  100 |       expect(href).toContain(action.expectedHrefContains);
  101 |       await expect(locator).toHaveAttribute("target", "_blank");
  102 | 
  103 |       const browserName = testInfo.project.use.browserName;
  104 | 
  105 |       if (browserName.includes("webkit")) {
  106 |         const [download] = await Promise.all([
  107 |           page.waitForEvent("download"),
  108 |           locator.click(),
  109 |         ]);
  110 | 
  111 |         const path = await download.path();
  112 |         expect(path).not.toBeNull();
  113 | 
  114 |         const fs = await import("node:fs/promises");
  115 |         const stat = await fs.stat(path);
  116 | 
  117 |         expect(
  118 |           stat.size,
  119 |           `Downloaded file "${download.suggestedFilename()}" is empty`,
  120 |         ).toBeGreaterThan(0);
  121 |       } else {
  122 |         const [pdfPage] = await Promise.all([
  123 |           page.context().waitForEvent("page"),
  124 |           locator.click(),
  125 |         ]);
  126 | 
  127 |         await pdfPage.waitForLoadState("domcontentloaded");
  128 | 
  129 |         expect(pdfPage.url()).toContain(action.expectedHrefContains);
  130 |         await expect(pdfPage.locator("body")).not.toContainText(
  131 |           "HTTP ERROR 404",
  132 |         );
  133 |         await expectNoPageError(pdfPage);
  134 |       }
  135 |       break;
  136 |     }
  137 | 
  138 |     case "opens link on currentURL": {
  139 |       const currentUrl = page.url();
  140 | 
  141 |       console.log("EXPECTED:", await locator.getAttribute("href"));
  142 |       console.log("ACTUAL:", currentUrl);
  143 | 
  144 |       expect(currentUrl).toContain(action.expectedHrefContains);
  145 |       await expectNoPageError(page);
  146 | 
  147 |       break;
  148 |     }
  149 | 
  150 |     default:
  151 |       throw new Error(`Unknown expectation: ${expectation}`);
  152 |   }
  153 | }
  154 | 
```