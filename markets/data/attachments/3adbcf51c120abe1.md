# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> commodities page | tradingInstrument | longPositionGoToPlatformBtn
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
    - performing click action
    - <span>保證止損溢價</span> from <tr>…</tr> subtree intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span>保證止損溢價</span> from <tr>…</tr> subtree intercepts pointer events
  - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span>保證止損溢價</span> from <tr>…</tr> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>保證止損溢價</span> from <tr>…</tr> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: 差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，導致資金快速流失。
      - generic [ref=e8]:
        - text: 數據顯示，
        - strong [ref=e9]: 80.96% 的散戶投資者在使用該提供商服務進行差價合約交易時出現帳戶虧損。
        - text: 在進行交易之前，請確保您充分了解差價合約的運作機制，並仔細評估自己是否有能力承擔資金虧損的高風險。
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /zh-hant
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "交易" [ref=e20]:
            - button "交易" [ref=e21]:
              - generic [ref=e22]: 交易
          - button "市場" [ref=e23]:
            - button "市場" [ref=e24]:
              - generic [ref=e25]: 市場
          - link "定價" [ref=e28] [cursor=pointer]:
            - /url: /zh-hant/ways-to-trade/fees-and-charges
          - button "關於我們" [ref=e29]:
            - button "關於我們" [ref=e30]:
              - generic [ref=e31]: 關於我們
        - button "zh" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: zh
      - generic [ref=e36]:
        - button "登入" [ref=e37] [cursor=pointer]: 登入
        - button "開設賬戶" [ref=e38] [cursor=pointer]: 開設賬戶
  - generic [ref=e39]:
    - paragraph [ref=e42]:
      - generic [ref=e43]:
        - link "首頁" [ref=e44] [cursor=pointer]:
          - /url: /zh-hant
        - text: •
      - generic [ref=e45]:
        - link "市場" [ref=e46] [cursor=pointer]:
          - /url: /zh-hant/markets
        - text: •
      - generic [ref=e47]:
        - link "大宗商品" [ref=e48] [cursor=pointer]:
          - /url: /zh-hant/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "交易 Gold Spot 差價合約" [level=1] [ref=e56]
          - button "新增到我的最愛" [ref=e57] [cursor=pointer]: 新增到我的最愛
        - generic [ref=e58]:
          - generic [ref=e60]:
            - strong [ref=e61]: 當前暫時無法進行市場交易
            - generic [ref=e62]: 當前市場资讯 截至 2026-12-24T18:25:47+00:00
          - generic [ref=e67]:
            - strong [ref=e68]: 交易條件
            - table [ref=e69]:
              - rowgroup [ref=e70]:
                - row "類型 該金融市場可進行差價合約交易。 了解更多： 差價合約 差價合約" [ref=e71]:
                  - cell "類型 該金融市場可進行差價合約交易。 了解更多： 差價合約 差價合約" [ref=e72]:
                    - generic [ref=e73]:
                      - generic [ref=e74] [cursor=pointer]:
                        - generic [ref=e76]: 類型
                        - generic [ref=e79]:
                          - generic [ref=e80]: 該金融市場可進行差價合約交易。
                          - generic [ref=e81]:
                            - generic [ref=e82]: 了解更多：
                            - link "差價合約" [ref=e83]:
                              - /url: /zh-hant/ways-to-trade/cfd-trading
                              - generic [ref=e84]: 差價合約
                      - generic [ref=e85]: 差價合約
                - row "點差 0.5" [ref=e86]:
                  - cell "點差" [ref=e87]
                  - cell "0.5" [ref=e88]
                - row "長倉隔夜倉息調整 長倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00411 % (-$4.11) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台 -0.00411%" [ref=e89]:
                  - cell "長倉隔夜倉息調整 長倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00411 % (-$4.11) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台" [ref=e90]:
                    - generic [ref=e91] [cursor=pointer]:
                      - generic [ref=e93]: 長倉隔夜倉息調整
                      - generic [ref=e95]:
                        - strong [ref=e96]: 長倉隔夜倉息調整
                        - table [ref=e98]
                        - separator [ref=e99]
                        - generic [ref=e100]:
                          - table [ref=e101]:
                            - rowgroup [ref=e102]:
                              - row "保證金。您的投資 $1,000.00" [ref=e103]:
                                - cell "保證金。您的投資" [ref=e104]:
                                  - generic [ref=e105]: 保證金。您的投資
                                - cell "$1,000.00" [ref=e107]
                              - row "隔夜倉息 來自頭寸全值的費用 -0.00411 % (-$4.11)" [ref=e108]:
                                - cell "隔夜倉息 來自頭寸全值的費用" [ref=e109]:
                                  - generic [ref=e110]:
                                    - text: 隔夜倉息
                                    - generic [ref=e112]: 來自頭寸全值的費用
                                - cell "-0.00411 % (-$4.11)" [ref=e113]:
                                  - generic [ref=e114]: "-0.00411 %"
                                  - generic [ref=e115]: (-$4.11)
                          - paragraph [ref=e116]:
                            - strong [ref=e117]: 使用杠杆的交易規模（大約值）$100,000.00
                          - paragraph [ref=e118]:
                            - strong [ref=e119]: 來自杠杆的資金 - 美元（大約值）$99,000.00
                        - separator [ref=e120]
                        - link "前往平台" [ref=e122]:
                          - /url: ""
                          - generic [ref=e123]: 前往平台
                  - cell "-0.00411%" [ref=e124]:
                    - generic [ref=e125]: "-0.00411%"
                - row "短倉隔夜倉息調整 短倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00411 % (-$4.11) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台 -0.00411%" [ref=e126]:
                  - cell "短倉隔夜倉息調整 短倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00411 % (-$4.11) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台" [ref=e127]:
                    - generic [ref=e128] [cursor=pointer]:
                      - generic [ref=e130]: 短倉隔夜倉息調整
                      - generic [ref=e132]:
                        - strong [ref=e133]: 短倉隔夜倉息調整
                        - table [ref=e135]
                        - separator [ref=e136]
                        - generic [ref=e137]:
                          - table [ref=e138]:
                            - rowgroup [ref=e139]:
                              - row "保證金。您的投資 $1,000.00" [ref=e140]:
                                - cell "保證金。您的投資" [ref=e141]:
                                  - generic [ref=e142]: 保證金。您的投資
                                - cell "$1,000.00" [ref=e144]
                              - row "隔夜倉息 來自頭寸全值的費用 -0.00411 % (-$4.11)" [ref=e145]:
                                - cell "隔夜倉息 來自頭寸全值的費用" [ref=e146]:
                                  - generic [ref=e147]:
                                    - text: 隔夜倉息
                                    - generic [ref=e149]: 來自頭寸全值的費用
                                - cell "-0.00411 % (-$4.11)" [ref=e150]:
                                  - generic [ref=e151]: "-0.00411 %"
                                  - generic [ref=e152]: (-$4.11)
                          - paragraph [ref=e153]:
                            - strong [ref=e154]: 使用杠杆的交易規模（大約值）$100,000.00
                          - paragraph [ref=e155]:
                            - strong [ref=e156]: 來自杠杆的資金 - 美元（大約值）$99,000.00
                        - separator [ref=e157]
                        - link "前往平台" [ref=e159]:
                          - /url: ""
                          - generic [ref=e160]: 前往平台
                  - cell "-0.00411%" [ref=e161]:
                    - generic [ref=e162]: "-0.00411%"
                - row "隔夜倉息調整時間 22:00 (UTC)" [ref=e163]:
                  - cell "隔夜倉息調整時間" [ref=e164]
                  - cell "22:00 (UTC)" [ref=e165]
                - row "貨幣 USD" [ref=e166]:
                  - cell "貨幣" [ref=e167]
                  - cell "USD" [ref=e168]
                - row "最低成交量 0.01" [ref=e169]:
                  - cell "最低成交量" [ref=e170]
                  - cell "0.01" [ref=e171]
                - row "保證金 1.00%" [ref=e172]:
                  - cell "保證金" [ref=e173]
                  - cell "1.00%" [ref=e174]:
                    - generic [ref=e175]: 1.00%
                - row "證券交易所" [ref=e176]:
                  - cell "證券交易所" [ref=e177]
                  - cell [ref=e178]
                - row "交易佣金1 0%" [ref=e179]:
                  - cell "交易佣金1" [ref=e180]:
                    - text: 交易佣金
                    - superscript [ref=e181]: "1"
                  - cell "0%" [ref=e182]
                - row "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。 0.03%" [ref=e183]:
                  - cell "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。" [ref=e184]:
                    - generic [ref=e185] [cursor=pointer]:
                      - generic [ref=e187]: 保證止損溢價
                      - generic [ref=e190]:
                        - text: 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的
                        - link "「服務費用」" [ref=e191]:
                          - /url: /zh-hant/ways-to-trade/fees-and-charges
                        - text: 頁面。
                  - cell "0.03%" [ref=e192]:
                    - generic [ref=e193]: 0.03%
            - paragraph [ref=e194]:
              - generic [ref=e195]:
                - superscript [ref=e196]: "1"
                - text: 我們執行交易收取的費用是點差，即買入價和賣出價之間的差額。有關更多資訊，請參閱我們網站上的
                - link "收費" [ref=e197] [cursor=pointer]:
                  - /url: https://capital.com/zh-hant/ways-to-trade/fees-and-charges
                - text: 頁面
      - generic [ref=e199]:
        - main [ref=e200]:
          - generic [ref=e202]:
            - heading "交易 Gold Spot（黃金現貨）" [level=2] [ref=e203]
            - paragraph [ref=e204]: 黃金是一種具有多種獨特性質的有光澤貴金屬。它色澤亮麗、延展性佳、耐久性高，且在自然界中通常以相對純淨的形式存在。黃金的價值遠超其工業用途，是交易最為廣泛的金屬商品之一。
            - paragraph [ref=e205]: 黃金與許多資產類別的相關性較低，因此是一種有時被運用於多元化策略的資產。多年來，這種金屬吸引了眾多希望平衡投資組合的國際投資者，他們會在各種市場環境下尋求避險，尤其是在金融市場不確定、通膨、通縮或貨幣貶值等時期。與其他用於投資的貴金屬相比，黃金通常被視為一種避險資產，但其價格同樣可能下跌，此特性並不保證能夠避免虧損。
            - paragraph [ref=e206]: 與大多數商品一樣，黃金現貨價格受供需法則所驅動。
            - paragraph [ref=e207]: 黃金礦藏稀少且不易尋找，使其開採過程既耗時又成本高昂。中國、澳洲、俄羅斯、美國、加拿大、印尼、秘魯及南非是全球最大的黃金生產國。
            - paragraph [ref=e208]: 然而，歷史上開採出的大部分黃金至今仍以珠寶或金條等可取得的形式存在，並可能重新流入市場。由於地表儲存的黃金數量遠高於其年產量，黃金價格尤其受市場情緒變化影響，同時也受供需關係及其他市場因素所左右。
            - paragraph [ref=e209]: 黃金市場和其他市場一樣，同樣會受到投機行為與波動性的影響。珠寶業的需求相對穩定，不過經濟衰退可能導致該產業的需求出現暫時性下滑。
            - heading "交易 Gold Spot（黃金）CFD" [level=3] [ref=e210]
            - paragraph [ref=e211]: Gold Spot（代碼：Gold）是反映特定原材料或天然資源價格的商品市場工具。在 Capital.com，您可以透過差價合約（CFD）進行交易，讓您在不實際持有該實物資產的情況下，對價格變動進行推測。這意味著您可以依據自己對市場走勢的看法選擇做多或放空。*
            - paragraph [ref=e212]: 許多交易者會關注當日 Gold Spot 價格，以便隨時掌握市場情緒的短期變化。
            - paragraph [ref=e213]: "*CFD 以保證金方式交易。槓桿會同時放大獲利與虧損。"
            - heading "今日 Gold Spot 價格" [level=3] [ref=e214]
            - paragraph [ref=e215]: 此商品以美元計價，目前交易價格約為 4137.48。
            - heading "即時價格概覽" [level=3] [ref=e216]
            - paragraph [ref=e217]: 以下為目前 Gold Spot 價格及其近期交易區間的概覽。
            - list [ref=e218]:
              - listitem [ref=e219]: • 單日區間：4131.08 – 4169.76
              - listitem [ref=e220]: • 單日變動：-30.13（-0.7236%）
              - listitem [ref=e221]: • 單週區間：4103.38 – 4226.14
              - listitem [ref=e222]: • 單月區間：4103.38 – 4442.8
              - listitem [ref=e223]: • 全年區間：3886.57 – 5595.25
            - heading "為什麼選擇透過 Capital.com 交易 Gold Spot 價格的商品 CFD？" [level=3] [ref=e224]
            - paragraph [ref=e225]: Capital.com 提供多項工具與功能，用於分析即時市場價格。
            - heading "進階圖表與分析" [level=3] [ref=e226]
            - paragraph [ref=e227]: 運用互動工具詳細研究 Gold Spot 價格圖表。
            - list [ref=e228]:
              - listitem [ref=e229]: • 使用 100 種技術指標
              - listitem [ref=e230]: • 可選擇 12 種圖表類型
              - listitem [ref=e231]: • 分析快速、互動的圖表工具
            - heading "豐富的市場選擇" [level=3] [ref=e232]
            - paragraph [ref=e233]: 加入超過 880,000 位全球交易者，探索以下商品：
            - list [ref=e234]:
              - listitem [ref=e235]: • 4,500 種股票 CFD
              - listitem [ref=e236]: • 65 種商品 CFD
              - listitem [ref=e237]: • 35 種指數 CFD
              - listitem [ref=e238]: • 120 種外匯貨幣對
            - heading "用戶評分平台" [level=3] [ref=e239]
            - list [ref=e240]:
              - listitem [ref=e241]: • TradingView 評分：4.6
              - listitem [ref=e242]: • App Store 評分：4.7
              - listitem [ref=e243]: • Google Play 評分：4.6
              - listitem [ref=e244]: • Trustpilot 評分：4.6
            - heading "哪些因素會影響 Gold Spot 的價格？" [level=3] [ref=e245]
            - paragraph [ref=e246]: Gold Spot（黃金）的價格可能受到多種市場因素影響，包括：
            - list [ref=e247]:
              - listitem [ref=e248]: • 供需動態
              - listitem [ref=e249]: • 全球經濟狀況
              - listitem [ref=e250]: • 影響生產或運輸的地緣政治事件
              - listitem [ref=e251]: • 季節性趨勢
              - listitem [ref=e252]: • 市場情緒與風險偏好
              - listitem [ref=e253]: • 貨幣匯率波動
            - paragraph [ref=e254]: 這些因素可能以複雜的方式相互影響，進而造成短期波動與長期趨勢。
            - heading "Gold Spot 價格預測" [level=3] [ref=e255]
            - paragraph [ref=e256]: Gold Spot 價格預測通常參考近期新聞、公司動態以及更廣泛的經濟因素，而非設定固定的目標價位。部分交易者會結合技術分析與基本面洞察，藉此評估潛在的未來價格走勢。然而，分析師的預測往往並不準確，過去的表現並不能可靠地預示未來的結果。
            - paragraph [ref=e257]: 部分交易者並不仰賴單一的市場展望，而是持續關注最新分析與即時數據。市場分析與數據可能隨時間而變化，並不能可靠地預示未來表現。
            - heading "如何交易 Gold Spot 商品 CFD" [level=3] [ref=e258]
            - paragraph [ref=e259]: 透過 CFD，您可以在不持有相關實物商品的情況下進行交易：
            - list [ref=e260]:
              - listitem [ref=e261]: • 做多（買入）部位的價值會隨價格上漲而增加
              - listitem [ref=e262]: • 放空（賣出）部位的價值會隨價格下跌而增加
            - paragraph [ref=e263]: 槓桿會同時放大獲利與虧損。
            - heading "交易商品 CFD 的風險" [level=3] [ref=e264]
            - paragraph [ref=e265]: 主要風險包括：
            - list [ref=e266]:
              - listitem [ref=e267]: • 市場波動性高
              - listitem [ref=e268]: • 槓桿會同時放大虧損與獲利
              - listitem [ref=e269]: • 隔夜持倉須負擔融資成本
              - listitem [ref=e270]: • 不持有相關商品的所有權
          - generic [ref=e272]:
            - heading "最新大宗商品文章" [level=2] [ref=e275]
            - generic [ref=e276]:
              - link [ref=e277] [cursor=pointer]:
                - /url: /zh-hant/analysis/what-is-hedging-mode-and-how-to-use-it-in-trading
              - generic [ref=e279]:
                - link "甚麼是對沖模式？如何在交易中使用它？" [ref=e280] [cursor=pointer]:
                  - /url: /zh-hant/analysis/what-is-hedging-mode-and-how-to-use-it-in-trading
                - generic [ref=e281]: 您是否曾想過在同一市場中，同時持有兩個方向相反的未平倉倉位？
                - generic [ref=e282]: 14:26, 22 9月 2026
            - generic [ref=e283]:
              - link "2025年黃金價格預測：第三方目標" [ref=e284] [cursor=pointer]:
                - /url: /zh-hant/analysis/gold-price-forecast
                - img "2025年黃金價格預測：第三方目標" [ref=e286]
              - generic [ref=e287]:
                - link "黃金（XAU/USD）價格預測：美元走強、7月通脹" [ref=e288] [cursor=pointer]:
                  - /url: /zh-hant/analysis/gold-price-forecast
                - generic [ref=e289]: 黃金現貨（XAU）於2026年8月27日UTC時間上午9:44報4,582.82美元，此前7月核心PCE通脹按年上升3.3%。了解第三方黃金目標價及技術分析。過往表現並非未來業績的可靠指標。
                - generic [ref=e290]: 07:24, 3 9月 2026
            - generic [ref=e291]:
              - link [ref=e292] [cursor=pointer]:
                - /url: /zh-hant/analysis/gold-eyes-5-000-as-warsh-takes-centre-stage
              - generic [ref=e294]:
                - link "沃什成為市場焦點，黃金劍指 5,000 美元" [ref=e295] [cursor=pointer]:
                  - /url: /zh-hant/analysis/gold-eyes-5-000-as-warsh-takes-centre-stage
                - generic [ref=e296]: 美元走弱，加上市場對聯儲局加息的預期降溫，繼續為貴金屬提供支持，推動金價進一步走高。
                - generic [ref=e297]: 07:07, 25 8月 2026
            - generic [ref=e298]:
              - link [ref=e299] [cursor=pointer]:
                - /url: /zh-hant/analysis/how-inflation-and-fed-policy-affect-markets
              - generic [ref=e301]:
                - link "通膨與聯準會路徑下的跨市場分析框架" [ref=e302] [cursor=pointer]:
                  - /url: /zh-hant/analysis/how-inflation-and-fed-policy-affect-markets
                - generic [ref=e303]: 通膨軌跡與聯準會（Federal Reserve, Fed）的貨幣政策路徑，構成當前跨市場配置框架中最關鍵的宏觀驅動力。最新公布的數據顯示，美國消費者物價指數（CPI）與生產者物價指數（PPI）年增率雙雙放緩且低於市場預期，反映整體通膨壓力持續回落。
                - generic [ref=e304]: 07:10, 28 7月 2026
          - generic [ref=e306]:
            - generic [ref=e307]:
              - strong
            - generic [ref=e309]:
              - generic [ref=e310]:
                - generic [ref=e313]: Reuters News
                - link "****《收盤快速瀏覽》--金屬與能源等市場12月24日報導****" [ref=e314] [cursor=pointer]:
                  - /url: /zh-hant/news/shou-pan-kuai-su-liu
                  - strong [ref=e315]: "****《收盤快速瀏覽》--金屬與能源等市場12月24日報導****"
              - generic [ref=e316]:
                - generic [ref=e319]: Reuters News
                - link "全球金市：金價勢將連續第三周下跌，受美聯儲加息擔憂影響" [ref=e320] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-jin-shi-jin-jia-shi-jiang-lian
                  - strong [ref=e321]: 全球金市：金價勢將連續第三周下跌，受美聯儲加息擔憂影響
              - generic [ref=e322]:
                - generic [ref=e325]: Reuters News
                - link "LBMA調查後恢復貴金屬數據門戶訪問" [ref=e326] [cursor=pointer]:
                  - /url: /zh-hant/news/lbma-diao-cha-hou-hui-fu-gui
                  - strong [ref=e327]: LBMA調查後恢復貴金屬數據門戶訪問
              - generic [ref=e328]:
                - generic [ref=e331]: Reuters News
                - link "南非匯市：蘭特在假期清淡交投中小漲，因大宗商品價格走強" [ref=e332] [cursor=pointer]:
                  - /url: /zh-hant/news/nan-fei-hui-shi-lan-te-zai-jia-qi
                  - strong [ref=e333]: 南非匯市：蘭特在假期清淡交投中小漲，因大宗商品價格走強
              - generic [ref=e334]:
                - generic [ref=e337]: Reuters News
                - link "全球市場-中美貿易休戰延長提振股市，美元堅挺" [ref=e338] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-shi-chang-zhong-mei-mao-yi-xiu
                  - strong [ref=e339]: 全球市場-中美貿易休戰延長提振股市，美元堅挺
              - generic [ref=e340]:
                - generic [ref=e343]: Reuters News
                - link "全球市場-中美貿易休戰提振聖誕股市" [ref=e344] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-shi-chang-zhong-mei-mao-yi-xiu
                  - strong [ref=e345]: 全球市場-中美貿易休戰提振聖誕股市
              - generic [ref=e346]:
                - generic [ref=e347]:
                  - generic [ref=e349]: Reuters News
                  - generic [ref=e350]: 07:03 (UTC), 24 undefined 2026
                - link "《全球匯市》離岸人民幣創八個月來最大單日漲幅，中美貿易休戰延長" [ref=e351] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-hui-shi-li-an-ren-min
                  - strong [ref=e352]: 《全球匯市》離岸人民幣創八個月來最大單日漲幅，中美貿易休戰延長
              - generic [ref=e353]:
                - generic [ref=e354]:
                  - generic [ref=e356]: Reuters News
                  - generic [ref=e357]: 06:35 (UTC), 24 undefined 2026
                - link "全球市場-中美貿易休戰提振聖誕股市" [ref=e358] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-shi-chang-zhong-mei-mao-yi-xiu
                  - strong [ref=e359]: 全球市場-中美貿易休戰提振聖誕股市
              - generic [ref=e360]:
                - generic [ref=e361]:
                  - generic [ref=e363]: Reuters News
                  - generic [ref=e364]: 05:17 (UTC), 24 undefined 2026
                - link "全球金市：金價小漲但周線料下跌，美聯儲加息預期構成壓力" [ref=e365] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-jin-shi-jin-jia-xiao-zhang-dan
                  - strong [ref=e366]: 全球金市：金價小漲但周線料下跌，美聯儲加息預期構成壓力
              - generic [ref=e367]:
                - generic [ref=e368]:
                  - generic [ref=e370]: Reuters News
                  - generic [ref=e371]: 04:36 (UTC), 24 undefined 2026
                - link "重溫稿-全球市場-中美貿易休戰延長提振聖誕股市" [ref=e372] [cursor=pointer]:
                  - /url: /zh-hant/news/zhong-wen-gao-quan-qiu-shi-chang-zhong
                  - strong [ref=e373]: 重溫稿-全球市場-中美貿易休戰延長提振聖誕股市
        - complementary [ref=e374]:
          - generic [ref=e375]:
            - generic [ref=e377]:
              - strong [ref=e378]: 相關市場
              - generic [ref=e382]:
                - button "最常交易" [ref=e383]: 最常交易
                - button "漲幅最高" [ref=e384] [cursor=pointer]: 漲幅最高
                - button "跌幅最高" [ref=e385] [cursor=pointer]: 跌幅最高
                - button "波幅最大" [ref=e386] [cursor=pointer]: 波幅最大
              - generic [ref=e387]:
                - generic [ref=e389]:
                  - generic [ref=e390]:
                    - generic [ref=e392]:
                      - link "Gold" [ref=e393] [cursor=pointer]:
                        - /url: /zh-hant/markets/commodities/gold-spot-commodity
                      - generic [ref=e394]: "3637.12"
                    - button "交易" [ref=e395] [cursor=pointer]
                  - generic [ref=e398]: 0.32%
                - generic [ref=e403]:
                  - generic [ref=e405]:
                    - link "Crude Oil Spot" [ref=e406] [cursor=pointer]:
                      - /url: /zh-hant/markets/commodities/us-crude-oil-spot-commodity-1
                    - generic [ref=e407]: "80.430"
                  - button "交易" [ref=e408] [cursor=pointer]
                - generic [ref=e411]:
                  - generic [ref=e413]:
                    - link "Natural Gas" [ref=e414] [cursor=pointer]:
                      - /url: /zh-hant/markets/commodities/us-natural-gas-spot-commodity
                    - generic [ref=e415]: "3.0736"
                  - button "交易" [ref=e416] [cursor=pointer]
                - generic [ref=e419]:
                  - generic [ref=e421]:
                    - link "Silver" [ref=e422] [cursor=pointer]:
                      - /url: /zh-hant/markets/commodities/silver-spot-commodity
                    - generic [ref=e423]: "42.662"
                  - button "交易" [ref=e424] [cursor=pointer]
                - generic [ref=e427]:
                  - generic [ref=e429]:
                    - link "Brent Oil Spot" [ref=e430] [cursor=pointer]:
                      - /url: /zh-hant/markets/commodities/brent-crude-oil-spot-commodity
                    - generic [ref=e431]: "88.268"
                  - button "交易" [ref=e432] [cursor=pointer]
            - text: 所示股價僅供參考，可能與實時市價存在差異。
      - generic [ref=e433]:
        - generic [ref=e434]:
          - generic [ref=e436]:
            - heading "用戶意見與評分" [level=2] [ref=e437]
            - generic [ref=e438]: 閱讀我們的客戶回饋，無論他們的經驗水平如何。
          - generic [ref=e439]:
            - region [ref=e440]:
              - generic [ref=e442]:
                - group [ref=e443]:
                  - link [ref=e444] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e447]: 2024-08-29
                    - strong [ref=e448]: d**********
                    - paragraph [ref=e450]: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
                - group [ref=e452]:
                  - link [ref=e453] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e456]: 2022-06-20
                    - strong [ref=e457]: 黃**
                    - paragraph [ref=e459]: 順滑介面
                - group [ref=e461]:
                  - link [ref=e462] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e465]: 2024-06-15
                    - strong [ref=e466]: 孫******
                    - paragraph [ref=e468]: 很簡單
                - group [ref=e470]:
                  - link [ref=e471] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e474]: 2023-07-16
                    - strong [ref=e475]: 何**（A** H*）
                    - paragraph [ref=e477]: 容易操作，有教學影片提示
                - group [ref=e479]:
                  - link [ref=e480] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e483]: 2022-03-03
                    - strong [ref=e484]: K*** C**
                    - paragraph [ref=e486]: 可體驗，有中文。感覺挺好
                - group [ref=e488]:
                  - link [ref=e489] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e492]: 2021-05-05
                    - strong [ref=e493]: 曾***
                    - paragraph [ref=e495]: 大家應該利用Credit card 入錢或提取按金, 我個人就試過, 非常快及方便。
                - group [ref=e497]:
                  - link [ref=e498] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e501]: 2023-02-15
                    - strong [ref=e502]: y*********
                    - paragraph [ref=e504]: 帳號申請與審核快速，商品多樣，支援在台灣使用TradingView交易(有些經紀商不開放台灣用戶使用TradingView下單交易)
                - group "1 of 7" [ref=e506]:
                  - link "2024-08-29 d********** 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦" [ref=e507] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e510]: 2024-08-29
                    - strong [ref=e511]: d**********
                    - paragraph [ref=e513]: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
                - group "2 of 7" [ref=e515]:
                  - link "2022-06-20 黃** 順滑介面" [ref=e516] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e519]: 2022-06-20
                    - strong [ref=e520]: 黃**
                    - paragraph [ref=e522]: 順滑介面
                - group "3 of 7" [ref=e524]:
                  - link "2024-06-15 孫****** 很簡單" [ref=e525] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e528]: 2024-06-15
                    - strong [ref=e529]: 孫******
                    - paragraph [ref=e531]: 很簡單
                - group "4 of 7" [ref=e533]:
                  - link "2023-07-16 何**（A** H*） 容易操作，有教學影片提示" [ref=e534] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e537]: 2023-07-16
                    - strong [ref=e538]: 何**（A** H*）
                    - paragraph [ref=e540]: 容易操作，有教學影片提示
                - group [ref=e542]:
                  - link [ref=e543] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e546]: 2022-03-03
                    - strong [ref=e547]: K*** C**
                    - paragraph [ref=e549]: 可體驗，有中文。感覺挺好
                - group [ref=e551]:
                  - link [ref=e552] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e555]: 2021-05-05
                    - strong [ref=e556]: 曾***
                    - paragraph [ref=e558]: 大家應該利用Credit card 入錢或提取按金, 我個人就試過, 非常快及方便。
                - group [ref=e560]:
                  - link [ref=e561] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e564]: 2023-02-15
                    - strong [ref=e565]: y*********
                    - paragraph [ref=e567]: 帳號申請與審核快速，商品多樣，支援在台灣使用TradingView交易(有些經紀商不開放台灣用戶使用TradingView下單交易)
                - group [ref=e569]:
                  - link [ref=e570] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e573]: 2024-08-29
                    - strong [ref=e574]: d**********
                    - paragraph [ref=e576]: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
                - group [ref=e578]:
                  - link [ref=e579] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e582]: 2022-06-20
                    - strong [ref=e583]: 黃**
                    - paragraph [ref=e585]: 順滑介面
                - group [ref=e587]:
                  - link [ref=e588] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e591]: 2024-06-15
                    - strong [ref=e592]: 孫******
                    - paragraph [ref=e594]: 很簡單
                - group [ref=e596]:
                  - link [ref=e597] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e600]: 2023-07-16
                    - strong [ref=e601]: 何**（A** H*）
                    - paragraph [ref=e603]: 容易操作，有教學影片提示
                - group [ref=e605]:
                  - link [ref=e606] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e609]: 2022-03-03
                    - strong [ref=e610]: K*** C**
                    - paragraph [ref=e612]: 可體驗，有中文。感覺挺好
                - group [ref=e614]:
                  - link [ref=e615] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e618]: 2021-05-05
                    - strong [ref=e619]: 曾***
                    - paragraph [ref=e621]: 大家應該利用Credit card 入錢或提取按金, 我個人就試過, 非常快及方便。
                - group [ref=e623]:
                  - link [ref=e624] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e627]: 2023-02-15
                    - strong [ref=e628]: y*********
                    - paragraph [ref=e630]: 帳號申請與審核快速，商品多樣，支援在台灣使用TradingView交易(有些經紀商不開放台灣用戶使用TradingView下單交易)
              - generic:
                - button "Go to last slide" [ref=e632] [cursor=pointer]
                - button "Next slide" [ref=e633] [cursor=pointer]
            - paragraph [ref=e634]: 展示我們的 4 星和 5 星好評。為遵守 GDPR 要求並保護用戶隱私，用戶的具體資料已被匿名處理
          - generic [ref=e636]:
            - link "4.5" [ref=e637] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e640]: "4.5"
            - link "評級和評論 4.7" [ref=e643] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e645]: 評級和評論
              - strong [ref=e647]: "4.7"
            - link "評級和評論 4.6" [ref=e650] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e652]: 評級和評論
              - strong [ref=e654]: "4.6"
            - link "4.6" [ref=e657] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e660]: "4.6"
        - generic [ref=e664]:
          - heading "三步即可開始交易" [level=2] [ref=e666]
          - generic [ref=e667]:
            - button "1. 建立您的帳戶（須符合資格要求）" [ref=e669] [cursor=pointer]
            - generic [ref=e672]: 1. 建立您的帳戶（須符合資格要求）
            - generic [ref=e673]: 2. 按您的方式入金
            - generic [ref=e674]: 3. 準備就緒後即可開始
  - contentinfo [ref=e676]:
    - generic [ref=e677]:
      - link "Capital.com" [ref=e678] [cursor=pointer]:
        - /url: /zh-hant
        - img [ref=e679]
      - generic [ref=e683]:
        - link [ref=e684] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e685] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e686] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e687] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e688] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e689] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e690]:
        - link "App Store" [ref=e691] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e692] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e693] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=c9d9b03e-2cbe-43e8-9242-e4b278891f3e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e694]:
      - generic [ref=e695]:
        - generic [ref=e696]:
          - generic [ref=e697]:
            - generic [ref=e698]: "國家 / 地區:"
            - button "Hong Kong" [ref=e699] [cursor=pointer]:
              - generic [ref=e701]: Hong Kong
          - generic [ref=e702]: •
          - generic [ref=e703]:
            - generic [ref=e704]: "語言:"
            - button "Traditional Chinese" [ref=e705] [cursor=pointer]:
              - generic [ref=e706]: Traditional Chinese
        - generic [ref=e707]:
          - generic [ref=e708]: 您還可以聯絡：
          - link "+442080899989" [ref=e711] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e712]: "+442080899989"
            - strong
          - generic [ref=e713]: •
          - link "support@capital.com" [ref=e715] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e716]: support@capital.com
      - generic [ref=e717]:
        - generic [ref=e718]:
          - strong [ref=e720]: 交易
          - generic [ref=e721]:
            - generic [ref=e722]:
              - generic [ref=e723]: 交易
              - generic [ref=e724]:
                - link "交易差價合約 (CFD)" [ref=e726] [cursor=pointer]:
                  - /url: /zh-hant/ways-to-trade/cfd-trading
                - link "獲取模擬帳戶" [ref=e728] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/demo-account
                - link "開設專業帳戶" [ref=e730] [cursor=pointer]:
                  - /url: /zh-hant/professional
                - link "24/5 指數差價合交易" [ref=e732] [cursor=pointer]:
                  - /url: /zh-hant/ways-to-trade/24h-trading
            - generic [ref=e733]:
              - generic [ref=e734]: 平台
              - generic [ref=e735]:
                - link "網頁版平台" [ref=e737] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/web-platform
                - link "流動版 App" [ref=e739] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mobile-apps
                - link "MT4" [ref=e741] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mt4
            - generic [ref=e742]:
              - generic [ref=e743]: 整合
              - generic [ref=e744]:
                - link "TradingView" [ref=e746] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/trading-view
                - link "MT5" [ref=e748] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mt5
                - link "AI 整合" [ref=e750] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/ai-integration
            - generic [ref=e751]:
              - generic [ref=e752]: 學習
              - generic [ref=e753]:
                - link "交易策略" [ref=e755] [cursor=pointer]:
                  - /url: /zh-hant/learn/trading-strategies
                - link "技術分析" [ref=e757] [cursor=pointer]:
                  - /url: /zh-hant/learn/technical-analysis
                - link "交易心理" [ref=e759] [cursor=pointer]:
                  - /url: /zh-hant/learn/trading-psychology
                - link "學習" [ref=e761] [cursor=pointer]:
                  - /url: /zh-hant/learn
                - link "市場指南" [ref=e763] [cursor=pointer]:
                  - /url: /zh-hant/learn/market-guides
                - link "IPO 交易" [ref=e765] [cursor=pointer]:
                  - /url: /zh-hant/learn/ipo
        - generic [ref=e766]:
          - strong [ref=e768]: 市場
          - generic [ref=e769]:
            - generic [ref=e770]:
              - generic [ref=e771]: 我們的市場
              - generic [ref=e772]:
                - link "市場" [ref=e774] [cursor=pointer]:
                  - /url: /zh-hant/markets
                - link "股票" [ref=e776] [cursor=pointer]:
                  - /url: /zh-hant/markets/shares
                - link "外匯" [ref=e778] [cursor=pointer]:
                  - /url: /zh-hant/markets/forex
                - link "指數" [ref=e780] [cursor=pointer]:
                  - /url: /zh-hant/markets/indices
                - link "大宗商品" [ref=e782] [cursor=pointer]:
                  - /url: /zh-hant/markets/commodities
                - link "加密貨幣" [ref=e784] [cursor=pointer]:
                  - /url: /zh-hant/markets/cryptocurrencies
                - link "債券" [ref=e786] [cursor=pointer]:
                  - /url: /zh-hant/markets/bonds
                - link "利率" [ref=e788] [cursor=pointer]:
                  - /url: /zh-hant/markets/interest-rates
            - generic [ref=e789]:
              - generic [ref=e790]: 市場資訊
              - link "市場分析" [ref=e793] [cursor=pointer]:
                - /url: /zh-hant/analysis
        - link "定價" [ref=e796] [cursor=pointer]:
          - /url: /zh-hant/ways-to-trade/fees-and-charges
          - strong [ref=e797]: 定價
        - generic [ref=e798]:
          - strong [ref=e800]: 關於我們
          - generic [ref=e801]:
            - generic [ref=e802]:
              - generic [ref=e803]: 關於我們
              - generic [ref=e804]:
                - link "公司簡介" [ref=e806] [cursor=pointer]:
                  - /url: /zh-hant/about-us
                - link "我們的辦公室" [ref=e808] [cursor=pointer]:
                  - /url: /zh-hant/about-us/our-offices
                - link "Capital.com 安全嗎？" [ref=e810] [cursor=pointer]:
                  - /url: /zh-hant/security-measures
                - link "我們的商業模式" [ref=e812] [cursor=pointer]:
                  - /url: /zh-hant/about-us/how-capital-makes-money
            - generic [ref=e813]:
              - generic [ref=e814]: 加入我們
              - generic [ref=e815]:
                - link "合作夥伴計劃" [ref=e817] [cursor=pointer]:
                  - /url: /zh-hant/partnerships
                - link "推薦好友" [ref=e819] [cursor=pointer]:
                  - /url: /zh-hant/refer-a-friend
            - generic [ref=e820]:
              - generic [ref=e821]: 幫助
              - generic [ref=e822]:
                - link "說明中心" [ref=e824] [cursor=pointer]:
                  - /url: /zh-hant/help
                - link "客戶脆弱性" [ref=e826] [cursor=pointer]:
                  - /url: /zh-hant/help/client-vulnerability
                - link "聯絡我們" [ref=e828] [cursor=pointer]:
                  - /url: /zh-hant/contact-us
            - generic [ref=e829]:
              - generic [ref=e830]: 法律資訊
              - generic [ref=e831]:
                - link "條款與政策" [ref=e833] [cursor=pointer]:
                  - /url: /zh-hant/terms-and-policies
                - link "投訴" [ref=e835] [cursor=pointer]:
                  - /url: /zh-hant/help/complaints
    - generic [ref=e837]:
      - paragraph [ref=e838]:
        - text: 差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，導致資金快速流失。
        - generic [ref=e839]:
          - text: 數據顯示，
          - strong [ref=e840]: 80.96% 的散戶投資者在使用該提供商服務進行差價合約交易時出現帳戶虧損。
          - text: 在進行交易之前，請確保您充分了解差價合約的運作機制，並仔細評估自己是否有能力承擔資金虧損的高風險。
      - paragraph
      - paragraph [ref=e841]: Capital Com Online Investments Ltd 是一家有限責任公司，公司註冊號碼為 209236B。 Capital Com Online Investments Ltd 在巴哈馬國註冊，由巴哈馬證券委員會授權，許可證號為 SIA-F245。公司註冊辦公室地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
    - generic [ref=e842]:
      - paragraph [ref=e843]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e844]:
        - link "網站地圖" [ref=e845] [cursor=pointer]:
          - /url: /zh-hant/sitemap
        - link "Cookie 設定" [ref=e846] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /zh-hant
        - link "條款及條件" [ref=e847] [cursor=pointer]:
          - /url: /zh-hant/terms-and-policies
        - link "投訴程序 (SCB)" [ref=e848] [cursor=pointer]:
          - /url: /zh-hant/help/complaints
  - button [ref=e849] [cursor=pointer]
  - alert [ref=e851]: 交易 Gold Spot 差價合約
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