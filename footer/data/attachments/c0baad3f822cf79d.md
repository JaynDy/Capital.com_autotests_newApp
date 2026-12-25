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
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
  - generic [ref=e43]:
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e50]:
          - generic [ref=e52]:
            - heading "In einem auf Lärm ausgelegten Markt, entwickeln wir für bessere Entscheidungen" [level=1] [ref=e53]
            - generic [ref=e55]: Globale Trading- und Investmentplattform
            - button "Ein Konto eröffnen" [ref=e56] [cursor=pointer]: Ein Konto eröffnen
          - generic [ref=e57]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e59]:
            - link "Android" [ref=e60] [cursor=pointer]:
              - /url: /de-de/trading-platforms/mobile-apps
            - link "iOS" [ref=e61] [cursor=pointer]:
              - /url: /de-de/trading-platforms/mobile-apps
            - link "MT4" [ref=e62] [cursor=pointer]:
              - /url: /de-de/trading-platforms/mt4
            - link "MT5" [ref=e63] [cursor=pointer]:
              - /url: /de-de/trading-platforms/mt5
            - link "TradingView" [ref=e64] [cursor=pointer]:
              - /url: /de-de/trading-platforms/trading-view
            - link "Web-Terminal" [ref=e65] [cursor=pointer]:
              - /url: /de-de/trading-platforms/web-platform
        - generic [ref=e68]:
          - heading "Lokal unterstützt. Weltweit vernetzt." [level=2] [ref=e69]:
            - generic [ref=e70]: Lokal unterstützt.
            - text: Weltweit vernetzt.
          - paragraph [ref=e72]: Zugelassen und reguliert von der Cyprus Securities and Exchange Commission (CySEC)
      - generic [ref=e74]:
        - heading "Ein Konto. Jedes Produkt." [level=2] [ref=e75]
        - generic [ref=e76]:
          - link "Aktien und ETFs Eigentum am Basiswert" [ref=e77] [cursor=pointer]:
            - /url: /de-de/ways-to-trade/stocks-and-etfs
            - generic [ref=e78]:
              - heading "Aktien und ETFs" [level=2] [ref=e79]
              - generic [ref=e80]: Eigentum am Basiswert
          - link "CFDs Gehebelte Positionen auf Kursbewegungen – Long oder Short" [ref=e82] [cursor=pointer]:
            - /url: /de-de/ways-to-trade/cfd-trading
            - generic [ref=e83]:
              - heading "CFDs" [level=2] [ref=e84]
              - generic [ref=e85]: Gehebelte Positionen auf Kursbewegungen – Long oder Short
          - link "Knock-Outs Maximaler Verlust vor der Eröffnung festgelegt, nicht danach" [ref=e87] [cursor=pointer]:
            - /url: /de-de/ways-to-trade/knock-outs
            - generic [ref=e88]:
              - heading "Knock-Outs" [level=2] [ref=e89]
              - generic [ref=e90]: Maximaler Verlust vor der Eröffnung festgelegt, nicht danach
      - generic [ref=e93]:
        - img "MarketsFeature background" [ref=e95]
        - generic [ref=e96]:
          - generic [ref=e97]:
            - heading "Zugang zu über 6.500 globalen Märkten" [level=2] [ref=e98]:
              - text: Zugang zu über 6.500
              - text: globalen Märkten
            - link "CFD-Märkte entdecken" [ref=e99] [cursor=pointer]:
              - /url: /de-de/markets
          - list [ref=e103]:
            - listitem [ref=e104]:
              - button "Rohstoffe" [ref=e105] [cursor=pointer]:
                - heading "Rohstoffe" [level=3] [ref=e108]
            - listitem [ref=e109]:
              - button "Krypto" [ref=e110] [cursor=pointer]:
                - heading "Krypto" [level=3] [ref=e113]
            - listitem [ref=e114]:
              - button "Forex" [ref=e115] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e118]
            - listitem [ref=e119]:
              - button "Aktien" [ref=e120] [cursor=pointer]:
                - heading "Aktien" [level=3] [ref=e123]
            - listitem [ref=e124]:
              - button "Anleihen" [ref=e125] [cursor=pointer]:
                - heading "Anleihen" [level=3] [ref=e128]
            - listitem [ref=e129]:
              - button "ETF" [ref=e130] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e133]
            - listitem [ref=e134]:
              - button "Indizes" [ref=e135] [cursor=pointer]:
                - heading "Indizes" [level=3] [ref=e138]
            - listitem [ref=e139]:
              - button "Zinssätze" [ref=e140] [cursor=pointer]:
                - heading "Zinssätze" [level=3] [ref=e143]
            - listitem [ref=e144]:
              - button "Rohstoffe" [ref=e145] [cursor=pointer]:
                - heading "Rohstoffe" [level=3] [ref=e148]
            - listitem [ref=e149]:
              - button "Krypto" [ref=e150] [cursor=pointer]:
                - heading "Krypto" [level=3] [ref=e153]
            - listitem [ref=e154]:
              - button "Forex" [ref=e155] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e158]
            - listitem [ref=e159]:
              - button "Aktien" [ref=e160] [cursor=pointer]:
                - heading "Aktien" [level=3] [ref=e163]
            - listitem [ref=e164]:
              - button "Anleihen" [ref=e165] [cursor=pointer]:
                - heading "Anleihen" [level=3] [ref=e168]
            - listitem [ref=e169]:
              - button "ETF" [ref=e170] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e173]
            - listitem [ref=e174]:
              - button "Indizes" [ref=e175] [cursor=pointer]:
                - heading "Indizes" [level=3] [ref=e178]
            - listitem [ref=e179]:
              - button "Zinssätze" [ref=e180] [cursor=pointer]:
                - heading "Zinssätze" [level=3] [ref=e183]
            - listitem [ref=e184]:
              - button "Rohstoffe" [ref=e185] [cursor=pointer]:
                - heading "Rohstoffe" [level=3] [ref=e188]
            - listitem [ref=e189]:
              - button "Krypto" [ref=e190] [cursor=pointer]:
                - heading "Krypto" [level=3] [ref=e193]
            - listitem [ref=e194]:
              - button "Forex" [ref=e195] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e198]
            - listitem [ref=e199]:
              - button "Aktien" [ref=e200] [cursor=pointer]:
                - heading "Aktien" [level=3] [ref=e203]
            - listitem [ref=e204]:
              - button "Anleihen" [ref=e205] [cursor=pointer]:
                - heading "Anleihen" [level=3] [ref=e208]
            - listitem [ref=e209]:
              - button "ETF" [ref=e210] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e213]
            - listitem [ref=e214]:
              - button "Indizes" [ref=e215] [cursor=pointer]:
                - heading "Indizes" [level=3] [ref=e218]
            - listitem [ref=e219]:
              - button "Zinssätze" [ref=e220] [cursor=pointer]:
                - heading "Zinssätze" [level=3] [ref=e223]
    - generic [ref=e224]:
      - generic [ref=e226]:
        - heading "Jeder Bildschirm. Ein System." [level=2] [ref=e227]:
          - text: Jeder Bildschirm.
          - generic [ref=e228]: Ein System.
        - paragraph [ref=e230]: Mehrere Plattformen, alle Märkte, jedes Gerät. Ihre Handelsinfrastruktur.
        - generic [ref=e232]:
          - button "App herunterladen" [ref=e233] [cursor=pointer]: App herunterladen
          - link "Auf dem Desktop traden" [ref=e234] [cursor=pointer]:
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
        - heading "Eine klare Kostenstruktur, bevor Sie sich festlegen" [level=2] [ref=e240]
        - generic [ref=e241]:
          - list [ref=e242]:
            - listitem [ref=e243]:
              - heading "Wir verdienen durch Spreads auf ausgeführte Trades" [level=3] [ref=e244]
              - paragraph [ref=e246]: Transparenz vor der Position.
            - listitem [ref=e247]:
              - heading "Keine Ein- oder Auszahlungsgebühren" [level=3] [ref=e248]
              - paragraph [ref=e250]: Vertrauenswürdige Zahlungen. Banküberweisungen, Karten, digitale Wallets. Es fallen weitere Gebühren an.
            - listitem [ref=e251]:
              - heading "Keine Provision auf Aktien und ETFs" [level=3] [ref=e252]
              - paragraph [ref=e254]: Es können Gebühren für die Währungsumrechnung sowie weitere Kosten anfallen.
          - generic [ref=e256]:
            - paragraph [ref=e257]: Unsere vollständige Gebührenstruktur ist auf unserer
            - paragraph [ref=e258]:
              - link "Seite Gebühren und Kosten verfügbar." [ref=e259] [cursor=pointer]:
                - /url: /de-de/ways-to-trade/fees-and-charges/stocks
    - generic [ref=e260]:
      - generic [ref=e262]:
        - img "risk graph 1" [ref=e264]
        - img "risk graph 2" [ref=e266]
      - generic [ref=e267]:
        - generic [ref=e269]:
          - heading "Die meisten Trader verlieren Geld" [level=2] [ref=e271]
          - heading "Die Märkte spielen eine Rolle" [level=2] [ref=e273]
          - heading "Entscheidungen machen den Unterschied" [level=2] [ref=e275]
        - generic [ref=e276]:
          - generic [ref=e278]:
            - heading "Eingerichtet in der Ruhe." [level=2] [ref=e279]
            - heading "Aktiv unter Druck." [level=2] [ref=e280]
          - generic [ref=e281]:
            - generic [ref=e282]:
              - heading "Richten Sie Ihren Stop-Loss vor dem Trade ein" [level=3] [ref=e283]
              - img "trading" [ref=e285]
            - generic [ref=e286]:
              - heading "Wählen Sie Ihren Hebel aus" [level=3] [ref=e287]
              - img "cfd" [ref=e289]
              - img "leverage" [ref=e291]
            - generic [ref=e292]:
              - heading "Bestätigen Sie Ihre Order" [level=3] [ref=e293]
              - img "bottomSheet" [ref=e295]
    - generic [ref=e296]:
      - generic [ref=e297]:
        - heading "Disziplin ist sichtbar. So auch Vertrauen." [level=2] [ref=e299]:
          - text: Disziplin ist sichtbar.
          - text: So auch Vertrauen.
        - generic [ref=e300]:
          - img "Award" [ref=e303]
          - generic [ref=e304]:
            - img "Secondary phone" [ref=e307]
            - img "Main phone" [ref=e310]
      - list [ref=e316]:
        - listitem [ref=e317]:
          - link "4.7 App Store 1.000+ Bewertungen" [ref=e318] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e319]:
              - generic [ref=e320]:
                - generic [ref=e321]: "4.7"
                - generic [ref=e322]: App Store
              - generic [ref=e323]: 1.000+ Bewertungen
        - listitem [ref=e324]:
          - link "4.6 Google Play 79.000+ Bewertungen" [ref=e325] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e326]:
              - generic [ref=e327]:
                - generic [ref=e328]: "4.6"
                - generic [ref=e329]: Google Play
              - generic [ref=e330]: 79.000+ Bewertungen
        - listitem [ref=e331]:
          - link "4.5 TradingView 29.000+ Bewertungen" [ref=e332] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e333]:
              - generic [ref=e334]:
                - generic [ref=e335]: "4.5"
                - generic [ref=e336]: TradingView
              - generic [ref=e337]: 29.000+ Bewertungen
        - listitem [ref=e338]:
          - link "4.6 Trustpilot 15.000+ Bewertungen" [ref=e339] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e340]:
              - generic [ref=e341]:
                - generic [ref=e342]: "4.6"
                - generic [ref=e343]: Trustpilot
              - generic [ref=e344]: 15.000+ Bewertungen
        - listitem [ref=e345]:
          - link "4.7 App Store 1.000+ Bewertungen" [ref=e346] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e347]:
              - generic [ref=e348]:
                - generic [ref=e349]: "4.7"
                - generic [ref=e350]: App Store
              - generic [ref=e351]: 1.000+ Bewertungen
        - listitem [ref=e352]:
          - link "4.6 Google Play 79.000+ Bewertungen" [ref=e353] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e354]:
              - generic [ref=e355]:
                - generic [ref=e356]: "4.6"
                - generic [ref=e357]: Google Play
              - generic [ref=e358]: 79.000+ Bewertungen
        - listitem [ref=e359]:
          - link "4.5 TradingView 29.000+ Bewertungen" [ref=e360] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e361]:
              - generic [ref=e362]:
                - generic [ref=e363]: "4.5"
                - generic [ref=e364]: TradingView
              - generic [ref=e365]: 29.000+ Bewertungen
        - listitem [ref=e366]:
          - link "4.6 Trustpilot 15.000+ Bewertungen" [ref=e367] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e368]:
              - generic [ref=e369]:
                - generic [ref=e370]: "4.6"
                - generic [ref=e371]: Trustpilot
              - generic [ref=e372]: 15.000+ Bewertungen
        - listitem [ref=e373]:
          - link "4.7 App Store 1.000+ Bewertungen" [ref=e374] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e375]:
              - generic [ref=e376]:
                - generic [ref=e377]: "4.7"
                - generic [ref=e378]: App Store
              - generic [ref=e379]: 1.000+ Bewertungen
        - listitem [ref=e380]:
          - link "4.6 Google Play 79.000+ Bewertungen" [ref=e381] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e382]:
              - generic [ref=e383]:
                - generic [ref=e384]: "4.6"
                - generic [ref=e385]: Google Play
              - generic [ref=e386]: 79.000+ Bewertungen
        - listitem [ref=e387]:
          - link "4.5 TradingView 29.000+ Bewertungen" [ref=e388] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e389]:
              - generic [ref=e390]:
                - generic [ref=e391]: "4.5"
                - generic [ref=e392]: TradingView
              - generic [ref=e393]: 29.000+ Bewertungen
        - listitem [ref=e394]:
          - link "4.6 Trustpilot 15.000+ Bewertungen" [ref=e395] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e396]:
              - generic [ref=e397]:
                - generic [ref=e398]: "4.6"
                - generic [ref=e399]: Trustpilot
              - generic [ref=e400]: 15.000+ Bewertungen
  - contentinfo [ref=e402]:
    - generic [ref=e403]:
      - link "Capital.com" [ref=e404] [cursor=pointer]:
        - /url: /de-de
        - img [ref=e405]
      - generic [ref=e409]:
        - link [ref=e410] [cursor=pointer]:
          - /url: https://www.facebook.com/profile.php?id=100093678124596
        - link [ref=e411] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e412] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom_de/
        - link [ref=e413] [cursor=pointer]:
          - /url: https://www.youtube.com/channel/UCi0KTKzvmLkDunVCrD2-BAg
      - generic [ref=e414]:
        - link "App Store" [ref=e415] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e416] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e417] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=56713220-ebf0-4e6b-b85b-6a21a2cbd9bd&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e418]:
      - generic [ref=e419]:
        - generic [ref=e420]:
          - generic [ref=e421]:
            - generic [ref=e422]: "Land / Region:"
            - button "Germany" [ref=e423] [cursor=pointer]:
              - generic [ref=e425]: Germany
          - generic [ref=e426]: •
          - generic [ref=e427]:
            - generic [ref=e428]: "Anmelden:"
            - button "German" [ref=e429] [cursor=pointer]:
              - generic [ref=e430]: German
        - generic [ref=e431]:
          - generic [ref=e432]: "Unsere Kontakte:"
          - link "+49 3046690292" [ref=e435] [cursor=pointer]:
            - /url: tel:+49 3046690292
            - strong [ref=e436]: +49 3046690292
            - strong
          - generic [ref=e437]: •
          - link "support@capital.com" [ref=e439] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e440]: support@capital.com
      - generic [ref=e441]:
        - generic [ref=e442]:
          - strong [ref=e444]: Handel & Investment
          - generic [ref=e445]:
            - generic [ref=e446]:
              - generic [ref=e447]: Anlegen
              - link "In Aktien investieren" [ref=e450] [cursor=pointer]:
                - /url: /de-de/ways-to-trade/stocks-and-etfs
            - generic [ref=e451]:
              - generic [ref=e452]: Handel
              - generic [ref=e453]:
                - link "CFDs traden" [ref=e455] [cursor=pointer]:
                  - /url: /de-de/ways-to-trade/cfd-trading
                - link "Knock-outs traden" [ref=e457] [cursor=pointer]:
                  - /url: /de-de/ways-to-trade/knock-outs
                - link "Demokonto" [ref=e459] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/demo-account
                - link "Pro-Konto" [ref=e461] [cursor=pointer]:
                  - /url: /de-de/professional-clients
            - generic [ref=e462]:
              - generic [ref=e463]: Handelsplattformen
              - generic [ref=e464]:
                - link "Web-Plattform" [ref=e466] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/web-platform
                - link "Mobile App" [ref=e468] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mobile-apps
                - link "TradingView" [ref=e470] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/trading-view
                - link "MT4" [ref=e472] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mt4
                - link "MT5" [ref=e474] [cursor=pointer]:
                  - /url: /de-de/trading-platforms/mt5
            - generic [ref=e475]:
              - generic [ref=e476]: Lernen
              - generic [ref=e477]:
                - link "Trading-Strategien" [ref=e479] [cursor=pointer]:
                  - /url: /de-de/learn/trading-strategies
                - link "Technische Analyse" [ref=e481] [cursor=pointer]:
                  - /url: /de-de/learn/technical-analysis
                - link "Trading-Psychologie" [ref=e483] [cursor=pointer]:
                  - /url: /de-de/learn/trading-psychology
                - link "Webinare" [ref=e485] [cursor=pointer]:
                  - /url: /de-de/learn/webinars
                - link "Lernen" [ref=e487] [cursor=pointer]:
                  - /url: /de-de/learn
                - link "Marktleitfäden" [ref=e489] [cursor=pointer]:
                  - /url: /de-de/learn/market-guides
                - link "Finanzglossar" [ref=e491] [cursor=pointer]:
                  - /url: /de-de/learn/glossary
                - link "IPO-Handel" [ref=e493] [cursor=pointer]:
                  - /url: /de-de/learn/ipo
        - generic [ref=e494]:
          - strong [ref=e496]: Märkte
          - generic [ref=e497]:
            - generic [ref=e498]:
              - generic [ref=e499]: Unsere Märkte
              - generic [ref=e500]:
                - link "Märkte" [ref=e502] [cursor=pointer]:
                  - /url: /de-de/markets
                - link "Forex" [ref=e504] [cursor=pointer]:
                  - /url: /de-de/markets/forex
                - link "Aktien" [ref=e506] [cursor=pointer]:
                  - /url: /de-de/markets/shares
                - link "Indizes" [ref=e508] [cursor=pointer]:
                  - /url: /de-de/markets/indices
                - link "Rohstoffe" [ref=e510] [cursor=pointer]:
                  - /url: /de-de/markets/commodities
                - link "Kryptowährungen" [ref=e512] [cursor=pointer]:
                  - /url: /de-de/markets/cryptocurrencies
                - link "Anleihen" [ref=e514] [cursor=pointer]:
                  - /url: /de-de/markets/bonds
                - link "Zinssätze" [ref=e516] [cursor=pointer]:
                  - /url: /de-de/markets/interest-rates
            - generic [ref=e517]:
              - generic [ref=e518]: Marktinformationen
              - generic [ref=e519]:
                - link "Marktanalyse" [ref=e521] [cursor=pointer]:
                  - /url: /de-de/analysis
                - link "Preisgestaltung der Märkte" [ref=e523] [cursor=pointer]:
                  - /url: /de-de/about-us/how-our-markets-are-priced
        - link "Preisgestaltung" [ref=e526] [cursor=pointer]:
          - /url: /de-de/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e527]: Preisgestaltung
        - generic [ref=e528]:
          - strong [ref=e530]: Über uns
          - generic [ref=e531]:
            - generic [ref=e532]:
              - generic [ref=e533]: Über uns
              - generic [ref=e534]:
                - link "Über uns" [ref=e536] [cursor=pointer]:
                  - /url: /de-de/about-us
                - link "Unsere Niederlassungen" [ref=e538] [cursor=pointer]:
                  - /url: /de-de/about-us/our-offices
                - link "Ist capital.com sicher?" [ref=e540] [cursor=pointer]:
                  - /url: /de-de/security-measures
                - link "Unser Geschäftsmodell" [ref=e542] [cursor=pointer]:
                  - /url: /de-de/about-us/how-capital-makes-money
            - generic [ref=e543]:
              - generic [ref=e544]: Karriere
              - link "Karriere" [ref=e547] [cursor=pointer]:
                - /url: /de-de/about-us/careers
            - generic [ref=e548]:
              - generic [ref=e549]: Hilfe erhalten
              - generic [ref=e550]:
                - link "Hilfe-Center" [ref=e552] [cursor=pointer]:
                  - /url: /de-de/help
                - link "Besonders schutzbedürftige Kunden" [ref=e554] [cursor=pointer]:
                  - /url: /de-de/help/client-vulnerability
                - link "Kontaktieren Sie uns" [ref=e556] [cursor=pointer]:
                  - /url: /de-de/contact-us
                - link "Betrugsschutz" [ref=e558] [cursor=pointer]:
                  - /url: /de-de/help/scam-protection
            - generic [ref=e559]:
              - generic [ref=e560]: Rechtliche Dokumentation
              - generic [ref=e561]:
                - link "Rechtliche Dokumente" [ref=e563] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies
                - link "Beschwerdeverfahren – Capital Com Group Ltd" [ref=e565] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies/complaints-procedure-cceu
                - link "Beschwerdeverfahren – Capital Com SV Investments Limited" [ref=e567] [cursor=pointer]:
                  - /url: /de-de/terms-and-policies/complaints-procedure
                - 'link "Compliance & Rechtliches: CFD-Trading" [ref=e569] [cursor=pointer]':
                  - /url: /de-de/terms-and-policies/compliance-and-legals
    - generic [ref=e571]:
      - paragraph [ref=e572]:
        - text: "Capital Com SV Investments Limited:"
        - text: CFDs sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
        - generic [ref=e573]:
          - generic [ref=e574]:
            - strong [ref=e575]: 73 % der Kleinanlegerkonten verlieren Geld beim CFD-Handel mit diesem Anbieter
            - text: .
          - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren. Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e576] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e577]:
        - text: "Capital Com Group Ltd:"
        - text: CFD sind komplexe Instrumente und beinhalten wegen der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.
        - strong [ref=e578]: Zwischen 74 % und 89 % der Kleinanlegerkonten verlieren beim Handel mit CFD Geld.
        - text: Sie sollten überlegen, ob Sie verstehen, wie CFD funktionieren und ob Sie es sich leisten können, das hohe Risiko einzugehen, Ihr Geld zu verlieren.
        - generic [ref=e579]:
          - text: Bitte beachten Sie unsere
          - link "Risikoaufklärung" [ref=e580] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e581]:
        - text: "Risikowarnung: Der Wert von Aktien und ETFs, die über ein Aktienhandelskonto gekauft werden, kann steigen und fallen. Die Wertentwicklung in der Vergangenheit ist keine Garantie für zukünftige Ergebnisse."
        - text: Transaktionen mit nicht lieferbaren außerbörslichen Instrumenten wie Knock-out-Optionen und CFDs sind komplexe Finanzprodukte, die mit einem hohen Risiko verbunden sind, das gesamte investierte Kapital zu verlieren. Derartige Produkte sind nicht für alle Anleger geeignet, da sie sowohl zu Gewinnen als auch zu erheblichen Verlusten führen können. Bevor Sie sich an dieser Art des Handels beteiligen, sollten Sie sollten abwägen, ob Sie die Funktionsweise dieser Instrumente verstehen und ob Sie es sich leisten können, das hohe Risiko des Geldverlusts einzugehen.
        - text: Für professionelle Kunden besteht das Risiko, mehr als die ursprüngliche Einzahlung zu verlieren. Die Informationen auf dieser Website sind allgemein gehalten und berücksichtigen weder Ihre finanzielle Situation noch Ihre Ziele oder Bedürfnisse. Bitte prüfen Sie unsere Rechtsdokumente und vergewissern Sie sich, dass Sie die Risiken vollständig verstehen, bevor Sie eine Handelsentscheidung treffen. Wir ermutigen Sie, die Schulungsdienste unseres Unternehmens in Anspruch zu nehmen, um die Risiken besser zu verstehen, bevor Sie sich an Handelsgeschäften beteiligen.
      - paragraph [ref=e582]:
        - strong [ref=e583]: Warnung
        - text: ": capital.com ist die einzige offizielle Website-Domain der beiden oben genannten Unternehmen, wie auf der offiziellen Website der CySEC (www.cysec.gov.cy) überprüft werden kann. Alle offiziellen Webseiten und Services von Capital.com, einschließlich lokaler Sprachversionen (zum Beispiel capital.com/it-it/), werden auf capital.com oder dessen Subdomains gehostet (Webadressen, die auf „.capital.com“ enden, zum Beispiel help.capital.com). Keines der beiden Unternehmen steht mit anderen Domains oder Websites, die vorgeben, das jeweilige Unternehmen zu vertreten, in Verbindung oder ist für diese verantwortlich."
      - paragraph [ref=e584]: "Capital Com SV Investments Limited ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer HE 354252, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 319/17) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e585]: "Capital Com Group Ltd ist ein in der Republik Zypern ansässiges Unternehmen mit der Registrierungsnummer ΗΕ 446198, welches von der Cyprus Securities and Exchange Commission (Lizenznummer 463/25) zugelassen und reguliert ist. Eingetragener Geschäftssitz: 66 Christaki Kranou, 7. Stock, City Tower, 4042, Germasogeia, Limassol, Zypern."
      - paragraph [ref=e586]: Die Informationen auf dieser Seite richten sich nicht an Personen, die in den Vereinigten Staaten, Kanada und Belgien oder in einem anderen Land außerhalb des EWR leben. Zudem sind sie nicht für die Verbreitung an oder die Nutzung durch Personen in Ländern oder Gerichtsbarkeiten bestimmt, in denen eine solche Verbreitung oder Nutzung gegen die dort geltenden Gesetze oder Regulierungen verstoßen würde.
    - generic [ref=e587]:
      - paragraph [ref=e588]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e589]:
        - link "Sitemap" [ref=e590] [cursor=pointer]:
          - /url: /de-de/sitemap
        - link "Cookie-Einstellungen" [ref=e591] [cursor=pointer]:
          - /url: ""
        - link "Richtlinien" [ref=e592] [cursor=pointer]:
          - /url: /de-de/terms-and-policies/regulations
        - link "Nutzungsbedingungen und Richtlinien" [ref=e593] [cursor=pointer]:
          - /url: /de-de/terms-and-policies
        - link "Beschwerdeverfahren" [ref=e594] [cursor=pointer]:
          - /url: /de-de/terms-and-policies/complaints-procedures
  - button [ref=e595] [cursor=pointer]
  - alert [ref=e597]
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