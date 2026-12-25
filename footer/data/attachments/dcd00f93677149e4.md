# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | exploreAppGalleryBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/com.capital.trading.huawei-huawei"
Received string:    "https://capitalcom.onelink.me/dooT/?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: I CFD sono strumenti complessi e presentano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Il 74-89 % dei conti degli investitori al dettaglio subisce perdite monetarie in seguito a negoziazione in CFD
          - text: .
        - text: Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - link "Informativa sui rischi." [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /it-it
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Trading e investimenti" [ref=e22]:
            - button "Trading e investimenti" [ref=e23]:
              - generic [ref=e24]: Trading e investimenti
          - button "Mercati" [ref=e25]:
            - button "Mercati" [ref=e26]:
              - generic [ref=e27]: Mercati
          - link "Costi" [ref=e30] [cursor=pointer]:
            - /url: /it-it/ways-to-trade/fees-and-charges/stocks
          - button "Chi siamo" [ref=e31]:
            - button "Chi siamo" [ref=e32]:
              - generic [ref=e33]: Chi siamo
        - button "it" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: it
      - generic [ref=e38]:
        - button "Accedi" [ref=e39] [cursor=pointer]: Accedi
        - button "Apri un conto" [ref=e40] [cursor=pointer]: Apri un conto
  - generic [ref=e43]:
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e50]:
          - generic [ref=e52]:
            - heading "In un mercato dominato dal rumore, il nostro obiettivo è farti prendere decisioni informate" [level=1] [ref=e53]
            - generic [ref=e55]: Piattaforma globale di trading e investimenti
            - button "Apri un conto" [ref=e56] [cursor=pointer]: Apri un conto
          - generic [ref=e57]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e59]:
            - link "Android" [ref=e60] [cursor=pointer]:
              - /url: /it-it/trading-platforms/mobile-apps
            - link "IOS" [ref=e61] [cursor=pointer]:
              - /url: /it-it/trading-platforms/mobile-apps
            - link "MT4" [ref=e62] [cursor=pointer]:
              - /url: /it-it/trading-platforms/mt4
            - link "MT5" [ref=e63] [cursor=pointer]:
              - /url: /it-it/trading-platforms/mt5
            - link "TradingView" [ref=e64] [cursor=pointer]:
              - /url: /it-it/trading-platforms/trading-view
            - link "Web Terminal" [ref=e65] [cursor=pointer]:
              - /url: /it-it/trading-platforms/web-platform
        - generic [ref=e68]:
          - heading "Assistenza locale. Operatività globale." [level=2] [ref=e69]:
            - generic [ref=e70]: Assistenza locale.
            - text: Operatività globale.
          - paragraph [ref=e72]: Autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (CySEC)
      - generic [ref=e74]:
        - heading "Un unico conto. Ogni prodotto." [level=2] [ref=e75]
        - generic [ref=e76]:
          - link "Azioni ed ETF Acquisisci la proprietà dell'asset sottostante" [ref=e77] [cursor=pointer]:
            - /url: /it-it/ways-to-trade/stocks-and-etfs
            - generic [ref=e78]:
              - heading "Azioni ed ETF" [level=2] [ref=e79]
              - generic [ref=e80]: Acquisisci la proprietà dell'asset sottostante
          - link "CFD Esposizione a leva sull'andamento dei prezzi, long o short" [ref=e82] [cursor=pointer]:
            - /url: /it-it/ways-to-trade/cfd-trading
            - generic [ref=e83]:
              - heading "CFD" [level=2] [ref=e84]
              - generic [ref=e85]: Esposizione a leva sull'andamento dei prezzi, long o short
          - link "Knock out Stabilisci la perdita massima prima ancora di aprire la posizione" [ref=e87] [cursor=pointer]:
            - /url: /it-it/ways-to-trade/knock-outs
            - generic [ref=e88]:
              - heading "Knock out" [level=2] [ref=e89]
              - generic [ref=e90]: Stabilisci la perdita massima prima ancora di aprire la posizione
      - generic [ref=e93]:
        - img "MarketsFeature background" [ref=e95]
        - generic [ref=e96]:
          - generic [ref=e97]:
            - heading "Oltre 6.500+ strumenti. mercati globali" [level=2] [ref=e98]:
              - text: Oltre 6.500+ strumenti.
              - text: mercati globali
            - link "Esplora i mercati dei CFD" [ref=e99] [cursor=pointer]:
              - /url: /it-it/markets
          - list [ref=e103]:
            - listitem [ref=e104]:
              - button "Materie prime" [ref=e105] [cursor=pointer]:
                - heading "Materie prime" [level=3] [ref=e108]
            - listitem [ref=e109]:
              - button "Criptovalute" [ref=e110] [cursor=pointer]:
                - heading "Criptovalute" [level=3] [ref=e113]
            - listitem [ref=e114]:
              - button "Forex" [ref=e115] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e118]
            - listitem [ref=e119]:
              - button "Azioni" [ref=e120] [cursor=pointer]:
                - heading "Azioni" [level=3] [ref=e123]
            - listitem [ref=e124]:
              - button "ETF" [ref=e125] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e128]
            - listitem [ref=e129]:
              - button "Indici" [ref=e130] [cursor=pointer]:
                - heading "Indici" [level=3] [ref=e133]
            - listitem [ref=e134]:
              - button "Tassi d'interesse" [ref=e135] [cursor=pointer]:
                - heading "Tassi d'interesse" [level=3] [ref=e138]
            - listitem [ref=e139]:
              - button "Materie prime" [ref=e140] [cursor=pointer]:
                - heading "Materie prime" [level=3] [ref=e143]
            - listitem [ref=e144]:
              - button "Criptovalute" [ref=e145] [cursor=pointer]:
                - heading "Criptovalute" [level=3] [ref=e148]
            - listitem [ref=e149]:
              - button "Forex" [ref=e150] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e153]
            - listitem [ref=e154]:
              - button "Azioni" [ref=e155] [cursor=pointer]:
                - heading "Azioni" [level=3] [ref=e158]
            - listitem [ref=e159]:
              - button "ETF" [ref=e160] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e163]
            - listitem [ref=e164]:
              - button "Indici" [ref=e165] [cursor=pointer]:
                - heading "Indici" [level=3] [ref=e168]
            - listitem [ref=e169]:
              - button "Tassi d'interesse" [ref=e170] [cursor=pointer]:
                - heading "Tassi d'interesse" [level=3] [ref=e173]
            - listitem [ref=e174]:
              - button "Materie prime" [ref=e175] [cursor=pointer]:
                - heading "Materie prime" [level=3] [ref=e178]
            - listitem [ref=e179]:
              - button "Criptovalute" [ref=e180] [cursor=pointer]:
                - heading "Criptovalute" [level=3] [ref=e183]
            - listitem [ref=e184]:
              - button "Forex" [ref=e185] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e188]
            - listitem [ref=e189]:
              - button "Azioni" [ref=e190] [cursor=pointer]:
                - heading "Azioni" [level=3] [ref=e193]
            - listitem [ref=e194]:
              - button "ETF" [ref=e195] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e198]
            - listitem [ref=e199]:
              - button "Indici" [ref=e200] [cursor=pointer]:
                - heading "Indici" [level=3] [ref=e203]
            - listitem [ref=e204]:
              - button "Tassi d'interesse" [ref=e205] [cursor=pointer]:
                - heading "Tassi d'interesse" [level=3] [ref=e208]
    - generic [ref=e209]:
      - generic [ref=e211]:
        - heading "Tanti dispositivi. Un'unica infrastruttura." [level=2] [ref=e212]:
          - text: Tanti dispositivi.
          - generic [ref=e213]: Un'unica infrastruttura.
        - paragraph [ref=e215]: Più piattaforme, tutti i mercati, qualsiasi dispositivo. La tua infrastruttura di trading.
        - generic [ref=e217]:
          - button "Scarica l'app" [ref=e218] [cursor=pointer]: Scarica l'app
          - link "Fai trading da desktop" [ref=e219] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e220]:
      - img "PricingScreen background" [ref=e222]
      - generic [ref=e224]:
        - heading "Struttura dei costi chiara prima di ogni operazione" [level=2] [ref=e225]
        - generic [ref=e226]:
          - list [ref=e227]:
            - listitem [ref=e228]:
              - heading "I nostri ricavi provengono dallo spread sulle operazioni eseguite" [level=3] [ref=e229]
              - paragraph [ref=e231]: Totale trasparenza prima di aprire la posizione.
            - listitem [ref=e232]:
              - heading "Zero commissioni di deposito e prelievo" [level=3] [ref=e233]
              - paragraph [ref=e235]: Pagamenti sicuri. Bonifici bancari, carte, wallet digitali. Si applicano altre commissioni.
            - listitem [ref=e236]:
              - heading "Nessuna commissione su azioni ed ETF" [level=3] [ref=e237]
              - paragraph [ref=e239]: Potrebbero essere applicate commissioni di conversione valutaria e altri costi.
          - generic [ref=e241]:
            - paragraph [ref=e242]: La nostra struttura tariffaria completa è disponibile nella nostra
            - paragraph [ref=e243]:
              - link "pagina Commissioni e tariffe." [ref=e244] [cursor=pointer]:
                - /url: /it-it/ways-to-trade/fees-and-charges/stocks
    - generic [ref=e245]:
      - generic [ref=e247]:
        - img "risk graph 1" [ref=e249]
        - img "risk graph 2" [ref=e251]
      - generic [ref=e252]:
        - generic [ref=e254]:
          - heading "La maggior parte dei trader perde denaro" [level=2] [ref=e256]
          - heading "I mercati fanno la loro parte." [level=2] [ref=e258]
          - heading "La differenza la fanno le tue decisioni" [level=2] [ref=e260]
        - generic [ref=e261]:
          - generic [ref=e263]:
            - heading "Decidi a mente fredda." [level=2] [ref=e264]
            - heading "Mantieni sempre il massimo controllo, anche sotto pressione." [level=2] [ref=e265]
          - generic [ref=e266]:
            - generic [ref=e267]:
              - heading "Imposta lo stop loss prima di entrare" [level=3] [ref=e268]
              - img "trading" [ref=e270]
            - generic [ref=e271]:
              - heading "Scegli la leva" [level=3] [ref=e272]
              - img "cfd" [ref=e274]
              - img "leverage" [ref=e276]
            - generic [ref=e277]:
              - heading "Conferma l'ordine" [level=3] [ref=e278]
              - img "bottomSheet" [ref=e280]
    - generic [ref=e281]:
      - generic [ref=e282]:
        - heading "La disciplina si vede. E anche la fiducia." [level=2] [ref=e284]:
          - text: La disciplina si vede.
          - text: E anche la fiducia.
        - generic [ref=e285]:
          - img "Award" [ref=e288]
          - generic [ref=e289]:
            - img "Secondary phone" [ref=e292]
            - img "Main phone" [ref=e295]
      - list [ref=e301]:
        - listitem [ref=e302]:
          - link "4.7 App Store 1.000+ recensioni" [ref=e303] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e304]:
              - generic [ref=e305]:
                - generic [ref=e306]: "4.7"
                - generic [ref=e307]: App Store
              - generic [ref=e308]: 1.000+ recensioni
        - listitem [ref=e309]:
          - link "4.6 Google Play 79.000+ recensioni" [ref=e310] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e311]:
              - generic [ref=e312]:
                - generic [ref=e313]: "4.6"
                - generic [ref=e314]: Google Play
              - generic [ref=e315]: 79.000+ recensioni
        - listitem [ref=e316]:
          - link "4.5 TradingView 29.000+ recensioni" [ref=e317] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e318]:
              - generic [ref=e319]:
                - generic [ref=e320]: "4.5"
                - generic [ref=e321]: TradingView
              - generic [ref=e322]: 29.000+ recensioni
        - listitem [ref=e323]:
          - link "4.6 Trustpilot 15.000+ recensioni" [ref=e324] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e325]:
              - generic [ref=e326]:
                - generic [ref=e327]: "4.6"
                - generic [ref=e328]: Trustpilot
              - generic [ref=e329]: 15.000+ recensioni
        - listitem [ref=e330]:
          - link "4.7 App Store 1.000+ recensioni" [ref=e331] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e332]:
              - generic [ref=e333]:
                - generic [ref=e334]: "4.7"
                - generic [ref=e335]: App Store
              - generic [ref=e336]: 1.000+ recensioni
        - listitem [ref=e337]:
          - link "4.6 Google Play 79.000+ recensioni" [ref=e338] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e339]:
              - generic [ref=e340]:
                - generic [ref=e341]: "4.6"
                - generic [ref=e342]: Google Play
              - generic [ref=e343]: 79.000+ recensioni
        - listitem [ref=e344]:
          - link "4.5 TradingView 29.000+ recensioni" [ref=e345] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e346]:
              - generic [ref=e347]:
                - generic [ref=e348]: "4.5"
                - generic [ref=e349]: TradingView
              - generic [ref=e350]: 29.000+ recensioni
        - listitem [ref=e351]:
          - link "4.6 Trustpilot 15.000+ recensioni" [ref=e352] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e353]:
              - generic [ref=e354]:
                - generic [ref=e355]: "4.6"
                - generic [ref=e356]: Trustpilot
              - generic [ref=e357]: 15.000+ recensioni
        - listitem [ref=e358]:
          - link "4.7 App Store 1.000+ recensioni" [ref=e359] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e360]:
              - generic [ref=e361]:
                - generic [ref=e362]: "4.7"
                - generic [ref=e363]: App Store
              - generic [ref=e364]: 1.000+ recensioni
        - listitem [ref=e365]:
          - link "4.6 Google Play 79.000+ recensioni" [ref=e366] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e367]:
              - generic [ref=e368]:
                - generic [ref=e369]: "4.6"
                - generic [ref=e370]: Google Play
              - generic [ref=e371]: 79.000+ recensioni
        - listitem [ref=e372]:
          - link "4.5 TradingView 29.000+ recensioni" [ref=e373] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e374]:
              - generic [ref=e375]:
                - generic [ref=e376]: "4.5"
                - generic [ref=e377]: TradingView
              - generic [ref=e378]: 29.000+ recensioni
        - listitem [ref=e379]:
          - link "4.6 Trustpilot 15.000+ recensioni" [ref=e380] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e381]:
              - generic [ref=e382]:
                - generic [ref=e383]: "4.6"
                - generic [ref=e384]: Trustpilot
              - generic [ref=e385]: 15.000+ recensioni
  - contentinfo [ref=e387]:
    - generic [ref=e388]:
      - link "Capital.com" [ref=e389] [cursor=pointer]:
        - /url: /it-it
        - img [ref=e390]
      - generic [ref=e394]:
        - link [ref=e395] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcomitalia
        - link [ref=e396] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e397] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom_it/
        - link [ref=e398] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitalcom_Italia/videos
      - generic [ref=e399]:
        - link "App Store" [ref=e400] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e401] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [active] [ref=e402] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e403]:
      - generic [ref=e404]:
        - generic [ref=e405]:
          - generic [ref=e406]:
            - generic [ref=e407]: "Paese / Regione:"
            - button "Italy" [ref=e408] [cursor=pointer]:
              - generic [ref=e410]: Italy
          - generic [ref=e411]: •
          - generic [ref=e412]:
            - generic [ref=e413]: "Lingua:"
            - button "Italian" [ref=e414] [cursor=pointer]:
              - generic [ref=e415]: Italian
        - generic [ref=e416]:
          - generic [ref=e417]: "Contattaci allo:"
          - link "+39 0287362646" [ref=e420] [cursor=pointer]:
            - /url: tel:+39 0287362646
            - strong [ref=e421]: +39 0287362646
            - strong
          - generic [ref=e422]: •
          - link "support@capital.com" [ref=e424] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e425]: support@capital.com
      - generic [ref=e426]:
        - generic [ref=e427]:
          - strong [ref=e429]: Trading e investimenti
          - generic [ref=e430]:
            - generic [ref=e431]:
              - generic [ref=e432]: Investimento
              - link "Investi in azioni" [ref=e435] [cursor=pointer]:
                - /url: /it-it/ways-to-trade/stocks-and-etfs
            - generic [ref=e436]:
              - generic [ref=e437]: Trading
              - generic [ref=e438]:
                - link "Fai trading di CFD" [ref=e440] [cursor=pointer]:
                  - /url: /it-it/ways-to-trade/cfd-trading
                - link "Trading sulle knock out" [ref=e442] [cursor=pointer]:
                  - /url: /it-it/ways-to-trade/knock-outs
                - link "Account demo" [ref=e444] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/demo-account
                - link "Account Pro" [ref=e446] [cursor=pointer]:
                  - /url: /it-it/professional-clients
            - generic [ref=e447]:
              - generic [ref=e448]: Piattaforme di trading
              - generic [ref=e449]:
                - link "Piattaforma web" [ref=e451] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/web-platform
                - link "App per dispositivi mobili" [ref=e453] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mobile-apps
                - link "TradingView" [ref=e455] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/trading-view
                - link "MT4" [ref=e457] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mt4
                - link "MT5" [ref=e459] [cursor=pointer]:
                  - /url: /it-it/trading-platforms/mt5
            - generic [ref=e460]:
              - generic [ref=e461]: Impara
              - generic [ref=e462]:
                - link "Strategie di Trading" [ref=e464] [cursor=pointer]:
                  - /url: /it-it/learn/trading-strategies
                - link "Analisi tecnica" [ref=e466] [cursor=pointer]:
                  - /url: /it-it/learn/technical-analysis
                - link "Psicologia del trading" [ref=e468] [cursor=pointer]:
                  - /url: /it-it/learn/trading-psychology
                - link "Impara" [ref=e470] [cursor=pointer]:
                  - /url: /it-it/learn
                - link "Webinars" [ref=e472] [cursor=pointer]:
                  - /url: /it-it/learn/webinars
                - link "Eventi Formativi" [ref=e474] [cursor=pointer]:
                  - /url: /it-it/exclusive-events-italy
                - link "Guide ai mercati" [ref=e476] [cursor=pointer]:
                  - /url: /it-it/learn/market-guides
                - link "Glossario finanziario" [ref=e478] [cursor=pointer]:
                  - /url: /it-it/learn/glossary
                - link "Trading sulle IPO" [ref=e480] [cursor=pointer]:
                  - /url: /it-it/learn/ipo
        - generic [ref=e481]:
          - strong [ref=e483]: Mercati
          - generic [ref=e484]:
            - generic [ref=e485]:
              - generic [ref=e486]: I nostri mercati
              - generic [ref=e487]:
                - link "Mercati" [ref=e489] [cursor=pointer]:
                  - /url: /it-it/markets
                - link "Forex" [ref=e491] [cursor=pointer]:
                  - /url: /it-it/markets/forex
                - link "Azioni" [ref=e493] [cursor=pointer]:
                  - /url: /it-it/markets/shares
                - link "Indici" [ref=e495] [cursor=pointer]:
                  - /url: /it-it/markets/indices
                - link "Materie prime" [ref=e497] [cursor=pointer]:
                  - /url: /it-it/markets/commodities
                - link "Criptovalute" [ref=e499] [cursor=pointer]:
                  - /url: /it-it/markets/cryptocurrencies
                - link "Obbligazioni" [ref=e501] [cursor=pointer]:
                  - /url: /it-it/markets/bonds
                - link "Tassi di interesse" [ref=e503] [cursor=pointer]:
                  - /url: /it-it/markets/interest-rates
            - generic [ref=e504]:
              - generic [ref=e505]: Informazioni mercato
              - generic [ref=e506]:
                - link "Analisi e Newsroom" [ref=e508] [cursor=pointer]:
                  - /url: /it-it/analysis
                - link "Prezzi di mercato" [ref=e510] [cursor=pointer]:
                  - /url: /it-it/about-us/how-our-markets-are-priced
        - link "Costi" [ref=e513] [cursor=pointer]:
          - /url: /it-it/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e514]: Costi
        - generic [ref=e515]:
          - strong [ref=e517]: Chi siamo
          - generic [ref=e518]:
            - generic [ref=e519]:
              - generic [ref=e520]: Chi siamo
              - generic [ref=e521]:
                - link "Informazioni" [ref=e523] [cursor=pointer]:
                  - /url: /it-it/about-us
                - link "I nostri uffici" [ref=e525] [cursor=pointer]:
                  - /url: /it-it/about-us/our-offices
                - link "Capital.com è sicuro?" [ref=e527] [cursor=pointer]:
                  - /url: /it-it/security-measures
                - link "Il nostro modello di business" [ref=e529] [cursor=pointer]:
                  - /url: /it-it/about-us/how-capital-makes-money
            - generic [ref=e530]:
              - generic [ref=e531]: Lavora con noi
              - link "Carriere" [ref=e534] [cursor=pointer]:
                - /url: /it-it/about-us/careers
            - generic [ref=e535]:
              - generic [ref=e536]: Richiedi assistenza
              - generic [ref=e537]:
                - link "Centro assistenza" [ref=e539] [cursor=pointer]:
                  - /url: /it-it/help
                - link "Vulnerabilità del cliente" [ref=e541] [cursor=pointer]:
                  - /url: /it-it/help/client-vulnerability
                - link "Contattaci" [ref=e543] [cursor=pointer]:
                  - /url: /it-it/contact-us
                - link "Protezione dalle truffe" [ref=e545] [cursor=pointer]:
                  - /url: /it-it/help/scam-protection
            - generic [ref=e546]:
              - generic [ref=e547]: Documenti legali
              - generic [ref=e548]:
                - link "Documenti legali" [ref=e550] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies
                - link "Procedura di gestione dei reclami - Capital Com Group Ltd" [ref=e552] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies/complaints-procedure-cceu
                - link "Procedura per i reclami - Capital Com SV Investments Limited" [ref=e554] [cursor=pointer]:
                  - /url: /it-it/terms-and-policies/complaints-procedure
                - 'link "Compliance e aspetti normativi: trading di CFD" [ref=e556] [cursor=pointer]':
                  - /url: /it-it/terms-and-policies/compliance-and-legals
    - generic [ref=e558]:
      - paragraph [ref=e559]:
        - text: "Capital Com SV Investments Limited:"
        - text: I CFD sono strumenti complessi e comportano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria. Il
        - strong [ref=e562]: 73 %
        - text: dei conti degli investitori al dettaglio perde denaro nelle negoziazioni in CFD con questo fornitore
        - generic [ref=e563]: .
        - text: Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - generic [ref=e564]:
          - link "Informativa sui rischi" [ref=e565] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
          - text: .
      - paragraph [ref=e566]:
        - text: "Capital Com Group Ltd:"
        - text: I CFD sono strumenti complessi e presentano un rischio significativo di perdere denaro rapidamente a causa della leva finanziaria. Il
        - strong [ref=e567]: 74-89 %
        - text: dei conti degli investitori al dettaglio subisce perdite monetarie in seguito a negoziazione in CFD. Valuti se comprende il funzionamento dei CFD e se può permettersi di correre l’elevato rischio di perdere il suo denaro.
        - generic [ref=e568]:
          - link "Informativa sui rischi" [ref=e569] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy-cceu
          - text: .
      - paragraph [ref=e570]:
        - text: "Avvertenza sui rischi: Il valore delle azioni e degli ETF acquistati mediante un account di negoziazione azionaria può aumentare o diminuire, motivo per cui è insito il rischio di guadagnare meno di quanto investito inizialmente. Le performance passate non costituiscono un indicatore affidabile dell'andamento futuro."
        - text: Gli strumenti over-the-counter non-deliverable, come le opzioni knock-out e i CFD, sono prodotti finanziari complessi associati a un rischio elevato di perdita dell’intero capitale investito. Tali prodotti non sono indicati per tutti gli investitori, in quanto possono tradursi sia in profitti che in perdite ingenti. Prima di iniziare a praticare questa tipologia di trading, occorre valutare attentamente se si comprendono le modalità operative di tali strumenti e se ci si può permettere di correre l'elevato rischio di perdere il proprio denaro.
        - text: Per i clienti professionali, è insito il rischio di perdere più di quanto depositato inizialmente. Le informazioni riportate in questo sito hanno carattere generale e non tengono conto della situazione finanziaria, degli obiettivi o delle esigenze individuali. Si raccomanda di consultare attentamente i documenti legali e di assicurarsi di aver compreso appieno i rischi insiti prima di prendere qualsivoglia decisione di trading. Si consiglia di far uso dei servizi didattici messi a disposizione dalla società, così da acquisire consapevolezza dei rischi prima di iniziare a effettuare operazioni di trading.
      - paragraph [ref=e571]:
        - strong [ref=e572]: Avviso
        - text: ": capital.com è l'unico dominio web ufficiale di entrambe le società sopra indicate, come è possibile verificare sul sito ufficiale della CySEC (www.cysec.gov.cy). Tutte le pagine web e i servizi ufficiali di Capital.com, comprese le versioni nelle lingue locali (ad esempio, capital.com/it-it/), sono ospitati su capital.com o sui suoi sottodomini (indirizzi web che terminano con \".capital.com\", ad esempio, help.capital.com). Nessuna delle due società è collegata ad alcun altro dominio o sito web che affermi di rappresentarla e non ne è responsabile."
      - paragraph [ref=e573]: "Capital Com SV Investments Limited è una società costituita nella Repubblica di Cipro, con numero di registrazione HE 354252, autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (numero di licenza: 319/17). Sede legale: 66 Christaki Kranou, 7° piano, City Tower, 4042, Germasogeia, Limassol, Cipro."
      - paragraph [ref=e574]: "Capital Com Group Ltd è una società costituita nella Repubblica di Cipro, con numero di registrazione ΗΕ 446198, autorizzata e regolamentata dalla Cyprus Securities and Exchange Commission (numero di licenza: 463/25). Sede legale: 66 Christaki Kranou, 7° piano, City Tower, 4042, Germasogeia, Limassol, Cipro."
      - paragraph [ref=e575]: Le informazioni riportate su questo sito non sono rivolte ai residenti di Stati Uniti, Canada e Belgio, o di qualsivoglia altro Paese al di fuori del SEE, e non sono concepite per la distribuzione o l’utilizzo da parte di soggetti di Paesi o giurisdizioni in cui tale distribuzione o utilizzo contravvengono alle normative o alle disposizioni localmente vigenti.
    - generic [ref=e576]:
      - paragraph [ref=e577]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e578]:
        - link "Mappa del sito" [ref=e579] [cursor=pointer]:
          - /url: /it-it/sitemap
        - link "Impostazioni dei cookie" [ref=e580] [cursor=pointer]:
          - /url: ""
        - link "Regolamentazioni" [ref=e581] [cursor=pointer]:
          - /url: /it-it/terms-and-policies/regulations
        - link "Termini e condizioni" [ref=e582] [cursor=pointer]:
          - /url: /it-it/terms-and-policies
        - link "Procedura per i reclami" [ref=e583] [cursor=pointer]:
          - /url: /it-it/terms-and-policies/complaints-procedures
  - button [ref=e584] [cursor=pointer]
  - alert [ref=e586]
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