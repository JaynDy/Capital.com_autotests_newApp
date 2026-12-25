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
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: Spread bets and CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
      - strong [ref=e8]: 69% of retail investor accounts lose money when trading spread bets and CFDs with this provider
      - text: . You should consider whether you understand how spread bets and CFDs work and whether you can afford to take the high risk of losing your money.
    - generic [ref=e10]:
      - link "Capital.com" [ref=e11] [cursor=pointer]:
        - /url: /en-gb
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
            - /url: /en-gb/ways-to-trade/fees-and-charges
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
              - /url: /en-gb/trading-platforms/mobile-apps
            - link "IOS" [ref=e58] [cursor=pointer]:
              - /url: /en-gb/trading-platforms/mobile-apps
            - link "MT4" [ref=e59] [cursor=pointer]:
              - /url: /en-gb/trading-platforms/mt4
            - link "TradingView" [ref=e60] [cursor=pointer]:
              - /url: /en-gb/trading-platforms/trading-view
            - link "Web Terminal" [ref=e61] [cursor=pointer]:
              - /url: /en-gb/trading-platforms/web-platform
        - generic [ref=e64]:
          - heading "Supported locally. Connected globally." [level=2] [ref=e65]:
            - generic [ref=e66]: Supported locally.
            - text: Connected globally.
          - paragraph [ref=e68]: Authorised and regulated by the Financial Conduct Authority (FCA)
      - generic [ref=e70]:
        - img "MarketsFeature background" [ref=e72]
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "6,500+ instruments. One decision environment" [level=2] [ref=e75]:
              - text: 6,500+ instruments.
              - text: One decision environment
            - link "Explore CFD markets" [ref=e76] [cursor=pointer]:
              - /url: /en-gb/markets
          - list [ref=e80]:
            - listitem [ref=e81]:
              - button "Commodities" [ref=e82] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e85]
            - listitem [ref=e86]:
              - button "Forex" [ref=e87] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e90]
            - listitem [ref=e91]:
              - button "Shares" [ref=e92] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e95]
            - listitem [ref=e96]:
              - button "Bonds" [ref=e97] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e100]
            - listitem [ref=e101]:
              - button "ETF" [ref=e102] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e105]
            - listitem [ref=e106]:
              - button "Indices" [ref=e107] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e110]
            - listitem [ref=e111]:
              - button "Interest rates" [ref=e112] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e115]
            - listitem [ref=e116]:
              - button "Commodities" [ref=e117] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e120]
            - listitem [ref=e121]:
              - button "Forex" [ref=e122] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e125]
            - listitem [ref=e126]:
              - button "Shares" [ref=e127] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e130]
            - listitem [ref=e131]:
              - button "Bonds" [ref=e132] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e135]
            - listitem [ref=e136]:
              - button "ETF" [ref=e137] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e140]
            - listitem [ref=e141]:
              - button "Indices" [ref=e142] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e145]
            - listitem [ref=e146]:
              - button "Interest rates" [ref=e147] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e150]
            - listitem [ref=e151]:
              - button "Commodities" [ref=e152] [cursor=pointer]:
                - heading "Commodities" [level=3] [ref=e155]
            - listitem [ref=e156]:
              - button "Forex" [ref=e157] [cursor=pointer]:
                - heading "Forex" [level=3] [ref=e160]
            - listitem [ref=e161]:
              - button "Shares" [ref=e162] [cursor=pointer]:
                - heading "Shares" [level=3] [ref=e165]
            - listitem [ref=e166]:
              - button "Bonds" [ref=e167] [cursor=pointer]:
                - heading "Bonds" [level=3] [ref=e170]
            - listitem [ref=e171]:
              - button "ETF" [ref=e172] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e175]
            - listitem [ref=e176]:
              - button "Indices" [ref=e177] [cursor=pointer]:
                - heading "Indices" [level=3] [ref=e180]
            - listitem [ref=e181]:
              - button "Interest rates" [ref=e182] [cursor=pointer]:
                - heading "Interest rates" [level=3] [ref=e185]
    - generic [ref=e186]:
      - generic [ref=e188]:
        - heading "Every screen. One system." [level=2] [ref=e189]:
          - text: Every screen.
          - generic [ref=e190]: One system.
        - paragraph [ref=e192]: Multiple platforms, all markets, any device. Your trading infrastructure.
        - generic [ref=e194]:
          - button "Get the app" [ref=e195] [cursor=pointer]: Get the app
          - link "Trade on desktop" [ref=e196] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e197]:
      - img "PricingScreen background" [ref=e199]
      - generic [ref=e201]:
        - heading "A clear cost structure before you commit" [level=2] [ref=e202]
        - generic [ref=e203]:
          - list [ref=e204]:
            - listitem [ref=e205]:
              - heading "We earn through spreads on executed trades" [level=3] [ref=e206]
              - paragraph [ref=e208]: Transparent before the position.
            - listitem [ref=e209]:
              - heading "No deposit or withdrawal fees" [level=3] [ref=e210]
              - paragraph [ref=e212]: Trusted payments. Bank transfers, cards, digital wallets.
          - generic [ref=e214]:
            - paragraph [ref=e215]: Our full fee structure is available on our
            - paragraph [ref=e216]:
              - link "Charges and fees page." [ref=e217] [cursor=pointer]:
                - /url: /en-gb/ways-to-trade/fees-and-charges
    - generic [ref=e218]:
      - generic [ref=e220]:
        - img "risk graph 1" [ref=e222]
        - img "risk graph 2" [ref=e224]
      - generic [ref=e225]:
        - generic [ref=e227]:
          - heading "Most traders lose money" [level=2] [ref=e229]
          - heading "Markets play a part" [level=2] [ref=e231]
          - heading "Decisions make the difference" [level=2] [ref=e233]
        - generic [ref=e234]:
          - generic [ref=e236]:
            - heading "Set while calm." [level=2] [ref=e237]
            - heading "Active under pressure." [level=2] [ref=e238]
          - generic [ref=e239]:
            - generic [ref=e240]:
              - heading "Set stop-loss before trade" [level=3] [ref=e241]
              - img "trading" [ref=e243]
            - generic [ref=e244]:
              - heading "Select leverage" [level=3] [ref=e245]
              - img "cfd" [ref=e247]
              - img "leverage" [ref=e249]
            - generic [ref=e250]:
              - heading "Confirm order" [level=3] [ref=e251]
              - img "bottomSheet" [ref=e253]
    - generic [ref=e254]:
      - generic [ref=e255]:
        - heading "Discipline is visible. So is trust." [level=2] [ref=e257]:
          - text: Discipline is visible.
          - text: So is trust.
        - generic [ref=e258]:
          - img "Award" [ref=e261]
          - generic [ref=e262]:
            - img "Secondary phone" [ref=e265]
            - img "Main phone" [ref=e268]
      - list [ref=e274]:
        - listitem [ref=e275]:
          - link "4.7 App Store 1,000+ reviews" [ref=e276] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e277]:
              - generic [ref=e278]:
                - generic [ref=e279]: "4.7"
                - generic [ref=e280]: App Store
              - generic [ref=e281]: 1,000+ reviews
        - listitem [ref=e282]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e283] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e284]:
              - generic [ref=e285]:
                - generic [ref=e286]: "4.6"
                - generic [ref=e287]: Google Play
              - generic [ref=e288]: 79,000+ reviews
        - listitem [ref=e289]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e290] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e291]:
              - generic [ref=e292]:
                - generic [ref=e293]: "4.5"
                - generic [ref=e294]: TradingView
              - generic [ref=e295]: 29,000+ reviews
        - listitem [ref=e296]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e297] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e298]:
              - generic [ref=e299]:
                - generic [ref=e300]: "4.6"
                - generic [ref=e301]: Trustpilot
              - generic [ref=e302]: 15,000+ reviews
        - listitem [ref=e303]:
          - link "4.7 App Store 1,000+ reviews" [ref=e304] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e305]:
              - generic [ref=e306]:
                - generic [ref=e307]: "4.7"
                - generic [ref=e308]: App Store
              - generic [ref=e309]: 1,000+ reviews
        - listitem [ref=e310]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e311] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e312]:
              - generic [ref=e313]:
                - generic [ref=e314]: "4.6"
                - generic [ref=e315]: Google Play
              - generic [ref=e316]: 79,000+ reviews
        - listitem [ref=e317]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e318] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e319]:
              - generic [ref=e320]:
                - generic [ref=e321]: "4.5"
                - generic [ref=e322]: TradingView
              - generic [ref=e323]: 29,000+ reviews
        - listitem [ref=e324]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e325] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e326]:
              - generic [ref=e327]:
                - generic [ref=e328]: "4.6"
                - generic [ref=e329]: Trustpilot
              - generic [ref=e330]: 15,000+ reviews
        - listitem [ref=e331]:
          - link "4.7 App Store 1,000+ reviews" [ref=e332] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e333]:
              - generic [ref=e334]:
                - generic [ref=e335]: "4.7"
                - generic [ref=e336]: App Store
              - generic [ref=e337]: 1,000+ reviews
        - listitem [ref=e338]:
          - link "4.6 Google Play 79,000+ reviews" [ref=e339] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e340]:
              - generic [ref=e341]:
                - generic [ref=e342]: "4.6"
                - generic [ref=e343]: Google Play
              - generic [ref=e344]: 79,000+ reviews
        - listitem [ref=e345]:
          - link "4.5 TradingView 29,000+ reviews" [ref=e346] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e347]:
              - generic [ref=e348]:
                - generic [ref=e349]: "4.5"
                - generic [ref=e350]: TradingView
              - generic [ref=e351]: 29,000+ reviews
        - listitem [ref=e352]:
          - link "4.6 Trustpilot 15,000+ reviews" [ref=e353] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e354]:
              - generic [ref=e355]:
                - generic [ref=e356]: "4.6"
                - generic [ref=e357]: Trustpilot
              - generic [ref=e358]: 15,000+ reviews
  - contentinfo [ref=e360]:
    - generic [ref=e361]:
      - link "Capital.com" [ref=e362] [cursor=pointer]:
        - /url: /en-gb
        - img [ref=e363]
      - generic [ref=e367]:
        - link "App Store" [ref=e368] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e369] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e370] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3398f644-c27e-4077-82fa-0ecd0161f0ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e371]:
      - generic [ref=e372]:
        - generic [ref=e373]:
          - generic [ref=e374]:
            - generic [ref=e375]: "Country / Region:"
            - button "United Kingdom" [ref=e376] [cursor=pointer]:
              - generic [ref=e378]: United Kingdom
          - generic [ref=e379]: •
          - generic [ref=e380]:
            - generic [ref=e381]: "Language:"
            - button "English" [ref=e382] [cursor=pointer]:
              - generic [ref=e383]: English
        - generic [ref=e384]:
          - generic [ref=e385]: "Also you can contact us:"
          - link "+442030978888" [ref=e388] [cursor=pointer]:
            - /url: tel:+442030978888
            - strong [ref=e389]: "+442030978888"
            - strong
          - generic [ref=e390]: •
          - link "support@capital.com" [ref=e392] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e393]: support@capital.com
      - generic [ref=e394]:
        - generic [ref=e395]:
          - strong [ref=e397]: Trading
          - generic [ref=e398]:
            - generic [ref=e399]:
              - generic [ref=e400]: Trading
              - generic [ref=e401]:
                - link "Trade CFDs" [ref=e403] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/cfd-trading
                - generic [ref=e404]:
                  - link "Spread betting" [ref=e405] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting
                  - link "Spread betting" [ref=e408] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting/uk-campaign
                - link "Get pro account" [ref=e410] [cursor=pointer]:
                  - /url: /en-gb/professional
                - link "Get demo account" [ref=e412] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/demo-account
                - link "1X" [ref=e414] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/1x
                - link "24/5 index CFD trading" [ref=e416] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/24h-trading
            - generic [ref=e417]:
              - generic [ref=e418]: Platforms
              - generic [ref=e419]:
                - link "Mobile app" [ref=e421] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mobile-apps
                - link "Web platform" [ref=e423] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/web-platform
            - generic [ref=e424]:
              - generic [ref=e425]: Integrations
              - generic [ref=e426]:
                - link "TradingView" [ref=e428] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/trading-view
                - link "MT4" [ref=e430] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mt4
                - link "API access" [ref=e432] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/api-development-guide
                - link "AI Integration" [ref=e434] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/ai-integration
            - generic [ref=e435]:
              - generic [ref=e436]: Learn
              - generic [ref=e437]:
                - link "Trading strategies" [ref=e439] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-strategies
                - link "Technical analysis" [ref=e441] [cursor=pointer]:
                  - /url: /en-gb/learn/technical-analysis
                - link "Trading psychology" [ref=e443] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-psychology
                - link "All resources" [ref=e445] [cursor=pointer]:
                  - /url: /en-gb/learn
                - link "Market guides" [ref=e447] [cursor=pointer]:
                  - /url: /en-gb/learn/market-guides
                - link "Glossary" [ref=e449] [cursor=pointer]:
                  - /url: /en-gb/learn/glossary
                - link "IPO Trading" [ref=e451] [cursor=pointer]:
                  - /url: /en-gb/learn/ipo
        - generic [ref=e452]:
          - strong [ref=e454]: Markets
          - generic [ref=e455]:
            - generic [ref=e456]:
              - generic [ref=e457]: Our markets
              - generic [ref=e458]:
                - link "Markets overview" [ref=e460] [cursor=pointer]:
                  - /url: /en-gb/markets
                - link "Shares" [ref=e462] [cursor=pointer]:
                  - /url: /en-gb/markets/shares
                - link "Forex" [ref=e464] [cursor=pointer]:
                  - /url: /en-gb/markets/forex
                - link "Indices" [ref=e466] [cursor=pointer]:
                  - /url: /en-gb/markets/indices
                - link "Commodities" [ref=e468] [cursor=pointer]:
                  - /url: /en-gb/markets/commodities
                - link "Bonds" [ref=e470] [cursor=pointer]:
                  - /url: /en-gb/markets/bonds
                - link "Interest rates" [ref=e472] [cursor=pointer]:
                  - /url: /en-gb/markets/interest-rates
            - generic [ref=e473]:
              - generic [ref=e474]: Market info
              - generic [ref=e475]:
                - link "Market analysis" [ref=e477] [cursor=pointer]:
                  - /url: /en-gb/analysis
                - link "Markets pricing" [ref=e479] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-our-markets-are-priced
        - link "Pricing" [ref=e482] [cursor=pointer]:
          - /url: /en-gb/ways-to-trade/fees-and-charges
          - strong [ref=e483]: Pricing
        - generic [ref=e484]:
          - strong [ref=e486]: About
          - generic [ref=e487]:
            - generic [ref=e488]:
              - generic [ref=e489]: Who we are
              - generic [ref=e490]:
                - link "Company" [ref=e492] [cursor=pointer]:
                  - /url: /en-gb/about-us
                - link "Our offices" [ref=e494] [cursor=pointer]:
                  - /url: /en-gb/about-us/our-offices
                - link "Press centre" [ref=e496] [cursor=pointer]:
                  - /url: /en-gb/media-centre
                - link "Investor Relations" [ref=e498] [cursor=pointer]:
                  - /url: /en-gb/about-us/investor-relations
                - link "Is capital.com safe?" [ref=e500] [cursor=pointer]:
                  - /url: /en-gb/security-measures
                - link "Our business model" [ref=e502] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-capital-makes-money
            - generic [ref=e503]:
              - generic [ref=e504]: Work with us
              - generic [ref=e505]:
                - link "Careers" [ref=e507] [cursor=pointer]:
                  - /url: /en-gb/about-us/careers
                - link "Partnerships" [ref=e509] [cursor=pointer]:
                  - /url: /en-gb/partnerships
            - generic [ref=e510]:
              - generic [ref=e511]: Help
              - generic [ref=e512]:
                - link "Help centre" [ref=e514] [cursor=pointer]:
                  - /url: /en-gb/help
                - link "Client vulnerability" [ref=e516] [cursor=pointer]:
                  - /url: /en-gb/help/client-vulnerability
                - link "Contact us" [ref=e518] [cursor=pointer]:
                  - /url: /en-gb/contact-us
            - generic [ref=e519]:
              - generic [ref=e520]: Legal
              - generic [ref=e521]:
                - link "Terms & policies" [ref=e523] [cursor=pointer]:
                  - /url: /en-gb/terms-and-policies
                - link "Complaints" [ref=e525] [cursor=pointer]:
                  - /url: /en-gb/help/complaints
    - generic [ref=e527]:
      - paragraph [ref=e528]: Risk warning
      - paragraph [ref=e529]:
        - strong [ref=e530]: All Trading involves risk.
        - text: Spread bets and CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
        - strong [ref=e531]: 69% of retail investor accounts lose money when trading spread bets and CFDs with this provider
        - text: . You should consider whether you understand how spread bets and CFDs work and whether you can afford to take the high risk of losing your money. Professional clients can lose more than they deposit. Please refer to our
        - link "Risk Disclosure Statement" [ref=e532] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-statement-fca
      - paragraph [ref=e533]:
        - text: 1X is a non-leveraged CFD. It is a derivative, and is therefore a complex product. The value of your investment can go down as well as up, and you may get back less than you invest.
        - text: Crypto Derivatives are not available to Retail clients registered with Capital Com (UK) Ltd.
        - text: The value of shares and ETFs bought through a share dealing account can fall as well as rise, which could mean getting back less than you originally put in. Past performance is no guarantee of future results.
        - text: The information contained herein is not intended for distribution to residents in any country where such distribution or use would contravene any local law or regulatory requirement.
      - paragraph [ref=e534]
      - paragraph [ref=e535]: Capital Com (UK) Limited (“CCUK”) is registered in England and Wales with company registration number 10506220. CCUK is Authorised and regulated by the Financial Conduct Authority (“FCA”), under registration number 793714.
    - generic [ref=e536]:
      - paragraph [ref=e537]: © 2026 Capital Com (UK) Limited
      - generic [ref=e538]:
        - link "Sitemap" [ref=e539] [cursor=pointer]:
          - /url: /en-gb/sitemap
        - link "Cookie settings" [ref=e540] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e541] [cursor=pointer]:
          - /url: /en-gb/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e542] [cursor=pointer]:
          - /url: /en-gb/terms-and-policies
        - link "Complaints Procedure (CCUK)" [ref=e543] [cursor=pointer]:
          - /url: /en-gb/help/complaints
  - button [ref=e544] [cursor=pointer]
  - alert [ref=e546]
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