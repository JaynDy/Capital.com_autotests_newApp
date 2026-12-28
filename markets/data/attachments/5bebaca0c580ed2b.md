# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> forex page | tradingInstrument | shortPositionGoToPlatformBtn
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
        - link "Forex" [ref=e47] [cursor=pointer]:
          - /url: /en-gb/markets/forex
        - text: •
      - text: Euro / US Dollar
    - generic [ref=e48]:
      - generic [ref=e51]:
        - generic [ref=e53]:
          - heading "Trade Euro / US Dollar CFD" [level=1] [ref=e55]
          - button "Add to favourite" [ref=e56] [cursor=pointer]: Add to favourite
        - generic [ref=e57]:
          - generic [ref=e58]:
            - generic [ref=e59]:
              - generic [ref=e60]:
                - strong [ref=e61]: "1.06913"
                - generic [ref=e62]: "-0.11%"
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
                - img "EUR/USD" [ref=e76]
              - button "View detailed chart" [ref=e77] [cursor=pointer]
            - generic [ref=e78]:
              - generic [ref=e79]:
                - link "Sell 1.06913" [ref=e80] [cursor=pointer]:
                  - /url: /instrument?id=93810675766468
                  - text: Sell
                  - generic [ref=e81]: "1.06913"
                - link "Buy 1.06919" [ref=e82] [cursor=pointer]:
                  - /url: /instrument?id=93810675766468
                  - text: Buy
                  - generic [ref=e83]: "1.06919"
                - generic [ref=e84]: "0.00006"
              - generic [ref=e85]:
                - generic [ref=e86]: "Low: 1.06726"
                - generic [ref=e87]: "High: 1.07165"
              - table [ref=e89]
              - generic [ref=e90]:
                - generic [ref=e91]:
                  - generic [ref=e92]: "Sellers:"
                  - generic [ref=e93]: 32.32%
                - generic [ref=e94]:
                  - generic [ref=e95]: "Buyers:"
                  - generic [ref=e96]: 67.68%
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
                  - row "Spread 0.00007" [ref=e134]:
                    - cell "Spread" [ref=e135]
                    - cell "0.00007" [ref=e136]
                  - row "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position -0.00783 % (-$2.35) Trade size with leverage ~ $30,000.03 Money from leverage ~$29,000.03 Go to platform -0.00783%" [ref=e137]:
                    - cell "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position -0.00783 % (-$2.35) Trade size with leverage ~ $30,000.03 Money from leverage ~$29,000.03 Go to platform" [ref=e138]:
                      - generic [ref=e139] [cursor=pointer]:
                        - generic [ref=e141]: Long position overnight funding adjustment
                        - generic [ref=e143]:
                          - strong [ref=e144]: Long position overnight funding adjustment
                          - table [ref=e146]
                          - separator [ref=e147]
                          - generic [ref=e148]:
                            - table [ref=e149]:
                              - rowgroup [ref=e150]:
                                - row "Margin. Your investment $1,000.00" [ref=e151]:
                                  - cell "Margin. Your investment" [ref=e152]:
                                    - generic [ref=e153]: Margin. Your investment
                                  - cell "$1,000.00" [ref=e155]
                                - row "Overnight funding adjustment Charges from full value of position -0.00783 % (-$2.35)" [ref=e156]:
                                  - cell "Overnight funding adjustment Charges from full value of position" [ref=e157]:
                                    - generic [ref=e158]:
                                      - text: Overnight funding adjustment
                                      - generic [ref=e160]: Charges from full value of position
                                  - cell "-0.00783 % (-$2.35)" [ref=e161]:
                                    - generic [ref=e162]: "-0.00783 %"
                                    - generic [ref=e163]: (-$2.35)
                            - paragraph [ref=e164]:
                              - strong [ref=e165]: Trade size with leverage ~ $30,000.03
                            - paragraph [ref=e166]:
                              - strong [ref=e167]: Money from leverage ~$29,000.03
                          - separator [ref=e168]
                          - link "Go to platform" [ref=e170]:
                            - /url: ""
                            - generic [ref=e171]: Go to platform
                    - cell "-0.00783%" [ref=e172]:
                      - generic [ref=e173]: "-0.00783%"
                  - row "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position -0.00039 % (-$0.12) Trade size with leverage ~ $30,000.03 Money from leverage ~$29,000.03 Go to platform -0.00039%" [ref=e174]:
                    - cell "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position -0.00039 % (-$0.12) Trade size with leverage ~ $30,000.03 Money from leverage ~$29,000.03 Go to platform" [ref=e175]:
                      - generic [ref=e176] [cursor=pointer]:
                        - generic [ref=e178]: Short position overnight funding adjustment
                        - generic [ref=e180]:
                          - strong [ref=e181]: Short position overnight funding adjustment
                          - table [ref=e183]
                          - separator [ref=e184]
                          - generic [ref=e185]:
                            - table [ref=e186]:
                              - rowgroup [ref=e187]:
                                - row "Margin. Your investment $1,000.00" [ref=e188]:
                                  - cell "Margin. Your investment" [ref=e189]:
                                    - generic [ref=e190]: Margin. Your investment
                                  - cell "$1,000.00" [ref=e192]
                                - row "Overnight funding adjustment Charges from full value of position -0.00039 % (-$0.12)" [ref=e193]:
                                  - cell "Overnight funding adjustment Charges from full value of position" [ref=e194]:
                                    - generic [ref=e195]:
                                      - text: Overnight funding adjustment
                                      - generic [ref=e197]: Charges from full value of position
                                  - cell "-0.00039 % (-$0.12)" [ref=e198]:
                                    - generic [ref=e199]: "-0.00039 %"
                                    - generic [ref=e200]: (-$0.12)
                            - paragraph [ref=e201]:
                              - strong [ref=e202]: Trade size with leverage ~ $30,000.03
                            - paragraph [ref=e203]:
                              - strong [ref=e204]: Money from leverage ~$29,000.03
                          - separator [ref=e205]
                          - link "Go to platform" [ref=e207]:
                            - /url: ""
                            - generic [ref=e208]: Go to platform
                    - cell "-0.00039%" [ref=e209]:
                      - generic [ref=e210]: "-0.00039%"
                  - row "Overnight funding adjustment time 22:00 (UTC)" [ref=e211]:
                    - cell "Overnight funding adjustment time" [ref=e212]
                    - cell "22:00 (UTC)" [ref=e213]
                  - row "Currency USD" [ref=e214]:
                    - cell "Currency" [ref=e215]
                    - cell "USD" [ref=e216]
                  - row "Min traded quantity 100" [ref=e217]:
                    - cell "Min traded quantity" [ref=e218]
                    - cell "100" [ref=e219]
                  - row "Margin 3.33%" [ref=e220]:
                    - cell "Margin" [ref=e221]
                    - cell "3.33%" [ref=e222]:
                      - generic [ref=e223]: 3.33%
                  - row "Stock exchange" [ref=e224]:
                    - cell "Stock exchange" [ref=e225]
                    - cell [ref=e226]
                  - row "Commission on trade1 0%" [ref=e227]:
                    - cell "Commission on trade1" [ref=e228]:
                      - text: Commission on trade
                      - superscript [ref=e229]: "1"
                    - cell "0%" [ref=e230]
                  - row "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details. 0.01%" [ref=e231]:
                    - cell "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details." [ref=e232]:
                      - generic [ref=e233] [cursor=pointer]:
                        - generic [ref=e235]: Guaranteed stop premium
                        - generic [ref=e238]:
                          - text: A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the
                          - link "Charges and Fees" [ref=e239]:
                            - /url: /en-gb/ways-to-trade/fees-and-charges
                          - text: section of our website for more details.
                    - cell "0.01%" [ref=e240]:
                      - generic [ref=e241]: 0.01%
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
            - heading "Trade Euro / US Dollar" [level=2] [ref=e251]
            - heading "Trade Euro / US Dollar (EUR/USD) forex pair CFDs" [level=2] [ref=e252]
            - paragraph [ref=e253]: "Euro / US Dollar (ticker: EUR/USD) is a currency pair that shows how much one currency is worth relative to another. On Capital.com, you can trade it as a contract for difference (CFD), letting you speculate on exchange-rate movements without owning either currency. This means you can trade in either direction – rising or falling – depending on your outlook.*"
            - paragraph [ref=e254]: Traders often track the Euro / US Dollar rate today to stay informed about short-term market movements.
            - paragraph [ref=e255]: "*CFDs are traded on margin, and leverage amplifies both profits and losses."
            - heading "Euro / US Dollar price today" [level=2] [ref=e256]
            - paragraph [ref=e257]: The pair is quoted in $ and is currently trading around 1.06838.
            - heading "Live price overview" [level=2] [ref=e258]
            - paragraph [ref=e259]: Here’s an overview of the current Euro / US Dollar price and its recent trading ranges.
            - list [ref=e260]:
              - listitem [ref=e261]:
                - text: •
                - strong [ref=e262]: "Daily range:"
                - text: 1.06715 – 1.07109
              - listitem [ref=e263]:
                - text: •
                - strong [ref=e264]: "Daily movement:"
                - text: "-0.00172 (-0.1607%)"
              - listitem [ref=e265]:
                - text: •
                - strong [ref=e266]: "Weekly range:"
                - text: 1.06634 – 1.07196
              - listitem [ref=e267]:
                - text: •
                - strong [ref=e268]: "Monthly range:"
                - text: 1.06624 – 1.09327
              - listitem [ref=e269]:
                - text: •
                - strong [ref=e270]: "Yearly range:"
                - text: 1.06624 – 1.20824
            - heading "Why trade forex CFDs on the price of Euro / US Dollar with Capital.com?" [level=2] [ref=e271]
            - paragraph [ref=e272]: Capital.com provides tools designed to support clear analysis and informed trading in the FX market.
            - paragraph [ref=e273]:
              - strong [ref=e274]: Advanced charting and analysis
            - paragraph [ref=e275]: Use interactive tools to study the Euro / US Dollar price chart in detail.
            - list [ref=e276]:
              - listitem [ref=e277]: • Access 100 technical indicators
              - listitem [ref=e278]: • Choose from 12 chart types
              - listitem [ref=e279]: • Analyse fast, intuitive charts powered by industry-leading tools
            - paragraph [ref=e280]:
              - strong [ref=e281]: Wide market offering
            - paragraph [ref=e282]: "Join over 890,000 global traders and explore:"
            - list [ref=e283]:
              - listitem [ref=e284]: • 4,500 stock CFDs
              - listitem [ref=e285]: • 65 commodity CFDs
              - listitem [ref=e286]: • 35 index CFDs
              - listitem [ref=e287]: • 120 forex pairs
            - paragraph [ref=e288]:
              - strong [ref=e289]: User-rated platforms
            - list [ref=e290]:
              - listitem [ref=e291]:
                - text: •
                - strong [ref=e292]: "TradingView rating:"
                - text: "4.5"
              - listitem [ref=e293]:
                - text: •
                - strong [ref=e294]: "App Store rating:"
                - text: "4.7"
              - listitem [ref=e295]:
                - text: •
                - strong [ref=e296]: "Google Play rating:"
                - text: "4.6"
              - listitem [ref=e297]:
                - text: •
                - strong [ref=e298]: "Trustpilot score:"
                - text: "4.6"
            - heading "What influences the price of Euro / US Dollar?" [level=2] [ref=e299]
            - paragraph [ref=e300]: "The Euro / US Dollar (EUR/USD) forex pair price can be influenced by a range of market factors, including:"
            - list [ref=e301]:
              - listitem [ref=e302]: • Interest rate expectations and central bank decisions
              - listitem [ref=e303]: • Inflation and economic data releases
              - listitem [ref=e304]: • Political or geopolitical developments
              - listitem [ref=e305]: • Market sentiment and risk appetite
              - listitem [ref=e306]: • Trade flows and economic performance of the related economies
            - heading "Euro / US Dollar forecasts" [level=2] [ref=e307]
            - paragraph [ref=e308]: Euro / US Dollar forecasts commonly reference recent news, company updates, and broader market trends rather than fixed price targets. Some traders combine technical analysis with fundamental insights to form their expectations.*
            - paragraph [ref=e309]: Instead of relying on a single forecast, many traders monitor ongoing analysis and real-time data to adapt to changing market conditions.
            - paragraph [ref=e310]: "*Analyst forecasts are often inaccurate. Past performance isn’t a reliable indicator of future results."
            - heading "How to trade Euro / US Dollar forex CFDs" [level=2] [ref=e311]
            - paragraph [ref=e312]: "Trading forex CFDs involves speculating on movements between two currencies:"
            - list [ref=e313]:
              - listitem [ref=e314]: • Go long (buy) if you think the base currency may appreciate
              - listitem [ref=e315]: • Go short (sell) if you think it may weaken
            - paragraph [ref=e316]: Leverage allows greater exposure with a smaller deposit, but magnifies losses.
            - heading "Risks of trading forex CFDs" [level=2] [ref=e317]
            - paragraph [ref=e318]: "Key risks include:"
            - list [ref=e319]:
              - listitem [ref=e320]: • Market volatility
              - listitem [ref=e321]: • Leveraged losses
              - listitem [ref=e322]: • Overnight funding costs
              - listitem [ref=e323]: • No ownership of the underlying currencies
          - generic [ref=e325]:
            - heading "Latest currencies articles" [level=2] [ref=e328]
            - generic [ref=e329]:
              - link "US dollar" [ref=e330] [cursor=pointer]:
                - /url: /en-gb/analysis/fx-week-ahead-can-anything-slow-the-dollar
                - img "US dollar" [ref=e332]
              - generic [ref=e333]:
                - 'link "FX Week Ahead: can anything slow the dollar?" [ref=e334] [cursor=pointer]':
                  - /url: /en-gb/analysis/fx-week-ahead-can-anything-slow-the-dollar
                - generic [ref=e335]: Our weekly look at EUR/USD, USD/JPY, USD/CAD and GBP/USD, and the data that matters.
                - generic [ref=e336]: 10:37, 16 November 2026
            - generic [ref=e337]:
              - 'link "Euro forecast: Third-party price target" [ref=e338] [cursor=pointer]':
                - /url: /en-gb/analysis/euro-forecast
                - 'img "Euro forecast: Third-party price target" [ref=e340]'
              - generic [ref=e341]:
                - 'link "EUR/USD forecast: US dollar strength and Hormuz tensions" [ref=e342] [cursor=pointer]':
                  - /url: /en-gb/analysis/euro-forecast
                - generic [ref=e343]: EUR/USD traded near 1.1400 in mid-July 2026, as a firmer US dollar, Strait of Hormuz tensions and French political risk influenced the pair. Explore third-party EUR/USD forecasts and technical analysis. Past performance is not a reliable indicator of future results.
                - generic [ref=e344]: 07:32, 28 July 2026
            - generic [ref=e345]:
              - link "Inflation calculator" [ref=e346] [cursor=pointer]:
                - /url: /en-gb/analysis/projected-ecb-rate-rise-in-5-years
                - img "Inflation calculator" [ref=e348]
              - generic [ref=e349]:
                - link "ECB interest-rate forecasts – Projections for the next five years" [ref=e350] [cursor=pointer]:
                  - /url: /en-gb/analysis/projected-ecb-rate-rise-in-5-years
                - generic [ref=e351]: The European Central Bank (ECB) plays a key role in the eurozone economy. ECB interest-rate forecasts can help explain how inflation, growth and financial conditions may evolve.
                - generic [ref=e352]: 08:13, 17 July 2026
            - generic [ref=e353]:
              - link [ref=e354] [cursor=pointer]:
                - /url: /en-gb/analysis/rate-watches-turn-attention-to-us-pce-data-as-fed-rate-cut-hopes-rise
              - generic [ref=e356]:
                - link "Rate watches turn attention to US PCE data as Fed rate cut hopes rise" [ref=e357] [cursor=pointer]:
                  - /url: /en-gb/analysis/rate-watches-turn-attention-to-us-pce-data-as-fed-rate-cut-hopes-rise
                - generic [ref=e358]: The Fed's chosen inflation gauge is expected to show sticky prices as rates markets discount deeper rate cuts.
                - generic [ref=e359]: 03:16, 18 February 2026
          - generic [ref=e361]:
            - strong [ref=e363]: Related News
            - generic [ref=e365]:
              - generic [ref=e366]:
                - generic [ref=e367]:
                  - generic [ref=e369]: Reuters News
                  - generic [ref=e370]: 55 minutes ago
                - link "Dollar strengthens amid fragile sentiment, yen on intervention watch" [ref=e371] [cursor=pointer]:
                  - /url: /en-gb/news/dollar-strengthens-amid-fragile-sentiment-yen-on-intervention-watch
                  - strong [ref=e372]: Dollar strengthens amid fragile sentiment, yen on intervention watch
              - generic [ref=e373]:
                - generic [ref=e374]:
                  - generic [ref=e375]:
                    - button [ref=e377] [cursor=pointer]
                    - generic [ref=e378]: Reuters News
                  - generic [ref=e379]: 5 hours ago
                - link "Risk-sensitive currencies slide on chip worries; yen on intervention watch" [ref=e380] [cursor=pointer]:
                  - /url: /en-gb/news/risk-sensitive-currencies-slide-on-chip-worries-yen-on-intervention-watch
                  - strong [ref=e381]: Risk-sensitive currencies slide on chip worries; yen on intervention watch
              - generic [ref=e382]:
                - generic [ref=e383]:
                  - generic [ref=e385]: Reuters News
                  - generic [ref=e386]: 9 hours ago
                - link "Euro set for worst year since 2015; yen on intervention watch" [ref=e387] [cursor=pointer]:
                  - /url: /en-gb/news/euro-set-for-worst-year-since-2015-yen-on-intervention
                  - strong [ref=e388]: Euro set for worst year since 2015; yen on intervention watch
              - generic [ref=e389]:
                - generic [ref=e390]:
                  - generic [ref=e392]: Reuters News
                  - generic [ref=e393]: 9 hours ago
                - link "GLOBAL MARKETS-Stocks hesitant as US bill to curb China's chip access casts shadow" [ref=e394] [cursor=pointer]:
                  - /url: /en-gb/news/global-markets-stocks-hesitant-as-us-bill-to-curb-china-s-chip
                  - strong [ref=e395]: GLOBAL MARKETS-Stocks hesitant as US bill to curb China's chip access casts shadow
              - generic [ref=e396]:
                - generic [ref=e397]:
                  - generic [ref=e399]: Reuters News
                  - generic [ref=e400]: 01:00 (UTC), 25 December 2026
                - link "No Reuters global currency reports on Friday" [ref=e401] [cursor=pointer]:
                  - /url: /en-gb/news/no-reuters-global-currency-reports-on-friday
                  - strong [ref=e402]: No Reuters global currency reports on Friday
              - generic [ref=e403]:
                - generic [ref=e404]:
                  - generic [ref=e405]:
                    - button [ref=e407] [cursor=pointer]
                    - generic [ref=e408]: Reuters News
                  - generic [ref=e409]: 19:40 (UTC), 24 December 2026
                - link "GLOBAL MARKETS-Wall Street higher, dollar dips as Trump to sign chip crackdown" [ref=e410] [cursor=pointer]:
                  - /url: /en-gb/news/global-markets-wall-street-higher-dollar-dips-as-trump-to-sign
                  - strong [ref=e411]: GLOBAL MARKETS-Wall Street higher, dollar dips as Trump to sign chip crackdown
              - generic [ref=e412]:
                - generic [ref=e413]:
                  - generic [ref=e414]:
                    - button [ref=e416] [cursor=pointer]
                    - generic [ref=e417]: Reuters News
                  - generic [ref=e418]: 18:55 (UTC), 24 December 2026
                - link "Dollar heads for best year since 2022 on Fed rate outlook, yuan gains" [ref=e419] [cursor=pointer]:
                  - /url: /en-gb/news/dollar-heads-for-best-year-since-2022-on-fed-rate
                  - strong [ref=e420]: Dollar heads for best year since 2022 on Fed rate outlook, yuan gains
              - generic [ref=e421]:
                - generic [ref=e422]:
                  - generic [ref=e423]:
                    - button [ref=e425] [cursor=pointer]
                    - generic [ref=e426]: Reuters News
                  - generic [ref=e427]: 14:35 (UTC), 24 December 2026
                - link "Dollar eyes best year since 2022, yuan rises on trade truce" [ref=e428] [cursor=pointer]:
                  - /url: /en-gb/news/dollar-eyes-best-year-since-2022-yuan-rises-on-trade
                  - strong [ref=e429]: Dollar eyes best year since 2022, yuan rises on trade truce
              - generic [ref=e430]:
                - generic [ref=e431]:
                  - generic [ref=e432]:
                    - button [ref=e434] [cursor=pointer]
                    - generic [ref=e435]: Reuters News
                  - generic [ref=e436]: 11:12 (UTC), 24 December 2026
                - link "EMERGING MARKETS-Turkish equities rise, CEE currencies subdued in holiday trade" [ref=e437] [cursor=pointer]:
                  - /url: /en-gb/news/emerging-markets-turkish-equities-rise-cee-currencies-subdued-in-holiday-trade
                  - strong [ref=e438]: EMERGING MARKETS-Turkish equities rise, CEE currencies subdued in holiday trade
              - generic [ref=e439]:
                - generic [ref=e440]:
                  - generic [ref=e441]:
                    - button [ref=e443] [cursor=pointer]
                    - generic [ref=e444]: Reuters News
                  - generic [ref=e445]: 19:42 (UTC), 23 December 2026
                - link "Dollar gains as inflation, growth data back Fed hike bets" [ref=e446] [cursor=pointer]:
                  - /url: /en-gb/news/dollar-gains-as-inflation-growth-data-back-fed-hike-bets
                  - strong [ref=e447]: Dollar gains as inflation, growth data back Fed hike bets
        - complementary [ref=e448]:
          - generic [ref=e449]:
            - generic [ref=e451]:
              - strong [ref=e452]: Related markets
              - generic [ref=e453]: Tracking the stocks, indices, and assets making major moves.
              - generic [ref=e457]:
                - button "Most traded markets" [ref=e458]: Most traded markets
                - button "Top risers" [ref=e459] [cursor=pointer]: Top risers
                - button "Top fallers" [ref=e460] [cursor=pointer]: Top fallers
                - button "Most volatile" [ref=e461] [cursor=pointer]: Most volatile
              - generic [ref=e462]:
                - generic [ref=e467]:
                  - link "EUR/USD" [ref=e468] [cursor=pointer]:
                    - /url: /en-gb/markets/forex/eur-usd-rate
                  - generic [ref=e469]: "1.06919"
                - generic [ref=e471]:
                  - generic [ref=e474]:
                    - link "USD/JPY" [ref=e475] [cursor=pointer]:
                      - /url: /en-gb/markets/forex/usd-jpy-rate
                    - generic [ref=e476]: "162.849"
                  - generic [ref=e477]:
                    - generic [ref=e479]: 0.560%
                    - img "US Dollar / Japanese Yen" [ref=e483]
                - generic [ref=e488]:
                  - link "GBP/USD" [ref=e489] [cursor=pointer]:
                    - /url: /en-gb/markets/forex/gbp-usd-rate
                  - generic [ref=e490]: "1.27781"
                - generic [ref=e495]:
                  - link "AUD/USD" [ref=e496] [cursor=pointer]:
                    - /url: /en-gb/markets/forex/aud-usd-rate
                  - generic [ref=e497]: "0.64971"
                - generic [ref=e502]:
                  - link "TRY/JPY" [ref=e503] [cursor=pointer]:
                    - /url: /en-gb/markets/forex/try-jpy-rate
                  - generic [ref=e504]: "3.161"
            - text: Share prices are indicative and may differ from live market prices.
      - generic [ref=e505]:
        - generic [ref=e506]:
          - heading "User feedback and ratings" [level=2] [ref=e509]
          - generic [ref=e510]:
            - region [ref=e511]:
              - generic [ref=e513]:
                - group [ref=e514]:
                  - link [ref=e515] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e518]: 2025-07-01
                    - strong [ref=e519]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e521]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group [ref=e523]:
                  - link [ref=e524] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e527]: 2025-07-01
                    - strong [ref=e528]: Perry Reineke
                    - paragraph [ref=e530]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group [ref=e532]:
                  - link [ref=e533] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e536]: 2025-06-30
                    - strong [ref=e537]: Brigman
                    - paragraph [ref=e539]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group [ref=e541]:
                  - link [ref=e542] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e545]: 2025-06-29
                    - strong [ref=e546]: proinpro
                    - paragraph [ref=e548]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e550]:
                  - link [ref=e551] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e554]: 2025-06-27
                    - strong [ref=e555]: Gio Gvazava
                    - paragraph [ref=e557]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e559]:
                  - link [ref=e560] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e563]: 2025-06-22
                    - strong [ref=e564]: Douglas
                    - paragraph [ref=e566]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e568]:
                  - link [ref=e569] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e572]: 2025-06-19
                    - strong [ref=e573]: dgogidze7
                    - paragraph [ref=e575]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e577]:
                  - link [ref=e578] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e581]: 2025-06-19
                    - strong [ref=e582]: foobarbeer
                    - paragraph [ref=e584]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e586]:
                  - link [ref=e587] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e590]: 2025-04-16
                    - strong [ref=e591]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e593]: This site is always active and accessible 24hrs, every day
                - group [ref=e595]:
                  - link [ref=e596] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e599]: 2025-05-29
                    - strong [ref=e600]: Casaubon70
                    - paragraph [ref=e602]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e604]:
                  - link [ref=e605] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e608]: 2025-05-24
                    - strong [ref=e609]: Radioilluminati
                    - paragraph [ref=e611]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e613]:
                  - link [ref=e614] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e617]: 2025-05-20
                    - strong [ref=e618]: GemzT
                    - paragraph [ref=e620]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e622]:
                  - link [ref=e623] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e626]: 2025-06-17
                    - strong [ref=e627]: BINSAYYAR
                    - paragraph [ref=e629]: Secure and responsive
                - group [ref=e631]:
                  - link [ref=e632] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e635]: 2025-05-06
                    - strong [ref=e636]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e638]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e640]:
                  - link [ref=e641] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e644]: 2025-04-29
                    - strong [ref=e645]: dmjnoor
                    - paragraph [ref=e647]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e649]:
                  - link [ref=e650] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e653]: 2025-03-24
                    - strong [ref=e654]: Debbie P
                    - paragraph [ref=e656]: The best trading company I've found so far and so easy to use.
                - group [ref=e658]:
                  - link [ref=e659] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e662]: 2025-11-07
                    - strong [ref=e663]: Neill
                    - paragraph [ref=e665]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e667]:
                  - link [ref=e668] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e671]: 2025-02-06
                    - strong [ref=e672]: Nouman Butt
                    - paragraph [ref=e674]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e676]:
                  - link [ref=e677] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e680]: 2025-01-30
                    - strong [ref=e681]: Claus-Bernhard Schuetze
                    - paragraph [ref=e683]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e685]:
                  - link [ref=e686] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e689]: 2025-04-18
                    - strong [ref=e690]: ROBERT AMBANI
                    - paragraph [ref=e692]: Great platform. Fast deposit and withdrawals
                - group [ref=e694]:
                  - link [ref=e695] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e698]: 2025-08-29
                    - strong [ref=e699]: ERROL CLIVE
                    - paragraph [ref=e701]: Capital.com software is very easy to use and is very informative.
                - group "1 of 21" [ref=e703]:
                  - link "2025-07-01 Victor Flemming Nandwa Søder Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again." [ref=e704] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e707]: 2025-07-01
                    - strong [ref=e708]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e710]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group "2 of 21" [ref=e712]:
                  - link "2025-07-01 Perry Reineke I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months." [ref=e713] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e716]: 2025-07-01
                    - strong [ref=e717]: Perry Reineke
                    - paragraph [ref=e719]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group "3 of 21" [ref=e721]:
                  - link "2025-06-30 Brigman Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue." [ref=e722] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e725]: 2025-06-30
                    - strong [ref=e726]: Brigman
                    - paragraph [ref=e728]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group "4 of 21" [ref=e730]:
                  - link "2025-06-29 proinpro Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!" [ref=e731] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e734]: 2025-06-29
                    - strong [ref=e735]: proinpro
                    - paragraph [ref=e737]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e739]:
                  - link [ref=e740] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e743]: 2025-06-27
                    - strong [ref=e744]: Gio Gvazava
                    - paragraph [ref=e746]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e748]:
                  - link [ref=e749] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e752]: 2025-06-22
                    - strong [ref=e753]: Douglas
                    - paragraph [ref=e755]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e757]:
                  - link [ref=e758] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e761]: 2025-06-19
                    - strong [ref=e762]: dgogidze7
                    - paragraph [ref=e764]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e766]:
                  - link [ref=e767] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e770]: 2025-06-19
                    - strong [ref=e771]: foobarbeer
                    - paragraph [ref=e773]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e775]:
                  - link [ref=e776] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e779]: 2025-04-16
                    - strong [ref=e780]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e782]: This site is always active and accessible 24hrs, every day
                - group [ref=e784]:
                  - link [ref=e785] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e788]: 2025-05-29
                    - strong [ref=e789]: Casaubon70
                    - paragraph [ref=e791]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e793]:
                  - link [ref=e794] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e797]: 2025-05-24
                    - strong [ref=e798]: Radioilluminati
                    - paragraph [ref=e800]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e802]:
                  - link [ref=e803] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e806]: 2025-05-20
                    - strong [ref=e807]: GemzT
                    - paragraph [ref=e809]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e811]:
                  - link [ref=e812] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e815]: 2025-06-17
                    - strong [ref=e816]: BINSAYYAR
                    - paragraph [ref=e818]: Secure and responsive
                - group [ref=e820]:
                  - link [ref=e821] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e824]: 2025-05-06
                    - strong [ref=e825]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e827]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e829]:
                  - link [ref=e830] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e833]: 2025-04-29
                    - strong [ref=e834]: dmjnoor
                    - paragraph [ref=e836]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e838]:
                  - link [ref=e839] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e842]: 2025-03-24
                    - strong [ref=e843]: Debbie P
                    - paragraph [ref=e845]: The best trading company I've found so far and so easy to use.
                - group [ref=e847]:
                  - link [ref=e848] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e851]: 2025-11-07
                    - strong [ref=e852]: Neill
                    - paragraph [ref=e854]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e856]:
                  - link [ref=e857] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e860]: 2025-02-06
                    - strong [ref=e861]: Nouman Butt
                    - paragraph [ref=e863]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e865]:
                  - link [ref=e866] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e869]: 2025-01-30
                    - strong [ref=e870]: Claus-Bernhard Schuetze
                    - paragraph [ref=e872]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e874]:
                  - link [ref=e875] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e878]: 2025-04-18
                    - strong [ref=e879]: ROBERT AMBANI
                    - paragraph [ref=e881]: Great platform. Fast deposit and withdrawals
                - group [ref=e883]:
                  - link [ref=e884] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e887]: 2025-08-29
                    - strong [ref=e888]: ERROL CLIVE
                    - paragraph [ref=e890]: Capital.com software is very easy to use and is very informative.
                - group [ref=e892]:
                  - link [ref=e893] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e896]: 2025-07-01
                    - strong [ref=e897]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e899]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group [ref=e901]:
                  - link [ref=e902] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e905]: 2025-07-01
                    - strong [ref=e906]: Perry Reineke
                    - paragraph [ref=e908]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group [ref=e910]:
                  - link [ref=e911] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e914]: 2025-06-30
                    - strong [ref=e915]: Brigman
                    - paragraph [ref=e917]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group [ref=e919]:
                  - link [ref=e920] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e923]: 2025-06-29
                    - strong [ref=e924]: proinpro
                    - paragraph [ref=e926]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e928]:
                  - link [ref=e929] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e932]: 2025-06-27
                    - strong [ref=e933]: Gio Gvazava
                    - paragraph [ref=e935]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e937]:
                  - link [ref=e938] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e941]: 2025-06-22
                    - strong [ref=e942]: Douglas
                    - paragraph [ref=e944]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e946]:
                  - link [ref=e947] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e950]: 2025-06-19
                    - strong [ref=e951]: dgogidze7
                    - paragraph [ref=e953]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e955]:
                  - link [ref=e956] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e959]: 2025-06-19
                    - strong [ref=e960]: foobarbeer
                    - paragraph [ref=e962]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e964]:
                  - link [ref=e965] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e968]: 2025-04-16
                    - strong [ref=e969]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e971]: This site is always active and accessible 24hrs, every day
                - group [ref=e973]:
                  - link [ref=e974] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e977]: 2025-05-29
                    - strong [ref=e978]: Casaubon70
                    - paragraph [ref=e980]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e982]:
                  - link [ref=e983] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e986]: 2025-05-24
                    - strong [ref=e987]: Radioilluminati
                    - paragraph [ref=e989]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e991]:
                  - link [ref=e992] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e995]: 2025-05-20
                    - strong [ref=e996]: GemzT
                    - paragraph [ref=e998]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e1000]:
                  - link [ref=e1001] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1004]: 2025-06-17
                    - strong [ref=e1005]: BINSAYYAR
                    - paragraph [ref=e1007]: Secure and responsive
                - group [ref=e1009]:
                  - link [ref=e1010] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e1013]: 2025-05-06
                    - strong [ref=e1014]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e1016]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e1018]:
                  - link [ref=e1019] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e1022]: 2025-04-29
                    - strong [ref=e1023]: dmjnoor
                    - paragraph [ref=e1025]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e1027]:
                  - link [ref=e1028] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e1031]: 2025-03-24
                    - strong [ref=e1032]: Debbie P
                    - paragraph [ref=e1034]: The best trading company I've found so far and so easy to use.
                - group [ref=e1036]:
                  - link [ref=e1037] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1040]: 2025-11-07
                    - strong [ref=e1041]: Neill
                    - paragraph [ref=e1043]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e1045]:
                  - link [ref=e1046] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1049]: 2025-02-06
                    - strong [ref=e1050]: Nouman Butt
                    - paragraph [ref=e1052]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e1054]:
                  - link [ref=e1055] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1058]: 2025-01-30
                    - strong [ref=e1059]: Claus-Bernhard Schuetze
                    - paragraph [ref=e1061]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e1063]:
                  - link [ref=e1064] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1067]: 2025-04-18
                    - strong [ref=e1068]: ROBERT AMBANI
                    - paragraph [ref=e1070]: Great platform. Fast deposit and withdrawals
                - group [ref=e1072]:
                  - link [ref=e1073] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1076]: 2025-08-29
                    - strong [ref=e1077]: ERROL CLIVE
                    - paragraph [ref=e1079]: Capital.com software is very easy to use and is very informative.
              - generic:
                - button "Go to last slide" [ref=e1081] [cursor=pointer]
                - button "Next slide" [ref=e1082] [cursor=pointer]
            - paragraph [ref=e1083]: Showing our 4 & 5 star reviews.
          - generic [ref=e1085]:
            - link "4.5" [ref=e1086] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e1089]: "4.5"
            - link "Ratings and Reviews 4.7" [ref=e1092] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e1094]: Ratings and Reviews
              - strong [ref=e1096]: "4.7"
            - link "Ratings and Reviews 4.6" [ref=e1099] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e1101]: Ratings and Reviews
              - strong [ref=e1103]: "4.6"
            - link "4.6" [ref=e1106] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e1109]: "4.6"
        - generic [ref=e1113]:
          - generic [ref=e1114]:
            - heading "Ready to join a leading broker?" [level=2] [ref=e1115]
            - generic [ref=e1116]: Join our community of traders worldwide
          - generic [ref=e1117]:
            - button "1. Create your account" [ref=e1119] [cursor=pointer]
            - generic [ref=e1122]: 1. Create your account
            - generic [ref=e1123]: 2. Make your first deposit
            - generic [ref=e1124]: 3. Start when you’re ready
        - generic [ref=e1126]:
          - paragraph [ref=e1127]:
            - text: Start trading CFDs
            - link "EUR/USD" [ref=e1128] [cursor=pointer]:
              - /url: /en-gb/markets/forex/eur-usd-rate
          - generic [ref=e1129]:
            - generic [ref=e1131]: "1.06913"
            - generic [ref=e1133]: "1.06919"
          - button "Get started" [ref=e1134] [cursor=pointer]
          - button "Close sticky trading bar" [ref=e1135] [cursor=pointer]
  - contentinfo [ref=e1137]:
    - generic [ref=e1138]:
      - link "Capital.com" [ref=e1139] [cursor=pointer]:
        - /url: /en-gb
        - img [ref=e1140]
      - generic [ref=e1144]:
        - link "App Store" [ref=e1145] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e1146] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e1147] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=d41526e2-26d3-40b0-a927-2f6e1af7ec49&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e1148]:
      - generic [ref=e1149]:
        - generic [ref=e1150]:
          - generic [ref=e1151]:
            - generic [ref=e1152]: "Country / Region:"
            - button "United Kingdom" [ref=e1153] [cursor=pointer]:
              - generic [ref=e1155]: United Kingdom
          - generic [ref=e1156]: •
          - generic [ref=e1157]:
            - generic [ref=e1158]: "Language:"
            - button "English" [ref=e1159] [cursor=pointer]:
              - generic [ref=e1160]: English
        - generic [ref=e1161]:
          - generic [ref=e1162]: "Also you can contact us:"
          - link "+442030978888" [ref=e1165] [cursor=pointer]:
            - /url: tel:+442030978888
            - strong [ref=e1166]: "+442030978888"
            - strong
          - generic [ref=e1167]: •
          - link "support@capital.com" [ref=e1169] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e1170]: support@capital.com
      - generic [ref=e1171]:
        - generic [ref=e1172]:
          - strong [ref=e1174]: Trading
          - generic [ref=e1175]:
            - generic [ref=e1176]:
              - generic [ref=e1177]: Trading
              - generic [ref=e1178]:
                - link "Trade CFDs" [ref=e1180] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/cfd-trading
                - generic [ref=e1181]:
                  - link "Spread betting" [ref=e1182] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting
                  - link "Spread betting" [ref=e1185] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting/uk-campaign
                - link "Get pro account" [ref=e1187] [cursor=pointer]:
                  - /url: /en-gb/professional
                - link "Get demo account" [ref=e1189] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/demo-account
                - link "1X" [ref=e1191] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/1x
                - link "24/5 index CFD trading" [ref=e1193] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/24h-trading
            - generic [ref=e1194]:
              - generic [ref=e1195]: Platforms
              - generic [ref=e1196]:
                - link "Mobile app" [ref=e1198] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mobile-apps
                - link "Web platform" [ref=e1200] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/web-platform
            - generic [ref=e1201]:
              - generic [ref=e1202]: Integrations
              - generic [ref=e1203]:
                - link "TradingView" [ref=e1205] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/trading-view
                - link "MT4" [ref=e1207] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mt4
                - link "API access" [ref=e1209] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/api-development-guide
                - link "AI Integration" [ref=e1211] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/ai-integration
            - generic [ref=e1212]:
              - generic [ref=e1213]: Learn
              - generic [ref=e1214]:
                - link "Trading strategies" [ref=e1216] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-strategies
                - link "Technical analysis" [ref=e1218] [cursor=pointer]:
                  - /url: /en-gb/learn/technical-analysis
                - link "Trading psychology" [ref=e1220] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-psychology
                - link "All resources" [ref=e1222] [cursor=pointer]:
                  - /url: /en-gb/learn
                - link "Market guides" [ref=e1224] [cursor=pointer]:
                  - /url: /en-gb/learn/market-guides
                - link "Glossary" [ref=e1226] [cursor=pointer]:
                  - /url: /en-gb/learn/glossary
                - link "IPO Trading" [ref=e1228] [cursor=pointer]:
                  - /url: /en-gb/learn/ipo
        - generic [ref=e1229]:
          - strong [ref=e1231]: Markets
          - generic [ref=e1232]:
            - generic [ref=e1233]:
              - generic [ref=e1234]: Our markets
              - generic [ref=e1235]:
                - link "Markets overview" [ref=e1237] [cursor=pointer]:
                  - /url: /en-gb/markets
                - link "Shares" [ref=e1239] [cursor=pointer]:
                  - /url: /en-gb/markets/shares
                - link "Forex" [ref=e1241] [cursor=pointer]:
                  - /url: /en-gb/markets/forex
                - link "Indices" [ref=e1243] [cursor=pointer]:
                  - /url: /en-gb/markets/indices
                - link "Commodities" [ref=e1245] [cursor=pointer]:
                  - /url: /en-gb/markets/commodities
                - link "Bonds" [ref=e1247] [cursor=pointer]:
                  - /url: /en-gb/markets/bonds
                - link "Interest rates" [ref=e1249] [cursor=pointer]:
                  - /url: /en-gb/markets/interest-rates
            - generic [ref=e1250]:
              - generic [ref=e1251]: Market info
              - generic [ref=e1252]:
                - link "Market analysis" [ref=e1254] [cursor=pointer]:
                  - /url: /en-gb/analysis
                - link "Markets pricing" [ref=e1256] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-our-markets-are-priced
        - link "Pricing" [ref=e1259] [cursor=pointer]:
          - /url: /en-gb/ways-to-trade/fees-and-charges
          - strong [ref=e1260]: Pricing
        - generic [ref=e1261]:
          - strong [ref=e1263]: About
          - generic [ref=e1264]:
            - generic [ref=e1265]:
              - generic [ref=e1266]: Who we are
              - generic [ref=e1267]:
                - link "Company" [ref=e1269] [cursor=pointer]:
                  - /url: /en-gb/about-us
                - link "Our offices" [ref=e1271] [cursor=pointer]:
                  - /url: /en-gb/about-us/our-offices
                - link "Press centre" [ref=e1273] [cursor=pointer]:
                  - /url: /en-gb/media-centre
                - link "Investor Relations" [ref=e1275] [cursor=pointer]:
                  - /url: /en-gb/about-us/investor-relations
                - link "Is capital.com safe?" [ref=e1277] [cursor=pointer]:
                  - /url: /en-gb/security-measures
                - link "Our business model" [ref=e1279] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-capital-makes-money
            - generic [ref=e1280]:
              - generic [ref=e1281]: Work with us
              - generic [ref=e1282]:
                - link "Careers" [ref=e1284] [cursor=pointer]:
                  - /url: /en-gb/about-us/careers
                - link "Partnerships" [ref=e1286] [cursor=pointer]:
                  - /url: /en-gb/partnerships
            - generic [ref=e1287]:
              - generic [ref=e1288]: Help
              - generic [ref=e1289]:
                - link "Help centre" [ref=e1291] [cursor=pointer]:
                  - /url: /en-gb/help
                - link "Client vulnerability" [ref=e1293] [cursor=pointer]:
                  - /url: /en-gb/help/client-vulnerability
                - link "Contact us" [ref=e1295] [cursor=pointer]:
                  - /url: /en-gb/contact-us
            - generic [ref=e1296]:
              - generic [ref=e1297]: Legal
              - generic [ref=e1298]:
                - link "Terms & policies" [ref=e1300] [cursor=pointer]:
                  - /url: /en-gb/terms-and-policies
                - link "Complaints" [ref=e1302] [cursor=pointer]:
                  - /url: /en-gb/help/complaints
    - generic [ref=e1304]:
      - paragraph [ref=e1305]: Risk warning
      - paragraph [ref=e1306]:
        - strong [ref=e1307]: All Trading involves risk.
        - text: Spread bets and CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
        - strong [ref=e1308]: 69% of retail investor accounts lose money when trading spread bets and CFDs with this provider
        - text: . You should consider whether you understand how spread bets and CFDs work and whether you can afford to take the high risk of losing your money. Professional clients can lose more than they deposit. Please refer to our
        - link "Risk Disclosure Statement" [ref=e1309] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-statement-fca
      - paragraph [ref=e1310]:
        - text: 1X is a non-leveraged CFD. It is a derivative, and is therefore a complex product. The value of your investment can go down as well as up, and you may get back less than you invest.
        - text: Crypto Derivatives are not available to Retail clients registered with Capital Com (UK) Ltd.
        - text: The value of shares and ETFs bought through a share dealing account can fall as well as rise, which could mean getting back less than you originally put in. Past performance is no guarantee of future results.
        - text: The information contained herein is not intended for distribution to residents in any country where such distribution or use would contravene any local law or regulatory requirement.
      - paragraph [ref=e1311]
      - paragraph [ref=e1312]: Capital Com (UK) Limited (“CCUK”) is registered in England and Wales with company registration number 10506220. CCUK is Authorised and regulated by the Financial Conduct Authority (“FCA”), under registration number 793714.
    - generic [ref=e1313]:
      - paragraph [ref=e1314]: © 2026 Capital Com (UK) Limited
      - generic [ref=e1315]:
        - link "Sitemap" [ref=e1316] [cursor=pointer]:
          - /url: /en-gb/sitemap
        - link "Cookie settings" [ref=e1317] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e1318] [cursor=pointer]:
          - /url: /en-gb/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e1319] [cursor=pointer]:
          - /url: /en-gb/terms-and-policies
        - link "Complaints Procedure (CCUK)" [ref=e1320] [cursor=pointer]:
          - /url: /en-gb/help/complaints
  - button [ref=e1321] [cursor=pointer]
  - alert [ref=e1323]: Trade Euro / US Dollar CFD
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