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
Received string:    "https://capitalcom.onelink.me/dooT/?cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
      - generic [ref=e8]:
        - strong [ref=e9]: 80.96% of retail investor accounts lose money when trading CFDs with this provider.
        - text: You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /en-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Trading" [ref=e20]:
            - button "Trading" [ref=e21]:
              - generic [ref=e22]: Trading
          - button "Markets" [ref=e23]:
            - button "Markets" [ref=e24]:
              - generic [ref=e25]: Markets
          - link "Pricing" [ref=e28] [cursor=pointer]:
            - /url: /en-int/ways-to-trade/fees-and-charges
          - button "About" [ref=e29]:
            - button "About" [ref=e30]:
              - generic [ref=e31]: About
        - button "en" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: en
      - generic [ref=e36]:
        - button "Log In" [ref=e37] [cursor=pointer]: Log In
        - button "Open account" [ref=e38] [cursor=pointer]: Open account
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "In a market built for noise, we build for better decisions" [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: Global
              - text: CFD trading platform
              - text: 6,500+ instruments
            - button "Open an account" [ref=e54] [cursor=pointer]: Open an account
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /en-int/trading-platforms/mobile-apps
            - link "IOS" [ref=e59] [cursor=pointer]:
              - /url: /en-int/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /en-int/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /en-int/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /en-int/trading-platforms/trading-view
            - link "Web Terminal" [ref=e63] [cursor=pointer]:
              - /url: /en-int/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "Supported locally. Connected globally." [level=2] [ref=e67]:
            - generic [ref=e68]: Supported locally.
            - text: Connected globally.
          - paragraph [ref=e70]: Authorised and regulated by the Securities Commission of The Bahamas (the SCB)
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "6,500+ instruments. One decision environment" [level=2] [ref=e77]:
              - text: 6,500+ instruments.
              - text: One decision environment
            - link "Explore CFD markets" [ref=e78] [cursor=pointer]:
              - /url: /en-int/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "Commodities" [ref=e84] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "Crypto" [ref=e89] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "Forex" [ref=e94] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "Shares" [ref=e99] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "Bonds" [ref=e104] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "Indices" [ref=e114] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "Interest rates" [ref=e119] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "Commodities" [ref=e124] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "Crypto" [ref=e129] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "Forex" [ref=e134] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "Shares" [ref=e139] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "Bonds" [ref=e144] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "Indices" [ref=e154] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "Interest rates" [ref=e159] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "Commodities" [ref=e164] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "Crypto" [ref=e169] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "Forex" [ref=e174] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "Shares" [ref=e179] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "Bonds" [ref=e184] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "Indices" [ref=e194] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "Interest rates" [ref=e199] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "Every screen. One system." [level=2] [ref=e206]:
          - text: Every screen.
          - generic [ref=e207]: One system.
        - paragraph [ref=e209]: Multiple platforms, all markets, any device. Your trading infrastructure.
        - generic [ref=e211]:
          - button "Get the app" [ref=e212] [cursor=pointer]: Get the app
          - link "Trade on desktop" [ref=e213] [cursor=pointer]:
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
        - heading "A clear cost structure before you commit" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "We earn through spreads on executed trades" [level=3] [ref=e223]
              - paragraph [ref=e225]: Transparent before the position.
            - listitem [ref=e226]:
              - heading "No deposit or withdrawal fees" [level=3] [ref=e227]
              - paragraph [ref=e229]: Trusted payments. Bank transfers, cards, digital wallets.
          - paragraph [ref=e232]:
            - text: Our full fee structure is available on our
            - link "Charges and fees page." [ref=e233] [cursor=pointer]:
              - /url: /en-int/ways-to-trade/fees-and-charges
    - generic [ref=e234]:
      - generic [ref=e236]:
        - img "risk graph 1" [ref=e238]
        - img "risk graph 2" [ref=e240]
      - generic [ref=e241]:
        - generic [ref=e243]:
          - heading "Most traders lose money" [level=2] [ref=e245]
          - heading "Markets play a part" [level=2] [ref=e247]
          - heading "Decisions make the difference" [level=2] [ref=e249]
        - generic [ref=e250]:
          - generic [ref=e252]:
            - heading "Set while calm." [level=2] [ref=e253]
            - heading "Active under pressure." [level=2] [ref=e254]
          - generic [ref=e255]:
            - generic [ref=e256]:
              - heading "Set stop-loss before trade" [level=3] [ref=e257]
              - img "trading" [ref=e259]
            - generic [ref=e260]:
              - heading "Select leverage" [level=3] [ref=e261]
              - img "cfd" [ref=e263]
              - img "leverage" [ref=e265]
            - generic [ref=e266]:
              - heading "Confirm order" [level=3] [ref=e267]
              - img "bottomSheet" [ref=e269]
    - generic [ref=e270]:
      - generic [ref=e271]:
        - heading "Discipline is visible. So is trust." [level=2] [ref=e273]:
          - text: Discipline is visible.
          - text: So is trust.
        - generic [ref=e274]:
          - img "Award" [ref=e277]
          - generic [ref=e278]:
            - img "Secondary phone" [ref=e281]
            - img "Main phone" [ref=e284]
      - list [ref=e290]:
        - listitem [ref=e291]:
          - link "4.7 App Store 1,000+ reviews" [ref=e292] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e293]:
              - generic [ref=e294]:
                - generic [ref=e295]: "4.7"
                - generic [ref=e296]: App Store
              - generic [ref=e297]: 1,000+ reviews
        - listitem [ref=e298]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e299] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e300]:
              - generic [ref=e301]:
                - generic [ref=e302]: "4.6"
                - generic [ref=e303]: Google Play
              - generic [ref=e304]: 79,000+ reviews
        - listitem [ref=e305]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e306] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e307]:
              - generic [ref=e308]:
                - generic [ref=e309]: "4.5"
                - generic [ref=e310]: TradingView
              - generic [ref=e311]: 29,000+ reviews
        - listitem [ref=e312]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e313] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e314]:
              - generic [ref=e315]:
                - generic [ref=e316]: "4.6"
                - generic [ref=e317]: Trustpilot
              - generic [ref=e318]: 15,000+ reviews
        - listitem [ref=e319]:
          - link "4.7 App Store 1,000+ reviews" [ref=e320] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e321]:
              - generic [ref=e322]:
                - generic [ref=e323]: "4.7"
                - generic [ref=e324]: App Store
              - generic [ref=e325]: 1,000+ reviews
        - listitem [ref=e326]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e327] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e328]:
              - generic [ref=e329]:
                - generic [ref=e330]: "4.6"
                - generic [ref=e331]: Google Play
              - generic [ref=e332]: 79,000+ reviews
        - listitem [ref=e333]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e334] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e335]:
              - generic [ref=e336]:
                - generic [ref=e337]: "4.5"
                - generic [ref=e338]: TradingView
              - generic [ref=e339]: 29,000+ reviews
        - listitem [ref=e340]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e341] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e342]:
              - generic [ref=e343]:
                - generic [ref=e344]: "4.6"
                - generic [ref=e345]: Trustpilot
              - generic [ref=e346]: 15,000+ reviews
        - listitem [ref=e347]:
          - link "4.7 App Store 1,000+ reviews" [ref=e348] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e349]:
              - generic [ref=e350]:
                - generic [ref=e351]: "4.7"
                - generic [ref=e352]: App Store
              - generic [ref=e353]: 1,000+ reviews
        - listitem [ref=e354]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e355] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e356]:
              - generic [ref=e357]:
                - generic [ref=e358]: "4.6"
                - generic [ref=e359]: Google Play
              - generic [ref=e360]: 79,000+ reviews
        - listitem [ref=e361]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e362] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e363]:
              - generic [ref=e364]:
                - generic [ref=e365]: "4.5"
                - generic [ref=e366]: TradingView
              - generic [ref=e367]: 29,000+ reviews
        - listitem [ref=e368]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e369] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e370]:
              - generic [ref=e371]:
                - generic [ref=e372]: "4.6"
                - generic [ref=e373]: Trustpilot
              - generic [ref=e374]: 15,000+ reviews
  - contentinfo [ref=e376]:
    - generic [ref=e377]:
      - link "Capital.com" [ref=e378] [cursor=pointer]:
        - /url: /en-int
        - img [ref=e379]
      - generic [ref=e383]:
        - link [ref=e384] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e385] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e389] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e390]:
        - link "App Store" [ref=e391] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [active] [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=39a08814-54f0-4fad-9b06-f6d5fc91cd35&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e394]:
      - generic [ref=e395]:
        - generic [ref=e396]:
          - generic [ref=e397]:
            - generic [ref=e398]: "Country / Region:"
            - button "Hong Kong" [ref=e399] [cursor=pointer]:
              - generic [ref=e401]: Hong Kong
          - generic [ref=e402]: •
          - generic [ref=e403]:
            - generic [ref=e404]: "Language:"
            - button "English" [ref=e405] [cursor=pointer]:
              - generic [ref=e406]: English
        - generic [ref=e407]:
          - generic [ref=e408]: "Also you can contact us:"
          - link "+442080899989" [ref=e411] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e412]: "+442080899989"
            - strong
          - generic [ref=e413]: •
          - link "support@capital.com" [ref=e415] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e416]: support@capital.com
      - generic [ref=e417]:
        - generic [ref=e418]:
          - strong [ref=e420]: Trading
          - generic [ref=e421]:
            - generic [ref=e422]:
              - generic [ref=e423]: Trading
              - generic [ref=e424]:
                - link "Trade CFDs" [ref=e426] [cursor=pointer]:
                  - /url: /en-int/ways-to-trade/cfd-trading
                - link "Get demo account" [ref=e428] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/demo-account
                - link "Get pro account" [ref=e430] [cursor=pointer]:
                  - /url: /en-int/professional
                - link "24/5 index CFD trading" [ref=e432] [cursor=pointer]:
                  - /url: /en-int/ways-to-trade/24h-trading
            - generic [ref=e433]:
              - generic [ref=e434]: Platforms
              - generic [ref=e435]:
                - link "Web platform" [ref=e437] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/web-platform
                - link "Mobile app" [ref=e439] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/mobile-apps
            - generic [ref=e440]:
              - generic [ref=e441]: Integrations
              - generic [ref=e442]:
                - link "TradingView" [ref=e444] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/trading-view
                - link "MT4" [ref=e446] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/mt4
                - link "MT5" [ref=e448] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/mt5
                - link "AI Integration" [ref=e450] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/ai-integration
                - link "API access" [ref=e452] [cursor=pointer]:
                  - /url: /en-int/trading-platforms/api-development-guide
            - generic [ref=e453]:
              - generic [ref=e454]: Learn
              - generic [ref=e455]:
                - link "Trading strategies" [ref=e457] [cursor=pointer]:
                  - /url: /en-int/learn/trading-strategies
                - link "Technical analysis" [ref=e459] [cursor=pointer]:
                  - /url: /en-int/learn/technical-analysis
                - link "Trading psychology" [ref=e461] [cursor=pointer]:
                  - /url: /en-int/learn/trading-psychology
                - link "All resources" [ref=e463] [cursor=pointer]:
                  - /url: /en-int/learn
                - link "Market guides" [ref=e465] [cursor=pointer]:
                  - /url: /en-int/learn/market-guides
                - link "Glossary" [ref=e467] [cursor=pointer]:
                  - /url: /en-int/learn/glossary
                - link "IPO Trading" [ref=e469] [cursor=pointer]:
                  - /url: /en-int/learn/ipo
            - generic [ref=e470]:
              - generic [ref=e471]: Trading tools
              - link "Tools & calculators" [ref=e474] [cursor=pointer]:
                - /url: /en-int/tools-and-calculators
        - generic [ref=e475]:
          - strong [ref=e477]: Markets
          - generic [ref=e478]:
            - generic [ref=e479]:
              - generic [ref=e480]: Our markets
              - generic [ref=e481]:
                - link "Markets overview" [ref=e483] [cursor=pointer]:
                  - /url: /en-int/markets
                - link "Shares" [ref=e485] [cursor=pointer]:
                  - /url: /en-int/markets/shares
                - link "Forex" [ref=e487] [cursor=pointer]:
                  - /url: /en-int/markets/forex
                - link "Indices" [ref=e489] [cursor=pointer]:
                  - /url: /en-int/markets/indices
                - link "Commodities" [ref=e491] [cursor=pointer]:
                  - /url: /en-int/markets/commodities
                - link "Cryptocurrencies" [ref=e493] [cursor=pointer]:
                  - /url: /en-int/markets/cryptocurrencies
                - link "Bonds" [ref=e495] [cursor=pointer]:
                  - /url: /en-int/markets/bonds
                - link "Interest rates" [ref=e497] [cursor=pointer]:
                  - /url: /en-int/markets/interest-rates
            - generic [ref=e498]:
              - generic [ref=e499]: Market info
              - generic [ref=e500]:
                - link "Market analysis" [ref=e502] [cursor=pointer]:
                  - /url: /en-int/analysis
                - link "Finance news" [ref=e504] [cursor=pointer]:
                  - /url: /en-int/news
        - link "Pricing" [ref=e507] [cursor=pointer]:
          - /url: /en-int/ways-to-trade/fees-and-charges
          - strong [ref=e508]: Pricing
        - generic [ref=e509]:
          - strong [ref=e511]: About
          - generic [ref=e512]:
            - generic [ref=e513]:
              - generic [ref=e514]: Who we are
              - generic [ref=e515]:
                - link "Company" [ref=e517] [cursor=pointer]:
                  - /url: /en-int/about-us
                - link "Our offices" [ref=e519] [cursor=pointer]:
                  - /url: /en-int/about-us/our-offices
                - link "Press centre" [ref=e521] [cursor=pointer]:
                  - /url: /en-int/media-centre
                - link "Investor Relations" [ref=e523] [cursor=pointer]:
                  - /url: /en-int/about-us/investor-relations
                - link "Is Capital.com safe?" [ref=e525] [cursor=pointer]:
                  - /url: /en-int/security-measures
                - link "Our business model" [ref=e527] [cursor=pointer]:
                  - /url: /en-int/about-us/how-capital-makes-money
            - generic [ref=e528]:
              - generic [ref=e529]: Work with us
              - generic [ref=e530]:
                - link "Careers" [ref=e532] [cursor=pointer]:
                  - /url: /en-int/about-us/careers
                - link "Partnerships" [ref=e534] [cursor=pointer]:
                  - /url: /en-int/partnerships
                - link "Refer a friend" [ref=e536] [cursor=pointer]:
                  - /url: /en-int/refer-a-friend
            - generic [ref=e537]:
              - generic [ref=e538]: Help
              - generic [ref=e539]:
                - link "Help centre" [ref=e541] [cursor=pointer]:
                  - /url: /en-int/help
                - link "Client vulnerability" [ref=e543] [cursor=pointer]:
                  - /url: /en-int/help/client-vulnerability
                - link "Contact us" [ref=e545] [cursor=pointer]:
                  - /url: /en-int/contact-us
            - generic [ref=e546]:
              - generic [ref=e547]: Legal
              - generic [ref=e548]:
                - link "Terms & policies" [ref=e550] [cursor=pointer]:
                  - /url: /en-int/terms-and-policies
                - link "Complaints" [ref=e552] [cursor=pointer]:
                  - /url: /en-int/help/complaints
    - generic [ref=e554]:
      - paragraph [ref=e555]:
        - text: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
        - generic [ref=e556]:
          - strong [ref=e557]: 80.96% of retail investor accounts lose money when trading CFDs with this provider.
          - text: You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
      - paragraph [ref=e558]
      - paragraph [ref=e559]: "Capital Com Online Investments Ltd is a limited liability company with company number 209236B. Capital Com Online Investments Ltd is a Company registered in the Commonwealth of The Bahamas and authorised by the Securities Commission of The Bahamas with license number SIA-F245. The Company’s registered office is at #3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas."
    - generic [ref=e560]:
      - paragraph [ref=e561]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e562]:
        - link "Sitemap" [ref=e563] [cursor=pointer]:
          - /url: /en-int/sitemap
        - link "Cookie Settings" [ref=e564] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /en-int
        - link "Terms and Policies" [ref=e565] [cursor=pointer]:
          - /url: /en-int/terms-and-policies
        - link "Complaints Procedure (SCB)" [ref=e566] [cursor=pointer]:
          - /url: /en-int/help/complaints
  - button [ref=e567] [cursor=pointer]
  - alert [ref=e569]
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