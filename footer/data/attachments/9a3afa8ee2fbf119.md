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
Received string:    "https://capitalcom.onelink.me/dooT/?cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e8]: Capital Com MENA Securities Trading LLC is regulated by the Capital Market Authority.
    - generic [ref=e10]:
      - link "Capital.com" [ref=e11] [cursor=pointer]:
        - /url: /en-ae
        - img [ref=e12]
      - generic [ref=e17]:
        - navigation [ref=e18]:
          - button "Trading" [ref=e19]:
            - button "Trading" [ref=e20]:
              - generic [ref=e21]: Trading
          - button "Markets" [ref=e22]:
            - button "Markets" [ref=e23]:
              - generic [ref=e24]: Markets
          - link "Pricing" [ref=e27] [cursor=pointer]:
            - /url: /en-ae/ways-to-trade/fees-and-charges
          - button "About" [ref=e28]:
            - button "About" [ref=e29]:
              - generic [ref=e30]: About
        - button "en" [ref=e31] [cursor=pointer]:
          - generic [ref=e33]: en
      - generic [ref=e35]:
        - button "Log In" [ref=e36] [cursor=pointer]: Log In
        - button "Open account" [ref=e37] [cursor=pointer]: Open account
  - generic [ref=e40]:
    - generic [ref=e41]:
      - generic [ref=e42]:
        - generic [ref=e47]:
          - generic [ref=e49]:
            - heading "In a market built for noise, we build for better decisions" [level=1] [ref=e50]
            - generic [ref=e52]:
              - text: Global
              - text: CFD trading platform
              - text: 6,500+ instruments
            - button "Open an account" [ref=e53] [cursor=pointer]: Open an account
          - generic [ref=e54]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e56]:
            - link "Android" [ref=e57] [cursor=pointer]:
              - /url: /en-ae/trading-platforms/mobile-apps
            - link "iOS" [ref=e58] [cursor=pointer]:
              - /url: /en-ae/trading-platforms/mobile-apps
            - link "MT4" [ref=e59] [cursor=pointer]:
              - /url: /en-ae/trading-platforms/mt4
            - link "MT5" [ref=e60] [cursor=pointer]:
              - /url: /en-ae/trading-platforms/mt5
            - link "TradingView" [ref=e61] [cursor=pointer]:
              - /url: /en-ae/trading-platforms/trading-view
            - link "Web Terminal" [ref=e62] [cursor=pointer]:
              - /url: /en-ae/trading-platforms/web-platform
        - generic [ref=e65]:
          - heading "Supported locally. Connected globally." [level=2] [ref=e66]:
            - generic [ref=e67]: Supported locally.
            - text: Connected globally.
          - paragraph [ref=e69]: Authorised and regulated by the Capital Market Authority (CMA)
      - generic [ref=e71]:
        - img "MarketsFeature background" [ref=e73]
        - generic [ref=e74]:
          - generic [ref=e75]:
            - heading "6,500+ instruments. One decision environment" [level=2] [ref=e76]:
              - text: 6,500+ instruments.
              - text: One decision environment
            - link "Explore CFD markets" [ref=e77] [cursor=pointer]:
              - /url: /en-ae/markets
          - list [ref=e81]:
            - listitem [ref=e82]:
              - button "Commodities" [ref=e83] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e86]
            - listitem [ref=e87]:
              - button "Crypto" [ref=e88] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e91]
            - listitem [ref=e92]:
              - button "Forex" [ref=e93] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e96]
            - listitem [ref=e97]:
              - button "Shares" [ref=e98] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e101]
            - listitem [ref=e102]:
              - button "Bonds" [ref=e103] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e106]
            - listitem [ref=e107]:
              - button "ETF" [ref=e108] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e111]
            - listitem [ref=e112]:
              - button "Indices" [ref=e113] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e116]
            - listitem [ref=e117]:
              - button "Interest rates" [ref=e118] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e121]
            - listitem [ref=e122]:
              - button "Commodities" [ref=e123] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e126]
            - listitem [ref=e127]:
              - button "Crypto" [ref=e128] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e131]
            - listitem [ref=e132]:
              - button "Forex" [ref=e133] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e136]
            - listitem [ref=e137]:
              - button "Shares" [ref=e138] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e141]
            - listitem [ref=e142]:
              - button "Bonds" [ref=e143] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e146]
            - listitem [ref=e147]:
              - button "ETF" [ref=e148] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e151]
            - listitem [ref=e152]:
              - button "Indices" [ref=e153] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e156]
            - listitem [ref=e157]:
              - button "Interest rates" [ref=e158] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e161]
            - listitem [ref=e162]:
              - button "Commodities" [ref=e163] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e166]
            - listitem [ref=e167]:
              - button "Crypto" [ref=e168] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e171]
            - listitem [ref=e172]:
              - button "Forex" [ref=e173] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e176]
            - listitem [ref=e177]:
              - button "Shares" [ref=e178] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e181]
            - listitem [ref=e182]:
              - button "Bonds" [ref=e183] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e186]
            - listitem [ref=e187]:
              - button "ETF" [ref=e188] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e191]
            - listitem [ref=e192]:
              - button "Indices" [ref=e193] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e196]
            - listitem [ref=e197]:
              - button "Interest rates" [ref=e198] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e201]
    - generic [ref=e202]:
      - generic [ref=e204]:
        - heading "Every screen. One system." [level=2] [ref=e205]:
          - text: Every screen.
          - generic [ref=e206]: One system.
        - paragraph [ref=e208]: Multiple platforms, all markets, any device. Your trading infrastructure.
        - generic [ref=e210]:
          - button "Get the app" [ref=e211] [cursor=pointer]: Get the app
          - link "Trade on desktop" [ref=e212] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e213]:
      - img "PricingScreen background" [ref=e215]
      - generic [ref=e217]:
        - heading "A clear cost structure before you commit" [level=2] [ref=e218]
        - generic [ref=e219]:
          - list [ref=e220]:
            - listitem [ref=e221]:
              - heading "We earn through spreads on executed trades" [level=3] [ref=e222]
              - paragraph [ref=e224]: Transparent before the position.
            - listitem [ref=e225]:
              - heading "No deposit or withdrawal fees" [level=3] [ref=e226]
              - paragraph [ref=e228]: Trusted payments. Bank transfers, cards, digital wallets.
          - generic [ref=e230]:
            - paragraph [ref=e231]: Our full fee structure is available on our
            - paragraph [ref=e232]:
              - link "Charges and fees page." [ref=e233] [cursor=pointer]:
                - /url: /en-ae/ways-to-trade/fees-and-charges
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
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e293]:
              - generic [ref=e294]:
                - generic [ref=e295]: "4.7"
                - generic [ref=e296]: App Store
              - generic [ref=e297]: 1,000+ reviews
        - listitem [ref=e298]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e299] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e321]:
              - generic [ref=e322]:
                - generic [ref=e323]: "4.7"
                - generic [ref=e324]: App Store
              - generic [ref=e325]: 1,000+ reviews
        - listitem [ref=e326]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e327] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e349]:
              - generic [ref=e350]:
                - generic [ref=e351]: "4.7"
                - generic [ref=e352]: App Store
              - generic [ref=e353]: 1,000+ reviews
        - listitem [ref=e354]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e355] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
        - /url: /en-ae
        - img [ref=e379]
      - generic [ref=e383]:
        - link [ref=e384] [cursor=pointer]:
          - /url: https://twitter.com/capital_arabia
        - link [ref=e385] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcomarabia
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.youtube.com/@capital.com.287
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcomarabia?lang=en
      - generic [ref=e389]:
        - link "App Store" [ref=e390] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e391] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [active] [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=4a1d9ac3-df7c-48b9-9964-a7e80c2d069d&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e393]:
      - generic [ref=e394]:
        - generic [ref=e395]:
          - generic [ref=e396]:
            - generic [ref=e397]: "Country / Region:"
            - button "United Arab Emirates" [ref=e398] [cursor=pointer]:
              - generic [ref=e400]: United Arab Emirates
          - generic [ref=e401]: •
          - generic [ref=e402]:
            - generic [ref=e403]: "Language:"
            - button "English" [ref=e404] [cursor=pointer]:
              - generic [ref=e405]: English
        - generic [ref=e406]:
          - generic [ref=e407]: "Also you can contact us:"
          - link "+971 4 496 8000" [ref=e410] [cursor=pointer]:
            - /url: tel:+971 4 496 8000
            - strong [ref=e411]: +971 4 496 8000
            - strong
          - generic [ref=e412]: •
          - link "support@capital.com" [ref=e414] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e415]: support@capital.com
      - generic [ref=e416]:
        - generic [ref=e417]:
          - strong [ref=e419]: Trading
          - generic [ref=e420]:
            - generic [ref=e421]:
              - generic [ref=e422]: Trading
              - generic [ref=e423]:
                - link "Trade CFDs" [ref=e425] [cursor=pointer]:
                  - /url: /en-ae/ways-to-trade/cfd-trading
                - link "Get demo account" [ref=e427] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/demo-account
                - link "24/5 index CFD trading" [ref=e429] [cursor=pointer]:
                  - /url: /en-ae/ways-to-trade/24h-trading
            - generic [ref=e430]:
              - generic [ref=e431]: Platforms
              - generic [ref=e432]:
                - link "Web platform" [ref=e434] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/web-platform
                - link "Mobile app" [ref=e436] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/mobile-apps
            - generic [ref=e437]:
              - generic [ref=e438]: Integrations
              - generic [ref=e439]:
                - link "TradingView" [ref=e441] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/trading-view
                - link "MT4" [ref=e443] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/mt4
                - link "MT5" [ref=e445] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/mt5
                - link "API access" [ref=e447] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/api-development-guide
                - link "AI Integration" [ref=e449] [cursor=pointer]:
                  - /url: /en-ae/trading-platforms/ai-integration
            - generic [ref=e450]:
              - generic [ref=e451]: Learn
              - generic [ref=e452]:
                - link "Trading strategies" [ref=e454] [cursor=pointer]:
                  - /url: /en-ae/learn/trading-strategies
                - link "Technical analysis" [ref=e456] [cursor=pointer]:
                  - /url: /en-ae/learn/technical-analysis
                - link "Trading psychology" [ref=e458] [cursor=pointer]:
                  - /url: /en-ae/learn/trading-psychology
                - link "All resources" [ref=e460] [cursor=pointer]:
                  - /url: /en-ae/learn
                - link "Market guides" [ref=e462] [cursor=pointer]:
                  - /url: /en-ae/learn/market-guides
                - link "Glossary" [ref=e464] [cursor=pointer]:
                  - /url: /en-ae/learn/glossary
                - link "IPO Trading" [ref=e466] [cursor=pointer]:
                  - /url: /en-ae/learn/ipo
        - generic [ref=e467]:
          - strong [ref=e469]: Markets
          - generic [ref=e470]:
            - generic [ref=e471]:
              - generic [ref=e472]: Our markets
              - generic [ref=e473]:
                - link "Markets overview" [ref=e475] [cursor=pointer]:
                  - /url: /en-ae/markets
                - link "Forex" [ref=e477] [cursor=pointer]:
                  - /url: /en-ae/markets/forex
                - link "Shares" [ref=e479] [cursor=pointer]:
                  - /url: /en-ae/markets/shares
                - link "Indices" [ref=e481] [cursor=pointer]:
                  - /url: /en-ae/markets/indices
                - link "Commodities" [ref=e483] [cursor=pointer]:
                  - /url: /en-ae/markets/commodities
                - link "Cryptocurrencies" [ref=e485] [cursor=pointer]:
                  - /url: /en-ae/markets/cryptocurrencies
                - link "Bonds" [ref=e487] [cursor=pointer]:
                  - /url: /en-ae/markets/bonds
                - link "Interest rates" [ref=e489] [cursor=pointer]:
                  - /url: /en-ae/markets/interest-rates
            - generic [ref=e490]:
              - generic [ref=e491]: Market info
              - link "Market analysis" [ref=e494] [cursor=pointer]:
                - /url: /en-ae/analysis
        - link "Pricing" [ref=e497] [cursor=pointer]:
          - /url: /en-ae/ways-to-trade/fees-and-charges
          - strong [ref=e498]: Pricing
        - generic [ref=e499]:
          - strong [ref=e501]: About
          - generic [ref=e502]:
            - generic [ref=e503]:
              - generic [ref=e504]: Who we are
              - generic [ref=e505]:
                - link "Company" [ref=e507] [cursor=pointer]:
                  - /url: /en-ae/about-us
                - link "Our offices" [ref=e509] [cursor=pointer]:
                  - /url: /en-ae/about-us/our-offices
                - link "Press centre" [ref=e511] [cursor=pointer]:
                  - /url: /en-ae/media-centre
                - link "Annual review" [ref=e513] [cursor=pointer]:
                  - /url: /annual-review-2025-global
                - link "Investor Relations" [ref=e515] [cursor=pointer]:
                  - /url: /en-ae/about-us/investor-relations
                - link "Is capital.com safe?" [ref=e517] [cursor=pointer]:
                  - /url: /en-ae/security-measures
                - link "Our business model" [ref=e519] [cursor=pointer]:
                  - /url: /en-ae/about-us/how-capital-makes-money
            - generic [ref=e520]:
              - generic [ref=e521]: Work with us
              - generic [ref=e522]:
                - link "Careers" [ref=e524] [cursor=pointer]:
                  - /url: /en-ae/about-us/careers
                - link "Partnerships" [ref=e526] [cursor=pointer]:
                  - /url: /en-ae/partnerships
            - generic [ref=e527]:
              - generic [ref=e528]: Help
              - generic [ref=e529]:
                - link "Help centre" [ref=e531] [cursor=pointer]:
                  - /url: /en-ae/help
                - link "Client vulnerability" [ref=e533] [cursor=pointer]:
                  - /url: /en-ae/help/client-vulnerability
                - link "Contact us" [ref=e535] [cursor=pointer]:
                  - /url: /en-ae/contact-us
            - generic [ref=e536]:
              - generic [ref=e537]: Legal
              - generic [ref=e538]:
                - link "Terms & policies" [ref=e540] [cursor=pointer]:
                  - /url: /en-ae/terms-and-policies
                - link "Complaints" [ref=e542] [cursor=pointer]:
                  - /url: /en-ae/help/complaints
    - generic [ref=e544]:
      - paragraph [ref=e545]:
        - strong [ref=e546]: Over-the-counter leveraged derivative contracts, including contracts for difference and spot foreign exchange products are complex financial instruments and carries a high degree of risk of losing money rapidly due to leverage. Trading Over-the-Counter leveraged derivatives may not be suitable for all investors. Before engaging in any trading activities, you should carefully consider your investment objectives, risk tolerance, and financial situation. Please seek independent financial advice before trading if necessary.
      - paragraph [ref=e547]: Capital Com MENA Securities Trading L.L.C. is a limited liability company with company number 1994695. Capital Com MENA Securities Trading L.L.C. is a Company registered in Dubai, United Arab Emirates, and authorised by the Capital Market Authority with license number 20200000176. The company engages in financial and investment activities under Category One – Dealing in Securities which include (a) Financial Products dealer, (b) Trading broker in the international markets and (c) Trading broker of OTC derivatives and currencies in the spot market. The Company’s registered office is at Jumeirah Emirates Towers, Emirates Towers Offices, Level 24, Dubai, UAE. Capital Com MENA Securities Trading L.L.C. is an execution only service provider and does not provide investment advice. Capital Com MENA Securities Trading L.L.C. may publish general market commentary from time to time. Where it does, the material published does not constitute advice, or a solicitation, or a recommendation to a transaction in any financial instrument. Capital Com MENA Securities Trading L.L.C. accepts no responsibility for any use of the content presented and any consequences of that use. No representation or warranty is given as to the completeness of this information. Anyone acting on the information provided does so at their own risk. The information contained herein is not intended for distribution to residents in any country where such distribution or use would contravene any local law or regulatory requirement. Our products and services are not available to embargoed or sanctioned countries. The information is not intended for distribution to, or use by, any person in any country or jurisdiction where such distribution or use would be contrary to local law or regulation.
    - generic [ref=e548]:
      - paragraph [ref=e549]: © 2026 Capital Com Mena Securities Trading LLC
      - generic [ref=e550]:
        - link "Sitemap" [ref=e551] [cursor=pointer]:
          - /url: /en-ae/sitemap
        - link "Cookie Settings" [ref=e552] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e553] [cursor=pointer]:
          - /url: /en-ae/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e554] [cursor=pointer]:
          - /url: /en-ae/terms-and-policies
        - link "Complaints Procedure CCMENA" [ref=e555] [cursor=pointer]:
          - /url: /en-ae/help/complaints
  - button [ref=e556] [cursor=pointer]
  - alert [ref=e558]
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