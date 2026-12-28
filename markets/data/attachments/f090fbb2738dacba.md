# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> interestRates page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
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
    - <span class="">…</span> from <tr>…</tr> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="">…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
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
      - <span class="">…</span> from <tr>…</tr> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="">…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="">…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
  - generic [ref=e38]:
    - paragraph [ref=e41]:
      - generic [ref=e42]:
        - link "Home" [ref=e43] [cursor=pointer]:
          - /url: /en-gb
        - text: •
      - generic [ref=e44]:
        - link "Markets overview" [ref=e45] [cursor=pointer]:
          - /url: /en-gb/markets
        - text: •
      - generic [ref=e46]:
        - link "Interest rates" [ref=e47] [cursor=pointer]:
          - /url: /en-gb/markets/interest-rates
        - text: •
      - text: Euribor Future
    - generic [ref=e48]:
      - generic [ref=e51]:
        - generic [ref=e53]:
          - heading "Trade Euribor Future - FEIU2027 CFD" [level=1] [ref=e55]
          - button "Add to favourite" [ref=e56] [cursor=pointer]: Add to favourite
        - generic [ref=e57]:
          - generic [ref=e58]:
            - generic [ref=e59]:
              - generic [ref=e60]:
                - strong [ref=e61]: "96.75"
                - generic [ref=e62]: "-0.02%"
              - link [ref=e63] [cursor=pointer]:
                - /url: ""
            - generic [ref=e64]:
              - generic [ref=e65]:
                - generic [ref=e66]:
                  - button "1m" [ref=e67]
                  - button "5m" [ref=e68] [cursor=pointer]
                  - button "15m" [ref=e69] [cursor=pointer]
                  - button "30m" [ref=e70] [cursor=pointer]
                  - button "1h" [ref=e71] [cursor=pointer]
                  - button "4h" [ref=e72] [cursor=pointer]
                  - button "1d" [ref=e73] [cursor=pointer]
                  - button "1w" [ref=e74] [cursor=pointer]
                - img "FEIU2027" [ref=e76]
              - button "View detailed chart" [ref=e77] [cursor=pointer]
            - generic [ref=e78]:
              - generic [ref=e79]:
                - link "Sell 96.75" [ref=e80] [cursor=pointer]:
                  - /url: /instrument?id=5952189017118034
                  - text: Sell
                  - generic [ref=e81]: "96.75"
                - link "Buy 96.77" [ref=e82] [cursor=pointer]:
                  - /url: /instrument?id=5952189017118034
                  - text: Buy
                  - generic [ref=e83]: "96.77"
                - generic [ref=e84]: "0.02"
              - generic [ref=e85]:
                - generic [ref=e86]: "Low: 96.75"
                - generic [ref=e87]: "High: 96.79"
              - table [ref=e89]
              - generic [ref=e90]:
                - generic [ref=e91]:
                  - generic [ref=e92]: "Sellers:"
                  - generic [ref=e93]: 20%
                - generic [ref=e94]:
                  - generic [ref=e95]: "Buyers:"
                  - generic [ref=e96]: 80%
            - generic [ref=e97]:
              - button "Market Trading Hours (UTC)" [ref=e100]:
                - generic [ref=e102] [cursor=pointer]:
                  - paragraph [ref=e103]: Market Trading Hours (UTC)
                  - strong [ref=e104]: Open Now
              - strong [ref=e106]: Past performance is not a reliable indicator of future results. Share prices are indicative and may differ from live market prices.
          - generic [ref=e107]:
            - generic [ref=e109]:
              - button "Summary" [ref=e110]: Summary
              - button "Historical Data" [ref=e111] [cursor=pointer]: Historical Data
            - generic [ref=e115]:
              - strong [ref=e116]: Trading Conditions
              - table [ref=e117]:
                - rowgroup [ref=e118]:
                  - 'row "Type This financial market is available for CFD trading. Learn more about: CFDs CFD" [ref=e119]':
                    - 'cell "Type This financial market is available for CFD trading. Learn more about: CFDs CFD" [ref=e120]':
                      - generic [ref=e121]:
                        - generic [ref=e122] [cursor=pointer]:
                          - generic [ref=e124]: Type
                          - generic [ref=e127]:
                            - generic [ref=e128]: This financial market is available for CFD trading.
                            - generic [ref=e129]:
                              - generic [ref=e130]: "Learn more about:"
                              - link "CFDs" [ref=e131]:
                                - /url: /en-gb/ways-to-trade/cfd-trading
                                - generic [ref=e132]: CFDs
                        - generic [ref=e133]: CFD
                  - row "Spread 0.02" [ref=e134]:
                    - cell "Spread" [ref=e135]
                    - cell "0.02" [ref=e136]
                  - row "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~€4,000.00 Go to platform -0.01096%" [ref=e137]:
                    - cell "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~€4,000.00 Go to platform" [ref=e138]:
                      - generic [ref=e139] [cursor=pointer]:
                        - generic [ref=e141]: Long position overnight funding adjustment
                        - generic [ref=e143]:
                          - strong [ref=e144]: Long position overnight funding adjustment
                          - table [ref=e146]
                          - separator [ref=e147]
                          - generic [ref=e148]:
                            - table [ref=e149]:
                              - rowgroup [ref=e150]:
                                - row "Margin. Your investment €1,000.00" [ref=e151]:
                                  - cell "Margin. Your investment" [ref=e152]:
                                    - generic [ref=e153]: Margin. Your investment
                                  - cell "€1,000.00" [ref=e155]
                                - row "Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55)" [ref=e156]:
                                  - cell "Overnight funding adjustment Charges from full value of position" [ref=e157]:
                                    - generic [ref=e158]:
                                      - text: Overnight funding adjustment
                                      - generic [ref=e160]: Charges from full value of position
                                  - cell "-0.01096 % (-€0.55)" [ref=e161]:
                                    - generic [ref=e162]: "-0.01096 %"
                                    - generic [ref=e163]: (-€0.55)
                            - paragraph [ref=e164]:
                              - strong [ref=e165]: Trade size with leverage ~ €5,000.00
                            - paragraph [ref=e166]:
                              - strong [ref=e167]: Money from leverage ~€4,000.00
                          - separator [ref=e168]
                          - link "Go to platform" [ref=e170]:
                            - /url: ""
                            - generic [ref=e171]: Go to platform
                    - cell "-0.01096%" [ref=e172]:
                      - generic [ref=e173]: "-0.01096%"
                  - row "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~€4,000.00 Go to platform -0.01096%" [ref=e174]:
                    - cell "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment €1,000.00 Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55) Trade size with leverage ~ €5,000.00 Money from leverage ~€4,000.00 Go to platform" [ref=e175]:
                      - generic [ref=e176] [cursor=pointer]:
                        - generic [ref=e178]: Short position overnight funding adjustment
                        - generic [ref=e180]:
                          - strong [ref=e181]: Short position overnight funding adjustment
                          - table [ref=e183]
                          - separator [ref=e184]
                          - generic [ref=e185]:
                            - table [ref=e186]:
                              - rowgroup [ref=e187]:
                                - row "Margin. Your investment €1,000.00" [ref=e188]:
                                  - cell "Margin. Your investment" [ref=e189]:
                                    - generic [ref=e190]: Margin. Your investment
                                  - cell "€1,000.00" [ref=e192]
                                - row "Overnight funding adjustment Charges from full value of position -0.01096 % (-€0.55)" [ref=e193]:
                                  - cell "Overnight funding adjustment Charges from full value of position" [ref=e194]:
                                    - generic [ref=e195]:
                                      - text: Overnight funding adjustment
                                      - generic [ref=e197]: Charges from full value of position
                                  - cell "-0.01096 % (-€0.55)" [ref=e198]:
                                    - generic [ref=e199]: "-0.01096 %"
                                    - generic [ref=e200]: (-€0.55)
                            - paragraph [ref=e201]:
                              - strong [ref=e202]: Trade size with leverage ~ €5,000.00
                            - paragraph [ref=e203]:
                              - strong [ref=e204]: Money from leverage ~€4,000.00
                          - separator [ref=e205]
                          - link "Go to platform" [ref=e207]:
                            - /url: ""
                            - generic [ref=e208]: Go to platform
                    - cell "-0.01096%" [ref=e209]:
                      - generic [ref=e210]: "-0.01096%"
                  - row "Overnight funding adjustment time 22:00 (UTC)" [ref=e211]:
                    - cell "Overnight funding adjustment time" [ref=e212]
                    - cell "22:00 (UTC)" [ref=e213]
                  - row "Currency EUR" [ref=e214]:
                    - cell "Currency" [ref=e215]
                    - cell "EUR" [ref=e216]
                  - row "Min traded quantity 0.1" [ref=e217]:
                    - cell "Min traded quantity" [ref=e218]
                    - cell "0.1" [ref=e219]
                  - row "Margin 20.00%" [ref=e220]:
                    - cell "Margin" [ref=e221]
                    - cell "20.00%" [ref=e222]:
                      - generic [ref=e223]: 20.00%
                  - row "Stock exchange" [ref=e224]:
                    - cell "Stock exchange" [ref=e225]
                    - cell [ref=e226]
                  - row "Commission on trade1 0%" [ref=e227]:
                    - cell "Commission on trade1" [ref=e228]:
                      - text: Commission on trade
                      - superscript [ref=e229]: "1"
                    - cell "0%" [ref=e230]
                  - row "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details. 0.1%" [ref=e231]:
                    - cell "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details." [ref=e232]:
                      - generic [ref=e233] [cursor=pointer]:
                        - generic [ref=e235]: Guaranteed stop premium
                        - generic [ref=e238]:
                          - text: A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the
                          - link "Charges and Fees" [ref=e239]:
                            - /url: /en-gb/ways-to-trade/fees-and-charges
                          - text: section of our website for more details.
                    - cell "0.1%" [ref=e240]:
                      - generic [ref=e241]: 0.1%
              - paragraph [ref=e242]:
                - generic [ref=e243]:
                  - superscript [ref=e244]: "1"
                  - text: Our charge for executing your trade is the spread, the difference between the buy and sell price. Please consult the
                  - link "Charges and Fees" [ref=e245] [cursor=pointer]:
                    - /url: https://capital.com/en-gb/ways-to-trade/fees-and-charges
                  - text: section of our website for further information
      - generic [ref=e247]:
        - main [ref=e248]:
          - generic [ref=e250]:
            - heading "Trade Euribor Future - FEIU2027" [level=2] [ref=e251]
            - text: Euribor - Sep 2027
        - complementary [ref=e252]:
          - generic [ref=e253]:
            - generic [ref=e255]:
              - strong [ref=e256]: Related markets
              - generic [ref=e257]: Tracking the stocks, indices, and assets making major moves.
              - generic [ref=e261]:
                - button "Most traded markets" [ref=e262]: Most traded markets
                - button "Top risers" [ref=e263] [cursor=pointer]: Top risers
                - button "Top fallers" [ref=e264] [cursor=pointer]: Top fallers
                - button "Most volatile" [ref=e265] [cursor=pointer]: Most volatile
              - generic [ref=e266]:
                - generic [ref=e271]:
                  - link "Euribor - Sep 2027" [ref=e272] [cursor=pointer]:
                    - /url: /en-gb/markets/interest-rates/euribor-sep-2027
                  - generic [ref=e273]: "96.77"
                - generic [ref=e275]:
                  - generic [ref=e278]:
                    - link "Euribor - Mar 2027" [ref=e279] [cursor=pointer]:
                      - /url: /en-gb/markets/interest-rates/euribor-future
                    - generic [ref=e280]: "96.93"
                  - generic [ref=e281]:
                    - generic [ref=e283]: 0.02%
                    - img "Euribor Future" [ref=e287]
                - generic [ref=e292]:
                  - link "3-month SONIA - Jun 2027" [ref=e293] [cursor=pointer]:
                    - /url: /en-gb/markets/interest-rates/3-month-sonia-jun-2027
                  - generic [ref=e294]: "95.4800"
                - generic [ref=e299]:
                  - link "Euribor - Jun 2027" [ref=e300] [cursor=pointer]:
                    - /url: /en-gb/markets/interest-rates/euribor-jun-2027
                  - generic [ref=e301]: "96.81"
                - generic [ref=e306]:
                  - link "3-month SONIA - Mar 2027" [ref=e307] [cursor=pointer]:
                    - /url: /en-gb/markets/interest-rates/3-month-sonia-future-4
                  - generic [ref=e308]: "95.6475"
            - text: Share prices are indicative and may differ from live market prices.
      - generic [ref=e309]:
        - generic [ref=e310]:
          - heading "User feedback and ratings" [level=2] [ref=e313]
          - generic [ref=e314]:
            - region [ref=e315]:
              - generic [ref=e317]:
                - group [ref=e318]:
                  - link [ref=e319] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e322]: 2025-07-01
                    - strong [ref=e323]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e325]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group [ref=e327]:
                  - link [ref=e328] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e331]: 2025-07-01
                    - strong [ref=e332]: Perry Reineke
                    - paragraph [ref=e334]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group [ref=e336]:
                  - link [ref=e337] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e340]: 2025-06-30
                    - strong [ref=e341]: Brigman
                    - paragraph [ref=e343]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group [ref=e345]:
                  - link [ref=e346] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e349]: 2025-06-29
                    - strong [ref=e350]: proinpro
                    - paragraph [ref=e352]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e354]:
                  - link [ref=e355] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e358]: 2025-06-27
                    - strong [ref=e359]: Gio Gvazava
                    - paragraph [ref=e361]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e363]:
                  - link [ref=e364] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e367]: 2025-06-22
                    - strong [ref=e368]: Douglas
                    - paragraph [ref=e370]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e372]:
                  - link [ref=e373] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e376]: 2025-06-19
                    - strong [ref=e377]: dgogidze7
                    - paragraph [ref=e379]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e381]:
                  - link [ref=e382] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e385]: 2025-06-19
                    - strong [ref=e386]: foobarbeer
                    - paragraph [ref=e388]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e390]:
                  - link [ref=e391] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e394]: 2025-04-16
                    - strong [ref=e395]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e397]: This site is always active and accessible 24hrs, every day
                - group [ref=e399]:
                  - link [ref=e400] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e403]: 2025-05-29
                    - strong [ref=e404]: Casaubon70
                    - paragraph [ref=e406]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e408]:
                  - link [ref=e409] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e412]: 2025-05-24
                    - strong [ref=e413]: Radioilluminati
                    - paragraph [ref=e415]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e417]:
                  - link [ref=e418] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e421]: 2025-05-20
                    - strong [ref=e422]: GemzT
                    - paragraph [ref=e424]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e426]:
                  - link [ref=e427] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e430]: 2025-06-17
                    - strong [ref=e431]: BINSAYYAR
                    - paragraph [ref=e433]: Secure and responsive
                - group [ref=e435]:
                  - link [ref=e436] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e439]: 2025-05-06
                    - strong [ref=e440]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e442]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e444]:
                  - link [ref=e445] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e448]: 2025-04-29
                    - strong [ref=e449]: dmjnoor
                    - paragraph [ref=e451]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e453]:
                  - link [ref=e454] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e457]: 2025-03-24
                    - strong [ref=e458]: Debbie P
                    - paragraph [ref=e460]: The best trading company I've found so far and so easy to use.
                - group [ref=e462]:
                  - link [ref=e463] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e466]: 2025-11-07
                    - strong [ref=e467]: Neill
                    - paragraph [ref=e469]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e471]:
                  - link [ref=e472] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e475]: 2025-02-06
                    - strong [ref=e476]: Nouman Butt
                    - paragraph [ref=e478]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e480]:
                  - link [ref=e481] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e484]: 2025-01-30
                    - strong [ref=e485]: Claus-Bernhard Schuetze
                    - paragraph [ref=e487]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e489]:
                  - link [ref=e490] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e493]: 2025-04-18
                    - strong [ref=e494]: ROBERT AMBANI
                    - paragraph [ref=e496]: Great platform. Fast deposit and withdrawals
                - group [ref=e498]:
                  - link [ref=e499] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e502]: 2025-08-29
                    - strong [ref=e503]: ERROL CLIVE
                    - paragraph [ref=e505]: Capital.com software is very easy to use and is very informative.
                - group "1 of 21" [ref=e507]:
                  - link "2025-07-01 Victor Flemming Nandwa Søder Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again." [ref=e508] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e511]: 2025-07-01
                    - strong [ref=e512]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e514]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group "2 of 21" [ref=e516]:
                  - link "2025-07-01 Perry Reineke I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months." [ref=e517] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e520]: 2025-07-01
                    - strong [ref=e521]: Perry Reineke
                    - paragraph [ref=e523]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group "3 of 21" [ref=e525]:
                  - link "2025-06-30 Brigman Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue." [ref=e526] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e529]: 2025-06-30
                    - strong [ref=e530]: Brigman
                    - paragraph [ref=e532]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group "4 of 21" [ref=e534]:
                  - link "2025-06-29 proinpro Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!" [ref=e535] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e538]: 2025-06-29
                    - strong [ref=e539]: proinpro
                    - paragraph [ref=e541]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e543]:
                  - link [ref=e544] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e547]: 2025-06-27
                    - strong [ref=e548]: Gio Gvazava
                    - paragraph [ref=e550]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e552]:
                  - link [ref=e553] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e556]: 2025-06-22
                    - strong [ref=e557]: Douglas
                    - paragraph [ref=e559]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e561]:
                  - link [ref=e562] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e565]: 2025-06-19
                    - strong [ref=e566]: dgogidze7
                    - paragraph [ref=e568]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e570]:
                  - link [ref=e571] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e574]: 2025-06-19
                    - strong [ref=e575]: foobarbeer
                    - paragraph [ref=e577]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e579]:
                  - link [ref=e580] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e583]: 2025-04-16
                    - strong [ref=e584]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e586]: This site is always active and accessible 24hrs, every day
                - group [ref=e588]:
                  - link [ref=e589] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e592]: 2025-05-29
                    - strong [ref=e593]: Casaubon70
                    - paragraph [ref=e595]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e597]:
                  - link [ref=e598] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e601]: 2025-05-24
                    - strong [ref=e602]: Radioilluminati
                    - paragraph [ref=e604]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e606]:
                  - link [ref=e607] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e610]: 2025-05-20
                    - strong [ref=e611]: GemzT
                    - paragraph [ref=e613]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e615]:
                  - link [ref=e616] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e619]: 2025-06-17
                    - strong [ref=e620]: BINSAYYAR
                    - paragraph [ref=e622]: Secure and responsive
                - group [ref=e624]:
                  - link [ref=e625] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e628]: 2025-05-06
                    - strong [ref=e629]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e631]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e633]:
                  - link [ref=e634] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e637]: 2025-04-29
                    - strong [ref=e638]: dmjnoor
                    - paragraph [ref=e640]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e642]:
                  - link [ref=e643] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e646]: 2025-03-24
                    - strong [ref=e647]: Debbie P
                    - paragraph [ref=e649]: The best trading company I've found so far and so easy to use.
                - group [ref=e651]:
                  - link [ref=e652] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e655]: 2025-11-07
                    - strong [ref=e656]: Neill
                    - paragraph [ref=e658]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e660]:
                  - link [ref=e661] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e664]: 2025-02-06
                    - strong [ref=e665]: Nouman Butt
                    - paragraph [ref=e667]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e669]:
                  - link [ref=e670] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e673]: 2025-01-30
                    - strong [ref=e674]: Claus-Bernhard Schuetze
                    - paragraph [ref=e676]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e678]:
                  - link [ref=e679] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e682]: 2025-04-18
                    - strong [ref=e683]: ROBERT AMBANI
                    - paragraph [ref=e685]: Great platform. Fast deposit and withdrawals
                - group [ref=e687]:
                  - link [ref=e688] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e691]: 2025-08-29
                    - strong [ref=e692]: ERROL CLIVE
                    - paragraph [ref=e694]: Capital.com software is very easy to use and is very informative.
                - group [ref=e696]:
                  - link [ref=e697] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e700]: 2025-07-01
                    - strong [ref=e701]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e703]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group [ref=e705]:
                  - link [ref=e706] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e709]: 2025-07-01
                    - strong [ref=e710]: Perry Reineke
                    - paragraph [ref=e712]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group [ref=e714]:
                  - link [ref=e715] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e718]: 2025-06-30
                    - strong [ref=e719]: Brigman
                    - paragraph [ref=e721]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group [ref=e723]:
                  - link [ref=e724] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e727]: 2025-06-29
                    - strong [ref=e728]: proinpro
                    - paragraph [ref=e730]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e732]:
                  - link [ref=e733] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e736]: 2025-06-27
                    - strong [ref=e737]: Gio Gvazava
                    - paragraph [ref=e739]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e741]:
                  - link [ref=e742] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e745]: 2025-06-22
                    - strong [ref=e746]: Douglas
                    - paragraph [ref=e748]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e750]:
                  - link [ref=e751] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e754]: 2025-06-19
                    - strong [ref=e755]: dgogidze7
                    - paragraph [ref=e757]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e759]:
                  - link [ref=e760] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e763]: 2025-06-19
                    - strong [ref=e764]: foobarbeer
                    - paragraph [ref=e766]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e768]:
                  - link [ref=e769] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e772]: 2025-04-16
                    - strong [ref=e773]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e775]: This site is always active and accessible 24hrs, every day
                - group [ref=e777]:
                  - link [ref=e778] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e781]: 2025-05-29
                    - strong [ref=e782]: Casaubon70
                    - paragraph [ref=e784]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e786]:
                  - link [ref=e787] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e790]: 2025-05-24
                    - strong [ref=e791]: Radioilluminati
                    - paragraph [ref=e793]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e795]:
                  - link [ref=e796] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e799]: 2025-05-20
                    - strong [ref=e800]: GemzT
                    - paragraph [ref=e802]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e804]:
                  - link [ref=e805] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e808]: 2025-06-17
                    - strong [ref=e809]: BINSAYYAR
                    - paragraph [ref=e811]: Secure and responsive
                - group [ref=e813]:
                  - link [ref=e814] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e817]: 2025-05-06
                    - strong [ref=e818]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e820]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e822]:
                  - link [ref=e823] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e826]: 2025-04-29
                    - strong [ref=e827]: dmjnoor
                    - paragraph [ref=e829]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e831]:
                  - link [ref=e832] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e835]: 2025-03-24
                    - strong [ref=e836]: Debbie P
                    - paragraph [ref=e838]: The best trading company I've found so far and so easy to use.
                - group [ref=e840]:
                  - link [ref=e841] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e844]: 2025-11-07
                    - strong [ref=e845]: Neill
                    - paragraph [ref=e847]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e849]:
                  - link [ref=e850] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e853]: 2025-02-06
                    - strong [ref=e854]: Nouman Butt
                    - paragraph [ref=e856]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e858]:
                  - link [ref=e859] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e862]: 2025-01-30
                    - strong [ref=e863]: Claus-Bernhard Schuetze
                    - paragraph [ref=e865]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e867]:
                  - link [ref=e868] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e871]: 2025-04-18
                    - strong [ref=e872]: ROBERT AMBANI
                    - paragraph [ref=e874]: Great platform. Fast deposit and withdrawals
                - group [ref=e876]:
                  - link [ref=e877] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e880]: 2025-08-29
                    - strong [ref=e881]: ERROL CLIVE
                    - paragraph [ref=e883]: Capital.com software is very easy to use and is very informative.
              - generic:
                - button "Go to last slide" [ref=e885] [cursor=pointer]
                - button "Next slide" [ref=e886] [cursor=pointer]
            - paragraph [ref=e887]: Showing our 4 & 5 star reviews.
          - generic [ref=e889]:
            - link "4.5" [ref=e890] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e893]: "4.5"
            - link "Ratings and Reviews 4.7" [ref=e896] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e898]: Ratings and Reviews
              - strong [ref=e900]: "4.7"
            - link "Ratings and Reviews 4.6" [ref=e903] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e905]: Ratings and Reviews
              - strong [ref=e907]: "4.6"
            - link "4.6" [ref=e910] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e913]: "4.6"
        - generic [ref=e917]:
          - generic [ref=e918]:
            - heading "Ready to join a leading broker?" [level=2] [ref=e919]
            - generic [ref=e920]: Join our community of traders worldwide
          - generic [ref=e921]:
            - button "1. Create your account" [ref=e923] [cursor=pointer]
            - generic [ref=e926]: 1. Create your account
            - generic [ref=e927]: 2. Make your first deposit
            - generic [ref=e928]: 3. Start when you’re ready
        - generic [ref=e930]:
          - paragraph [ref=e931]:
            - text: Start trading CFDs
            - link "FEIU2027" [ref=e932] [cursor=pointer]:
              - /url: /en-gb/markets/interest-rates/euribor-sep-2027
          - generic [ref=e933]:
            - generic [ref=e935]: "96.75"
            - generic [ref=e937]: "96.77"
          - button "Get started" [ref=e938] [cursor=pointer]
          - button "Close sticky trading bar" [ref=e939] [cursor=pointer]
  - contentinfo [ref=e941]:
    - generic [ref=e942]:
      - link "Capital.com" [ref=e943] [cursor=pointer]:
        - /url: /en-gb
        - img [ref=e944]
      - generic [ref=e948]:
        - link "App Store" [ref=e949] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e950] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e951] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=c1e4588f-44c8-4843-82f9-280c5abfe341&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e952]:
      - generic [ref=e953]:
        - generic [ref=e954]:
          - generic [ref=e955]:
            - generic [ref=e956]: "Country / Region:"
            - button "United Kingdom" [ref=e957] [cursor=pointer]:
              - generic [ref=e959]: United Kingdom
          - generic [ref=e960]: •
          - generic [ref=e961]:
            - generic [ref=e962]: "Language:"
            - button "English" [ref=e963] [cursor=pointer]:
              - generic [ref=e964]: English
        - generic [ref=e965]:
          - generic [ref=e966]: "Also you can contact us:"
          - link "+442030978888" [ref=e969] [cursor=pointer]:
            - /url: tel:+442030978888
            - strong [ref=e970]: "+442030978888"
            - strong
          - generic [ref=e971]: •
          - link "support@capital.com" [ref=e973] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e974]: support@capital.com
      - generic [ref=e975]:
        - generic [ref=e976]:
          - strong [ref=e978]: Trading
          - generic [ref=e979]:
            - generic [ref=e980]:
              - generic [ref=e981]: Trading
              - generic [ref=e982]:
                - link "Trade CFDs" [ref=e984] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/cfd-trading
                - generic [ref=e985]:
                  - link "Spread betting" [ref=e986] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting
                  - link "Spread betting" [ref=e989] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting/uk-campaign
                - link "Get pro account" [ref=e991] [cursor=pointer]:
                  - /url: /en-gb/professional
                - link "Get demo account" [ref=e993] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/demo-account
                - link "1X" [ref=e995] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/1x
                - link "24/5 index CFD trading" [ref=e997] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/24h-trading
            - generic [ref=e998]:
              - generic [ref=e999]: Platforms
              - generic [ref=e1000]:
                - link "Mobile app" [ref=e1002] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mobile-apps
                - link "Web platform" [ref=e1004] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/web-platform
            - generic [ref=e1005]:
              - generic [ref=e1006]: Integrations
              - generic [ref=e1007]:
                - link "TradingView" [ref=e1009] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/trading-view
                - link "MT4" [ref=e1011] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mt4
                - link "API access" [ref=e1013] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/api-development-guide
                - link "AI Integration" [ref=e1015] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/ai-integration
            - generic [ref=e1016]:
              - generic [ref=e1017]: Learn
              - generic [ref=e1018]:
                - link "Trading strategies" [ref=e1020] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-strategies
                - link "Technical analysis" [ref=e1022] [cursor=pointer]:
                  - /url: /en-gb/learn/technical-analysis
                - link "Trading psychology" [ref=e1024] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-psychology
                - link "All resources" [ref=e1026] [cursor=pointer]:
                  - /url: /en-gb/learn
                - link "Market guides" [ref=e1028] [cursor=pointer]:
                  - /url: /en-gb/learn/market-guides
                - link "Glossary" [ref=e1030] [cursor=pointer]:
                  - /url: /en-gb/learn/glossary
                - link "IPO Trading" [ref=e1032] [cursor=pointer]:
                  - /url: /en-gb/learn/ipo
        - generic [ref=e1033]:
          - strong [ref=e1035]: Markets
          - generic [ref=e1036]:
            - generic [ref=e1037]:
              - generic [ref=e1038]: Our markets
              - generic [ref=e1039]:
                - link "Markets overview" [ref=e1041] [cursor=pointer]:
                  - /url: /en-gb/markets
                - link "Shares" [ref=e1043] [cursor=pointer]:
                  - /url: /en-gb/markets/shares
                - link "Forex" [ref=e1045] [cursor=pointer]:
                  - /url: /en-gb/markets/forex
                - link "Indices" [ref=e1047] [cursor=pointer]:
                  - /url: /en-gb/markets/indices
                - link "Commodities" [ref=e1049] [cursor=pointer]:
                  - /url: /en-gb/markets/commodities
                - link "Bonds" [ref=e1051] [cursor=pointer]:
                  - /url: /en-gb/markets/bonds
                - link "Interest rates" [ref=e1053] [cursor=pointer]:
                  - /url: /en-gb/markets/interest-rates
            - generic [ref=e1054]:
              - generic [ref=e1055]: Market info
              - generic [ref=e1056]:
                - link "Market analysis" [ref=e1058] [cursor=pointer]:
                  - /url: /en-gb/analysis
                - link "Markets pricing" [ref=e1060] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-our-markets-are-priced
        - link "Pricing" [ref=e1063] [cursor=pointer]:
          - /url: /en-gb/ways-to-trade/fees-and-charges
          - strong [ref=e1064]: Pricing
        - generic [ref=e1065]:
          - strong [ref=e1067]: About
          - generic [ref=e1068]:
            - generic [ref=e1069]:
              - generic [ref=e1070]: Who we are
              - generic [ref=e1071]:
                - link "Company" [ref=e1073] [cursor=pointer]:
                  - /url: /en-gb/about-us
                - link "Our offices" [ref=e1075] [cursor=pointer]:
                  - /url: /en-gb/about-us/our-offices
                - link "Press centre" [ref=e1077] [cursor=pointer]:
                  - /url: /en-gb/media-centre
                - link "Investor Relations" [ref=e1079] [cursor=pointer]:
                  - /url: /en-gb/about-us/investor-relations
                - link "Is capital.com safe?" [ref=e1081] [cursor=pointer]:
                  - /url: /en-gb/security-measures
                - link "Our business model" [ref=e1083] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-capital-makes-money
            - generic [ref=e1084]:
              - generic [ref=e1085]: Work with us
              - generic [ref=e1086]:
                - link "Careers" [ref=e1088] [cursor=pointer]:
                  - /url: /en-gb/about-us/careers
                - link "Partnerships" [ref=e1090] [cursor=pointer]:
                  - /url: /en-gb/partnerships
            - generic [ref=e1091]:
              - generic [ref=e1092]: Help
              - generic [ref=e1093]:
                - link "Help centre" [ref=e1095] [cursor=pointer]:
                  - /url: /en-gb/help
                - link "Client vulnerability" [ref=e1097] [cursor=pointer]:
                  - /url: /en-gb/help/client-vulnerability
                - link "Contact us" [ref=e1099] [cursor=pointer]:
                  - /url: /en-gb/contact-us
            - generic [ref=e1100]:
              - generic [ref=e1101]: Legal
              - generic [ref=e1102]:
                - link "Terms & policies" [ref=e1104] [cursor=pointer]:
                  - /url: /en-gb/terms-and-policies
                - link "Complaints" [ref=e1106] [cursor=pointer]:
                  - /url: /en-gb/help/complaints
    - generic [ref=e1108]:
      - paragraph [ref=e1109]: Risk warning
      - paragraph [ref=e1110]:
        - strong [ref=e1111]: All Trading involves risk.
        - text: Spread bets and CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
        - strong [ref=e1112]: 69% of retail investor accounts lose money when trading spread bets and CFDs with this provider
        - text: . You should consider whether you understand how spread bets and CFDs work and whether you can afford to take the high risk of losing your money. Professional clients can lose more than they deposit. Please refer to our
        - link "Risk Disclosure Statement" [ref=e1113] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-statement-fca
      - paragraph [ref=e1114]:
        - text: 1X is a non-leveraged CFD. It is a derivative, and is therefore a complex product. The value of your investment can go down as well as up, and you may get back less than you invest.
        - text: Crypto Derivatives are not available to Retail clients registered with Capital Com (UK) Ltd.
        - text: The value of shares and ETFs bought through a share dealing account can fall as well as rise, which could mean getting back less than you originally put in. Past performance is no guarantee of future results.
        - text: The information contained herein is not intended for distribution to residents in any country where such distribution or use would contravene any local law or regulatory requirement.
      - paragraph [ref=e1115]
      - paragraph [ref=e1116]: Capital Com (UK) Limited (“CCUK”) is registered in England and Wales with company registration number 10506220. CCUK is Authorised and regulated by the Financial Conduct Authority (“FCA”), under registration number 793714.
    - generic [ref=e1117]:
      - paragraph [ref=e1118]: © 2026 Capital Com (UK) Limited
      - generic [ref=e1119]:
        - link "Sitemap" [ref=e1120] [cursor=pointer]:
          - /url: /en-gb/sitemap
        - link "Cookie settings" [ref=e1121] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e1122] [cursor=pointer]:
          - /url: /en-gb/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e1123] [cursor=pointer]:
          - /url: /en-gb/terms-and-policies
        - link "Complaints Procedure (CCUK)" [ref=e1124] [cursor=pointer]:
          - /url: /en-gb/help/complaints
  - button [ref=e1125] [cursor=pointer]
  - alert [ref=e1127]: Trade Euribor Future - FEIU2027 CFD
```

# Test source

```ts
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
  75  |       locator: this.getActionLocator(actionName),
  76  |     });
  77  | 
  78  |     // console.log("ACTION SETUP DONE:", actionName);
  79  |     // console.log("URL:", this.page.url());
  80  |   }
  81  | 
  82  |   async click(actionName, { waitForNewPage = false } = {}) {
  83  |     console.log("START CLICK", actionName);
  84  | 
  85  |     await this.runSetup();
  86  |     await this.runActionSetup(actionName);
  87  | 
  88  |     const action = this.actions[actionName];
  89  |     let locator = this.getActionLocator(actionName);
  90  | 
  91  |     if (action.locatorIndex !== undefined) {
  92  |       locator = locator.nth(action.locatorIndex);
  93  |     }
  94  | 
  95  |     const count = await locator.count();
  96  |     console.log("COUNT", actionName, count);
  97  | 
  98  |     if (action.optional && count === 0) {
  99  |       return { skipped: true };
  100 |     }
  101 | 
  102 |     await expect(locator).toBeVisible();
  103 |     await expect(locator).toBeEnabled();
  104 | 
  105 |     let newPagePromise;
  106 | 
  107 |     if (waitForNewPage) {
  108 |       // newPagePromise = this.page.context().waitForEvent("page");
  109 |       newPagePromise = this.page.waitForEvent("popup");
  110 |     }
  111 | 
  112 |     // console.log(
  113 |     //   await locator.evaluate((el) => {
  114 |     //     const rect = el.getBoundingClientRect();
  115 |     //     const center = {
  116 |     //       x: rect.left + rect.width / 2,
  117 |     //       y: rect.top + rect.height / 2,
  118 |     //     };
  119 | 
  120 |     //     return {
  121 |     //       text: el.textContent,
  122 |     //       center,
  123 |     //       elementAtPoint: document.elementFromPoint(center.x, center.y)
  124 |     //         ?.outerHTML,
  125 |     //     };
  126 |     //   }),
  127 |     // );
  128 | 
> 129 |     await locator.click({ timeout: 5000 });
      |                   ^ TimeoutError: locator.click: Timeout 5000ms exceeded.
  130 |     const newPage = newPagePromise ? await newPagePromise : null;
  131 | 
  132 |     return { skipped: false, locator, newPage };
  133 |   }
  134 | }
  135 | 
```