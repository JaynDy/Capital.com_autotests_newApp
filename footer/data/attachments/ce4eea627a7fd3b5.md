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
    - generic [ref=e7]: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. You should consider whether you understand how CFDs work and can afford the risks.
    - generic [ref=e9]:
      - link "Capital.com" [ref=e10] [cursor=pointer]:
        - /url: /en-au
        - img [ref=e11]
      - generic [ref=e16]:
        - navigation [ref=e17]:
          - button "Trading" [ref=e18]:
            - button "Trading" [ref=e19]:
              - generic [ref=e20]: Trading
          - button "Markets" [ref=e21]:
            - button "Markets" [ref=e22]:
              - generic [ref=e23]: Markets
          - link "Pricing" [ref=e26] [cursor=pointer]:
            - /url: /en-au/ways-to-trade/fees-and-charges
          - button "About" [ref=e27]:
            - button "About" [ref=e28]:
              - generic [ref=e29]: About
        - button "en" [ref=e30] [cursor=pointer]:
          - generic [ref=e32]: en
      - generic [ref=e34]:
        - button "Log In" [ref=e35] [cursor=pointer]: Log In
        - button "Open account" [ref=e36] [cursor=pointer]: Open account
  - generic [ref=e39]:
    - generic [ref=e40]:
      - generic [ref=e41]:
        - generic [ref=e46]:
          - generic [ref=e48]:
            - heading "In a market built for noise, we build for better decisions" [level=1] [ref=e49]
            - generic [ref=e51]:
              - text: Global
              - text: CFD trading platform
              - text: 6,500+ instruments
            - button "Open an account" [ref=e52] [cursor=pointer]: Open an account
          - generic [ref=e53]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e55]:
            - link "Android" [ref=e56] [cursor=pointer]:
              - /url: /en-au/trading-platforms/mobile-apps
            - link "IOS" [ref=e57] [cursor=pointer]:
              - /url: /en-au/trading-platforms/mobile-apps
            - link "MT4" [ref=e58] [cursor=pointer]:
              - /url: /en-au/trading-platforms/mt4
            - link "MT5" [ref=e59] [cursor=pointer]:
              - /url: /en-au/trading-platforms/mt5
            - link "TradingView" [ref=e60] [cursor=pointer]:
              - /url: /en-au/trading-platforms/trading-view
            - link "Web Terminal" [ref=e61] [cursor=pointer]:
              - /url: /en-au/trading-platforms/web-platform
        - generic [ref=e64]:
          - heading "Supported locally. Connected globally." [level=2] [ref=e65]:
            - generic [ref=e66]: Supported locally.
            - text: Connected globally.
          - paragraph [ref=e68]: Licensed and regulated by the Australian Securities and Investments Commission (ASIC)
      - generic [ref=e70]:
        - img "MarketsFeature background" [ref=e72]
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "6,500+ instruments. One decision environment" [level=2] [ref=e75]:
              - text: 6,500+ instruments.
              - text: One decision environment
            - link "Explore CFD markets" [ref=e76] [cursor=pointer]:
              - /url: /en-au/markets
          - list [ref=e80]:
            - listitem [ref=e81]:
              - button "Commodities" [ref=e82] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e85]
            - listitem [ref=e86]:
              - button "Crypto" [ref=e87] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e90]
            - listitem [ref=e91]:
              - button "Forex" [ref=e92] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e95]
            - listitem [ref=e96]:
              - button "Shares" [ref=e97] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e100]
            - listitem [ref=e101]:
              - button "Bonds" [ref=e102] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e105]
            - listitem [ref=e106]:
              - button "ETF" [ref=e107] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e110]
            - listitem [ref=e111]:
              - button "Indices" [ref=e112] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e115]
            - listitem [ref=e116]:
              - button "Interest rates" [ref=e117] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e120]
            - listitem [ref=e121]:
              - button "Commodities" [ref=e122] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e125]
            - listitem [ref=e126]:
              - button "Crypto" [ref=e127] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e130]
            - listitem [ref=e131]:
              - button "Forex" [ref=e132] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e135]
            - listitem [ref=e136]:
              - button "Shares" [ref=e137] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e140]
            - listitem [ref=e141]:
              - button "Bonds" [ref=e142] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e145]
            - listitem [ref=e146]:
              - button "ETF" [ref=e147] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e150]
            - listitem [ref=e151]:
              - button "Indices" [ref=e152] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e155]
            - listitem [ref=e156]:
              - button "Interest rates" [ref=e157] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e160]
            - listitem [ref=e161]:
              - button "Commodities" [ref=e162] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e165]
            - listitem [ref=e166]:
              - button "Crypto" [ref=e167] [cursor=pointer]:
                - heading "Crypto" [level=3] [ref=e170]
            - listitem [ref=e171]:
              - button "Forex" [ref=e172] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e175]
            - listitem [ref=e176]:
              - button "Shares" [ref=e177] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e180]
            - listitem [ref=e181]:
              - button "Bonds" [ref=e182] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e185]
            - listitem [ref=e186]:
              - button "ETF" [ref=e187] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e190]
            - listitem [ref=e191]:
              - button "Indices" [ref=e192] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e195]
            - listitem [ref=e196]:
              - button "Interest rates" [ref=e197] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e200]
    - generic [ref=e201]:
      - generic [ref=e203]:
        - heading "Every screen. One system." [level=2] [ref=e204]:
          - text: Every screen.
          - generic [ref=e205]: One system.
        - paragraph [ref=e207]: Multiple platforms, all markets, any device. Your trading infrastructure.
        - generic [ref=e209]:
          - button "Get the app" [ref=e210] [cursor=pointer]: Get the app
          - link "Trade on desktop" [ref=e211] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e212]:
      - img "PricingScreen background" [ref=e214]
      - generic [ref=e216]:
        - heading "A clear cost structure before you commit" [level=2] [ref=e217]
        - generic [ref=e218]:
          - list [ref=e219]:
            - listitem [ref=e220]:
              - heading "We earn through spreads on executed trades" [level=3] [ref=e221]
              - paragraph [ref=e223]: Transparent before the position.
            - listitem [ref=e224]:
              - heading "No deposit or withdrawal fees" [level=3] [ref=e225]
              - paragraph [ref=e227]: Trusted payments. Bank transfers, cards, digital wallets.
          - generic [ref=e229]:
            - paragraph [ref=e230]: Our full fee structure is available on our
            - paragraph [ref=e231]:
              - link "Charges and fees page." [ref=e232] [cursor=pointer]:
                - /url: /en-au/ways-to-trade/fees-and-charges
    - generic [ref=e233]:
      - generic [ref=e235]:
        - img "risk graph 1" [ref=e237]
        - img "risk graph 2" [ref=e239]
      - generic [ref=e240]:
        - generic [ref=e242]:
          - heading "Most traders lose money" [level=2] [ref=e244]
          - heading "Markets play a part" [level=2] [ref=e246]
          - heading "Decisions make the difference" [level=2] [ref=e248]
        - generic [ref=e249]:
          - generic [ref=e251]:
            - heading "Set while calm." [level=2] [ref=e252]
            - heading "Active under pressure." [level=2] [ref=e253]
          - generic [ref=e254]:
            - generic [ref=e255]:
              - heading "Set stop-loss before trade" [level=3] [ref=e256]
              - img "trading" [ref=e258]
            - generic [ref=e259]:
              - heading "Select leverage" [level=3] [ref=e260]
              - img "cfd" [ref=e262]
              - img "leverage" [ref=e264]
            - generic [ref=e265]:
              - heading "Confirm order" [level=3] [ref=e266]
              - img "bottomSheet" [ref=e268]
    - generic [ref=e269]:
      - generic [ref=e270]:
        - heading "Discipline is visible. So is trust." [level=2] [ref=e272]:
          - text: Discipline is visible.
          - text: So is trust.
        - generic [ref=e273]:
          - img "Award" [ref=e276]
          - generic [ref=e277]:
            - img "Secondary phone" [ref=e280]
            - img "Main phone" [ref=e283]
      - list [ref=e289]:
        - listitem [ref=e290]:
          - link "4.7 App Store 1,000+ reviews" [ref=e291] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e292]:
              - generic [ref=e293]:
                - generic [ref=e294]: "4.7"
                - generic [ref=e295]: App Store
              - generic [ref=e296]: 1,000+ reviews
        - listitem [ref=e297]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e298] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e299]:
              - generic [ref=e300]:
                - generic [ref=e301]: "4.6"
                - generic [ref=e302]: Google Play
              - generic [ref=e303]: 79,000+ reviews
        - listitem [ref=e304]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e305] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e306]:
              - generic [ref=e307]:
                - generic [ref=e308]: "4.5"
                - generic [ref=e309]: TradingView
              - generic [ref=e310]: 29,000+ reviews
        - listitem [ref=e311]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e312] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e313]:
              - generic [ref=e314]:
                - generic [ref=e315]: "4.6"
                - generic [ref=e316]: Trustpilot
              - generic [ref=e317]: 15,000+ reviews
        - listitem [ref=e318]:
          - link "4.7 App Store 1,000+ reviews" [ref=e319] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e320]:
              - generic [ref=e321]:
                - generic [ref=e322]: "4.7"
                - generic [ref=e323]: App Store
              - generic [ref=e324]: 1,000+ reviews
        - listitem [ref=e325]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e326] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e327]:
              - generic [ref=e328]:
                - generic [ref=e329]: "4.6"
                - generic [ref=e330]: Google Play
              - generic [ref=e331]: 79,000+ reviews
        - listitem [ref=e332]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e333] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e334]:
              - generic [ref=e335]:
                - generic [ref=e336]: "4.5"
                - generic [ref=e337]: TradingView
              - generic [ref=e338]: 29,000+ reviews
        - listitem [ref=e339]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e340] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e341]:
              - generic [ref=e342]:
                - generic [ref=e343]: "4.6"
                - generic [ref=e344]: Trustpilot
              - generic [ref=e345]: 15,000+ reviews
        - listitem [ref=e346]:
          - link "4.7 App Store 1,000+ reviews" [ref=e347] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e348]:
              - generic [ref=e349]:
                - generic [ref=e350]: "4.7"
                - generic [ref=e351]: App Store
              - generic [ref=e352]: 1,000+ reviews
        - listitem [ref=e353]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e354] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e355]:
              - generic [ref=e356]:
                - generic [ref=e357]: "4.6"
                - generic [ref=e358]: Google Play
              - generic [ref=e359]: 79,000+ reviews
        - listitem [ref=e360]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e361] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e362]:
              - generic [ref=e363]:
                - generic [ref=e364]: "4.5"
                - generic [ref=e365]: TradingView
              - generic [ref=e366]: 29,000+ reviews
        - listitem [ref=e367]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e368] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e369]:
              - generic [ref=e370]:
                - generic [ref=e371]: "4.6"
                - generic [ref=e372]: Trustpilot
              - generic [ref=e373]: 15,000+ reviews
  - contentinfo [ref=e375]:
    - generic [ref=e376]:
      - link "Capital.com" [ref=e377] [cursor=pointer]:
        - /url: /en-au
        - img [ref=e378]
      - generic [ref=e382]:
        - link [ref=e383] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcomau/
        - link [ref=e384] [cursor=pointer]:
          - /url: https://twitter.com/Capitalcomau
        - link [ref=e385] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcomau/
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.youtube.com/@capital.com.australia5770
      - generic [ref=e388]:
        - link "App Store" [ref=e389] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e390] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e391] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e392]:
      - generic [ref=e393]:
        - generic [ref=e394]:
          - generic [ref=e395]:
            - generic [ref=e396]: "Country / Region:"
            - button "Australia" [ref=e397] [cursor=pointer]:
              - generic [ref=e399]: Australia
          - generic [ref=e400]: •
          - generic [ref=e401]:
            - generic [ref=e402]: "Language:"
            - button "English" [ref=e403] [cursor=pointer]:
              - generic [ref=e404]: English
        - generic [ref=e405]:
          - generic [ref=e406]: "Also you can contact us:"
          - link "+61 3 8658 0539" [ref=e409] [cursor=pointer]:
            - /url: tel:+61 3 8658 0539
            - strong [ref=e410]: +61 3 8658 0539
            - strong
          - generic [ref=e411]: •
          - link "support.au@capital.com" [ref=e413] [cursor=pointer]:
            - /url: mailto:support.au@capital.com
            - strong [ref=e414]: support.au@capital.com
      - generic [ref=e415]:
        - generic [ref=e416]:
          - strong [ref=e418]: Trading
          - generic [ref=e419]:
            - generic [ref=e420]:
              - generic [ref=e421]: Trading
              - generic [ref=e422]:
                - link "Trade CFDs" [ref=e424] [cursor=pointer]:
                  - /url: /en-au/ways-to-trade/cfd-trading
                - link "Get demo account" [ref=e426] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/demo-account
                - link "Get pro account" [ref=e428] [cursor=pointer]:
                  - /url: /en-au/professional
                - link "Corporate account" [ref=e430] [cursor=pointer]:
                  - /url: /en-au/corporate-accounts
                - link "Premium services" [ref=e432] [cursor=pointer]:
                  - /url: /en-au/ways-to-trade/premium-services
                - link "24/5 index CFD trading" [ref=e434] [cursor=pointer]:
                  - /url: /en-au/ways-to-trade/24h-trading
            - generic [ref=e435]:
              - generic [ref=e436]: Platforms
              - generic [ref=e437]:
                - link "Web platform" [ref=e439] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/web-platform
                - link "Mobile app" [ref=e441] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/mobile-apps
            - generic [ref=e442]:
              - generic [ref=e443]: Integrations
              - generic [ref=e444]:
                - link "TradingView" [ref=e446] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/trading-view
                - link "MT5" [ref=e448] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/mt5
                - link "AI Integration" [ref=e450] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/ai-integration
                - link "API access" [ref=e452] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/api-development-guide
                - link "MT4" [ref=e454] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/mt4
            - generic [ref=e455]:
              - generic [ref=e456]: Learn
              - generic [ref=e457]:
                - link "Trading strategies" [ref=e459] [cursor=pointer]:
                  - /url: /en-au/learn/trading-strategies
                - link "Technical analysis" [ref=e461] [cursor=pointer]:
                  - /url: /en-au/learn/technical-analysis
                - link "Trading psychology" [ref=e463] [cursor=pointer]:
                  - /url: /en-au/learn/trading-psychology
                - link "All resources" [ref=e465] [cursor=pointer]:
                  - /url: /en-au/learn
                - link "Market guides" [ref=e467] [cursor=pointer]:
                  - /url: /en-au/learn/market-guides
                - link "Glossary" [ref=e469] [cursor=pointer]:
                  - /url: /en-au/learn/glossary
                - link "IPO trading" [ref=e471] [cursor=pointer]:
                  - /url: /en-au/learn/ipo
        - generic [ref=e472]:
          - strong [ref=e474]: Markets
          - generic [ref=e475]:
            - generic [ref=e476]:
              - generic [ref=e477]: Our markets
              - generic [ref=e478]:
                - link "Markets overview" [ref=e480] [cursor=pointer]:
                  - /url: /en-au/markets
                - link "Shares" [ref=e482] [cursor=pointer]:
                  - /url: /en-au/markets/shares
                - link "Forex" [ref=e484] [cursor=pointer]:
                  - /url: /en-au/markets/forex
                - link "Indices" [ref=e486] [cursor=pointer]:
                  - /url: /en-au/markets/indices
                - link "Commodities" [ref=e488] [cursor=pointer]:
                  - /url: /en-au/markets/commodities
                - link "Cryptocurrencies" [ref=e490] [cursor=pointer]:
                  - /url: /en-au/markets/cryptocurrencies
                - link "Bonds" [ref=e492] [cursor=pointer]:
                  - /url: /en-au/markets/bonds
                - link "Interest rates" [ref=e494] [cursor=pointer]:
                  - /url: /en-au/markets/interest-rates
            - generic [ref=e495]:
              - generic [ref=e496]: Market info
              - link "Market analysis" [ref=e499] [cursor=pointer]:
                - /url: /en-au/analysis
        - link "Pricing" [ref=e502] [cursor=pointer]:
          - /url: /en-au/ways-to-trade/fees-and-charges
          - strong [ref=e503]: Pricing
        - generic [ref=e504]:
          - strong [ref=e506]: About
          - generic [ref=e507]:
            - generic [ref=e508]:
              - generic [ref=e509]: Who we are
              - generic [ref=e510]:
                - link "Company" [ref=e512] [cursor=pointer]:
                  - /url: /en-au/about-us
                - link "Our offices" [ref=e514] [cursor=pointer]:
                  - /url: /en-au/about-us/our-offices
                - link "Press centre" [ref=e516] [cursor=pointer]:
                  - /url: /en-au/media-centre
                - link "Annual review" [ref=e518] [cursor=pointer]:
                  - /url: /annual-review-2025-global
                - link "Investor Relations" [ref=e520] [cursor=pointer]:
                  - /url: /en-au/about-us/investor-relations
                - link "Is Capital.com safe?" [ref=e522] [cursor=pointer]:
                  - /url: /en-au/security-measures
                - link "Our business model" [ref=e524] [cursor=pointer]:
                  - /url: /en-au/about-us/how-capital-makes-money
            - generic [ref=e525]:
              - generic [ref=e526]: Work with us
              - link "Careers" [ref=e529] [cursor=pointer]:
                - /url: /en-au/about-us/careers
            - generic [ref=e530]:
              - generic [ref=e531]: Help
              - generic [ref=e532]:
                - link "Help centre" [ref=e534] [cursor=pointer]:
                  - /url: /en-au/help
                - link "Client vulnerability" [ref=e536] [cursor=pointer]:
                  - /url: /en-au/help/client-vulnerability
                - link "Contact us" [ref=e538] [cursor=pointer]:
                  - /url: /en-au/contact-us
            - generic [ref=e539]:
              - generic [ref=e540]: Legal
              - generic [ref=e541]:
                - link "Terms & policies" [ref=e543] [cursor=pointer]:
                  - /url: /en-au/terms-and-policies
                - link "Complaints" [ref=e545] [cursor=pointer]:
                  - /url: /en-au/help/complaints
    - generic [ref=e547]:
      - paragraph [ref=e548]:
        - text: CFDs are complex leveraged instruments and come with a high risk of losing money. These products are not suitable for everyone and you should therefore consider your objectives, financial situation, needs and experience with these products before investing in them. Our
        - link "Product Disclosure Statement" [ref=e549] [cursor=pointer]:
          - /url: https://capital.com/product-disclosure-statement-asic
        - text: (PDS) and
        - link "Target Market Determination" [ref=e550] [cursor=pointer]:
          - /url: https://capital.com/target-market-determination-asic
        - text: provides important information about our products and who our products are more likely to be suited to. Capital.com does not provide financial or investment advice and you should seek independent advice if you are unsure of the risks or whether our products are suitable for you.
      - paragraph [ref=e551]
      - paragraph [ref=e552]: Capital Com Australia Pty Ltd (ABN 47 625 601 489) is a company registered in Australia and regulated by the Australian Securities and Investments Commission (ASIC) under AFSL 513393.
    - generic [ref=e553]:
      - paragraph [ref=e554]: © 2026 Capital Com Australia Pty Ltd
      - generic [ref=e555]:
        - link "Sitemap" [ref=e556] [cursor=pointer]:
          - /url: /en-au/sitemap
        - link "Cookie Settings" [ref=e557] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e558] [cursor=pointer]:
          - /url: /en-au/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e559] [cursor=pointer]:
          - /url: /en-au/terms-and-policies
        - link "Complaints Procedure CCAU" [ref=e560] [cursor=pointer]:
          - /url: /en-au/help/complaints
  - button [ref=e561] [cursor=pointer]
  - alert [ref=e563]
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