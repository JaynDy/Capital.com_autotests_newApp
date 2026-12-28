# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> commodities page | tradingInstrument | shortPositionGoToPlatformBtn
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
        - link "Commodities" [ref=e47] [cursor=pointer]:
          - /url: /en-gb/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e48]:
      - generic [ref=e51]:
        - generic [ref=e53]:
          - heading "Trade Gold Spot CFD" [level=1] [ref=e55]
          - button "Add to favourite" [ref=e56] [cursor=pointer]: Add to favourite
        - generic [ref=e57]:
          - generic [ref=e58]:
            - generic [ref=e59]:
              - generic [ref=e60]:
                - strong [ref=e61]: "3598.69"
                - generic [ref=e62]: "-1.04%"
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
                - img "Gold" [ref=e76]
              - button "View detailed chart" [ref=e77] [cursor=pointer]
            - generic [ref=e78]:
              - generic [ref=e79]:
                - link "Sell 3598.69" [ref=e80] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Sell
                  - generic [ref=e81]: "3598.69"
                - link "Buy 3599.19" [ref=e82] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Buy
                  - generic [ref=e83]: "3599.19"
                - generic [ref=e84]: "0.50"
              - generic [ref=e85]:
                - generic [ref=e86]: "Low: 3591.19"
                - generic [ref=e87]: "High: 3660.08"
              - table [ref=e89]
              - generic [ref=e90]:
                - generic [ref=e91]:
                  - generic [ref=e92]: "Sellers:"
                  - generic [ref=e93]: 28.23%
                - generic [ref=e94]:
                  - generic [ref=e95]: "Buyers:"
                  - generic [ref=e96]: 71.77%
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
                  - row "Spread 0.5" [ref=e134]:
                    - cell "Spread" [ref=e135]
                    - cell "0.5" [ref=e136]
                  - row "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position -0.01613 % (-$3.23) Trade size with leverage ~ $20,000.00 Money from leverage ~$19,000.00 Go to platform -0.01613%" [ref=e137]:
                    - cell "Long position overnight funding adjustment Long position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position -0.01613 % (-$3.23) Trade size with leverage ~ $20,000.00 Money from leverage ~$19,000.00 Go to platform" [ref=e138]:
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
                                - row "Overnight funding adjustment Charges from full value of position -0.01613 % (-$3.23)" [ref=e156]:
                                  - cell "Overnight funding adjustment Charges from full value of position" [ref=e157]:
                                    - generic [ref=e158]:
                                      - text: Overnight funding adjustment
                                      - generic [ref=e160]: Charges from full value of position
                                  - cell "-0.01613 % (-$3.23)" [ref=e161]:
                                    - generic [ref=e162]: "-0.01613 %"
                                    - generic [ref=e163]: (-$3.23)
                            - paragraph [ref=e164]:
                              - strong [ref=e165]: Trade size with leverage ~ $20,000.00
                            - paragraph [ref=e166]:
                              - strong [ref=e167]: Money from leverage ~$19,000.00
                          - separator [ref=e168]
                          - link "Go to platform" [ref=e170]:
                            - /url: ""
                            - generic [ref=e171]: Go to platform
                    - cell "-0.01613%" [ref=e172]:
                      - generic [ref=e173]: "-0.01613%"
                  - row "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position 0.00791 % ($1.58) Trade size with leverage ~ $20,000.00 Money from leverage ~$19,000.00 Go to platform 0.00791%" [ref=e174]:
                    - cell "Short position overnight funding adjustment Short position overnight funding adjustment Margin. Your investment $1,000.00 Overnight funding adjustment Charges from full value of position 0.00791 % ($1.58) Trade size with leverage ~ $20,000.00 Money from leverage ~$19,000.00 Go to platform" [ref=e175]:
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
                                - row "Overnight funding adjustment Charges from full value of position 0.00791 % ($1.58)" [ref=e193]:
                                  - cell "Overnight funding adjustment Charges from full value of position" [ref=e194]:
                                    - generic [ref=e195]:
                                      - text: Overnight funding adjustment
                                      - generic [ref=e197]: Charges from full value of position
                                  - cell "0.00791 % ($1.58)" [ref=e198]:
                                    - generic [ref=e199]: 0.00791 %
                                    - generic [ref=e200]: ($1.58)
                            - paragraph [ref=e201]:
                              - strong [ref=e202]: Trade size with leverage ~ $20,000.00
                            - paragraph [ref=e203]:
                              - strong [ref=e204]: Money from leverage ~$19,000.00
                          - separator [ref=e205]
                          - link "Go to platform" [ref=e207]:
                            - /url: ""
                            - generic [ref=e208]: Go to platform
                    - cell "0.00791%" [ref=e209]:
                      - generic [ref=e210]: 0.00791%
                  - row "Overnight funding adjustment time 22:00 (UTC)" [ref=e211]:
                    - cell "Overnight funding adjustment time" [ref=e212]
                    - cell "22:00 (UTC)" [ref=e213]
                  - row "Currency USD" [ref=e214]:
                    - cell "Currency" [ref=e215]
                    - cell "USD" [ref=e216]
                  - row "Min traded quantity 0.01" [ref=e217]:
                    - cell "Min traded quantity" [ref=e218]
                    - cell "0.01" [ref=e219]
                  - row "Margin 5.00%" [ref=e220]:
                    - cell "Margin" [ref=e221]
                    - cell "5.00%" [ref=e222]:
                      - generic [ref=e223]: 5.00%
                  - row "Stock exchange" [ref=e224]:
                    - cell "Stock exchange" [ref=e225]
                    - cell [ref=e226]
                  - row "Commission on trade1 0%" [ref=e227]:
                    - cell "Commission on trade1" [ref=e228]:
                      - text: Commission on trade
                      - superscript [ref=e229]: "1"
                    - cell "0%" [ref=e230]
                  - row "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details. 0.03%" [ref=e231]:
                    - cell "Guaranteed stop premium A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the Charges and Fees section of our website for more details." [ref=e232]:
                      - generic [ref=e233] [cursor=pointer]:
                        - generic [ref=e235]: Guaranteed stop premium
                        - generic [ref=e238]:
                          - text: A guaranteed stop-loss (GSL) fee is only charged if the GSL is triggered. Please consult the
                          - link "Charges and Fees" [ref=e239]:
                            - /url: /en-gb/ways-to-trade/fees-and-charges
                          - text: section of our website for more details.
                    - cell "0.03%" [ref=e240]:
                      - generic [ref=e241]: 0.03%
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
            - heading "Trade Gold Spot" [level=2] [ref=e251]
            - paragraph [ref=e252]: Gold is a lustrous precious metal with many unique properties. It is attractive in colour and brightness, highly malleable, durable and usually found in nature in a relatively pure form. Appreciated far beyond its industrial usage, gold is one of the most widely-traded metal commodities.
            - paragraph [ref=e253]: Gold has a lower correlation to many asset classes, making it a widely used tool for diversification. Over the decades, the metal has attracted international investors keen to balance their portfolio and hedge against any financial uncertainty, inflation, deflation or currency devaluation. Compared to other precious metals used for investment, gold has the most effective safe haven properties across a number of countries.
            - paragraph [ref=e254]: Like most commodities, the gold spot price is driven by the laws of supply and demand.
            - paragraph [ref=e255]: Gold deposits are rare and difficult to find, making its extraction from mines a time-consuming and expensive activity. China, Australia, Russia, the US, Canada, Indonesia, Peru and South Africa are the world’s largest producers of the metal.
            - paragraph [ref=e256]: However, most of the gold ever mined still exists in an accessible form, such as jewellery or bullion, and can be brought back onto the market. Given the large quantity of the metal stored above ground compared to its annual production, the gold price is mainly affected by changes in sentiment, which, in turn, influences market supply and demand accordingly.
            - paragraph [ref=e257]: The gold market is subject to speculation and volatility as any other market. The demand for jewellery is fairly constant. However, economic downturns may lead to some temporary reductions in demand from this industry.
            - heading "Trade Gold Spot (Gold) CFDs" [level=2] [ref=e258]
            - paragraph [ref=e259]: "Gold Spot (ticker: Gold) is a commodity market instrument that reflects the price of a specific raw material or natural resource. On Capital.com, it can be traded as a contract for difference (CFD) which lets you speculate on price changes without taking ownership of the physical asset. This means you can go long or short depending on how you think the market will move.*"
            - paragraph [ref=e260]: Many traders follow the Gold Spot price today to stay alert to short-term shifts in market sentiment.
            - paragraph [ref=e261]: "*CFDs are traded on margin. Leverage amplifies both profits and losses."
            - heading "Gold Spot price today" [level=2] [ref=e262]
            - paragraph [ref=e263]: The instrument is quoted in $ and is currently trading around 3603.57.
            - heading "Live price overview" [level=2] [ref=e264]
            - paragraph [ref=e265]: Below is an overview of the current Gold Spot price and its recent trading ranges.
            - list [ref=e266]:
              - listitem [ref=e267]:
                - text: •
                - strong [ref=e268]: "Daily range:"
                - text: 3584.87 – 3643.01
              - listitem [ref=e269]:
                - text: •
                - strong [ref=e270]: "Daily movement:"
                - text: "-32.06 (-0.8816%)"
              - listitem [ref=e271]:
                - text: •
                - strong [ref=e272]: "Weekly range:"
                - text: 3567.6 – 3690.02
              - listitem [ref=e273]:
                - text: •
                - strong [ref=e274]: "Monthly range:"
                - text: 3567.6 – 3854.01
              - listitem [ref=e275]:
                - text: •
                - strong [ref=e276]: "Yearly range:"
                - text: 3426.37 – 5595.25
            - heading "Why trade commodity CFDs on the price of Gold Spot with Capital.com?" [level=2] [ref=e277]
            - paragraph [ref=e278]: Capital.com provides tools and features designed to support informed decision-making when analysing live market prices.
            - paragraph [ref=e279]:
              - strong [ref=e280]: Advanced charting and analysis
            - paragraph [ref=e281]: Use interactive tools to study the Gold Spot price chart in detail.
            - list [ref=e282]:
              - listitem [ref=e283]: • Access 100 technical indicators
              - listitem [ref=e284]: • Choose from 12 chart types
              - listitem [ref=e285]: • Analyse fast, interactive charting tools
            - paragraph [ref=e286]:
              - strong [ref=e287]: Wide market offering
            - paragraph [ref=e288]: "Join over 890,000 global traders and explore more than:"
            - list [ref=e289]:
              - listitem [ref=e290]: • 4,500 stock CFDs
              - listitem [ref=e291]: • 65 commodity CFDs
              - listitem [ref=e292]: • 35 index CFDs
              - listitem [ref=e293]: • 120 forex pairs
            - paragraph [ref=e294]:
              - strong [ref=e295]: User-rated platforms
            - list [ref=e296]:
              - listitem [ref=e297]:
                - text: •
                - strong [ref=e298]: "TradingView rating:"
                - text: "4.5"
              - listitem [ref=e299]:
                - text: •
                - strong [ref=e300]: "App Store rating:"
                - text: "4.7"
              - listitem [ref=e301]:
                - text: •
                - strong [ref=e302]: "Google Play rating:"
                - text: "4.6"
              - listitem [ref=e303]:
                - text: •
                - strong [ref=e304]: "Trustpilot score:"
                - text: "4.6"
            - heading "What influences the price of Gold Spot?" [level=2] [ref=e305]
            - paragraph [ref=e306]: "The Gold Spot (Gold) price may be influenced by several market factors, including:"
            - list [ref=e307]:
              - listitem [ref=e308]:
                - text: •
                - strong [ref=e309]: Supply and demand dynamics
              - listitem [ref=e310]:
                - text: •
                - strong [ref=e311]: Global economic conditions
              - listitem [ref=e312]:
                - text: •
                - strong [ref=e313]: Geopolitical events affecting production or transport
              - listitem [ref=e314]:
                - text: •
                - strong [ref=e315]: Seasonal trends
              - listitem [ref=e316]:
                - text: •
                - strong [ref=e317]: Market sentiment and risk appetite
              - listitem [ref=e318]:
                - text: •
                - strong [ref=e319]: Currency fluctuations
            - paragraph [ref=e320]: These factors can interact in complex ways, contributing to both short-term movements and longer-term trends.
            - heading "Gold Spot price forecasts" [level=2] [ref=e321]
            - paragraph [ref=e322]: Gold Spot price forecasts commonly reference recent news, company updates, and broader economic factors rather than fixed price targets. You can use a combination of technical analysis and fundamental insights to form a view of potential future price movements. However, analyst forecasts are often inaccurate and past performance is not a reliable indicator of future results.
            - paragraph [ref=e323]: Instead of relying on a single outlook, some traders monitor ongoing analysis and real-time data to respond to changing market conditions.
            - heading "How to trade Gold Spot commodity CFDs" [level=2] [ref=e324]
            - paragraph [ref=e325]: "With CFDs, you can trade without owning the underlying physical commodity:"
            - list [ref=e326]:
              - listitem [ref=e327]: • Go long (buy) if you expect prices to rise
              - listitem [ref=e328]: • Go short (sell) if you expect prices to fall
            - paragraph [ref=e329]: Leverage allows increased exposure but also magnifies losses.
            - heading "Risks of trading commodity CFDs" [level=2] [ref=e330]
            - paragraph [ref=e331]: "Key risks include:"
            - list [ref=e332]:
              - listitem [ref=e333]:
                - text: •
                - strong [ref=e334]: High market volatility
              - listitem [ref=e335]:
                - text: •
                - strong [ref=e336]: Leverage amplifying both losses and gains
              - listitem [ref=e337]:
                - text: •
                - strong [ref=e338]: Funding costs for holding positions overnight
              - listitem [ref=e339]:
                - text: •
                - strong [ref=e340]: No ownership of the underlying commodity
          - generic [ref=e342]:
            - heading "Latest commodities articles" [level=2] [ref=e345]
            - generic [ref=e346]:
              - link "Gold bar studio background." [ref=e347] [cursor=pointer]:
                - /url: /en-gb/analysis/gold-under-pressure-can-the-precious-metal-find-a-floor-as-yields-remain-elevated
                - img "Gold bar studio background." [ref=e349]
              - generic [ref=e350]:
                - 'link "Gold under pressure: Can the precious metal find a floor as yields remain elevated?" [ref=e351] [cursor=pointer]':
                  - /url: /en-gb/analysis/gold-under-pressure-can-the-precious-metal-find-a-floor-as-yields-remain-elevated
                - generic [ref=e352]: Gold continues to struggle as yields and the dollar rise again on the back of reprising of rate hikes from the Federal Reserve.
                - generic [ref=e353]: 10:00, 19 November 2026
            - generic [ref=e354]:
              - link "Gold price forecast" [ref=e355] [cursor=pointer]:
                - /url: /en-gb/analysis/gold-price-forecast
                - img "Gold price forecast" [ref=e357]
              - generic [ref=e358]:
                - 'link "Gold forecast: Third-party price targets" [ref=e359] [cursor=pointer]':
                  - /url: /en-gb/analysis/gold-price-forecast
                - generic [ref=e360]: Gold spot (XAU) traded at $4,582.82 at 9:44am UTC on 27 August 2026, after July core PCE inflation rose 3.3% year on year. Explore third-party Gold price targets and technical analysis. Past performance is not a reliable indicator of future results.
                - generic [ref=e361]: 11:47, 2 September 2026
            - generic [ref=e362]:
              - link "Gold breaks below $4,000 as Warsh's Fed rewrites the narrative" [ref=e363] [cursor=pointer]:
                - /url: /en-gb/analysis/gold-breaks-below-4-000-as-warsh-s-fed-rewrites-the-narrative
                - img "Gold breaks below $4,000 as Warsh's Fed rewrites the narrative" [ref=e365]
              - generic [ref=e366]:
                - link "Gold breaks below $4,000 as Warsh's Fed rewrites the narrative" [ref=e367] [cursor=pointer]:
                  - /url: /en-gb/analysis/gold-breaks-below-4-000-as-warsh-s-fed-rewrites-the-narrative
                - generic [ref=e368]: Gold has fallen below the psychologically important $4,000 level for the first time in seven months, extending its correction as investors increasingly embrace a stronger dollar and a higher-for-longer interest-rate outlook.
                - generic [ref=e369]: 11:05, 25 June 2026
            - generic [ref=e370]:
              - link "Federal Reserve Building" [ref=e371] [cursor=pointer]:
                - /url: /en-gb/analysis/gold-equities-and-the-dollar-face-a-major-test-from-warsh-s-fed-debut
                - img "Federal Reserve Building" [ref=e373]
              - generic [ref=e374]:
                - link "Gold, equities and the dollar face a major test from Warsh’s Fed debut" [ref=e375] [cursor=pointer]:
                  - /url: /en-gb/analysis/gold-equities-and-the-dollar-face-a-major-test-from-warsh-s-fed-debut
                - generic [ref=e376]: Markets await the first meeting from Governor Warsh to determine the likely path for interest rates.
                - generic [ref=e377]: 08:40, 17 June 2026
          - generic [ref=e379]:
            - strong [ref=e381]: Related News
            - generic [ref=e383]:
              - generic [ref=e384]:
                - generic [ref=e385]:
                  - generic [ref=e386]:
                    - button [ref=e388] [cursor=pointer]
                    - generic [ref=e389]: Reuters News
                  - generic [ref=e390]: 34 minutes ago
                - link "Firm dollar, Fed rate hike bets keep gold under pressure" [ref=e391] [cursor=pointer]:
                  - /url: /en-gb/news/firm-dollar-fed-rate-hike-bets-keep-gold-under-pressure
                  - strong [ref=e392]: Firm dollar, Fed rate hike bets keep gold under pressure
              - generic [ref=e393]:
                - generic [ref=e394]:
                  - generic [ref=e395]:
                    - button [ref=e397] [cursor=pointer]
                    - generic [ref=e398]: Reuters News
                  - generic [ref=e399]: 43 minutes ago
                - link "GLOBAL MARKETS-Stocks falter on chip worries; US attack on Cuba lifts dollar" [ref=e400] [cursor=pointer]:
                  - /url: /en-gb/news/global-markets-stocks-falter-on-chip-worries-us-attack-on-cuba
                  - strong [ref=e401]: GLOBAL MARKETS-Stocks falter on chip worries; US attack on Cuba lifts dollar
              - generic [ref=e402]:
                - generic [ref=e403]:
                  - generic [ref=e405]: Reuters News
                  - generic [ref=e406]: an hour ago
                - link "China's November net gold imports via Hong Kong fall 17.8% m/m" [ref=e407] [cursor=pointer]:
                  - /url: /en-gb/news/china-s-november-net-gold-imports-via-hong-kong-fall-17-8
                  - strong [ref=e408]: China's November net gold imports via Hong Kong fall 17.8% m/m
              - generic [ref=e409]:
                - generic [ref=e410]:
                  - generic [ref=e411]:
                    - button [ref=e413] [cursor=pointer]
                    - generic [ref=e414]: Reuters News
                  - generic [ref=e415]: 3 hours ago
                - link "Firm dollar, Fed rate hike bets keep gold under pressure" [ref=e416] [cursor=pointer]:
                  - /url: /en-gb/news/firm-dollar-fed-rate-hike-bets-keep-gold-under-pressure
                  - strong [ref=e417]: Firm dollar, Fed rate hike bets keep gold under pressure
              - generic [ref=e418]:
                - generic [ref=e419]:
                  - generic [ref=e421]: ACCESS Newswire
                  - generic [ref=e422]: 3 hours ago
                - link "Levi & Korsinsky Reminds Kinross Gold Corporation Investors of the Pending Class Action Lawsuit With a Lead Plaintiff Deadline of January 5, 2027 - KGC" [ref=e423] [cursor=pointer]:
                  - /url: /en-gb/news/levi-korsinsky-reminds-kinross-gold-corporation-investors-of-the
                  - strong [ref=e424]: Levi & Korsinsky Reminds Kinross Gold Corporation Investors of the Pending Class Action Lawsuit With a Lead Plaintiff Deadline of January 5, 2027 - KGC
              - generic [ref=e425]:
                - generic [ref=e426]:
                  - generic [ref=e428]: Reuters News
                  - generic [ref=e429]: 4 hours ago
                - link "South African rand starts year's final week softer as dollar firms, gold slips" [ref=e430] [cursor=pointer]:
                  - /url: /en-gb/news/south-african-rand-starts-year-s-final-week-softer-as-dollar
                  - strong [ref=e431]: South African rand starts year's final week softer as dollar firms, gold slips
              - generic [ref=e432]:
                - generic [ref=e433]:
                  - generic [ref=e435]: Zawya
                  - generic [ref=e436]: 4 hours ago
                - 'link "SNG: Gold prices in Egypt hold steady on December 27" [ref=e437] [cursor=pointer]':
                  - /url: /en-gb/news/sng-gold-prices-in-egypt-hold-steady-on-december-27
                  - strong [ref=e438]: "SNG: Gold prices in Egypt hold steady on December 27"
              - generic [ref=e439]:
                - generic [ref=e440]:
                  - generic [ref=e442]: Reuters News
                  - generic [ref=e443]: 4 hours ago
                - link "GLOBAL MARKETS-Stocks falter on chip worries; yen hits five-month low" [ref=e444] [cursor=pointer]:
                  - /url: /en-gb/news/global-markets-stocks-falter-on-chip-worries-yen-hits-five-month-low
                  - strong [ref=e445]: GLOBAL MARKETS-Stocks falter on chip worries; yen hits five-month low
              - generic [ref=e446]:
                - generic [ref=e447]:
                  - generic [ref=e448]:
                    - button [ref=e450] [cursor=pointer]
                    - generic [ref=e451]: Reuters News
                  - generic [ref=e452]: 5 hours ago
                - link "Gold drops 1% as Fed rate-hike bets, firm dollar weigh" [ref=e453] [cursor=pointer]:
                  - /url: /en-gb/news/gold-drops-1-as-fed-rate-hike-bets-firm-dollar-weigh
                  - strong [ref=e454]: Gold drops 1% as Fed rate-hike bets, firm dollar weigh
              - generic [ref=e455]:
                - generic [ref=e456]:
                  - generic [ref=e458]: Reuters News
                  - generic [ref=e459]: 5 hours ago
                - link "South African Markets - Factors to watch on December 28" [ref=e460] [cursor=pointer]:
                  - /url: /en-gb/news/south-african-markets-factors-to-watch-on-december-28
                  - strong [ref=e461]: South African Markets - Factors to watch on December 28
        - complementary [ref=e462]:
          - generic [ref=e463]:
            - generic [ref=e465]:
              - strong [ref=e466]: Related markets
              - generic [ref=e467]: Tracking the stocks, indices, and assets making major moves.
              - generic [ref=e471]:
                - button "Most traded markets" [ref=e472]: Most traded markets
                - button "Top risers" [ref=e473] [cursor=pointer]: Top risers
                - button "Top fallers" [ref=e474] [cursor=pointer]: Top fallers
                - button "Most volatile" [ref=e475] [cursor=pointer]: Most volatile
              - generic [ref=e476]:
                - generic [ref=e481]:
                  - link "Gold" [ref=e482] [cursor=pointer]:
                    - /url: /en-gb/markets/commodities/gold-price
                  - generic [ref=e483]: "3599.19"
                - generic [ref=e485]:
                  - generic [ref=e488]:
                    - link "Crude Oil Spot" [ref=e489] [cursor=pointer]:
                      - /url: /en-gb/markets/commodities/us-crude-oil-price
                    - generic [ref=e490]: "80.845"
                  - generic [ref=e491]:
                    - generic [ref=e493]: 0.600%
                    - img "US Crude Oil Spot" [ref=e497]
                - generic [ref=e502]:
                  - link "Silver" [ref=e503] [cursor=pointer]:
                    - /url: /en-gb/markets/commodities/silver-price
                  - generic [ref=e504]: "41.736"
                - generic [ref=e509]:
                  - link "Natural Gas" [ref=e510] [cursor=pointer]:
                    - /url: /en-gb/markets/commodities/us-natural-gas-price
                  - generic [ref=e511]: "2.7500"
                - generic [ref=e516]:
                  - link "Brent Oil Spot" [ref=e517] [cursor=pointer]:
                    - /url: /en-gb/markets/commodities/brent-crude-oil-price
                  - generic [ref=e518]: "88.370"
            - text: Share prices are indicative and may differ from live market prices.
      - generic [ref=e519]:
        - generic [ref=e520]:
          - heading "User feedback and ratings" [level=2] [ref=e523]
          - generic [ref=e524]:
            - region [ref=e525]:
              - generic [ref=e527]:
                - group [ref=e528]:
                  - link [ref=e529] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e532]: 2025-07-01
                    - strong [ref=e533]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e535]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group [ref=e537]:
                  - link [ref=e538] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e541]: 2025-07-01
                    - strong [ref=e542]: Perry Reineke
                    - paragraph [ref=e544]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group [ref=e546]:
                  - link [ref=e547] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e550]: 2025-06-30
                    - strong [ref=e551]: Brigman
                    - paragraph [ref=e553]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group [ref=e555]:
                  - link [ref=e556] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e559]: 2025-06-29
                    - strong [ref=e560]: proinpro
                    - paragraph [ref=e562]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e564]:
                  - link [ref=e565] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e568]: 2025-06-27
                    - strong [ref=e569]: Gio Gvazava
                    - paragraph [ref=e571]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e573]:
                  - link [ref=e574] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e577]: 2025-06-22
                    - strong [ref=e578]: Douglas
                    - paragraph [ref=e580]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e582]:
                  - link [ref=e583] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e586]: 2025-06-19
                    - strong [ref=e587]: dgogidze7
                    - paragraph [ref=e589]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e591]:
                  - link [ref=e592] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e595]: 2025-06-19
                    - strong [ref=e596]: foobarbeer
                    - paragraph [ref=e598]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e600]:
                  - link [ref=e601] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e604]: 2025-04-16
                    - strong [ref=e605]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e607]: This site is always active and accessible 24hrs, every day
                - group [ref=e609]:
                  - link [ref=e610] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e613]: 2025-05-29
                    - strong [ref=e614]: Casaubon70
                    - paragraph [ref=e616]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e618]:
                  - link [ref=e619] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e622]: 2025-05-24
                    - strong [ref=e623]: Radioilluminati
                    - paragraph [ref=e625]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e627]:
                  - link [ref=e628] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e631]: 2025-05-20
                    - strong [ref=e632]: GemzT
                    - paragraph [ref=e634]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e636]:
                  - link [ref=e637] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e640]: 2025-06-17
                    - strong [ref=e641]: BINSAYYAR
                    - paragraph [ref=e643]: Secure and responsive
                - group [ref=e645]:
                  - link [ref=e646] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e649]: 2025-05-06
                    - strong [ref=e650]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e652]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e654]:
                  - link [ref=e655] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e658]: 2025-04-29
                    - strong [ref=e659]: dmjnoor
                    - paragraph [ref=e661]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e663]:
                  - link [ref=e664] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e667]: 2025-03-24
                    - strong [ref=e668]: Debbie P
                    - paragraph [ref=e670]: The best trading company I've found so far and so easy to use.
                - group [ref=e672]:
                  - link [ref=e673] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e676]: 2025-11-07
                    - strong [ref=e677]: Neill
                    - paragraph [ref=e679]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e681]:
                  - link [ref=e682] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e685]: 2025-02-06
                    - strong [ref=e686]: Nouman Butt
                    - paragraph [ref=e688]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e690]:
                  - link [ref=e691] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e694]: 2025-01-30
                    - strong [ref=e695]: Claus-Bernhard Schuetze
                    - paragraph [ref=e697]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e699]:
                  - link [ref=e700] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e703]: 2025-04-18
                    - strong [ref=e704]: ROBERT AMBANI
                    - paragraph [ref=e706]: Great platform. Fast deposit and withdrawals
                - group [ref=e708]:
                  - link [ref=e709] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e712]: 2025-08-29
                    - strong [ref=e713]: ERROL CLIVE
                    - paragraph [ref=e715]: Capital.com software is very easy to use and is very informative.
                - group "1 of 21" [ref=e717]:
                  - link "2025-07-01 Victor Flemming Nandwa Søder Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again." [ref=e718] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e721]: 2025-07-01
                    - strong [ref=e722]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e724]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group "2 of 21" [ref=e726]:
                  - link "2025-07-01 Perry Reineke I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months." [ref=e727] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e730]: 2025-07-01
                    - strong [ref=e731]: Perry Reineke
                    - paragraph [ref=e733]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group "3 of 21" [ref=e735]:
                  - link "2025-06-30 Brigman Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue." [ref=e736] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e739]: 2025-06-30
                    - strong [ref=e740]: Brigman
                    - paragraph [ref=e742]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group "4 of 21" [ref=e744]:
                  - link "2025-06-29 proinpro Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!" [ref=e745] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e748]: 2025-06-29
                    - strong [ref=e749]: proinpro
                    - paragraph [ref=e751]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e753]:
                  - link [ref=e754] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e757]: 2025-06-27
                    - strong [ref=e758]: Gio Gvazava
                    - paragraph [ref=e760]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e762]:
                  - link [ref=e763] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e766]: 2025-06-22
                    - strong [ref=e767]: Douglas
                    - paragraph [ref=e769]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e771]:
                  - link [ref=e772] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e775]: 2025-06-19
                    - strong [ref=e776]: dgogidze7
                    - paragraph [ref=e778]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e780]:
                  - link [ref=e781] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e784]: 2025-06-19
                    - strong [ref=e785]: foobarbeer
                    - paragraph [ref=e787]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e789]:
                  - link [ref=e790] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e793]: 2025-04-16
                    - strong [ref=e794]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e796]: This site is always active and accessible 24hrs, every day
                - group [ref=e798]:
                  - link [ref=e799] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e802]: 2025-05-29
                    - strong [ref=e803]: Casaubon70
                    - paragraph [ref=e805]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e807]:
                  - link [ref=e808] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e811]: 2025-05-24
                    - strong [ref=e812]: Radioilluminati
                    - paragraph [ref=e814]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e816]:
                  - link [ref=e817] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e820]: 2025-05-20
                    - strong [ref=e821]: GemzT
                    - paragraph [ref=e823]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e825]:
                  - link [ref=e826] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e829]: 2025-06-17
                    - strong [ref=e830]: BINSAYYAR
                    - paragraph [ref=e832]: Secure and responsive
                - group [ref=e834]:
                  - link [ref=e835] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e838]: 2025-05-06
                    - strong [ref=e839]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e841]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e843]:
                  - link [ref=e844] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e847]: 2025-04-29
                    - strong [ref=e848]: dmjnoor
                    - paragraph [ref=e850]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e852]:
                  - link [ref=e853] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e856]: 2025-03-24
                    - strong [ref=e857]: Debbie P
                    - paragraph [ref=e859]: The best trading company I've found so far and so easy to use.
                - group [ref=e861]:
                  - link [ref=e862] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e865]: 2025-11-07
                    - strong [ref=e866]: Neill
                    - paragraph [ref=e868]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e870]:
                  - link [ref=e871] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e874]: 2025-02-06
                    - strong [ref=e875]: Nouman Butt
                    - paragraph [ref=e877]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e879]:
                  - link [ref=e880] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e883]: 2025-01-30
                    - strong [ref=e884]: Claus-Bernhard Schuetze
                    - paragraph [ref=e886]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e888]:
                  - link [ref=e889] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e892]: 2025-04-18
                    - strong [ref=e893]: ROBERT AMBANI
                    - paragraph [ref=e895]: Great platform. Fast deposit and withdrawals
                - group [ref=e897]:
                  - link [ref=e898] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e901]: 2025-08-29
                    - strong [ref=e902]: ERROL CLIVE
                    - paragraph [ref=e904]: Capital.com software is very easy to use and is very informative.
                - group [ref=e906]:
                  - link [ref=e907] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e910]: 2025-07-01
                    - strong [ref=e911]: Victor Flemming Nandwa Søder
                    - paragraph [ref=e913]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
                - group [ref=e915]:
                  - link [ref=e916] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e919]: 2025-07-01
                    - strong [ref=e920]: Perry Reineke
                    - paragraph [ref=e922]: I'm learning the basics of stock investing. This platform is clear and pretty good. I've been using it for over 6 months.
                - group [ref=e924]:
                  - link [ref=e925] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e928]: 2025-06-30
                    - strong [ref=e929]: Brigman
                    - paragraph [ref=e931]: Everything worked as expected from the 1 day. I didn’t have to search how to use the platform, it’s intuitive. The support chat was there when I had a tiny issue.
                - group [ref=e933]:
                  - link [ref=e934] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e937]: 2025-06-29
                    - strong [ref=e938]: proinpro
                    - paragraph [ref=e940]: Capital is really great to be used on start, also beginner friendly broker! Great costumer support and it is quick!
                - group [ref=e942]:
                  - link [ref=e943] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e946]: 2025-06-27
                    - strong [ref=e947]: Gio Gvazava
                    - paragraph [ref=e949]: Capital.com has been great for both learning and trading. The app is clean, fast, and packed with useful tools. Customer support has been solid too. Definitely recommended for beginners and active traders alike.
                - group [ref=e951]:
                  - link [ref=e952] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e955]: 2025-06-22
                    - strong [ref=e956]: Douglas
                    - paragraph [ref=e958]: Deposits and withdrawals work without issues. Very low spreads. No noticeable fees. Easy to follow.
                - group [ref=e960]:
                  - link [ref=e961] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e964]: 2025-06-19
                    - strong [ref=e965]: dgogidze7
                    - paragraph [ref=e967]: I would like to express a huge thank you to Evgeniya Logvinovich, customer service manager. For your attention and heartfelt attitude to your clients.❤️
                - group [ref=e969]:
                  - link [ref=e970] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e973]: 2025-06-19
                    - strong [ref=e974]: foobarbeer
                    - paragraph [ref=e976]: I am extremely happy with this broker. Great spreads, good selection of instruments, well coded toolbox.
                - group [ref=e978]:
                  - link [ref=e979] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e982]: 2025-04-16
                    - strong [ref=e983]: LUCAS ONWUCHEKWA
                    - paragraph [ref=e985]: This site is always active and accessible 24hrs, every day
                - group [ref=e987]:
                  - link [ref=e988] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e991]: 2025-05-29
                    - strong [ref=e992]: Casaubon70
                    - paragraph [ref=e994]: Love the TV integration. Makes traders life smooth and comfortable.
                - group [ref=e996]:
                  - link [ref=e997] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e1000]: 2025-05-24
                    - strong [ref=e1001]: Radioilluminati
                    - paragraph [ref=e1003]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
                - group [ref=e1005]:
                  - link [ref=e1006] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e1009]: 2025-05-20
                    - strong [ref=e1010]: GemzT
                    - paragraph [ref=e1012]: I’d been paper trading for 2yrs now, went live and this platform is easy for beginners to understand and navigate all important tools to execute all that I learned. Earning now!
                - group [ref=e1014]:
                  - link [ref=e1015] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1018]: 2025-06-17
                    - strong [ref=e1019]: BINSAYYAR
                    - paragraph [ref=e1021]: Secure and responsive
                - group [ref=e1023]:
                  - link [ref=e1024] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e1027]: 2025-05-06
                    - strong [ref=e1028]: Mahran Rahim Bakhsh Rasool Bakhsh Al Balushi
                    - paragraph [ref=e1030]: It's a great app, and it's safe to practice with the demo. Then, when you're ready for the real thing, I'd suggest installing it.
                - group [ref=e1032]:
                  - link [ref=e1033] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e1036]: 2025-04-29
                    - strong [ref=e1037]: dmjnoor
                    - paragraph [ref=e1039]: This application is perfect.. simple, easy to use, run smoothly and fast and it has an accurate graphics.. be careful to use only one credit card and one bank account to prevent any withdrawal problem.. overnight fees and spread variation will be repaid for you by the next month.. I used many application but this is the best one
                - group [ref=e1041]:
                  - link [ref=e1042] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e1045]: 2025-03-24
                    - strong [ref=e1046]: Debbie P
                    - paragraph [ref=e1048]: The best trading company I've found so far and so easy to use.
                - group [ref=e1050]:
                  - link [ref=e1051] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1054]: 2025-11-07
                    - strong [ref=e1055]: Neill
                    - paragraph [ref=e1057]: Your platform always works and is extremely reliable and now that you have added Alarms to the to the Desktop version, I am very happy
                - group [ref=e1059]:
                  - link [ref=e1060] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1063]: 2025-02-06
                    - strong [ref=e1064]: Nouman Butt
                    - paragraph [ref=e1066]: User friendly app & interface and good support team. Funds transfer ease & Leverage is an advantage but crypto is highly risky be responsible of your loss limits and risks appetite.
                - group [ref=e1068]:
                  - link [ref=e1069] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1072]: 2025-01-30
                    - strong [ref=e1073]: Claus-Bernhard Schuetze
                    - paragraph [ref=e1075]: Awesome trading platform On both desktop and mobile and u can start with low budget as the contracts can be adjusted and when u have confidence u can start full trading - being integrated in tradingview is absolutely awesome as well
                - group [ref=e1077]:
                  - link [ref=e1078] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1081]: 2025-04-18
                    - strong [ref=e1082]: ROBERT AMBANI
                    - paragraph [ref=e1084]: Great platform. Fast deposit and withdrawals
                - group [ref=e1086]:
                  - link [ref=e1087] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e1090]: 2025-08-29
                    - strong [ref=e1091]: ERROL CLIVE
                    - paragraph [ref=e1093]: Capital.com software is very easy to use and is very informative.
              - generic:
                - button "Go to last slide" [ref=e1095] [cursor=pointer]
                - button "Next slide" [ref=e1096] [cursor=pointer]
            - paragraph [ref=e1097]: Showing our 4 & 5 star reviews.
          - generic [ref=e1099]:
            - link "4.5" [ref=e1100] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e1103]: "4.5"
            - link "Ratings and Reviews 4.7" [ref=e1106] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e1108]: Ratings and Reviews
              - strong [ref=e1110]: "4.7"
            - link "Ratings and Reviews 4.6" [ref=e1113] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e1115]: Ratings and Reviews
              - strong [ref=e1117]: "4.6"
            - link "4.6" [ref=e1120] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e1123]: "4.6"
        - generic [ref=e1127]:
          - generic [ref=e1128]:
            - heading "Ready to join a leading broker?" [level=2] [ref=e1129]
            - generic [ref=e1130]: Join our community of traders worldwide
          - generic [ref=e1131]:
            - button "1. Create your account" [ref=e1133] [cursor=pointer]
            - generic [ref=e1136]: 1. Create your account
            - generic [ref=e1137]: 2. Make your first deposit
            - generic [ref=e1138]: 3. Start when you’re ready
        - generic [ref=e1140]:
          - paragraph [ref=e1141]:
            - text: Start trading CFDs
            - link "Gold" [ref=e1142] [cursor=pointer]:
              - /url: /en-gb/markets/commodities/gold-price
          - generic [ref=e1143]:
            - generic [ref=e1145]: "3598.69"
            - generic [ref=e1147]: "3599.19"
          - button "Get started" [ref=e1148] [cursor=pointer]
          - button "Close sticky trading bar" [ref=e1149] [cursor=pointer]
  - contentinfo [ref=e1151]:
    - generic [ref=e1152]:
      - link "Capital.com" [ref=e1153] [cursor=pointer]:
        - /url: /en-gb
        - img [ref=e1154]
      - generic [ref=e1158]:
        - link "App Store" [ref=e1159] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e1160] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e1161] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=68654e8e-4b6f-4f8b-9b7b-0d1f94f9c1e0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e1162]:
      - generic [ref=e1163]:
        - generic [ref=e1164]:
          - generic [ref=e1165]:
            - generic [ref=e1166]: "Country / Region:"
            - button "United Kingdom" [ref=e1167] [cursor=pointer]:
              - generic [ref=e1169]: United Kingdom
          - generic [ref=e1170]: •
          - generic [ref=e1171]:
            - generic [ref=e1172]: "Language:"
            - button "English" [ref=e1173] [cursor=pointer]:
              - generic [ref=e1174]: English
        - generic [ref=e1175]:
          - generic [ref=e1176]: "Also you can contact us:"
          - link "+442030978888" [ref=e1179] [cursor=pointer]:
            - /url: tel:+442030978888
            - strong [ref=e1180]: "+442030978888"
            - strong
          - generic [ref=e1181]: •
          - link "support@capital.com" [ref=e1183] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e1184]: support@capital.com
      - generic [ref=e1185]:
        - generic [ref=e1186]:
          - strong [ref=e1188]: Trading
          - generic [ref=e1189]:
            - generic [ref=e1190]:
              - generic [ref=e1191]: Trading
              - generic [ref=e1192]:
                - link "Trade CFDs" [ref=e1194] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/cfd-trading
                - generic [ref=e1195]:
                  - link "Spread betting" [ref=e1196] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting
                  - link "Spread betting" [ref=e1199] [cursor=pointer]:
                    - /url: /en-gb/ways-to-trade/spread-betting/uk-campaign
                - link "Get pro account" [ref=e1201] [cursor=pointer]:
                  - /url: /en-gb/professional
                - link "Get demo account" [ref=e1203] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/demo-account
                - link "1X" [ref=e1205] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/1x
                - link "24/5 index CFD trading" [ref=e1207] [cursor=pointer]:
                  - /url: /en-gb/ways-to-trade/24h-trading
            - generic [ref=e1208]:
              - generic [ref=e1209]: Platforms
              - generic [ref=e1210]:
                - link "Mobile app" [ref=e1212] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mobile-apps
                - link "Web platform" [ref=e1214] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/web-platform
            - generic [ref=e1215]:
              - generic [ref=e1216]: Integrations
              - generic [ref=e1217]:
                - link "TradingView" [ref=e1219] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/trading-view
                - link "MT4" [ref=e1221] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/mt4
                - link "API access" [ref=e1223] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/api-development-guide
                - link "AI Integration" [ref=e1225] [cursor=pointer]:
                  - /url: /en-gb/trading-platforms/ai-integration
            - generic [ref=e1226]:
              - generic [ref=e1227]: Learn
              - generic [ref=e1228]:
                - link "Trading strategies" [ref=e1230] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-strategies
                - link "Technical analysis" [ref=e1232] [cursor=pointer]:
                  - /url: /en-gb/learn/technical-analysis
                - link "Trading psychology" [ref=e1234] [cursor=pointer]:
                  - /url: /en-gb/learn/trading-psychology
                - link "All resources" [ref=e1236] [cursor=pointer]:
                  - /url: /en-gb/learn
                - link "Market guides" [ref=e1238] [cursor=pointer]:
                  - /url: /en-gb/learn/market-guides
                - link "Glossary" [ref=e1240] [cursor=pointer]:
                  - /url: /en-gb/learn/glossary
                - link "IPO Trading" [ref=e1242] [cursor=pointer]:
                  - /url: /en-gb/learn/ipo
        - generic [ref=e1243]:
          - strong [ref=e1245]: Markets
          - generic [ref=e1246]:
            - generic [ref=e1247]:
              - generic [ref=e1248]: Our markets
              - generic [ref=e1249]:
                - link "Markets overview" [ref=e1251] [cursor=pointer]:
                  - /url: /en-gb/markets
                - link "Shares" [ref=e1253] [cursor=pointer]:
                  - /url: /en-gb/markets/shares
                - link "Forex" [ref=e1255] [cursor=pointer]:
                  - /url: /en-gb/markets/forex
                - link "Indices" [ref=e1257] [cursor=pointer]:
                  - /url: /en-gb/markets/indices
                - link "Commodities" [ref=e1259] [cursor=pointer]:
                  - /url: /en-gb/markets/commodities
                - link "Bonds" [ref=e1261] [cursor=pointer]:
                  - /url: /en-gb/markets/bonds
                - link "Interest rates" [ref=e1263] [cursor=pointer]:
                  - /url: /en-gb/markets/interest-rates
            - generic [ref=e1264]:
              - generic [ref=e1265]: Market info
              - generic [ref=e1266]:
                - link "Market analysis" [ref=e1268] [cursor=pointer]:
                  - /url: /en-gb/analysis
                - link "Markets pricing" [ref=e1270] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-our-markets-are-priced
        - link "Pricing" [ref=e1273] [cursor=pointer]:
          - /url: /en-gb/ways-to-trade/fees-and-charges
          - strong [ref=e1274]: Pricing
        - generic [ref=e1275]:
          - strong [ref=e1277]: About
          - generic [ref=e1278]:
            - generic [ref=e1279]:
              - generic [ref=e1280]: Who we are
              - generic [ref=e1281]:
                - link "Company" [ref=e1283] [cursor=pointer]:
                  - /url: /en-gb/about-us
                - link "Our offices" [ref=e1285] [cursor=pointer]:
                  - /url: /en-gb/about-us/our-offices
                - link "Press centre" [ref=e1287] [cursor=pointer]:
                  - /url: /en-gb/media-centre
                - link "Investor Relations" [ref=e1289] [cursor=pointer]:
                  - /url: /en-gb/about-us/investor-relations
                - link "Is capital.com safe?" [ref=e1291] [cursor=pointer]:
                  - /url: /en-gb/security-measures
                - link "Our business model" [ref=e1293] [cursor=pointer]:
                  - /url: /en-gb/about-us/how-capital-makes-money
            - generic [ref=e1294]:
              - generic [ref=e1295]: Work with us
              - generic [ref=e1296]:
                - link "Careers" [ref=e1298] [cursor=pointer]:
                  - /url: /en-gb/about-us/careers
                - link "Partnerships" [ref=e1300] [cursor=pointer]:
                  - /url: /en-gb/partnerships
            - generic [ref=e1301]:
              - generic [ref=e1302]: Help
              - generic [ref=e1303]:
                - link "Help centre" [ref=e1305] [cursor=pointer]:
                  - /url: /en-gb/help
                - link "Client vulnerability" [ref=e1307] [cursor=pointer]:
                  - /url: /en-gb/help/client-vulnerability
                - link "Contact us" [ref=e1309] [cursor=pointer]:
                  - /url: /en-gb/contact-us
            - generic [ref=e1310]:
              - generic [ref=e1311]: Legal
              - generic [ref=e1312]:
                - link "Terms & policies" [ref=e1314] [cursor=pointer]:
                  - /url: /en-gb/terms-and-policies
                - link "Complaints" [ref=e1316] [cursor=pointer]:
                  - /url: /en-gb/help/complaints
    - generic [ref=e1318]:
      - paragraph [ref=e1319]: Risk warning
      - paragraph [ref=e1320]:
        - strong [ref=e1321]: All Trading involves risk.
        - text: Spread bets and CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
        - strong [ref=e1322]: 69% of retail investor accounts lose money when trading spread bets and CFDs with this provider
        - text: . You should consider whether you understand how spread bets and CFDs work and whether you can afford to take the high risk of losing your money. Professional clients can lose more than they deposit. Please refer to our
        - link "Risk Disclosure Statement" [ref=e1323] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-statement-fca
      - paragraph [ref=e1324]:
        - text: 1X is a non-leveraged CFD. It is a derivative, and is therefore a complex product. The value of your investment can go down as well as up, and you may get back less than you invest.
        - text: Crypto Derivatives are not available to Retail clients registered with Capital Com (UK) Ltd.
        - text: The value of shares and ETFs bought through a share dealing account can fall as well as rise, which could mean getting back less than you originally put in. Past performance is no guarantee of future results.
        - text: The information contained herein is not intended for distribution to residents in any country where such distribution or use would contravene any local law or regulatory requirement.
      - paragraph [ref=e1325]
      - paragraph [ref=e1326]: Capital Com (UK) Limited (“CCUK”) is registered in England and Wales with company registration number 10506220. CCUK is Authorised and regulated by the Financial Conduct Authority (“FCA”), under registration number 793714.
    - generic [ref=e1327]:
      - paragraph [ref=e1328]: © 2026 Capital Com (UK) Limited
      - generic [ref=e1329]:
        - link "Sitemap" [ref=e1330] [cursor=pointer]:
          - /url: /en-gb/sitemap
        - link "Cookie settings" [ref=e1331] [cursor=pointer]:
          - /url: ""
        - link "Clients Funds" [ref=e1332] [cursor=pointer]:
          - /url: /en-gb/about-us/what-capital-does-with-your-money
        - link "Terms and Policies" [ref=e1333] [cursor=pointer]:
          - /url: /en-gb/terms-and-policies
        - link "Complaints Procedure (CCUK)" [ref=e1334] [cursor=pointer]:
          - /url: /en-gb/help/complaints
  - button [ref=e1335] [cursor=pointer]
  - alert [ref=e1337]: Trade Gold Spot CFD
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