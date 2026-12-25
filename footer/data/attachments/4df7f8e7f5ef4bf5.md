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
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte d'argent rapide en raison de l'effet de levier.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Entre 74 et 89 % des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD
          - text: .
        - text: Vous devriez considérer si vous comprenez comment les CFD fonctionnent et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent. Veuillez vous référer à notre
        - link "Déclaration de Divulgation des Risques" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /fr-fr
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Trading et investissement" [ref=e22]:
            - button "Trading et investissement" [ref=e23]:
              - generic [ref=e24]: Trading et investissement
          - button "Marchés" [ref=e25]:
            - button "Marchés" [ref=e26]:
              - generic [ref=e27]: Marchés
          - link "Tarification" [ref=e30] [cursor=pointer]:
            - /url: /fr-fr/ways-to-trade/fees-and-charges/stocks
          - button "Infos" [ref=e31]:
            - button "Infos" [ref=e32]:
              - generic [ref=e33]: Infos
        - button "fr" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: fr
      - generic [ref=e38]:
        - button "Se connecter" [ref=e39] [cursor=pointer]: Se connecter
        - button "Ouvrir un compte" [ref=e40] [cursor=pointer]: Ouvrir un compte
  - generic [ref=e43]:
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e50]:
          - generic [ref=e52]:
            - heading "Dans un marché saturé de bruit, nous construisons pour de meilleures décisions." [level=1] [ref=e53]
            - generic [ref=e55]:
              - text: Mondial
              - text: Plateforme de trading de CFD
              - text: 6 500+ instruments
            - button "Ouvrir un compte" [ref=e56] [cursor=pointer]: Ouvrir un compte
          - generic [ref=e57]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e59]:
            - link "Android" [ref=e60] [cursor=pointer]:
              - /url: /fr-fr/trading-platforms/mobile-apps
            - link "IOS" [ref=e61] [cursor=pointer]:
              - /url: /fr-fr/trading-platforms/mobile-apps
            - link "MT4" [ref=e62] [cursor=pointer]:
              - /url: /fr-fr/trading-platforms/mt4
            - link "MT5" [ref=e63] [cursor=pointer]:
              - /url: /fr-fr/trading-platforms/mt5
            - link "TradingView" [ref=e64] [cursor=pointer]:
              - /url: /fr-fr/trading-platforms/trading-view
            - link "Interface Web" [ref=e65] [cursor=pointer]:
              - /url: /fr-fr/trading-platforms/web-platform
        - generic [ref=e68]:
          - heading "Pris en charge localement. Connecté mondialement." [level=2] [ref=e69]:
            - generic [ref=e70]: Pris en charge localement.
            - text: Connecté mondialement.
          - paragraph [ref=e72]: Agréé et régulé par la Commission des valeurs mobilières de Chypre (CySEC)
      - generic [ref=e74]:
        - img "MarketsFeature background" [ref=e76]
        - generic [ref=e77]:
          - generic [ref=e78]:
            - heading "6 500+ instruments. Un environnement de décision" [level=2] [ref=e79]:
              - text: 6 500+ instruments.
              - text: Un environnement de décision
            - link "Explorez les marchés de CFD" [ref=e80] [cursor=pointer]:
              - /url: /fr-fr/markets
          - list [ref=e84]:
            - listitem [ref=e85]:
              - button "Matières premières" [ref=e86] [cursor=pointer]:
                - heading "Matières premières" [level=3] [ref=e89]
            - listitem [ref=e90]:
              - button "Crypto" [ref=e91] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e94]
            - listitem [ref=e95]:
              - button "Forex" [ref=e96] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e99]
            - listitem [ref=e100]:
              - button "Actions" [ref=e101] [cursor=pointer]:
                - heading "Actions" [level=3] [ref=e104]
            - listitem [ref=e105]:
              - button "Obligations" [ref=e106] [cursor=pointer]:
                - heading "Obligations" [level=3] [ref=e109]
            - listitem [ref=e110]:
              - button "ETF" [ref=e111] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e114]
            - listitem [ref=e115]:
              - button "Indices" [ref=e116] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e119]
            - listitem [ref=e120]:
              - button "Taux d’intérêt" [ref=e121] [cursor=pointer]:
                - heading "Taux d’intérêt" [level=3] [ref=e124]
            - listitem [ref=e125]:
              - button "Matières premières" [ref=e126] [cursor=pointer]:
                - heading "Matières premières" [level=3] [ref=e129]
            - listitem [ref=e130]:
              - button "Crypto" [ref=e131] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e134]
            - listitem [ref=e135]:
              - button "Forex" [ref=e136] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e139]
            - listitem [ref=e140]:
              - button "Actions" [ref=e141] [cursor=pointer]:
                - heading "Actions" [level=3] [ref=e144]
            - listitem [ref=e145]:
              - button "Obligations" [ref=e146] [cursor=pointer]:
                - heading "Obligations" [level=3] [ref=e149]
            - listitem [ref=e150]:
              - button "ETF" [ref=e151] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e154]
            - listitem [ref=e155]:
              - button "Indices" [ref=e156] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e159]
            - listitem [ref=e160]:
              - button "Taux d’intérêt" [ref=e161] [cursor=pointer]:
                - heading "Taux d’intérêt" [level=3] [ref=e164]
            - listitem [ref=e165]:
              - button "Matières premières" [ref=e166] [cursor=pointer]:
                - heading "Matières premières" [level=3] [ref=e169]
            - listitem [ref=e170]:
              - button "Crypto" [ref=e171] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e174]
            - listitem [ref=e175]:
              - button "Forex" [ref=e176] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e179]
            - listitem [ref=e180]:
              - button "Actions" [ref=e181] [cursor=pointer]:
                - heading "Actions" [level=3] [ref=e184]
            - listitem [ref=e185]:
              - button "Obligations" [ref=e186] [cursor=pointer]:
                - heading "Obligations" [level=3] [ref=e189]
            - listitem [ref=e190]:
              - button "ETF" [ref=e191] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e194]
            - listitem [ref=e195]:
              - button "Indices" [ref=e196] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e199]
            - listitem [ref=e200]:
              - button "Taux d’intérêt" [ref=e201] [cursor=pointer]:
                - heading "Taux d’intérêt" [level=3] [ref=e204]
    - generic [ref=e205]:
      - generic [ref=e207]:
        - heading "Chaque écran. Un système unique." [level=2] [ref=e208]:
          - text: Chaque écran.
          - generic [ref=e209]: Un système unique.
        - paragraph [ref=e211]: Multiples plateformes, tous les marchés, n'importe quel appareil. Votre infrastructure de trading.
        - generic [ref=e213]:
          - button "Télécharger l'appli." [ref=e214] [cursor=pointer]: Télécharger l'appli.
          - link "Trader sur desktop" [ref=e215] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e216]:
      - img "PricingScreen background" [ref=e218]
      - generic [ref=e220]:
        - heading "Des coûts transparents avant toute prise de décision" [level=2] [ref=e221]
        - generic [ref=e222]:
          - list [ref=e223]:
            - listitem [ref=e224]:
              - heading "Notre rémunération provient des spreads sur les transactions exécutées" [level=3] [ref=e225]
              - paragraph [ref=e227]: Transparence totale avant toute prise de position.
            - listitem [ref=e228]:
              - heading "Sans frais de dépôt ni de retrait" [level=3] [ref=e229]
              - paragraph [ref=e231]: Paiements de confiance. Virements bancaires, cartes, portefeuilles électroniques.
          - generic [ref=e233]:
            - paragraph [ref=e234]: Notre structure tarifaire complète est disponible sur notre
            - paragraph [ref=e235]:
              - link "page Frais et tarifs." [ref=e236] [cursor=pointer]:
                - /url: /fr-fr/ways-to-trade/fees-and-charges/stocks
    - generic [ref=e237]:
      - generic [ref=e239]:
        - img "risk graph 1" [ref=e241]
        - img "risk graph 2" [ref=e243]
      - generic [ref=e244]:
        - generic [ref=e246]:
          - heading "La plupart des traders perdent de l'argent" [level=2] [ref=e248]
          - heading "Les marchés jouent un rôle" [level=2] [ref=e250]
          - heading "Ce sont les décisions qui font la différence" [level=2] [ref=e252]
        - generic [ref=e253]:
          - generic [ref=e255]:
            - heading "Définies dans le calme." [level=2] [ref=e256]
            - heading "Actives sous pression." [level=2] [ref=e257]
          - generic [ref=e258]:
            - generic [ref=e259]:
              - heading "Placez votre stop-loss avant le trade" [level=3] [ref=e260]
              - img "trading" [ref=e262]
            - generic [ref=e263]:
              - heading "Sélectionnez l'effet de levier" [level=3] [ref=e264]
              - img "cfd" [ref=e266]
              - img "leverage" [ref=e268]
            - generic [ref=e269]:
              - heading "Confirmez l'ordre" [level=3] [ref=e270]
              - img "bottomSheet" [ref=e272]
    - generic [ref=e273]:
      - generic [ref=e274]:
        - heading "La rigueur se voit. La confiance aussi." [level=2] [ref=e276]:
          - text: La rigueur se voit.
          - text: La confiance aussi.
        - generic [ref=e277]:
          - img "Award" [ref=e280]
          - generic [ref=e281]:
            - img "Secondary phone" [ref=e284]
            - img "Main phone" [ref=e287]
      - list [ref=e293]:
        - listitem [ref=e294]:
          - link "4.7 App Store 1 000+ avis" [ref=e295] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e296]:
              - generic [ref=e297]:
                - generic [ref=e298]: "4.7"
                - generic [ref=e299]: App Store
              - generic [ref=e300]: 1 000+ avis
        - listitem [ref=e301]:
          - link "4.6 Google Play 79 000+ avis" [ref=e302] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e303]:
              - generic [ref=e304]:
                - generic [ref=e305]: "4.6"
                - generic [ref=e306]: Google Play
              - generic [ref=e307]: 79 000+ avis
        - listitem [ref=e308]:
          - link "4.5 TradingView 29 000+ avis" [ref=e309] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e310]:
              - generic [ref=e311]:
                - generic [ref=e312]: "4.5"
                - generic [ref=e313]: TradingView
              - generic [ref=e314]: 29 000+ avis
        - listitem [ref=e315]:
          - link "4.6 Trustpilot 15 000+ avis" [ref=e316] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e317]:
              - generic [ref=e318]:
                - generic [ref=e319]: "4.6"
                - generic [ref=e320]: Trustpilot
              - generic [ref=e321]: 15 000+ avis
        - listitem [ref=e322]:
          - link "4.7 App Store 1 000+ avis" [ref=e323] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e324]:
              - generic [ref=e325]:
                - generic [ref=e326]: "4.7"
                - generic [ref=e327]: App Store
              - generic [ref=e328]: 1 000+ avis
        - listitem [ref=e329]:
          - link "4.6 Google Play 79 000+ avis" [ref=e330] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e331]:
              - generic [ref=e332]:
                - generic [ref=e333]: "4.6"
                - generic [ref=e334]: Google Play
              - generic [ref=e335]: 79 000+ avis
        - listitem [ref=e336]:
          - link "4.5 TradingView 29 000+ avis" [ref=e337] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e338]:
              - generic [ref=e339]:
                - generic [ref=e340]: "4.5"
                - generic [ref=e341]: TradingView
              - generic [ref=e342]: 29 000+ avis
        - listitem [ref=e343]:
          - link "4.6 Trustpilot 15 000+ avis" [ref=e344] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e345]:
              - generic [ref=e346]:
                - generic [ref=e347]: "4.6"
                - generic [ref=e348]: Trustpilot
              - generic [ref=e349]: 15 000+ avis
        - listitem [ref=e350]:
          - link "4.7 App Store 1 000+ avis" [ref=e351] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e352]:
              - generic [ref=e353]:
                - generic [ref=e354]: "4.7"
                - generic [ref=e355]: App Store
              - generic [ref=e356]: 1 000+ avis
        - listitem [ref=e357]:
          - link "4.6 Google Play 79 000+ avis" [ref=e358] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e359]:
              - generic [ref=e360]:
                - generic [ref=e361]: "4.6"
                - generic [ref=e362]: Google Play
              - generic [ref=e363]: 79 000+ avis
        - listitem [ref=e364]:
          - link "4.5 TradingView 29 000+ avis" [ref=e365] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e366]:
              - generic [ref=e367]:
                - generic [ref=e368]: "4.5"
                - generic [ref=e369]: TradingView
              - generic [ref=e370]: 29 000+ avis
        - listitem [ref=e371]:
          - link "4.6 Trustpilot 15 000+ avis" [ref=e372] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e373]:
              - generic [ref=e374]:
                - generic [ref=e375]: "4.6"
                - generic [ref=e376]: Trustpilot
              - generic [ref=e377]: 15 000+ avis
  - contentinfo [ref=e379]:
    - generic [ref=e380]:
      - link "Capital.com" [ref=e381] [cursor=pointer]:
        - /url: /fr-fr
        - img [ref=e382]
      - generic [ref=e386]:
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e389]:
        - link "App Store" [ref=e390] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e391] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=f0261603-5de5-47f2-8922-ddbf11a8df4d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e393]:
      - generic [ref=e394]:
        - generic [ref=e395]:
          - generic [ref=e396]:
            - generic [ref=e397]: "Pays / Région:"
            - button "France" [ref=e398] [cursor=pointer]:
              - generic [ref=e400]: France
          - generic [ref=e401]: •
          - generic [ref=e402]:
            - generic [ref=e403]: "Langue:"
            - button "French" [ref=e404] [cursor=pointer]:
              - generic [ref=e405]: French
        - generic [ref=e406]:
          - generic [ref=e407]: Contactez-nous
          - link "+33 187654090" [ref=e410] [cursor=pointer]:
            - /url: tel:+33 187654090
            - strong [ref=e411]: +33 187654090
            - strong
          - generic [ref=e412]: •
          - link "support@capital.com" [ref=e414] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e415]: support@capital.com
      - generic [ref=e416]:
        - generic [ref=e417]:
          - strong [ref=e419]: Trading et investissement
          - generic [ref=e420]:
            - generic [ref=e421]:
              - generic [ref=e422]: Investissement
              - link "Investir en actions" [ref=e425] [cursor=pointer]:
                - /url: /fr-fr/ways-to-trade/stocks-and-etfs
            - generic [ref=e426]:
              - generic [ref=e427]: Trading
              - generic [ref=e428]:
                - link "Trader des CFD" [ref=e430] [cursor=pointer]:
                  - /url: /fr-fr/ways-to-trade/cfd-trading
                - link "Trader les knock-out" [ref=e432] [cursor=pointer]:
                  - /url: /fr-fr/ways-to-trade/knock-outs
                - link "Compte démo" [ref=e434] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/demo-account
                - link "Compte pro" [ref=e436] [cursor=pointer]:
                  - /url: /fr-fr/professional-clients
            - generic [ref=e437]:
              - generic [ref=e438]: Plateformes de trading
              - generic [ref=e439]:
                - link "Plateforme web" [ref=e441] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/web-platform
                - link "Application mobile" [ref=e443] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/mobile-apps
                - link "TradingView" [ref=e445] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/trading-view
            - generic [ref=e446]:
              - generic [ref=e447]: Apprendre
              - generic [ref=e448]:
                - link "Stratégies de trading" [ref=e450] [cursor=pointer]:
                  - /url: /fr-fr/learn/trading-strategies
                - link "Analyse technique" [ref=e452] [cursor=pointer]:
                  - /url: /fr-fr/learn/technical-analysis
                - link "La psychologie du trading" [ref=e454] [cursor=pointer]:
                  - /url: /fr-fr/learn/trading-psychology
                - link "Apprendre" [ref=e456] [cursor=pointer]:
                  - /url: /fr-fr/learn
                - link "Guides du marché" [ref=e458] [cursor=pointer]:
                  - /url: /fr-fr/learn/market-guides
                - link "Glossaire financier" [ref=e460] [cursor=pointer]:
                  - /url: /fr-fr/learn/glossary
                - link "Trading d’IPO" [ref=e462] [cursor=pointer]:
                  - /url: /fr-fr/learn/ipo
        - generic [ref=e463]:
          - strong [ref=e465]: Marchés
          - generic [ref=e466]:
            - generic [ref=e467]:
              - generic [ref=e468]: Nos marchés
              - generic [ref=e469]:
                - link "Les marchés" [ref=e471] [cursor=pointer]:
                  - /url: /fr-fr/markets
                - link "Forex" [ref=e473] [cursor=pointer]:
                  - /url: /fr-fr/markets/forex
                - link "Actions" [ref=e475] [cursor=pointer]:
                  - /url: /fr-fr/markets/shares
                - link "Indices" [ref=e477] [cursor=pointer]:
                  - /url: /fr-fr/markets/indices
                - link "Matières premières" [ref=e479] [cursor=pointer]:
                  - /url: /fr-fr/markets/commodities
                - link "Cryptomonnaies" [ref=e481] [cursor=pointer]:
                  - /url: /fr-fr/markets/cryptocurrencies
                - link "Obligations" [ref=e483] [cursor=pointer]:
                  - /url: /fr-fr/markets/bonds
                - link "Taux d’intérêt" [ref=e485] [cursor=pointer]:
                  - /url: /fr-fr/markets/interest-rates
            - generic [ref=e486]:
              - generic [ref=e487]: Infos marchés
              - generic [ref=e488]:
                - link "Analyse du marché" [ref=e490] [cursor=pointer]:
                  - /url: /fr-fr/analysis
                - link "Cotation des marchés" [ref=e492] [cursor=pointer]:
                  - /url: /fr-fr/about-us/how-our-markets-are-priced
        - link "Tarification" [ref=e495] [cursor=pointer]:
          - /url: /fr-fr/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e496]: Tarification
        - generic [ref=e497]:
          - strong [ref=e499]: Infos
          - generic [ref=e500]:
            - generic [ref=e501]:
              - generic [ref=e502]: Qui nous sommes
              - generic [ref=e503]:
                - link "À propos" [ref=e505] [cursor=pointer]:
                  - /url: /fr-fr/about-us
                - link "Nos bureaux" [ref=e507] [cursor=pointer]:
                  - /url: /fr-fr/about-us/our-offices
                - link "Capital.com est-il sûr ?" [ref=e509] [cursor=pointer]:
                  - /url: /fr-fr/security-measures
                - link "Notre modèle économique" [ref=e511] [cursor=pointer]:
                  - /url: /fr-fr/about-us/how-capital-makes-money
            - generic [ref=e512]:
              - generic [ref=e513]: Travailler avec nous
              - link "Carrières" [ref=e516] [cursor=pointer]:
                - /url: /fr-fr/about-us/careers
            - generic [ref=e517]:
              - generic [ref=e518]: Obtenir du soutien
              - generic [ref=e519]:
                - link "Centre d’aide" [ref=e521] [cursor=pointer]:
                  - /url: /fr-fr/help
                - link "Vulnérabilité du client" [ref=e523] [cursor=pointer]:
                  - /url: /fr-fr/help/client-vulnerability
                - link "Nous contacter" [ref=e525] [cursor=pointer]:
                  - /url: /fr-fr/contact-us
                - link "Protection contre les arnaques" [ref=e527] [cursor=pointer]:
                  - /url: /fr-fr/help/scam-protection
            - generic [ref=e528]:
              - generic [ref=e529]: Documentation juridique
              - generic [ref=e530]:
                - link "Documents légaux" [ref=e532] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies
                - link "Procédure de réclamation - Capital Com Group Ltd" [ref=e534] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies/complaints-procedure-cceu
                - link "Procédure de réclamation - Capital Com SV Investments Limited" [ref=e536] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies/complaints-procedure
                - 'link "Conformité et Juridique : trading de CFD" [ref=e538] [cursor=pointer]':
                  - /url: /fr-fr/terms-and-policies/compliance-and-legals
    - generic [ref=e540]:
      - paragraph [ref=e541]:
        - text: "Capital Com SV Investments Limited:"
        - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte d'argent rapide en raison de l'effet de levier.
        - generic [ref=e542]:
          - generic [ref=e543]:
            - strong [ref=e544]: 73% des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD avec ce fournisseur
            - text: .
          - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre capital. Veuillez vous référer à notre
          - link "Déclaration de Divulgation des Risques" [ref=e545] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e546]:
        - text: "Capital Com Group Ltd:"
        - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte rapide d'argent en raison de l'effet de levier.
        - strong [ref=e547]: Entre 74 et 89 % des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD.
        - text: Vous devriez considérer si vous comprenez comment les CFD fonctionnent et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent. Veuillez vous référer à notre
        - link "Déclaration de Divulgation des Risques" [ref=e548] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
        - text: .
      - paragraph [ref=e549]:
        - text: "Avertissement sur les risques : La valeur des actions et des ETF achetés via un compte-titres peut baisser et augmenter, ce qui signifie que vous pourriez récupérer moins que le montant initialement investi. Les performances passées ne préjugent pas des résultats futurs."
        - text: Les transactions sur instruments de gré à gré non livrables, tels que les options knock-out et les CFD, sont des produits financiers complexes qui présentent un risque élevé de perdre l'intégralité du capital investi. Ces produits ne conviennent pas à tous les investisseurs, car ils peuvent entraîner à la fois des gains et des pertes significatives. Avant de vous engager dans ce type de trading, vous devez examiner attentivement si vous comprenez le fonctionnement de ces instruments et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
        - text: Pour les clients professionnels, il existe un risque de perdre plus que le dépôt initial. Les informations présentes sur ce site sont de nature générale et ne tiennent pas compte de votre situation financière, de vos objectifs ou de vos besoins. Veuillez consulter nos documents juridiques et vous assurer de bien comprendre les risques avant de prendre toute décision de trading. Nous vous encourageons à utiliser les services de formation de notre société pour mieux comprendre les risques avant de vous engager dans des opérations de trading.
      - paragraph [ref=e550]:
        - strong [ref=e551]: Avertissement
        - text: ": capital.com est le seul nom de domaine officiel des deux sociétés susmentionnées, comme il peut être vérifié sur le site officiel de la CySEC (www.cysec.gov.cy). Toutes les pages web et services officiels de Capital.com, y compris les versions en langues locales (par exemple, capital.com/it-it/), sont hébergés sur capital.com ou ses sous-domaines (adresses web se terminant par \".capital.com\", par exemple, help.capital.com). Aucune des deux sociétés n'est associée à, ni responsable d'aucun autre domaine ou site web prétendant la représenter."
      - paragraph [ref=e552]: "Capital Com SV Investments Limited est une société enregistrée en République de Chypre sous le numéro d'enregistrement HE 354252 et est agrée et régulée par la Cyprus Securities and Exchange Commission (Numéro de licence 319/17). Siège social : 66 Christaki Kranou, 7e étage, City Tower, 4042, Germasogeia, Limassol, Chypre."
      - paragraph [ref=e553]: "Capital Com Group Ltd est une société enregistrée en République de Chypre sous le numéro d'enregistrement ΗΕ 446198 et est agrée et régulée par la Cyprus Securities and Exchange Commission (Numéro de licence 463/25). Siège social : 66 Christaki Kranou, 7e étage, City Tower, 4042, Germasogeia, Limassol, Chypre."
      - paragraph [ref=e554]: Les informations sur ce site ne sont pas destinées aux résidents des États-Unis, du Canada et de la Belgique ou de tout autre pays en dehors de l’EEE, et ne sont pas destinées à être distribuées ou utilisées par toute personne dans un pays ou une juridiction où une telle distribution ou utilisation serait contraire à la législation ou à la réglementation locale.
    - generic [ref=e555]:
      - paragraph [ref=e556]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e557]:
        - link "Plan du site" [ref=e558] [cursor=pointer]:
          - /url: /fr-fr/sitemap
        - link "Paramètres des cookies" [ref=e559] [cursor=pointer]:
          - /url: ""
        - link "Réglementations" [ref=e560] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies/regulations
        - link "Conditions générales et politiques" [ref=e561] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies
        - link "Procédure de dépôt de plainte" [ref=e562] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies/complaints-procedures
  - button [ref=e563] [cursor=pointer]
  - alert [ref=e565]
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