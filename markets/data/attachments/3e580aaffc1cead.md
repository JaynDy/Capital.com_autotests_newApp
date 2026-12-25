# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> interestRates page | tradingInstrument | longPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 2000ms exceeded.
Call log:
  - waiting for locator('tbody tr').nth(2).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gSmMd">…</div> intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="nWCRMG_wrap">…</div> from <div class="ibKxCq_mbXl componentsContainer">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gSmMd">…</div> intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="text-accord">CFDs are complex instruments and come with a high…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="nWCRMG_wrap">…</div> from <div class="ibKxCq_mbXl componentsContainer">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gSmMd">…</div> intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
  - generic [ref=e37]:
    - paragraph [ref=e40]:
      - generic [ref=e41]:
        - link "Home" [ref=e42] [cursor=pointer]:
          - /url: /en-au
        - text: •
      - generic [ref=e43]:
        - link "Markets overview" [ref=e44] [cursor=pointer]:
          - /url: /en-au/markets
        - text: •
      - generic [ref=e45]:
        - link "Interest rates" [ref=e46] [cursor=pointer]:
          - /url: /en-au/markets/interest-rates
        - text: •
      - text: Euribor Future
    - generic [ref=e47]:
      - generic [ref=e50]:
        - generic [ref=e52]:
          - heading "Trade Euribor Future - FEIU2027 CFD" [level=1] [ref=e54]
          - button "Add to favourite" [ref=e55] [cursor=pointer]: Add to favourite
        - generic [ref=e56]:
          - generic [ref=e58]:
            - strong [ref=e59]: Market is not available at the moment
            - generic [ref=e60]:
              - text: Market information is presented
              - text: as of 2026-12-24T12:07:39+00:00
          - generic [ref=e65]:
            - strong [ref=e66]: Trading Conditions
            - table [ref=e67]:
              - rowgroup [ref=e68]:
                - 'row "Type This financial market is available for CFD trading. Learn more about: CFDs CFD" [ref=e69]':
                  - 'cell "Type This financial market is available for CFD trading. Learn more about: CFDs CFD" [ref=e70]':
                    - generic [ref=e71]:
                      - generic [ref=e72] [cursor=pointer]:
                        - generic [ref=e74]: Type
                        - generic [ref=e77]:
                          - generic [ref=e78]: This financial market is available for CFD trading.
                          - generic [ref=e79]:
                            - generic [ref=e80]: "Learn more about:"
                            - link "CFDs" [ref=e81]:
                              - /url: /en-au/ways-to-trade/cfd-trading
                              - generic [ref=e82]: CFDs
                      - generic [ref=e83]: CFD
                - row "Spread 0.02" [ref=e84]:
                  - cell "Spread" [ref=e85]
                  - cell "0.02" [ref=e86]
                - row "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~ €4,000.00 Go to platform -0.01096%" [ref=e87]:
                  - cell "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~ €4,000.00 Go to platform" [ref=e88]:
                    - generic [ref=e89] [cursor=pointer]:
                      - generic [ref=e91]: Long position overnight funding adjustment
                      - generic [ref=e93]:
                        - strong [ref=e94]: Long position overnight funding adjustment
                        - table [ref=e96]
                        - separator [ref=e97]
                        - generic [ref=e98]:
                          - table [ref=e99]:
                            - rowgroup [ref=e100]:
                              - row "Margin. Your investment €1,000.00" [ref=e101]:
                                - cell "Margin. Your investment" [ref=e102]:
                                  - generic [ref=e103]: Margin. Your investment
                                - cell "€1,000.00" [ref=e105]
                              - row "Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55)" [ref=e106]:
                                - cell "Overnight funding adjustment Charges from full value of position" [ref=e107]:
                                  - generic [ref=e108]:
                                    - text: Overnight funding adjustment
                                    - generic [ref=e110]: Charges from full value of position
                                - cell "-0.01096 % (-€0.55)" [ref=e111]:
                                  - generic [ref=e112]: "-0.01096 %"
                                  - generic [ref=e113]: (-€0.55)
                          - paragraph [ref=e114]:
                            - strong [ref=e115]: Trade size with leverage ~ €5,000.00
                          - paragraph [ref=e116]:
                            - strong [ref=e117]: Money from leverage ~ €4,000.00
                        - separator [ref=e118]
                        - link "Go to platform" [ref=e120]:
                          - /url: ""
                          - generic [ref=e121]: Go to platform
                  - cell "-0.01096%" [ref=e122]:
                    - generic [ref=e123]: "-0.01096%"
                - row "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~ €4,000.00 Go to platform -0.01096%" [ref=e124]:
                  - cell "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~ €4,000.00 Go to platform" [ref=e125]:
                    - generic [ref=e126] [cursor=pointer]:
                      - generic [ref=e128]: Short position overnight funding adjustment
                      - generic [ref=e130]:
                        - strong [ref=e131]: Short position overnight funding adjustment
                        - table [ref=e133]
                        - separator [ref=e134]
                        - generic [ref=e135]:
                          - table [ref=e136]:
                            - rowgroup [ref=e137]:
                              - row "Margin. Your investment €1,000.00" [ref=e138]:
                                - cell "Margin. Your investment" [ref=e139]:
                                  - generic [ref=e140]: Margin. Your investment
                                - cell "€1,000.00" [ref=e142]
                              - row "Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55)" [ref=e143]:
                                - cell "Overnight funding adjustment Charges from full value of position" [ref=e144]:
                                  - generic [ref=e145]:
                                    - text: Overnight funding adjustment
                                    - generic [ref=e147]: Charges from full value of position
                                - cell "-0.01096 % (-€0.55)" [ref=e148]:
                                  - generic [ref=e149]: "-0.01096 %"
                                  - generic [ref=e150]: (-€0.55)
                          - paragraph [ref=e151]:
                            - strong [ref=e152]: Trade size with leverage ~ €5,000.00
                          - paragraph [ref=e153]:
                            - strong [ref=e154]: Money from leverage ~ €4,000.00
                        - separator [ref=e155]
                        - link "Go to platform" [ref=e157]:
                          - /url: ""
                          - generic [ref=e158]: Go to platform
                  - cell "-0.01096%" [ref=e159]:
                    - generic [ref=e160]: "-0.01096%"
                - row "Overnight funding adjustment time 22:00 (UTC)" [ref=e161]:
                  - cell "Overnight funding adjustment time" [ref=e162]
                  - cell "22:00 (UTC)" [ref=e163]
                - row "Currency EUR" [ref=e164]:
                  - cell "Currency" [ref=e165]
                  - cell "EUR" [ref=e166]
                - row "Min traded quantity 0.1" [ref=e167]:
                  - cell "Min traded quantity" [ref=e168]
                  - cell "0.1" [ref=e169]
                - row "Margin 20.00%" [ref=e170]:
                  - cell "Margin" [ref=e171]
                  - cell "20.00%" [ref=e172]:
                    - generic [ref=e173]: 20.00%
                - row "Stock exchange" [ref=e174]:
                  - cell "Stock exchange" [ref=e175]
                  - cell [ref=e176]
                - row "Commission on trade1 0%" [ref=e177]:
                  - cell "Commission on trade1" [ref=e178]:
                    - text: Commission on trade
                    - superscript [ref=e179]: "1"
                  - cell "0%" [ref=e180]
                - row "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details. 0.1%" [ref=e181]:
                  - cell "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details." [ref=e182]:
                    - generic [ref=e183] [cursor=pointer]:
                      - generic [ref=e185]: Guaranteed stop premium
                      - generic [ref=e188]:
                        - text: A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the
                        - link "Charges and Fees" [ref=e189]:
                          - /url: /en-au/ways-to-trade/fees-and-charges
                        - text: section of our website for more details.
                  - cell "0.1%" [ref=e190]:
                    - generic [ref=e191]: 0.1%
            - paragraph [ref=e192]:
              - generic [ref=e193]:
                - superscript [ref=e194]: "1"
                - text: Our charge for executing your trade is the spread, the difference between the buy and sell price. Please consult the
                - link "Charges and Fees" [ref=e195] [cursor=pointer]:
                  - /url: https://capital.com/en-au/ways-to-trade/fees-and-charges
                - text: section of our website for further information
      - generic [ref=e197]:
        - main [ref=e198]:
          - generic [ref=e200]:
            - heading "Trade Euribor Future - FEIU2027" [level=2] [ref=e201]
            - text: Euribor - Sep 2027
        - complementary [ref=e202]:
          - generic [ref=e203]:
            - generic [ref=e205]:
              - strong [ref=e206]: Related markets
              - generic [ref=e207]: Tracking the stocks, indices, and assets making major moves.
              - generic [ref=e211]:
                - button "Most traded markets" [ref=e212]: Most traded markets
                - button "Top risers" [ref=e213] [cursor=pointer]: Top risers
                - button "Top fallers" [ref=e214] [cursor=pointer]: Top fallers
                - button "Most volatile" [ref=e215] [cursor=pointer]: Most volatile
              - generic [ref=e216]:
                - generic [ref=e218]:
                  - generic [ref=e219]:
                    - generic [ref=e221]:
                      - link "Euribor - Sep 2027" [ref=e222] [cursor=pointer]:
                        - /url: /en-au/markets/interest-rates/euribor-sep-2027
                      - generic [ref=e223]: "96.79"
                    - button "Trade" [ref=e224] [cursor=pointer]
                  - generic [ref=e227]: 0.00%
                - generic [ref=e232]:
                  - generic [ref=e234]:
                    - link "3-month SONIA - Jun 2027" [ref=e235] [cursor=pointer]:
                      - /url: /en-au/markets/interest-rates/3-month-sonia-jun-2027
                    - generic [ref=e236]: "95.4800"
                  - button "Trade" [ref=e237] [cursor=pointer]
                - generic [ref=e240]:
                  - generic [ref=e242]:
                    - link "Euribor - Mar 2027" [ref=e243] [cursor=pointer]:
                      - /url: /en-au/markets/interest-rates/euribor-future
                    - generic [ref=e244]: "96.91"
                  - button "Trade" [ref=e245] [cursor=pointer]
                - generic [ref=e248]:
                  - generic [ref=e250]:
                    - link "3-month SONIA - Mar 2027" [ref=e251] [cursor=pointer]:
                      - /url: /en-au/markets/interest-rates/3-month-sonia-future-4
                    - generic [ref=e252]: "95.6475"
                  - button "Trade" [ref=e253] [cursor=pointer]
                - generic [ref=e256]:
                  - generic [ref=e258]:
                    - link "Euribor - Jun 2027" [ref=e259] [cursor=pointer]:
                      - /url: /en-au/markets/interest-rates/euribor-jun-2027
                    - generic [ref=e260]: "96.81"
                  - button "Trade" [ref=e261] [cursor=pointer]
            - text: Share prices are indicative and may differ from live market prices.
      - generic [ref=e262]:
        - generic [ref=e263]:
          - heading "User feedback and ratings" [level=2] [ref=e266]
          - generic [ref=e267]:
            - generic [ref=e269]:
              - link "2025-07-01 Victor Flemming Nandwa Søder Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again." [ref=e270] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e273]: 2025-07-01
                - strong [ref=e274]: Victor Flemming Nandwa Søder
                - paragraph [ref=e276]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
              - link "2025-07-01 Perry Reineke I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months." [ref=e278] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e281]: 2025-07-01
                - strong [ref=e282]: Perry Reineke
                - paragraph [ref=e284]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
              - link "2025-06-27 Gio Gvazava Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike." [ref=e286] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e289]: 2025-06-27
                - strong [ref=e290]: Gio Gvazava
                - paragraph [ref=e292]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
              - link "2025-06-22 Douglas Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow." [ref=e294] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e297]: 2025-06-22
                - strong [ref=e298]: Douglas
                - paragraph [ref=e300]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
              - link "2025-06-19 foobarbeer I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox." [ref=e302] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e305]: 2025-06-19
                - strong [ref=e306]: foobarbeer
                - paragraph [ref=e308]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
              - link "2025-06-19 Casaubon70 Love the TV integration. Makes traders life smooth and comfortable." [ref=e310] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e313]: 2025-06-19
                - strong [ref=e314]: Casaubon70
                - paragraph [ref=e316]: Love the TV integration. Makes traders life smooth and comfortable.
              - link "2025-06-19 dgogidze7 I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️" [ref=e318] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e321]: 2025-06-19
                - strong [ref=e322]: dgogidze7
                - paragraph [ref=e324]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
              - link "2025-05-30 Brigman Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue." [ref=e326] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e329]: 2025-05-30
                - strong [ref=e330]: Brigman
                - paragraph [ref=e332]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
              - link "2025-05-24 Radioilluminati I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!" [ref=e334] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e337]: 2025-05-24
                - strong [ref=e338]: Radioilluminati
                - paragraph [ref=e340]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
              - link "2025-04-29 dmjnoor This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one" [ref=e342] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e345]: 2025-04-29
                - strong [ref=e346]: dmjnoor
                - paragraph [ref=e348]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
              - link "2025-05-20 GemzT I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!" [ref=e350] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e353]: 2025-05-20
                - strong [ref=e354]: GemzT
                - paragraph [ref=e356]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
              - link "2025-03-24 Debbie P The best trading company I've found so far and so easy to use." [ref=e358] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e361]: 2025-03-24
                - strong [ref=e362]: Debbie P
                - paragraph [ref=e364]: The best trading company I've found so far and so easy to use.
              - link "2025-02-06 Nouman Butt User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite." [ref=e366] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e369]: 2025-02-06
                - strong [ref=e370]: Nouman Butt
                - paragraph [ref=e372]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
            - paragraph [ref=e374]: Showing our 4 & 5 star reviews.
          - generic [ref=e376]:
            - link "4.5" [ref=e377] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e380]: "4.5"
            - link "Ratings and Reviews 4.7" [ref=e383] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e385]: Ratings and Reviews
              - strong [ref=e387]: "4.7"
            - link "Ratings and Reviews 4.6" [ref=e390] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e392]: Ratings and Reviews
              - strong [ref=e394]: "4.6"
            - link "4.6" [ref=e397] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e400]: "4.6"
        - generic [ref=e404]:
          - generic [ref=e405]:
            - heading "Ready to join a leading broker?" [level=2] [ref=e406]
            - generic [ref=e407]: Join our community of traders worldwide
          - generic [ref=e408]:
            - button "1. Create your account" [ref=e410] [cursor=pointer]
            - generic [ref=e413]: 1. Create your account
            - generic [ref=e414]: 2. Make your first deposit
            - generic [ref=e415]: 3. Start when you’re ready
        - generic [ref=e417]:
          - paragraph [ref=e418]:
            - text: Start trading CFDs
            - link "FEIU2027" [ref=e419] [cursor=pointer]:
              - /url: /en-au/markets/interest-rates/euribor-sep-2027
          - generic [ref=e420]:
            - generic [ref=e422]: "96.77"
            - generic [ref=e424]: "96.79"
          - button "Get started" [ref=e425] [cursor=pointer]
          - button "Close sticky trading bar" [ref=e426] [cursor=pointer]
  - contentinfo [ref=e428]:
    - generic [ref=e429]:
      - link "Capital.com" [ref=e430] [cursor=pointer]:
        - /url: /en-au
        - img [ref=e431]
      - generic [ref=e435]:
        - link [ref=e436] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcomau/
        - link [ref=e437] [cursor=pointer]:
          - /url: https://twitter.com/Capitalcomau
        - link [ref=e438] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com
        - link [ref=e439] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcomau/
        - link [ref=e440] [cursor=pointer]:
          - /url: https://www.youtube.com/@capital.com.australia5770
      - generic [ref=e441]:
        - link "App Store" [ref=e442] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e443] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e444] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=5b0c3fbf-13e0-482d-8e4d-d4e5a2d5c0c0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e445]:
      - generic [ref=e446]:
        - generic [ref=e447]:
          - generic [ref=e448]:
            - generic [ref=e449]: "Country / Region:"
            - button "Australia" [ref=e450] [cursor=pointer]:
              - generic [ref=e452]: Australia
          - generic [ref=e453]: •
          - generic [ref=e454]:
            - generic [ref=e455]: "Language:"
            - button "English" [ref=e456] [cursor=pointer]:
              - generic [ref=e457]: English
        - generic [ref=e458]:
          - generic [ref=e459]: "Also you can contact us:"
          - link "+61 3 8658 0539" [ref=e462] [cursor=pointer]:
            - /url: tel:+61 3 8658 0539
            - strong [ref=e463]: +61 3 8658 0539
            - strong
          - generic [ref=e464]: •
          - link "support.au@capital.com" [ref=e466] [cursor=pointer]:
            - /url: mailto:support.au@capital.com
            - strong [ref=e467]: support.au@capital.com
      - generic [ref=e468]:
        - generic [ref=e469]:
          - strong [ref=e471]: Trading
          - generic [ref=e472]:
            - generic [ref=e473]:
              - generic [ref=e474]: Trading
              - generic [ref=e475]:
                - link "Trade CFDs" [ref=e477] [cursor=pointer]:
                  - /url: /en-au/ways-to-trade/cfd-trading
                - link "Get demo account" [ref=e479] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/demo-account
                - link "Get pro account" [ref=e481] [cursor=pointer]:
                  - /url: /en-au/professional
                - link "Corporate account" [ref=e483] [cursor=pointer]:
                  - /url: /en-au/corporate-accounts
                - link "Premium services" [ref=e485] [cursor=pointer]:
                  - /url: /en-au/ways-to-trade/premium-services
                - link "24/5 index CFD trading" [ref=e487] [cursor=pointer]:
                  - /url: /en-au/ways-to-trade/24h-trading
            - generic [ref=e488]:
              - generic [ref=e489]: Platforms
              - generic [ref=e490]:
                - link "Web platform" [ref=e492] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/web-platform
                - link "Mobile app" [ref=e494] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/mobile-apps
            - generic [ref=e495]:
              - generic [ref=e496]: Integrations
              - generic [ref=e497]:
                - link "TradingView" [ref=e499] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/trading-view
                - link "MT5" [ref=e501] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/mt5
                - link "AI Integration" [ref=e503] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/ai-integration
                - link "API access" [ref=e505] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/api-development-guide
                - link "MT4" [ref=e507] [cursor=pointer]:
                  - /url: /en-au/trading-platforms/mt4
            - generic [ref=e508]:
              - generic [ref=e509]: Learn
              - generic [ref=e510]:
                - link "Trading strategies" [ref=e512] [cursor=pointer]:
                  - /url: /en-au/learn/trading-strategies
                - link "Technical analysis" [ref=e514] [cursor=pointer]:
                  - /url: /en-au/learn/technical-analysis
                - link "Trading psychology" [ref=e516] [cursor=pointer]:
                  - /url: /en-au/learn/trading-psychology
                - link "All resources" [ref=e518] [cursor=pointer]:
                  - /url: /en-au/learn
                - link "Market guides" [ref=e520] [cursor=pointer]:
                  - /url: /en-au/learn/market-guides
                - link "Glossary" [ref=e522] [cursor=pointer]:
                  - /url: /en-au/learn/glossary
                - link "IPO trading" [ref=e524] [cursor=pointer]:
                  - /url: /en-au/learn/ipo
        - generic [ref=e525]:
          - strong [ref=e527]: Markets
          - generic [ref=e528]:
            - generic [ref=e529]:
              - generic [ref=e530]: Our markets
              - generic [ref=e531]:
                - link "Markets overview" [ref=e533] [cursor=pointer]:
                  - /url: /en-au/markets
                - link "Shares" [ref=e535] [cursor=pointer]:
                  - /url: /en-au/markets/shares
                - link "Forex" [ref=e537] [cursor=pointer]:
                  - /url: /en-au/markets/forex
                - link "Indices" [ref=e539] [cursor=pointer]:
                  - /url: /en-au/markets/indices
                - link "Commodities" [ref=e541] [cursor=pointer]:
                  - /url: /en-au/markets/commodities
                - link "Cryptocurrencies" [ref=e543] [cursor=pointer]:
                  - /url: /en-au/markets/cryptocurrencies
                - link "Bonds" [ref=e545] [cursor=pointer]:
                  - /url: /en-au/markets/bonds
                - link "Interest rates" [ref=e547] [cursor=pointer]:
                  - /url: /en-au/markets/interest-rates
            - generic [ref=e548]:
              - generic [ref=e549]: Market info
              - link "Market analysis" [ref=e552] [cursor=pointer]:
                - /url: /en-au/analysis
        - link "Pricing" [ref=e555] [cursor=pointer]:
          - /url: /en-au/ways-to-trade/fees-and-charges
          - strong [ref=e556]: Pricing
        - generic [ref=e557]:
          - strong [ref=e559]: About
          - generic [ref=e560]:
            - generic [ref=e561]:
              - generic [ref=e562]: Who we are
              - generic [ref=e563]:
                - link "Company" [ref=e565] [cursor=pointer]:
                  - /url: /en-au/about-us
                - link "Our offices" [ref=e567] [cursor=pointer]:
                  - /url: /en-au/about-us/our-offices
                - link "Press centre" [ref=e569] [cursor=pointer]:
                  - /url: /en-au/media-centre
                - link "Annual review" [ref=e571] [cursor=pointer]:
                  - /url: /annual-review-2025-global
                - link "Investor Relations" [ref=e573] [cursor=pointer]:
                  - /url: /en-au/about-us/investor-relations
                - link "Is Capital.com safe?" [ref=e575] [cursor=pointer]:
                  - /url: /en-au/security-measures
                - link "Our business model" [ref=e577] [cursor=pointer]:
                  - /url: /en-au/about-us/how-capital-makes-money
            - generic [ref=e578]:
              - generic [ref=e579]: Work with us
              - link "Careers" [ref=e582] [cursor=pointer]:
                - /url: /en-au/about-us/careers
            - generic [ref=e583]:
              - generic [ref=e584]: Help
              - generic [ref=e585]:
                - link "Help centre" [ref=e587] [cursor=pointer]:
                  - /url: /en-au/help
                - link "Client vulnerability" [ref=e589] [cursor=pointer]:
                  - /url: /en-au/help/client-vulnerability
                - link "Contact us" [ref=e591] [cursor=pointer]:
                  - /url: /en-au/contact-us
            - generic [ref=e592]:
              - generic [ref=e593]: Legal
              - generic [ref=e594]:
                - link "Terms & policies" [ref=e596] [cursor=pointer]:
                  - /url: /en-au/terms-and-policies
                - link "Complaints" [ref=e598] [cursor=pointer]:
                  - /url: /en-au/help/complaints
    - generic [ref=e600]:
      - paragraph [ref=e601]:
        - text: CFDs are complex leveraged instruments and come with a high risk of losing money. These products are not suitable for everyone and you should therefore consider your objectives, financial situation, needs and experience with these products before investing in them. Our
        - link "Product Disclosure Statement" [ref=e602] [cursor=pointer]:
          - /url: https://capital.com/product-disclosure-statement-asic
        - text: (PDS) and
        - link "Target Market Determination" [ref=e603] [cursor=pointer]:
          - /url: https://capital.com/target-market-determination-asic
        - text: provides important information about our products and who our products are more likely to be suited to. Capital.com does not provide financial or investment advice and you should seek independent advice if you are unsure of the risks or whether our products are suitable for you.
      - paragraph [ref=e604]
      - paragraph [ref=e605]: Capital Com Australia Pty Ltd (ABN 47 625 601 489) is a company registered in Australia and regulated by the Australian Securities and Investments Commission (ASIC) under AFSL 513393.
    - generic [ref=e606]:
      - paragraph [ref=e607]: © 2026 Capital Com Australia Pty Ltd
      - generic [ref=e608]:
        - link "Sitemap" [ref=e609] [cursor=pointer]:
          - /url: /en-au/sitemap
        - link "Cookie Settings" [ref=e610] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e611] [cursor=pointer]:
          - /url: /en-au/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e612] [cursor=pointer]:
          - /url: /en-au/terms-and-policies
        - link "Complaints Procedure CCAU" [ref=e613] [cursor=pointer]:
          - /url: /en-au/help/complaints
  - button [ref=e614] [cursor=pointer]
  - alert [ref=e616]: Trade Euribor Future - FEIU2027 CFD
```

# Test source

```ts
  28  |         `Invalid locator type: ${typeof locatorConfig}. Value: ${JSON.stringify(locatorConfig)}`,
  29  |       );
  30  |     }
  31  | 
  32  |     if (typeof locatorConfig === "function") {
  33  |       return locatorConfig(this.page);
  34  |     }
  35  | 
  36  |     if (
  37  |       locatorConfig.startsWith(":scope") ||
  38  |       locatorConfig.startsWith("xpath=")
  39  |     ) {
  40  |       return this.root.locator(locatorConfig);
  41  |     }
  42  | 
  43  |     return this.page.locator(locatorConfig);
  44  |   }
  45  | 
  46  |   getActionLocator(actionName) {
  47  |     return this.resolveLocator(this.actions[actionName].locator);
  48  |   }
  49  | 
  50  |   getHelper(helperName) {
  51  |     return this.resolveLocator(this.helpers[helperName]);
  52  |   }
  53  | 
  54  |   async runSetup() {
  55  |     if (!this.setup) {
  56  |       return;
  57  |     }
  58  | 
  59  |     await this.setup({
  60  |       page: this.page,
  61  |       getHelper: this.getHelper.bind(this),
  62  |     });
  63  |   }
  64  | 
  65  |   async runActionSetup(actionName) {
  66  |     const action = this.actions[actionName];
  67  | 
  68  |     if (!action?.setup) {
  69  |       return;
  70  |     }
  71  | 
  72  |     await action.setup({
  73  |       page: this.page,
  74  |       getHelper: this.getHelper.bind(this),
  75  |     });
  76  | 
  77  |     // console.log("ACTION SETUP DONE:", actionName);
  78  |     // console.log("URL:", this.page.url());
  79  |   }
  80  | 
  81  |   async click(actionName, { waitForNewPage = false } = {}) {
  82  |     console.log("START CLICK", actionName);
  83  | 
  84  |     await this.runSetup();
  85  |     await this.runActionSetup(actionName);
  86  | 
  87  |     const action = this.actions[actionName];
  88  |     let locator = this.getActionLocator(actionName);
  89  | 
  90  |     if (action.locatorIndex !== undefined) {
  91  |       locator = locator.nth(action.locatorIndex);
  92  |     }
  93  | 
  94  |     const count = await locator.count();
  95  |     console.log("COUNT", actionName, count);
  96  | 
  97  |     if (action.optional && count === 0) {
  98  |       return { skipped: true };
  99  |     }
  100 | 
  101 |     await expect(locator).toBeVisible();
  102 |     await expect(locator).toBeEnabled();
  103 | 
  104 |     let newPagePromise;
  105 | 
  106 |     if (waitForNewPage) {
  107 |       // newPagePromise = this.page.context().waitForEvent("page");
  108 |       newPagePromise = this.page.waitForEvent("popup");
  109 |     }
  110 | 
  111 |     // console.log(
  112 |     //   await locator.evaluate((el) => {
  113 |     //     const rect = el.getBoundingClientRect();
  114 |     //     const center = {
  115 |     //       x: rect.left + rect.width / 2,
  116 |     //       y: rect.top + rect.height / 2,
  117 |     //     };
  118 | 
  119 |     //     return {
  120 |     //       text: el.textContent,
  121 |     //       center,
  122 |     //       elementAtPoint: document.elementFromPoint(center.x, center.y)
  123 |     //         ?.outerHTML,
  124 |     //     };
  125 |     //   }),
  126 |     // );
  127 | 
> 128 |     await locator.click({ timeout: 2000 });
      |                   ^ TimeoutError: locator.click: Timeout 2000ms exceeded.
  129 |     const newPage = newPagePromise ? await newPagePromise : null;
  130 | 
  131 |     return { skipped: false, locator, newPage };
  132 |   }
  133 | }
  134 | 
```