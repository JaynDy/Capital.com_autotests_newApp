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
      - text: CFD's zijn complexe instrumenten en houden vanwege de hefboomwerking een hoog risico in op grote verliezen.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Tussen 74% en 89% van de rekeningen van particuliere beleggers verliest geld bij het handelen in CFD's
          - text: .
        - text: U moet nagaan of u wel degelijk begrijpt hoe CFD's werken en of u zich het hoge risico op geldverlies kunt veroorloven. Raadpleeg onze
        - link "risicoverklaring" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /nl-nl
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Handelen & beleggen" [ref=e22]:
            - button "Handelen & beleggen" [ref=e23]:
              - generic [ref=e24]: Handelen & beleggen
          - button "Markten" [ref=e25]:
            - button "Markten" [ref=e26]:
              - generic [ref=e27]: Markten
          - link "Prijzen" [ref=e30] [cursor=pointer]:
            - /url: /nl-nl/ways-to-trade/fees-and-charges/stocks
          - button "Informatie" [ref=e31]:
            - button "Informatie" [ref=e32]:
              - generic [ref=e33]: Informatie
        - button "nl" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: nl
      - generic [ref=e38]:
        - button "Aanmelden" [ref=e39] [cursor=pointer]: Aanmelden
        - button "Maak een account aan" [ref=e40] [cursor=pointer]: Maak een account aan
  - generic [ref=e43]:
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e50]:
          - generic [ref=e52]:
            - heading "In rumoerige markten, bouwen wij aan betere beslissingen" [level=1] [ref=e53]
            - generic [ref=e55]: Wereldwijd handels- en beleggingsplatform
            - button "Account openen" [ref=e56] [cursor=pointer]: Account openen
          - generic [ref=e57]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e59]:
            - link "Android" [ref=e60] [cursor=pointer]:
              - /url: /nl-nl/trading-platforms/mobile-apps
            - link "iOS" [ref=e61] [cursor=pointer]:
              - /url: /nl-nl/trading-platforms/mobile-apps
            - link "MT4" [ref=e62] [cursor=pointer]:
              - /url: /nl-nl/trading-platforms/mt4
            - link "MT5" [ref=e63] [cursor=pointer]:
              - /url: /nl-nl/trading-platforms/mt5
            - link "TradingView" [ref=e64] [cursor=pointer]:
              - /url: /nl-nl/trading-platforms/trading-view
            - link "Webterminal" [ref=e65] [cursor=pointer]:
              - /url: /nl-nl/trading-platforms/web-platform
        - generic [ref=e68]:
          - heading "Lokale ondersteuning. Wereldwijd netwerk." [level=2] [ref=e69]:
            - generic [ref=e70]: Lokale ondersteuning.
            - text: Wereldwijd netwerk.
          - paragraph [ref=e72]: Erkend en onder toezicht van de Cyprus Securities and Exchange Commission (CySEC)
      - generic [ref=e74]:
        - heading "Eén account. Elk product." [level=2] [ref=e75]
        - generic [ref=e76]:
          - link "Aandelen en ETF’s Eigendom van het onderliggende actief" [ref=e77] [cursor=pointer]:
            - /url: /nl-nl/ways-to-trade/stocks-and-etfs
            - generic [ref=e78]:
              - heading "Aandelen en ETF’s" [level=2] [ref=e79]
              - generic [ref=e80]: Eigendom van het onderliggende actief
          - link "CFD's Posities met hefboomwerking op koersschommelingen, long of short" [ref=e82] [cursor=pointer]:
            - /url: /nl-nl/ways-to-trade/cfd-trading
            - generic [ref=e83]:
              - heading "CFD's" [level=2] [ref=e84]
              - generic [ref=e85]: Posities met hefboomwerking op koersschommelingen, long of short
          - link "Knock-outs Bepaal het maximale verlies vóór u een positie opent, niet erna" [ref=e87] [cursor=pointer]:
            - /url: /nl-nl/ways-to-trade/knock-outs
            - generic [ref=e88]:
              - heading "Knock-outs" [level=2] [ref=e89]
              - generic [ref=e90]: Bepaal het maximale verlies vóór u een positie opent, niet erna
      - generic [ref=e93]:
        - img "MarketsFeature background" [ref=e95]
        - generic [ref=e96]:
          - generic [ref=e97]:
            - heading "Toegang tot meer dan 6.500 internationale markten" [level=2] [ref=e98]:
              - text: Toegang tot meer dan 6.500
              - text: internationale markten
            - link "Ontdek de CFD-markten" [ref=e99] [cursor=pointer]:
              - /url: /nl-nl/markets
          - list [ref=e103]:
            - listitem [ref=e104]:
              - button "Grondstoffen" [ref=e105] [cursor=pointer]:
                - heading "Grondstoffen" [level=3] [ref=e108]
            - listitem [ref=e109]:
              - button "Crypto" [ref=e110] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e113]
            - listitem [ref=e114]:
              - button "Forex" [ref=e115] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e118]
            - listitem [ref=e119]:
              - button "Aandelen" [ref=e120] [cursor=pointer]:
                - heading "Aandelen" [level=3] [ref=e123]
            - listitem [ref=e124]:
              - button "Obligaties" [ref=e125] [cursor=pointer]:
                - heading "Obligaties" [level=3] [ref=e128]
            - listitem [ref=e129]:
              - button "ETF" [ref=e130] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e133]
            - listitem [ref=e134]:
              - button "Indexen" [ref=e135] [cursor=pointer]:
                - heading "Indexen" [level=3] [ref=e138]
            - listitem [ref=e139]:
              - button "Rentetarieven" [ref=e140] [cursor=pointer]:
                - heading "Rentetarieven" [level=3] [ref=e143]
            - listitem [ref=e144]:
              - button "Grondstoffen" [ref=e145] [cursor=pointer]:
                - heading "Grondstoffen" [level=3] [ref=e148]
            - listitem [ref=e149]:
              - button "Crypto" [ref=e150] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e153]
            - listitem [ref=e154]:
              - button "Forex" [ref=e155] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e158]
            - listitem [ref=e159]:
              - button "Aandelen" [ref=e160] [cursor=pointer]:
                - heading "Aandelen" [level=3] [ref=e163]
            - listitem [ref=e164]:
              - button "Obligaties" [ref=e165] [cursor=pointer]:
                - heading "Obligaties" [level=3] [ref=e168]
            - listitem [ref=e169]:
              - button "ETF" [ref=e170] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e173]
            - listitem [ref=e174]:
              - button "Indexen" [ref=e175] [cursor=pointer]:
                - heading "Indexen" [level=3] [ref=e178]
            - listitem [ref=e179]:
              - button "Rentetarieven" [ref=e180] [cursor=pointer]:
                - heading "Rentetarieven" [level=3] [ref=e183]
            - listitem [ref=e184]:
              - button "Grondstoffen" [ref=e185] [cursor=pointer]:
                - heading "Grondstoffen" [level=3] [ref=e188]
            - listitem [ref=e189]:
              - button "Crypto" [ref=e190] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e193]
            - listitem [ref=e194]:
              - button "Forex" [ref=e195] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e198]
            - listitem [ref=e199]:
              - button "Aandelen" [ref=e200] [cursor=pointer]:
                - heading "Aandelen" [level=3] [ref=e203]
            - listitem [ref=e204]:
              - button "Obligaties" [ref=e205] [cursor=pointer]:
                - heading "Obligaties" [level=3] [ref=e208]
            - listitem [ref=e209]:
              - button "ETF" [ref=e210] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e213]
            - listitem [ref=e214]:
              - button "Indexen" [ref=e215] [cursor=pointer]:
                - heading "Indexen" [level=3] [ref=e218]
            - listitem [ref=e219]:
              - button "Rentetarieven" [ref=e220] [cursor=pointer]:
                - heading "Rentetarieven" [level=3] [ref=e223]
    - generic [ref=e224]:
      - generic [ref=e226]:
        - heading "Op elk scherm. Eén systeem." [level=2] [ref=e227]:
          - text: Op elk scherm.
          - generic [ref=e228]: Eén systeem.
        - paragraph [ref=e230]: Meerdere platforms, alle markten, elk apparaat. Uw handelsinfrastructuur.
        - generic [ref=e232]:
          - button "Download de app" [ref=e233] [cursor=pointer]: Download de app
          - link "Handel op desktop" [ref=e234] [cursor=pointer]:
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
        - heading "Een duidelijke kostenstructuur voordat u beslist" [level=2] [ref=e240]
        - generic [ref=e241]:
          - list [ref=e242]:
            - listitem [ref=e243]:
              - heading "Wij verdienen aan de spreads op uitgevoerde transacties" [level=3] [ref=e244]
              - paragraph [ref=e246]: Eerst duidelijkheid. Dan pas uw positie.
            - listitem [ref=e247]:
              - heading "Geen stortings- of opnamekosten" [level=3] [ref=e248]
              - paragraph [ref=e250]: Betrouwbare betalingen. Bankoverschrijvingen, kaarten, digitale wallets. Er kunnen andere kosten in rekening worden gebracht.
            - listitem [ref=e251]:
              - heading "Nincs jutalék a részvényekre és ETF-ekre" [level=3] [ref=e252]
              - paragraph [ref=e254]: Devizaátváltási díj és egyéb költségek merülhetnek fel.
          - generic [ref=e256]:
            - paragraph [ref=e257]: Onze volledige kostenstructuur is beschikbaar op onze
            - paragraph [ref=e258]:
              - link "pagina Kosten en vergoedingen." [ref=e259] [cursor=pointer]:
                - /url: /nl-nl/ways-to-trade/fees-and-charges/stocks
    - generic [ref=e260]:
      - generic [ref=e262]:
        - img "risk graph 1" [ref=e264]
        - img "risk graph 2" [ref=e266]
      - generic [ref=e267]:
        - generic [ref=e269]:
          - heading "De meeste handelaren verliezen geld" [level=2] [ref=e271]
          - heading "De markt speelt een rol" [level=2] [ref=e273]
          - heading "Uw beslissingen maken het verschil" [level=2] [ref=e275]
        - generic [ref=e276]:
          - generic [ref=e278]:
            - heading "Ingesteld in volle rust." [level=2] [ref=e279]
            - heading "Actief onder druk." [level=2] [ref=e280]
          - generic [ref=e281]:
            - generic [ref=e282]:
              - heading "Stel uw stop-loss op voorhand in" [level=3] [ref=e283]
              - img "trading" [ref=e285]
            - generic [ref=e286]:
              - heading "Kies uw hefboom" [level=3] [ref=e287]
              - img "cfd" [ref=e289]
              - img "leverage" [ref=e291]
            - generic [ref=e292]:
              - heading "Bevestig uw order" [level=3] [ref=e293]
              - img "bottomSheet" [ref=e295]
    - generic [ref=e296]:
      - generic [ref=e297]:
        - heading "Discipline zie je. Vertrouwen ook." [level=2] [ref=e299]:
          - text: Discipline zie je.
          - text: Vertrouwen ook.
        - generic [ref=e300]:
          - img "Award" [ref=e303]
          - generic [ref=e304]:
            - img "Secondary phone" [ref=e307]
            - img "Main phone" [ref=e310]
      - list [ref=e316]:
        - listitem [ref=e317]:
          - link "4.7 App Store 1.000+ beoordelingen" [ref=e318] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e319]:
              - generic [ref=e320]:
                - generic [ref=e321]: "4.7"
                - generic [ref=e322]: App Store
              - generic [ref=e323]: 1.000+ beoordelingen
        - listitem [ref=e324]:
          - link "4.6 Google Play 79.000+ beoordelingen" [ref=e325] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e326]:
              - generic [ref=e327]:
                - generic [ref=e328]: "4.6"
                - generic [ref=e329]: Google Play
              - generic [ref=e330]: 79.000+ beoordelingen
        - listitem [ref=e331]:
          - link "4.5 TradingView 29.000+ beoordelingen" [ref=e332] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e333]:
              - generic [ref=e334]:
                - generic [ref=e335]: "4.5"
                - generic [ref=e336]: TradingView
              - generic [ref=e337]: 29.000+ beoordelingen
        - listitem [ref=e338]:
          - link "4.6 Trustpilot 15.000+ beoordelingen" [ref=e339] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e340]:
              - generic [ref=e341]:
                - generic [ref=e342]: "4.6"
                - generic [ref=e343]: Trustpilot
              - generic [ref=e344]: 15.000+ beoordelingen
        - listitem [ref=e345]:
          - link "4.7 App Store 1.000+ beoordelingen" [ref=e346] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e347]:
              - generic [ref=e348]:
                - generic [ref=e349]: "4.7"
                - generic [ref=e350]: App Store
              - generic [ref=e351]: 1.000+ beoordelingen
        - listitem [ref=e352]:
          - link "4.6 Google Play 79.000+ beoordelingen" [ref=e353] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e354]:
              - generic [ref=e355]:
                - generic [ref=e356]: "4.6"
                - generic [ref=e357]: Google Play
              - generic [ref=e358]: 79.000+ beoordelingen
        - listitem [ref=e359]:
          - link "4.5 TradingView 29.000+ beoordelingen" [ref=e360] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e361]:
              - generic [ref=e362]:
                - generic [ref=e363]: "4.5"
                - generic [ref=e364]: TradingView
              - generic [ref=e365]: 29.000+ beoordelingen
        - listitem [ref=e366]:
          - link "4.6 Trustpilot 15.000+ beoordelingen" [ref=e367] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e368]:
              - generic [ref=e369]:
                - generic [ref=e370]: "4.6"
                - generic [ref=e371]: Trustpilot
              - generic [ref=e372]: 15.000+ beoordelingen
        - listitem [ref=e373]:
          - link "4.7 App Store 1.000+ beoordelingen" [ref=e374] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e375]:
              - generic [ref=e376]:
                - generic [ref=e377]: "4.7"
                - generic [ref=e378]: App Store
              - generic [ref=e379]: 1.000+ beoordelingen
        - listitem [ref=e380]:
          - link "4.6 Google Play 79.000+ beoordelingen" [ref=e381] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e382]:
              - generic [ref=e383]:
                - generic [ref=e384]: "4.6"
                - generic [ref=e385]: Google Play
              - generic [ref=e386]: 79.000+ beoordelingen
        - listitem [ref=e387]:
          - link "4.5 TradingView 29.000+ beoordelingen" [ref=e388] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e389]:
              - generic [ref=e390]:
                - generic [ref=e391]: "4.5"
                - generic [ref=e392]: TradingView
              - generic [ref=e393]: 29.000+ beoordelingen
        - listitem [ref=e394]:
          - link "4.6 Trustpilot 15.000+ beoordelingen" [ref=e395] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e396]:
              - generic [ref=e397]:
                - generic [ref=e398]: "4.6"
                - generic [ref=e399]: Trustpilot
              - generic [ref=e400]: 15.000+ beoordelingen
  - contentinfo [ref=e402]:
    - generic [ref=e403]:
      - link "Capital.com" [ref=e404] [cursor=pointer]:
        - /url: /nl-nl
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
            - generic [ref=e420]: "Land / Regio:"
            - button "Netherlands" [ref=e421] [cursor=pointer]:
              - generic [ref=e423]: Netherlands
          - generic [ref=e424]: •
          - generic [ref=e425]:
            - generic [ref=e426]: "Taal:"
            - button "Dutch" [ref=e427] [cursor=pointer]:
              - generic [ref=e428]: Dutch
        - generic [ref=e429]:
          - generic [ref=e430]: "Ook kunt u contact met ons opnemen:"
          - link "+31 97010282820" [ref=e433] [cursor=pointer]:
            - /url: tel:+31 97010282820
            - strong [ref=e434]: +31 97010282820
            - strong
          - generic [ref=e435]: •
          - link "support@capital.com" [ref=e437] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e438]: support@capital.com
      - generic [ref=e439]:
        - generic [ref=e440]:
          - strong [ref=e442]: Handelen & beleggen
          - generic [ref=e443]:
            - generic [ref=e444]:
              - generic [ref=e445]: Beleggen
              - link "Beleg in aandelen" [ref=e448] [cursor=pointer]:
                - /url: /nl-nl/ways-to-trade/stocks-and-etfs
            - generic [ref=e449]:
              - generic [ref=e450]: Handelen
              - generic [ref=e451]:
                - link "Handel in CFD's" [ref=e453] [cursor=pointer]:
                  - /url: /nl-nl/ways-to-trade/cfd-trading
                - link "Handel in knock-outs" [ref=e455] [cursor=pointer]:
                  - /url: /nl-nl/ways-to-trade/knock-outs
                - link "Handelen met een demorekening" [ref=e457] [cursor=pointer]:
                  - /url: /nl-nl/trading-platforms/demo-account
                - link "Pro-account" [ref=e459] [cursor=pointer]:
                  - /url: /nl-nl/professional-clients
            - generic [ref=e460]:
              - generic [ref=e461]: Handelsplatformen
              - generic [ref=e462]:
                - link "Webplatform" [ref=e464] [cursor=pointer]:
                  - /url: /nl-nl/trading-platforms/web-platform
                - link "Mobiele app" [ref=e466] [cursor=pointer]:
                  - /url: /nl-nl/trading-platforms/mobile-apps
                - link "TradingView" [ref=e468] [cursor=pointer]:
                  - /url: /nl-nl/trading-platforms/trading-view
                - link "MT4" [ref=e470] [cursor=pointer]:
                  - /url: /nl-nl/trading-platforms/mt4
                - link "MT5" [ref=e472] [cursor=pointer]:
                  - /url: /nl-nl/trading-platforms/mt5
            - generic [ref=e473]:
              - generic [ref=e474]: Leer
              - generic [ref=e475]:
                - link "Handelsstrategieën" [ref=e477] [cursor=pointer]:
                  - /url: /nl-nl/learn/trading-strategies
                - link "Technische analyse" [ref=e479] [cursor=pointer]:
                  - /url: /nl-nl/learn/technical-analysis
                - link "Handelspsychologie" [ref=e481] [cursor=pointer]:
                  - /url: /nl-nl/learn/trading-psychology
                - link "Leer" [ref=e483] [cursor=pointer]:
                  - /url: /nl-nl/learn
                - link "Marktgidsen" [ref=e485] [cursor=pointer]:
                  - /url: /nl-nl/learn/market-guides
                - link "Financieel Woordenboek" [ref=e487] [cursor=pointer]:
                  - /url: /nl-nl/learn/glossary
                - link "Handelen in beursintroducties" [ref=e489] [cursor=pointer]:
                  - /url: /nl-nl/learn/ipo
        - generic [ref=e490]:
          - strong [ref=e492]: Markten
          - generic [ref=e493]:
            - generic [ref=e494]:
              - generic [ref=e495]: Onze markten
              - generic [ref=e496]:
                - link "Markten" [ref=e498] [cursor=pointer]:
                  - /url: /nl-nl/markets
                - link "Forex" [ref=e500] [cursor=pointer]:
                  - /url: /nl-nl/markets/forex
                - link "Aandelen" [ref=e502] [cursor=pointer]:
                  - /url: /nl-nl/markets/shares
                - link "Indexen" [ref=e504] [cursor=pointer]:
                  - /url: /nl-nl/markets/indices
                - link "Grondstoffen" [ref=e506] [cursor=pointer]:
                  - /url: /nl-nl/markets/commodities
                - link "Cryptocurrencies" [ref=e508] [cursor=pointer]:
                  - /url: /nl-nl/markets/cryptocurrencies
                - link "Obligaties" [ref=e510] [cursor=pointer]:
                  - /url: /nl-nl/markets/bonds
                - link "Rentetarieven" [ref=e512] [cursor=pointer]:
                  - /url: /nl-nl/markets/interest-rates
            - generic [ref=e513]:
              - generic [ref=e514]: Marktinformatie
              - generic [ref=e515]:
                - link "Marktanalyse" [ref=e517] [cursor=pointer]:
                  - /url: /nl-nl/analysis
                - link "Marktprijzen" [ref=e519] [cursor=pointer]:
                  - /url: /nl-nl/about-us/how-our-markets-are-priced
        - link "Prijzen" [ref=e522] [cursor=pointer]:
          - /url: /nl-nl/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e523]: Prijzen
        - generic [ref=e524]:
          - strong [ref=e526]: Informatie
          - generic [ref=e527]:
            - generic [ref=e528]:
              - generic [ref=e529]: Wie zijn wij
              - generic [ref=e530]:
                - link "Over" [ref=e532] [cursor=pointer]:
                  - /url: /nl-nl/about-us
                - link "Onze kantoren" [ref=e534] [cursor=pointer]:
                  - /url: /nl-nl/about-us/our-offices
                - link "Is Capital.com veilig?" [ref=e536] [cursor=pointer]:
                  - /url: /nl-nl/security-measures
                - link "Ons bedrijfsmodel" [ref=e538] [cursor=pointer]:
                  - /url: /nl-nl/about-us/how-capital-makes-money
            - generic [ref=e539]:
              - generic [ref=e540]: Kom bij ons werken
              - link "Carrières" [ref=e543] [cursor=pointer]:
                - /url: /nl-nl/about-us/careers
            - generic [ref=e544]:
              - generic [ref=e545]: Hulp nodig?
              - generic [ref=e546]:
                - link "Hulpcentrum" [ref=e548] [cursor=pointer]:
                  - /url: /nl-nl/help
                - link "Kwetsbaarheid van de klant" [ref=e550] [cursor=pointer]:
                  - /url: /nl-nl/help/client-vulnerability
                - link "Neem contact op" [ref=e552] [cursor=pointer]:
                  - /url: /nl-nl/contact-us
                - link "Bescherming tegen oplichting" [ref=e554] [cursor=pointer]:
                  - /url: /nl-nl/help/scam-protection
            - generic [ref=e555]:
              - generic [ref=e556]: Juridische informatie
              - generic [ref=e557]:
                - link "Juridische documenten" [ref=e559] [cursor=pointer]:
                  - /url: /nl-nl/terms-and-policies
                - link "Klachtenprocedure - Capital Com Group Ltd" [ref=e561] [cursor=pointer]:
                  - /url: /nl-nl/terms-and-policies/complaints-procedure-cceu
                - link "Klachtenprocedure - Capital Com SV Investments Limited" [ref=e563] [cursor=pointer]:
                  - /url: /nl-nl/terms-and-policies/complaints-procedure
                - 'link "Compliance en regelgeving: Handel in CFD''s" [ref=e565] [cursor=pointer]':
                  - /url: /nl-nl/terms-and-policies/compliance-and-legals
    - generic [ref=e567]:
      - paragraph [ref=e568]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFD's zijn complexe instrumenten en houden vanwege de hefboomwerking een hoog risico in op grote verliezen.
        - generic [ref=e569]:
          - generic [ref=e570]:
            - strong [ref=e571]: 73% van de particuliere beleggers verliest geld bij de handel in CFD's met deze aanbieder
            - text: .
          - text: U moet nagaan of u wel degelijk begrijpt hoe CFD's werken en of u zich het hoge risico op geldverlies kunt veroorloven. Raadpleeg onze
          - link "risicoverklaring" [ref=e572] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e573]:
        - text: "Capital Com Group Ltd:"
        - text: CFD's zijn complexe instrumenten en brengen een hoog risico met zich mee om snel geld te verliezen door hefboomwerking.
        - strong [ref=e574]: Tussen 74% en 89% van de rekeningen van particuliere beleggers verliest geld bij het handelen in CFD's
        - text: . Je zou moeten overwegen of je begrijpt hoe CFD's werken en of je het hoge risico kunt dragen om je geld te verliezen.
        - generic [ref=e575]:
          - text: Raadpleeg onze
          - link "risicoverklaring" [ref=e576] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
      - paragraph [ref=e577]:
        - text: "Waarschuwing: De waarde van aandelen en ETF's die u via een effectenrekening koopt, kan zowel dalen als stijgen. Dit betekent dat u mogelijk minder terugkrijgt dan u oorspronkelijk hebt ingelegd. Prestaties uit het verleden bieden geen garantie voor de toekomst."
        - text: Transacties in niet-leverbare over-the-counter-instrumenten, zoals knock-outopties en CFD's, zijn complexe financiële producten met een hoog risico op verlies van het volledige geïnvesteerde kapitaal. Aangezien deze producten zowel winsten als aanzienlijke verliezen kunnen opleveren, zijn ze niet geschikt voor elke belegger. U moet nagaan of u wel degelijk begrijpt hoe CFD's werken en of u zich het hoge risico op verlies kunt veroorloven.
        - text: Professionele klanten lopen het risico om meer te verliezen dan hun oorspronkelijke inleg. De informatie op deze website is van algemene aard en is niet afgestemd op uw financiële situatie, doelstellingen of behoeften. Raadpleeg onze juridische documenten en zorg ervoor dat u de risico's volledig begrijpt voordat u besluit om te handelen. Wij raden u aan om onze trainingen te volgen om een beter inzicht te krijgen in de risico's.
      - paragraph [ref=e578]:
        - strong [ref=e579]: Waarschuwing
        - text: ": capital.com is het enige officiële websitedomein van beide bovengenoemde bedrijven en kan worden geverifieerd op de officiële website van CySEC (www.cysec.gov.cy). Alle officiële webpagina’s en diensten van Capital.com, inclusief de verschillende lokale versies (bijvoorbeeld capital.com/it-it/), worden gehost op capital.com of de bijbehorende subdomeinen (webadressen die eindigen op '.capital.com', bijvoorbeeld help.capital.com). Geen van beide bedrijven is gelieerd aan, noch verantwoordelijk voor, enig ander domein of enige andere website die beweert hen te vertegenwoordigen."
      - paragraph [ref=e580]: "Capital Com SV Investments Limited is een in Cyprus gevestigde onderneming met ondernemingsnummer HE 354252. Het bedrijf is erkend en staat onder toezicht van de Cyprus Securities and Exchange Commission (licentienummer 319/17). De maatschappelijke zetel bevindt zich op: 66 Christaki Kranou, 7e etage, City Tower, 4042, Germasogeia, Limassol, Cyprus."
      - paragraph [ref=e581]: "Capital Com Group Ltd is een in Cyprus gevestigde onderneming met ondernemingsnummer ΗΕ 446198. Het bedrijf is erkend en staat onder toezicht van de Cyprus Securities and Exchange Commission (licentienummer 463/25). De maatschappelijke zetel bevindt zich op: 66 Christaki Kranou, 7e etage, City Tower, 4042, Germasogeia, Limassol, Cyprus."
      - paragraph [ref=e582]: De informatie op deze site is niet bestemd voor inwoners van de Verenigde Staten, Canada en België of enig ander land buiten de EER, en is niet bedoeld voor distributie aan of gebruik door personen in enig land of rechtsgebied waar deze distributie of dit gebruik in strijd zou zijn met de plaatselijke wet- of regelgeving.
    - generic [ref=e583]:
      - paragraph [ref=e584]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e585]:
        - link "Sitemap" [ref=e586] [cursor=pointer]:
          - /url: /nl-nl/sitemap
        - link "Cookie-instellingen" [ref=e587] [cursor=pointer]:
          - /url: ""
        - link "Regelgeving" [ref=e588] [cursor=pointer]:
          - /url: /nl-nl/terms-and-policies/regulations
        - link "Voorwaarden en beleid" [ref=e589] [cursor=pointer]:
          - /url: /nl-nl/terms-and-policies
        - link "Klachtenprocedure" [ref=e590] [cursor=pointer]:
          - /url: /nl-nl/terms-and-policies/complaints-procedures
  - button [ref=e591] [cursor=pointer]
  - alert [ref=e593]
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