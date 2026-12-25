# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | downloadAppStoreBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/id1230088754"
Received string:    "https://capitalcom.onelink.me/700515151?cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFD-urile sunt instrumente complexe și au un risc ridicat de a pierde rapid bani din cauza efectului de levier.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Între 74 și 89% din conturile investitorilor de retail pierd bani atunci când tranzacționează CFD-uri
          - text: .
        - text: Ar trebui să luați în considerare dacă înțelegeți modul în care funcționează CFDurile și dacă vă puteți permite să vă asumați riscul ridicat de a vă pierde banii. Consultați
        - link "Declarația noastră deinformare privind riscurile" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /ro-ro
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Tranzacționare și investiții" [ref=e22]:
            - button "Tranzacționare și investiții" [ref=e23]:
              - generic [ref=e24]: Tranzacționare și investiții
          - button "Pieţe" [ref=e25]:
            - button "Pieţe" [ref=e26]:
              - generic [ref=e27]: Pieţe
          - link "Prețuri" [ref=e30] [cursor=pointer]:
            - /url: /ro-ro/ways-to-trade/fees-and-charges/stocks
          - button "Despre noi" [ref=e31]:
            - button "Despre noi" [ref=e32]:
              - generic [ref=e33]: Despre noi
        - button "ro" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: ro
      - generic [ref=e38]:
        - button "Conectare" [ref=e39] [cursor=pointer]: Conectare
        - button "Deschideți un cont" [ref=e40] [cursor=pointer]: Deschideți un cont
  - generic [ref=e43]:
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e50]:
          - generic [ref=e52]:
            - heading "Pe o piață dominată de zgomot, noi construim pentru decizii mai bune" [level=1] [ref=e53]
            - generic [ref=e55]: Platformă globală de tranzacționare și investiții
            - button "Deschideți un cont" [ref=e56] [cursor=pointer]: Deschideți un cont
          - generic [ref=e57]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e59]:
            - link "Android" [ref=e60] [cursor=pointer]:
              - /url: /ro-ro/trading-platforms/mobile-apps
            - link "IOS" [ref=e61] [cursor=pointer]:
              - /url: /ro-ro/trading-platforms/mobile-apps
            - link "MT4" [ref=e62] [cursor=pointer]:
              - /url: /ro-ro/trading-platforms/mt4
            - link "MT5" [ref=e63] [cursor=pointer]:
              - /url: /ro-ro/trading-platforms/mt5
            - link "TradingView" [ref=e64] [cursor=pointer]:
              - /url: /ro-ro/trading-platforms/trading-view
            - link "Terminal web" [ref=e65] [cursor=pointer]:
              - /url: /ro-ro/trading-platforms/web-platform
        - generic [ref=e68]:
          - heading "Asistență locală. Conectare globală." [level=2] [ref=e69]:
            - generic [ref=e70]: Asistență locală.
            - text: Conectare globală.
          - paragraph [ref=e72]: Autorizat și reglementat de Comisia pentru valori mobiliare și burse din Cipru (CySEC)
      - generic [ref=e74]:
        - heading "Un cont. Fiecare produs." [level=2] [ref=e75]
        - generic [ref=e76]:
          - link "Acțiuni și ETF-uri Dreptul de proprietate asupra activului de bază" [ref=e77] [cursor=pointer]:
            - /url: /ro-ro/ways-to-trade/stocks-and-etfs
            - generic [ref=e78]:
              - heading "Acțiuni și ETF-uri" [level=2] [ref=e79]
              - generic [ref=e80]: Dreptul de proprietate asupra activului de bază
          - link "CFD-uri Poziții cu efect de levier pe mișcarea prețului, lungi sau scurte" [ref=e82] [cursor=pointer]:
            - /url: /ro-ro/ways-to-trade/cfd-trading
            - generic [ref=e83]:
              - heading "CFD-uri" [level=2] [ref=e84]
              - generic [ref=e85]: Poziții cu efect de levier pe mișcarea prețului, lungi sau scurte
          - link "Knock-out-uri Pierdere maximă definită înainte să deschideți, nu după" [ref=e87] [cursor=pointer]:
            - /url: /ro-ro/ways-to-trade/knock-outs
            - generic [ref=e88]:
              - heading "Knock-out-uri" [level=2] [ref=e89]
              - generic [ref=e90]: Pierdere maximă definită înainte să deschideți, nu după
      - generic [ref=e93]:
        - img "MarketsFeature background" [ref=e95]
        - generic [ref=e96]:
          - generic [ref=e97]:
            - heading "Accesați >6.500 piețe globale" [level=2] [ref=e98]:
              - text: Accesați >6.500
              - text: piețe globale
            - link "Explorați piețele CFD" [ref=e99] [cursor=pointer]:
              - /url: /ro-ro/markets
          - list [ref=e103]:
            - listitem [ref=e104]:
              - button "Mărfuri" [ref=e105] [cursor=pointer]:
                - heading "Mărfuri" [level=3] [ref=e108]
            - listitem [ref=e109]:
              - button "Cripto" [ref=e110] [cursor=pointer]:
                - heading "Cripto" [level=3] [ref=e113]
            - listitem [ref=e114]:
              - button "Forex" [ref=e115] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e118]
            - listitem [ref=e119]:
              - button "Acțiuni" [ref=e120] [cursor=pointer]:
                - heading "Acțiuni" [level=3] [ref=e123]
            - listitem [ref=e124]:
              - button "Obligațiuni" [ref=e125] [cursor=pointer]:
                - heading "Obligațiuni" [level=3] [ref=e128]
            - listitem [ref=e129]:
              - button "ETF" [ref=e130] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e133]
            - listitem [ref=e134]:
              - button "Indici" [ref=e135] [cursor=pointer]:
                - heading "Indici" [level=3] [ref=e138]
            - listitem [ref=e139]:
              - button "Rate ale dobânzii" [ref=e140] [cursor=pointer]:
                - heading "Rate ale dobânzii" [level=3] [ref=e143]
            - listitem [ref=e144]:
              - button "Mărfuri" [ref=e145] [cursor=pointer]:
                - heading "Mărfuri" [level=3] [ref=e148]
            - listitem [ref=e149]:
              - button "Cripto" [ref=e150] [cursor=pointer]:
                - heading "Cripto" [level=3] [ref=e153]
            - listitem [ref=e154]:
              - button "Forex" [ref=e155] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e158]
            - listitem [ref=e159]:
              - button "Acțiuni" [ref=e160] [cursor=pointer]:
                - heading "Acțiuni" [level=3] [ref=e163]
            - listitem [ref=e164]:
              - button "Obligațiuni" [ref=e165] [cursor=pointer]:
                - heading "Obligațiuni" [level=3] [ref=e168]
            - listitem [ref=e169]:
              - button "ETF" [ref=e170] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e173]
            - listitem [ref=e174]:
              - button "Indici" [ref=e175] [cursor=pointer]:
                - heading "Indici" [level=3] [ref=e178]
            - listitem [ref=e179]:
              - button "Rate ale dobânzii" [ref=e180] [cursor=pointer]:
                - heading "Rate ale dobânzii" [level=3] [ref=e183]
            - listitem [ref=e184]:
              - button "Mărfuri" [ref=e185] [cursor=pointer]:
                - heading "Mărfuri" [level=3] [ref=e188]
            - listitem [ref=e189]:
              - button "Cripto" [ref=e190] [cursor=pointer]:
                - heading "Cripto" [level=3] [ref=e193]
            - listitem [ref=e194]:
              - button "Forex" [ref=e195] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e198]
            - listitem [ref=e199]:
              - button "Acțiuni" [ref=e200] [cursor=pointer]:
                - heading "Acțiuni" [level=3] [ref=e203]
            - listitem [ref=e204]:
              - button "Obligațiuni" [ref=e205] [cursor=pointer]:
                - heading "Obligațiuni" [level=3] [ref=e208]
            - listitem [ref=e209]:
              - button "ETF" [ref=e210] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e213]
            - listitem [ref=e214]:
              - button "Indici" [ref=e215] [cursor=pointer]:
                - heading "Indici" [level=3] [ref=e218]
            - listitem [ref=e219]:
              - button "Rate ale dobânzii" [ref=e220] [cursor=pointer]:
                - heading "Rate ale dobânzii" [level=3] [ref=e223]
    - generic [ref=e224]:
      - generic [ref=e226]:
        - heading "Pe orice ecran. Un singur sistem." [level=2] [ref=e227]:
          - text: Pe orice ecran.
          - generic [ref=e228]: Un singur sistem.
        - paragraph [ref=e230]: Mai multe platforme, toate piețele, orice dispozitiv. Infrastructura ta de tranzacționare.
        - generic [ref=e232]:
          - button "Descărcați aplicația" [ref=e233] [cursor=pointer]: Descărcați aplicația
          - link "Tranzacționați pe desktop" [ref=e234] [cursor=pointer]:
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
        - heading "O structură clară a costurilor înainte de a vă angaja" [level=2] [ref=e240]
        - generic [ref=e241]:
          - list [ref=e242]:
            - listitem [ref=e243]:
              - heading "Câștigăm din ecarturi la tranzacțiile executate" [level=3] [ref=e244]
              - paragraph [ref=e246]: Transparență înainte de deschiderea poziției.
            - listitem [ref=e247]:
              - heading "Fără comisioane de depunere și retragere" [level=3] [ref=e248]
              - paragraph [ref=e250]: Plăți de încredere. Transferuri bancare, carduri, portofele digitale. Se aplică alte taxe.
            - listitem [ref=e251]:
              - heading "Fără comision pentru acțiuni și ETF-uri" [level=3] [ref=e252]
              - paragraph [ref=e254]: Se pot aplica taxe de conversie valutară și alte comisioane.
          - generic [ref=e256]:
            - paragraph [ref=e257]: Structura noastră completă a tarifelor este disponibilă pe pagina noastră
            - paragraph [ref=e258]:
              - link "Taxe și comisioane." [ref=e259] [cursor=pointer]:
                - /url: /ro-ro/ways-to-trade/fees-and-charges/stocks
    - generic [ref=e260]:
      - generic [ref=e262]:
        - img "risk graph 1" [ref=e264]
        - img "risk graph 2" [ref=e266]
      - generic [ref=e267]:
        - generic [ref=e269]:
          - heading "Majoritatea traderilor pierd bani" [level=2] [ref=e271]
          - heading "Piețele joacă un rol" [level=2] [ref=e273]
          - heading "Deciziile fac diferența" [level=2] [ref=e275]
        - generic [ref=e276]:
          - generic [ref=e278]:
            - heading "Le configurați în perioada de calm." [level=2] [ref=e279]
            - heading "Sunt active sub presiune." [level=2] [ref=e280]
          - generic [ref=e281]:
            - generic [ref=e282]:
              - heading "Configurați oprirea pierderii înainte de tranzacție" [level=3] [ref=e283]
              - img "trading" [ref=e285]
            - generic [ref=e286]:
              - heading "Selectați efectul de levier" [level=3] [ref=e287]
              - img "cfd" [ref=e289]
              - img "leverage" [ref=e291]
            - generic [ref=e292]:
              - heading "Confirmați ordinul" [level=3] [ref=e293]
              - img "bottomSheet" [ref=e295]
    - generic [ref=e296]:
      - generic [ref=e297]:
        - heading "Disciplina e vizibilă. La fel și încrederea." [level=2] [ref=e299]:
          - text: Disciplina e vizibilă.
          - text: La fel și încrederea.
        - generic [ref=e300]:
          - img "Award" [ref=e303]
          - generic [ref=e304]:
            - img "Secondary phone" [ref=e307]
            - img "Main phone" [ref=e310]
      - list [ref=e316]:
        - listitem [ref=e317]:
          - link "4.7 App Store 1.000+ de recenzii" [ref=e318] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e319]:
              - generic [ref=e320]:
                - generic [ref=e321]: "4.7"
                - generic [ref=e322]: App Store
              - generic [ref=e323]: 1.000+ de recenzii
        - listitem [ref=e324]:
          - link "4.6 Google Play 79.000+ de recenzii" [ref=e325] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e326]:
              - generic [ref=e327]:
                - generic [ref=e328]: "4.6"
                - generic [ref=e329]: Google Play
              - generic [ref=e330]: 79.000+ de recenzii
        - listitem [ref=e331]:
          - link "4.5 TradingView 29.000+ de recenzii" [ref=e332] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e333]:
              - generic [ref=e334]:
                - generic [ref=e335]: "4.5"
                - generic [ref=e336]: TradingView
              - generic [ref=e337]: 29.000+ de recenzii
        - listitem [ref=e338]:
          - link "4.6 Trustpilot 15.000+ de recenzii" [ref=e339] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e340]:
              - generic [ref=e341]:
                - generic [ref=e342]: "4.6"
                - generic [ref=e343]: Trustpilot
              - generic [ref=e344]: 15.000+ de recenzii
        - listitem [ref=e345]:
          - link "4.7 App Store 1.000+ de recenzii" [ref=e346] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e347]:
              - generic [ref=e348]:
                - generic [ref=e349]: "4.7"
                - generic [ref=e350]: App Store
              - generic [ref=e351]: 1.000+ de recenzii
        - listitem [ref=e352]:
          - link "4.6 Google Play 79.000+ de recenzii" [ref=e353] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e354]:
              - generic [ref=e355]:
                - generic [ref=e356]: "4.6"
                - generic [ref=e357]: Google Play
              - generic [ref=e358]: 79.000+ de recenzii
        - listitem [ref=e359]:
          - link "4.5 TradingView 29.000+ de recenzii" [ref=e360] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e361]:
              - generic [ref=e362]:
                - generic [ref=e363]: "4.5"
                - generic [ref=e364]: TradingView
              - generic [ref=e365]: 29.000+ de recenzii
        - listitem [ref=e366]:
          - link "4.6 Trustpilot 15.000+ de recenzii" [ref=e367] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e368]:
              - generic [ref=e369]:
                - generic [ref=e370]: "4.6"
                - generic [ref=e371]: Trustpilot
              - generic [ref=e372]: 15.000+ de recenzii
        - listitem [ref=e373]:
          - link "4.7 App Store 1.000+ de recenzii" [ref=e374] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e375]:
              - generic [ref=e376]:
                - generic [ref=e377]: "4.7"
                - generic [ref=e378]: App Store
              - generic [ref=e379]: 1.000+ de recenzii
        - listitem [ref=e380]:
          - link "4.6 Google Play 79.000+ de recenzii" [ref=e381] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e382]:
              - generic [ref=e383]:
                - generic [ref=e384]: "4.6"
                - generic [ref=e385]: Google Play
              - generic [ref=e386]: 79.000+ de recenzii
        - listitem [ref=e387]:
          - link "4.5 TradingView 29.000+ de recenzii" [ref=e388] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e389]:
              - generic [ref=e390]:
                - generic [ref=e391]: "4.5"
                - generic [ref=e392]: TradingView
              - generic [ref=e393]: 29.000+ de recenzii
        - listitem [ref=e394]:
          - link "4.6 Trustpilot 15.000+ de recenzii" [ref=e395] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e396]:
              - generic [ref=e397]:
                - generic [ref=e398]: "4.6"
                - generic [ref=e399]: Trustpilot
              - generic [ref=e400]: 15.000+ de recenzii
  - contentinfo [ref=e402]:
    - generic [ref=e403]:
      - link "Capital.com" [ref=e404] [cursor=pointer]:
        - /url: /ro-ro
        - img [ref=e405]
      - generic [ref=e409]:
        - link "App Store" [active] [ref=e410] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e411] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e412] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=d19669c1-c579-4f8b-902a-ea7d7f998f31&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e413]:
      - generic [ref=e414]:
        - generic [ref=e415]:
          - generic [ref=e416]:
            - generic [ref=e417]: "Țară / Regiune:"
            - button "Romania" [ref=e418] [cursor=pointer]:
              - generic [ref=e420]: Romania
          - generic [ref=e421]: •
          - generic [ref=e422]:
            - generic [ref=e423]: "Limbă:"
            - button "Romanian" [ref=e424] [cursor=pointer]:
              - generic [ref=e425]: Romanian
        - generic [ref=e426]:
          - generic [ref=e427]: "De asemenea, ne puteți contacta:"
          - link "+357 25123646" [ref=e430] [cursor=pointer]:
            - /url: tel:+357 25123646
            - strong [ref=e431]: +357 25123646
            - strong
          - generic [ref=e432]: •
          - link "support@capital.com" [ref=e434] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e435]: support@capital.com
      - generic [ref=e436]:
        - generic [ref=e437]:
          - strong [ref=e439]: Tranzacționare și investiții
          - generic [ref=e440]:
            - generic [ref=e441]:
              - generic [ref=e442]: Investiții
              - link "Investiți în acțiuni" [ref=e445] [cursor=pointer]:
                - /url: /ro-ro/ways-to-trade/stocks-and-etfs
            - generic [ref=e446]:
              - generic [ref=e447]: Tranzacționare
              - generic [ref=e448]:
                - link "Tranzacționați CFD-uri" [ref=e450] [cursor=pointer]:
                  - /url: /ro-ro/ways-to-trade/cfd-trading
                - link "Tranzacționați knock-out-uri" [ref=e452] [cursor=pointer]:
                  - /url: /ro-ro/ways-to-trade/knock-outs
                - link "Tranzacționare demo" [ref=e454] [cursor=pointer]:
                  - /url: /ro-ro/trading-platforms/demo-account
                - link "Cont Pro" [ref=e456] [cursor=pointer]:
                  - /url: /ro-ro/professional-clients
            - generic [ref=e457]:
              - generic [ref=e458]: Platforme de tranzacționare
              - generic [ref=e459]:
                - link "Platformă web" [ref=e461] [cursor=pointer]:
                  - /url: /ro-ro/trading-platforms/web-platform
                - link "Aplicație mobilă" [ref=e463] [cursor=pointer]:
                  - /url: /ro-ro/trading-platforms/mobile-apps
                - link "TradingView" [ref=e465] [cursor=pointer]:
                  - /url: /ro-ro/trading-platforms/trading-view
                - link "MT4" [ref=e467] [cursor=pointer]:
                  - /url: /ro-ro/trading-platforms/mt4
                - link "MT5" [ref=e469] [cursor=pointer]:
                  - /url: /ro-ro/trading-platforms/mt5
            - generic [ref=e470]:
              - generic [ref=e471]: Învățați
              - generic [ref=e472]:
                - link "Învățați" [ref=e474] [cursor=pointer]:
                  - /url: /ro-ro/learn
                - link "Ghiduri ale piețelor" [ref=e476] [cursor=pointer]:
                  - /url: /ro-ro/learn/market-guides
                - link "Dicționar financiar" [ref=e478] [cursor=pointer]:
                  - /url: /ro-ro/learn/glossary
        - generic [ref=e479]:
          - strong [ref=e481]: Pieţe
          - generic [ref=e482]:
            - generic [ref=e483]:
              - generic [ref=e484]: Informaţii de piaţă
              - generic [ref=e485]:
                - link "Analiza pieței" [ref=e487] [cursor=pointer]:
                  - /url: /ro-ro/analysis
                - link "Prețurile piețelor" [ref=e489] [cursor=pointer]:
                  - /url: /ro-ro/about-us/how-our-markets-are-priced
            - generic [ref=e490]:
              - generic [ref=e491]: Piețele noastre
              - generic [ref=e492]:
                - link "Pieţe" [ref=e494] [cursor=pointer]:
                  - /url: /ro-ro/markets
                - link "Forex" [ref=e496] [cursor=pointer]:
                  - /url: /ro-ro/markets/forex
                - link "Acțiuni" [ref=e498] [cursor=pointer]:
                  - /url: /ro-ro/markets/shares
                - link "Indici" [ref=e500] [cursor=pointer]:
                  - /url: /ro-ro/markets/indices
                - link "Mărfuri" [ref=e502] [cursor=pointer]:
                  - /url: /ro-ro/markets/commodities
                - link "Criptomonede" [ref=e504] [cursor=pointer]:
                  - /url: /ro-ro/markets/cryptocurrencies
                - link "Obligațiuni" [ref=e506] [cursor=pointer]:
                  - /url: /ro-ro/markets/bonds
                - link "Rate ale dobânzii" [ref=e508] [cursor=pointer]:
                  - /url: /ro-ro/markets/interest-rates
        - link "Prețuri" [ref=e511] [cursor=pointer]:
          - /url: /ro-ro/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e512]: Prețuri
        - generic [ref=e513]:
          - strong [ref=e515]: Despre noi
          - generic [ref=e516]:
            - generic [ref=e517]:
              - generic [ref=e518]: Cine suntem
              - generic [ref=e519]:
                - link "Despre" [ref=e521] [cursor=pointer]:
                  - /url: /ro-ro/about-us
                - link "Birourile noastre" [ref=e523] [cursor=pointer]:
                  - /url: /ro-ro/about-us/our-offices
                - link "Capital.com este sigur?" [ref=e525] [cursor=pointer]:
                  - /url: /ro-ro/security-measures
                - link "Modelul nostru de afaceri" [ref=e527] [cursor=pointer]:
                  - /url: /ro-ro/about-us/how-capital-makes-money
            - generic [ref=e528]:
              - generic [ref=e529]: Colaborați cu noi
              - link "Cariere" [ref=e532] [cursor=pointer]:
                - /url: /ro-ro/about-us/careers
            - generic [ref=e533]:
              - generic [ref=e534]: Primiți ajutor
              - generic [ref=e535]:
                - link "Centru de ajutor" [ref=e537] [cursor=pointer]:
                  - /url: /ro-ro/help
                - link "Vulnerabilitatea clientului" [ref=e539] [cursor=pointer]:
                  - /url: /ro-ro/help/client-vulnerability
                - link "Contactați-ne" [ref=e541] [cursor=pointer]:
                  - /url: /ro-ro/contact-us
                - link "Protecție împotriva escrocheriilor" [ref=e543] [cursor=pointer]:
                  - /url: /ro-ro/help/scam-protection
            - generic [ref=e544]:
              - generic [ref=e545]: Documente oficiale
              - generic [ref=e546]:
                - link "Documentație legală" [ref=e548] [cursor=pointer]:
                  - /url: /ro-ro/terms-and-policies
                - link "Procedura privind plângerile - Capital Com Group Ltd" [ref=e550] [cursor=pointer]:
                  - /url: /ro-ro/terms-and-policies/complaints-procedure-cceu
                - link "Procedura privind reclamațiile - Capital Com SV Investments Limited" [ref=e552] [cursor=pointer]:
                  - /url: /ro-ro/terms-and-policies/complaints-procedure
                - 'link "Conformitate și aspecte legale: tranzacționarea CFD-urilor" [ref=e554] [cursor=pointer]':
                  - /url: /ro-ro/terms-and-policies/compliance-and-legals
    - generic [ref=e556]:
      - paragraph [ref=e557]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFD-urile sunt instrumente complexe și au un risc ridicat de a pierde rapid bani din cauza efectului de levier.
        - generic [ref=e558]:
          - generic [ref=e559]:
            - strong [ref=e560]: 73% din conturile investitorilor de retail pierd bani atunci când tranzacționează CFD-uri cu acest furnizor
            - text: .
          - text: Ar trebui să luați în considerare dacă înțelegeți modul în care funcționează CFDurile și dacă vă puteți permite să vă asumați riscul ridicat de a vă pierde banii. Consultați
          - link "Declarația noastră deinformare privind riscurile" [ref=e561] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e562]:
        - text: "Capital Com Group Ltd:"
        - text: CFD-urile sunt instrumente complexe și prezintă un risc ridicat de a pierde rapid bani din cauza efectului de levier.
        - strong [ref=e563]: Între 74 și 89% din conturile investitorilor de retail pierd bani atunci când tranzacționează CFD-uri
        - text: . Ar trebui să vă gândiți dacă înțelegeți cum funcționează CFD-urile și dacă vă puteți permite să vă asumați riscul ridicat de a vă pierde banii.
        - generic [ref=e564]:
          - text: Consultați
          - link "Declarația noastră deinformare privind riscurile" [ref=e565] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
      - paragraph [ref=e566]:
        - text: "Avertisment privind riscurile: Valoarea acțiunilor și a ETF-urilor cumpărate prin intermediul unui cont de tranzacționare cu acțiuni poate crește sau scădea, ceea ce înseamnă că s-ar putea să recuperați mai puțin decât ați investit inițial. Performanțele anterioare nu garantează rezultatele viitoare."
        - text: Tranzacțiile cu instrumente extrabursiere nelivrabile, precum opțiunile knock-out și CFD-urile, sunt produse financiare complexe care prezintă un risc ridicat de pierdere a întregului capital investit. Astfel de produse nu sunt potrivite pentru toți investitorii, deoarece pot genera atât câștiguri, cât și pierderi semnificative. Înainte de a vă angaja în acest tip de tranzacționare, ar trebui să analizați cu atenție dacă înțelegeți modul în care funcționează aceste instrumente și dacă vă puteți permite să vă asumați riscul ridicat de a vă pierde banii.
        - text: Pentru clienții profesioniști, există riscul de a pierde mai mult decât depozitul inițial. Informațiile de pe acest site web sunt de natură generală și nu iau în considerare situația financiară, obiectivele sau nevoile dumneavoastră. Consultați documentele noastre legale și asigurați-vă că înțelegeți pe deplin riscurile înainte de a lua orice decizie de tranzacționare. Vă încurajăm să utilizați serviciile de instruire ale companiei noastre pentru a înțelege mai bine riscurile înainte de a vă angaja în operațiuni de tranzacționare.
      - paragraph [ref=e567]:
        - strong [ref=e568]: Atenție
        - text: ": capital.com este singurul domeniu oficial de internet al ambelor companii de mai sus, așa cum poate fi verificat pe site-ul oficial CySEC (www.cysec.gov.cy). Toate paginile oficiale de internet Capital.com și serviciile, inclusiv versiunile în limba locală (de exemplu, capital.com/ro-ro/), sunt găzduite pe capital.com sau subdomeniile sale (adrese de internet care se termină în \".capital.com\", de exemplu, help.capital.com). Niciuna dintre companii nu este asociată cu, sau responsabilă pentru, niciun alt domeniu sau pagină de internet care pretinde că o reprezintă."
      - paragraph [ref=e569]: "Capital Com SV Investments Limited este o societate constituită în Republica Cipru cu numărul de înregistrare HE 354252 și este autorizată și reglementată de Comisia pentru valori mobiliare și burse din Cipru (numărul de licență 319/17). Sediul social: 66 Christaki Kranou, etajul 7, City Tower, 4042, Germasogeia, Limassol, Cipru."
      - paragraph [ref=e570]: "Capital Com Group Ltd este o societate constituită în Republica Cipru cu numărul de înregistrare ΗΕ 446198 și este autorizată și reglementată de Comisia pentru valori mobiliare și burse din Cipru (numărul de licență 463/25). Sediul social: 66 Christaki Kranou, etajul 7, City Tower, 4042, Germasogeia, Limassol, Cipru."
      - paragraph [ref=e571]: Informațiile de pe acest site nu se adresează rezidenților din Statele Unite, Canada și Belgia sau oricărei alte țări din afara SEE și nu sunt destinate distribuirii către sau utilizării de către orice persoană din orice țară sau jurisdicție în care o astfel de distribuire sau utilizare ar fi contrară legislației sau reglementărilor locale.
    - generic [ref=e572]:
      - paragraph [ref=e573]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e574]:
        - link "Harta site-ului" [ref=e575] [cursor=pointer]:
          - /url: /ro-ro/sitemap
        - link "Setări module cookie" [ref=e576] [cursor=pointer]:
          - /url: ""
        - link "Reglementări" [ref=e577] [cursor=pointer]:
          - /url: /ro-ro/terms-and-policies/regulations
        - link "Condiții și politici" [ref=e578] [cursor=pointer]:
          - /url: /ro-ro/terms-and-policies
        - link "Procedura privind reclamațiile" [ref=e579] [cursor=pointer]:
          - /url: /ro-ro/terms-and-policies/complaints-procedures
  - button [ref=e580] [cursor=pointer]
  - alert [ref=e582]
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