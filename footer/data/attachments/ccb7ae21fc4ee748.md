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
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: Les CFD sont des instruments complexes et présentent un risque élevé de perte rapide en raison de l\'effet de levier.
      - generic [ref=e8]:
        - strong [ref=e9]: 80.96 % des comptes d’investisseurs particuliers perdent de l’argent en tradant des CFD avec ce fournisseur.
        - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /fr-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Trading" [ref=e20]:
            - button "Trading" [ref=e21]:
              - generic [ref=e22]: Trading
          - button "Marchés" [ref=e23]:
            - button "Marchés" [ref=e24]:
              - generic [ref=e25]: Marchés
          - link "Tarification" [ref=e28] [cursor=pointer]:
            - /url: /fr-int/ways-to-trade/fees-and-charges
          - button "À propos de nous" [ref=e29]:
            - button "À propos de nous" [ref=e30]:
              - generic [ref=e31]: À propos de nous
        - button "fr" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: fr
      - generic [ref=e36]:
        - button "Se connecter" [ref=e37] [cursor=pointer]: Se connecter
        - button "Ouvrir un compte" [ref=e38] [cursor=pointer]: Ouvrir un compte
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "Dans un marché saturé de bruit, nous construisons pour de meilleures décisions." [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: Mondial
              - text: Plateforme de trading de CFD
              - text: 6 500+ instruments
            - button "Ouvrir un compte" [ref=e54] [cursor=pointer]: Ouvrir un compte
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /fr-int/trading-platforms/mobile-apps
            - link "IOS" [ref=e59] [cursor=pointer]:
              - /url: /fr-int/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /fr-int/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /fr-int/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /fr-int/trading-platforms/trading-view
            - link "Interface Web" [ref=e63] [cursor=pointer]:
              - /url: /fr-int/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "Pris en charge localement. Connecté mondialement." [level=2] [ref=e67]:
            - generic [ref=e68]: Pris en charge localement.
            - text: Connecté mondialement.
          - paragraph [ref=e70]: Autorisé et réglementé par la Securities Commission des Bahamas (SCB)
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "6 500+ instruments. Un environnement de décision" [level=2] [ref=e77]:
              - text: 6 500+ instruments.
              - text: Un environnement de décision
            - link "Explorez les marchés de CFD" [ref=e78] [cursor=pointer]:
              - /url: /fr-int/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "Matières premières" [ref=e84] [cursor=pointer]:
                - heading "Matières premières" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "Crypto" [ref=e89] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "Forex" [ref=e94] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "Actions" [ref=e99] [cursor=pointer]:
                - heading "Actions" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "Obligations" [ref=e104] [cursor=pointer]:
                - heading "Obligations" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "Indices" [ref=e114] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "Taux d’intérêt" [ref=e119] [cursor=pointer]:
                - heading "Taux d’intérêt" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "Matières premières" [ref=e124] [cursor=pointer]:
                - heading "Matières premières" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "Crypto" [ref=e129] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "Forex" [ref=e134] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "Actions" [ref=e139] [cursor=pointer]:
                - heading "Actions" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "Obligations" [ref=e144] [cursor=pointer]:
                - heading "Obligations" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "Indices" [ref=e154] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "Taux d’intérêt" [ref=e159] [cursor=pointer]:
                - heading "Taux d’intérêt" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "Matières premières" [ref=e164] [cursor=pointer]:
                - heading "Matières premières" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "Crypto" [ref=e169] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "Forex" [ref=e174] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "Actions" [ref=e179] [cursor=pointer]:
                - heading "Actions" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "Obligations" [ref=e184] [cursor=pointer]:
                - heading "Obligations" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "Indices" [ref=e194] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "Taux d’intérêt" [ref=e199] [cursor=pointer]:
                - heading "Taux d’intérêt" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "Chaque écran. Un système unique." [level=2] [ref=e206]:
          - text: Chaque écran.
          - generic [ref=e207]: Un système unique.
        - paragraph [ref=e209]: Multiples plateformes, tous les marchés, n'importe quel appareil. Votre infrastructure de trading.
        - generic [ref=e211]:
          - button "Télécharger l'appli." [ref=e212] [cursor=pointer]: Télécharger l'appli.
          - link "Trader sur desktop" [ref=e213] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e214]:
      - img "PricingScreen background" [ref=e216]
      - generic [ref=e218]:
        - heading "Des coûts transparents avant toute prise de décision" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "Notre rémunération provient des spreads sur les transactions exécutées" [level=3] [ref=e223]
              - paragraph [ref=e225]: Transparence totale avant toute prise de position.
            - listitem [ref=e226]:
              - heading "Sans frais de dépôt ni de retrait" [level=3] [ref=e227]
              - paragraph [ref=e229]: Paiements de confiance. Virements bancaires, cartes, portefeuilles électroniques.
          - generic [ref=e231]:
            - paragraph [ref=e232]: Notre structure tarifaire complète est disponible sur notre
            - paragraph [ref=e233]:
              - link "page Frais et tarifs." [ref=e234] [cursor=pointer]:
                - /url: /fr-int/ways-to-trade/fees-and-charges
    - generic [ref=e235]:
      - generic [ref=e237]:
        - img "risk graph 1" [ref=e239]
        - img "risk graph 2" [ref=e241]
      - generic [ref=e242]:
        - generic [ref=e244]:
          - heading "La plupart des traders perdent de l'argent" [level=2] [ref=e246]
          - heading "Les marchés jouent un rôle" [level=2] [ref=e248]
          - heading "Ce sont les décisions qui font la différence" [level=2] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e253]:
            - heading "Définies dans le calme." [level=2] [ref=e254]
            - heading "Actives sous pression." [level=2] [ref=e255]
          - generic [ref=e256]:
            - generic [ref=e257]:
              - heading "Placez votre stop-loss avant le trade" [level=3] [ref=e258]
              - img "trading" [ref=e260]
            - generic [ref=e261]:
              - heading "Sélectionnez l'effet de levier" [level=3] [ref=e262]
              - img "cfd" [ref=e264]
              - img "leverage" [ref=e266]
            - generic [ref=e267]:
              - heading "Confirmez l'ordre" [level=3] [ref=e268]
              - img "bottomSheet" [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - heading "La rigueur se voit. La confiance aussi." [level=2] [ref=e274]:
          - text: La rigueur se voit.
          - text: La confiance aussi.
        - generic [ref=e275]:
          - img "Award" [ref=e278]
          - generic [ref=e279]:
            - img "Secondary phone" [ref=e282]
            - img "Main phone" [ref=e285]
      - list [ref=e291]:
        - listitem [ref=e292]:
          - link "4.7 App Store 1 000+ avis" [ref=e293] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e294]:
              - generic [ref=e295]:
                - generic [ref=e296]: "4.7"
                - generic [ref=e297]: App Store
              - generic [ref=e298]: 1 000+ avis
        - listitem [ref=e299]:
          - link "4.6 Google Play 79 000+ avis" [ref=e300] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e301]:
              - generic [ref=e302]:
                - generic [ref=e303]: "4.6"
                - generic [ref=e304]: Google Play
              - generic [ref=e305]: 79 000+ avis
        - listitem [ref=e306]:
          - link "4.5 TradingView 29 000+ avis" [ref=e307] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e310]: "4.5"
                - generic [ref=e311]: TradingView
              - generic [ref=e312]: 29 000+ avis
        - listitem [ref=e313]:
          - link "4.6 Trustpilot 15 000+ avis" [ref=e314] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e315]:
              - generic [ref=e316]:
                - generic [ref=e317]: "4.6"
                - generic [ref=e318]: Trustpilot
              - generic [ref=e319]: 15 000+ avis
        - listitem [ref=e320]:
          - link "4.7 App Store 1 000+ avis" [ref=e321] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: "4.7"
                - generic [ref=e325]: App Store
              - generic [ref=e326]: 1 000+ avis
        - listitem [ref=e327]:
          - link "4.6 Google Play 79 000+ avis" [ref=e328] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]: "4.6"
                - generic [ref=e332]: Google Play
              - generic [ref=e333]: 79 000+ avis
        - listitem [ref=e334]:
          - link "4.5 TradingView 29 000+ avis" [ref=e335] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e336]:
              - generic [ref=e337]:
                - generic [ref=e338]: "4.5"
                - generic [ref=e339]: TradingView
              - generic [ref=e340]: 29 000+ avis
        - listitem [ref=e341]:
          - link "4.6 Trustpilot 15 000+ avis" [ref=e342] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: "4.6"
                - generic [ref=e346]: Trustpilot
              - generic [ref=e347]: 15 000+ avis
        - listitem [ref=e348]:
          - link "4.7 App Store 1 000+ avis" [ref=e349] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]: "4.7"
                - generic [ref=e353]: App Store
              - generic [ref=e354]: 1 000+ avis
        - listitem [ref=e355]:
          - link "4.6 Google Play 79 000+ avis" [ref=e356] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "4.6"
                - generic [ref=e360]: Google Play
              - generic [ref=e361]: 79 000+ avis
        - listitem [ref=e362]:
          - link "4.5 TradingView 29 000+ avis" [ref=e363] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e364]:
              - generic [ref=e365]:
                - generic [ref=e366]: "4.5"
                - generic [ref=e367]: TradingView
              - generic [ref=e368]: 29 000+ avis
        - listitem [ref=e369]:
          - link "4.6 Trustpilot 15 000+ avis" [ref=e370] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e371]:
              - generic [ref=e372]:
                - generic [ref=e373]: "4.6"
                - generic [ref=e374]: Trustpilot
              - generic [ref=e375]: 15 000+ avis
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - link "Capital.com" [ref=e379] [cursor=pointer]:
        - /url: /fr-int
        - img [ref=e380]
      - generic [ref=e384]:
        - link [ref=e385] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e389] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e390] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e391]:
        - link "App Store" [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=d8bd9735-eccb-4036-8a99-4f962384636c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e395]:
      - generic [ref=e396]:
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]: "Pays / Région:"
            - button "Côte d'Ivoire" [ref=e400] [cursor=pointer]:
              - generic [ref=e402]: Côte d'Ivoire
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "Langue:"
            - button "French" [ref=e406] [cursor=pointer]:
              - generic [ref=e407]: French
        - generic [ref=e408]:
          - generic [ref=e409]: "Vous pouvez également nous contacter :"
          - link "+442080899989" [ref=e412] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e413]: "+442080899989"
            - strong
          - generic [ref=e414]: •
          - link "support@capital.com" [ref=e416] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e417]: support@capital.com
      - generic [ref=e418]:
        - generic [ref=e419]:
          - strong [ref=e421]: Trading
          - generic [ref=e422]:
            - generic [ref=e423]:
              - generic [ref=e424]: Trading
              - generic [ref=e425]:
                - generic [ref=e426]:
                  - link "Trader des CFD" [ref=e427] [cursor=pointer]:
                    - /url: /fr-int/ways-to-trade/cfd-trading
                  - link "Calculateur CFD" [ref=e430] [cursor=pointer]:
                    - /url: /fr-int/ways-to-trade/cfd-trading/cfd-calculator
                - link "Obtenir un compte démo" [ref=e432] [cursor=pointer]:
                  - /url: /fr-int/trading-platforms/demo-account
                - link "Obtenir un compte pro" [ref=e434] [cursor=pointer]:
                  - /url: /fr-int/professional
                - link "Remises" [ref=e436] [cursor=pointer]:
                  - /url: /fr-int/ways-to-trade/rebates
            - generic [ref=e437]:
              - generic [ref=e438]: Plateformes
              - generic [ref=e439]:
                - link "Plateforme web" [ref=e441] [cursor=pointer]:
                  - /url: /fr-int/trading-platforms/web-platform
                - link "Application mobile" [ref=e443] [cursor=pointer]:
                  - /url: /fr-int/trading-platforms/mobile-apps
            - generic [ref=e444]:
              - generic [ref=e445]: Intégrations
              - generic [ref=e446]:
                - link "TradingView" [ref=e448] [cursor=pointer]:
                  - /url: /fr-int/trading-platforms/trading-view
                - link "MT4" [ref=e450] [cursor=pointer]:
                  - /url: /fr-int/trading-platforms/mt4
                - link "Intégration de l'IA" [ref=e452] [cursor=pointer]:
                  - /url: /fr-int/trading-platforms/ai-integration
            - generic [ref=e453]:
              - generic [ref=e454]: Apprendre
              - generic [ref=e455]:
                - link "Stratégies de trading" [ref=e457] [cursor=pointer]:
                  - /url: /fr-int/learn/trading-strategies
                - link "Analyse technique" [ref=e459] [cursor=pointer]:
                  - /url: /fr-int/learn/technical-analysis
                - link "La psychologie du trading" [ref=e461] [cursor=pointer]:
                  - /url: /fr-int/learn/trading-psychology
                - link "Apprendre" [ref=e463] [cursor=pointer]:
                  - /url: /fr-int/learn
                - link "Guides des marchés" [ref=e465] [cursor=pointer]:
                  - /url: /fr-int/learn/market-guides
                - link "Trading d’IPO" [ref=e467] [cursor=pointer]:
                  - /url: /fr-int/learn/ipo
        - generic [ref=e468]:
          - strong [ref=e470]: Marchés
          - generic [ref=e471]:
            - generic [ref=e472]:
              - generic [ref=e473]: Nos marchés
              - generic [ref=e474]:
                - link "Les marchés" [ref=e476] [cursor=pointer]:
                  - /url: /fr-int/markets
                - link "Actions" [ref=e478] [cursor=pointer]:
                  - /url: /fr-int/markets/shares
                - link "Forex" [ref=e480] [cursor=pointer]:
                  - /url: /fr-int/markets/forex
                - link "Indices" [ref=e482] [cursor=pointer]:
                  - /url: /fr-int/markets/indices
                - link "Matières premières" [ref=e484] [cursor=pointer]:
                  - /url: /fr-int/markets/commodities
                - link "Cryptomonnaies" [ref=e486] [cursor=pointer]:
                  - /url: /fr-int/markets/cryptocurrencies
                - link "Obligations" [ref=e488] [cursor=pointer]:
                  - /url: /fr-int/markets/bonds
                - link "Taux d’intérêt" [ref=e490] [cursor=pointer]:
                  - /url: /fr-int/markets/interest-rates
            - generic [ref=e491]:
              - generic [ref=e492]: Infos marchés
              - link "Analyse du marché" [ref=e495] [cursor=pointer]:
                - /url: /fr-int/analysis
        - link "Tarification" [ref=e498] [cursor=pointer]:
          - /url: /fr-int/ways-to-trade/fees-and-charges
          - strong [ref=e499]: Tarification
        - generic [ref=e500]:
          - strong [ref=e502]: À propos de nous
          - generic [ref=e503]:
            - generic [ref=e504]:
              - generic [ref=e505]: Qui nous sommes
              - generic [ref=e506]:
                - link "À propos" [ref=e508] [cursor=pointer]:
                  - /url: /fr-int/about-us
                - link "Nos bureaux" [ref=e510] [cursor=pointer]:
                  - /url: /fr-int/about-us/our-offices
                - link "Capital.com est-il sûr ?" [ref=e512] [cursor=pointer]:
                  - /url: /fr-int/security-measures
                - link "Notre modèle économique" [ref=e514] [cursor=pointer]:
                  - /url: /fr-int/about-us/how-capital-makes-money
            - generic [ref=e515]:
              - generic [ref=e516]: Travailler avec nous
              - generic [ref=e517]:
                - link "Programmes de partenariat" [ref=e519] [cursor=pointer]:
                  - /url: /fr-int/partnerships
                - link "Parrainez un ami" [ref=e521] [cursor=pointer]:
                  - /url: /fr-int/refer-a-friend
            - generic [ref=e522]:
              - generic [ref=e523]: Aide
              - generic [ref=e524]:
                - link "Centre d’aide" [ref=e526] [cursor=pointer]:
                  - /url: /fr-int/help
                - link "Vulnérabilité du client" [ref=e528] [cursor=pointer]:
                  - /url: /fr-int/help/client-vulnerability
                - link "Nous contacter" [ref=e530] [cursor=pointer]:
                  - /url: /fr-int/contact-us
            - generic [ref=e531]:
              - generic [ref=e532]: Mentions légales
              - generic [ref=e533]:
                - link "Conditions et politiques" [ref=e535] [cursor=pointer]:
                  - /url: /fr-int/terms-and-policies
                - link "Réclamations" [ref=e537] [cursor=pointer]:
                  - /url: /fr-int/help/complaints
    - generic [ref=e539]:
      - paragraph [ref=e540]:
        - text: Les CFD sont des instruments complexes et présentent un risque élevé de perte rapide en raison de l\'effet de levier.
        - generic [ref=e541]:
          - strong [ref=e542]: 80.96 % des comptes d’investisseurs particuliers perdent de l’argent en tradant des CFD avec ce fournisseur.
          - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
      - paragraph
      - paragraph [ref=e543]: "Capital Com Online Investments Ltd est une société à responsabilité limitée portant le numéro d\\'enregistrement 209236B. Capital Com Online Investments Ltd est une société enregistrée dans le Commonwealth des Bahamas et autorisée par la Commission des valeurs mobilières des Bahamas sous le numéro de licence SIA-F245. Le bureau enregistré de la société se situe au #3 Bayside Executive Park, Blake Road et West Bay Street, P. O. Box CB 13012, Nassau, Bahamas."
    - generic [ref=e544]:
      - paragraph [ref=e545]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e546]:
        - link "Plan du site" [ref=e547] [cursor=pointer]:
          - /url: /fr-int/sitemap
        - link "Paramètres des cookies" [ref=e548] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /fr-int
        - link "Conditions Générales et Politiques" [ref=e549] [cursor=pointer]:
          - /url: /fr-int/terms-and-policies
        - link "Procédure de réclamations (SCB)" [ref=e550] [cursor=pointer]:
          - /url: /fr-int/help/complaints
  - button [ref=e551] [cursor=pointer]
  - alert [ref=e553]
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