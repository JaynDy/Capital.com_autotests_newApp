# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> forex page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 2000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - <div class="gHaUCW_grid gHaUCW_gSmMd">…</div> intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gSmMd">…</div> intercepts pointer events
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
      - <span>差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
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
        - link "外匯" [ref=e48] [cursor=pointer]:
          - /url: /zh-hant/markets/forex
        - text: •
      - text: Euro / US Dollar
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "交易 Euro / US Dollar 差價合約" [level=1] [ref=e56]
          - button "新增到我的最愛" [ref=e57] [cursor=pointer]: 新增到我的最愛
        - generic [ref=e58]:
          - generic [ref=e60]:
            - strong [ref=e61]: 當前暫時無法進行市場交易
            - generic [ref=e62]: 當前市場资讯 截至 2026-12-24T21:45:38+00:00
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
                - row "點差 0.00007" [ref=e86]:
                  - cell "點差" [ref=e87]
                  - cell "0.00007" [ref=e88]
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
                - row "最低成交量 100" [ref=e169]:
                  - cell "最低成交量" [ref=e170]
                  - cell "100" [ref=e171]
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
                - row "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。 0.01%" [ref=e183]:
                  - cell "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。" [ref=e184]:
                    - generic [ref=e185] [cursor=pointer]:
                      - generic [ref=e187]: 保證止損溢價
                      - generic [ref=e190]:
                        - text: 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的
                        - link "「服務費用」" [ref=e191]:
                          - /url: /zh-hant/ways-to-trade/fees-and-charges
                        - text: 頁面。
                  - cell "0.01%" [ref=e192]:
                    - generic [ref=e193]: 0.01%
            - paragraph [ref=e194]:
              - generic [ref=e195]:
                - superscript [ref=e196]: "1"
                - text: 我們執行交易收取的費用是點差，即買入價和賣出價之間的差額。有關更多資訊，請參閱我們網站上的
                - link "收費" [ref=e197] [cursor=pointer]:
                  - /url: https://capital.com/zh-hant/ways-to-trade/fees-and-charges
                - text: 頁面
      - generic [ref=e199]:
        - main [ref=e200]:
          - heading "交易 Euro / US Dollar" [level=2] [ref=e203]
          - generic [ref=e205]:
            - heading "最新貨幣文章" [level=2] [ref=e208]
            - generic [ref=e209]:
              - link [ref=e210] [cursor=pointer]:
                - /url: /zh-hant/analysis/euro-forecast
              - generic [ref=e212]:
                - link "歐元/美元預測：美元走強與荷莫茲海峽緊張局勢" [ref=e213] [cursor=pointer]:
                  - /url: /zh-hant/analysis/euro-forecast
                - generic [ref=e214]: 2026年7月中旬，歐元/美元在1.1400附近交投，美元走強、荷莫茲海峽緊張局勢及法國政治風險皆影響著這一貨幣對。一同了解第三方對歐元/美元的預測與技術分析。過往表現並非未來結果的可靠指標
                - generic [ref=e215]: 09:03, 5 11月 2026
            - generic [ref=e216]:
              - link "美元指數（DXY）預測" [ref=e217] [cursor=pointer]:
                - /url: /zh-hant/analysis/usd-forecast
                - img "美元指數（DXY）預測" [ref=e219]
              - generic [ref=e220]:
                - link "美元指數（DXY）預測：聯儲局政策、通脹與非農就業數據" [ref=e221] [cursor=pointer]:
                  - /url: /zh-hant/analysis/usd-forecast
                - generic [ref=e222]: 美元指數（DXY）衡量美元兌一籃子主要貨幣的表現。2026年9月，聯儲局自2023年以來首次加息後，美元指數走高，同期油價下跌。過往表現並非未來結果的可靠指標。
                - generic [ref=e223]: 10:24, 2 10月 2026
            - generic [ref=e224]:
              - link "日圓走勢預測" [ref=e225] [cursor=pointer]:
                - /url: /zh-hant/analysis/usd-to-jpy-forecast
                - img "日圓走勢預測" [ref=e227]
              - generic [ref=e228]:
                - link "美元兌日圓預測：冰見野良三與沃什釋放政策訊號" [ref=e229] [cursor=pointer]:
                  - /url: /zh-hant/analysis/usd-to-jpy-forecast
                - generic [ref=e230]: 美元兌日圓現報 159.34 日圓。日本央行副總裁冰見野良三在埼玉發表演說，市場並靜待聯準會主席凱文·沃什於 8 月 28 日在傑克森霍爾發表談話。本文整理第三方美元兌日圓目標價及技術分析。過往表現並非未來業績的可靠指標。
                - generic [ref=e231]: 07:16, 2 9月 2026
            - generic [ref=e232]:
              - link [ref=e233] [cursor=pointer]:
                - /url: /zh-hant/analysis/usd-jpy-nears-160-as-markets-await-japan-s-inflation-data
              - generic [ref=e235]:
                - link "美元兌日圓逼近 160，市場靜待日本通脹數據" [ref=e236] [cursor=pointer]:
                  - /url: /zh-hant/analysis/usd-jpy-nears-160-as-markets-await-japan-s-inflation-data
                - generic [ref=e237]: 美元兌日圓徘徊於 160 附近，交易者聚焦日本最新通脹數據
                - generic [ref=e238]: 07:26, 1 9月 2026
          - generic [ref=e240]:
            - generic [ref=e241]:
              - strong
            - generic [ref=e243]:
              - generic [ref=e244]:
                - generic [ref=e247]: Reuters News
                - link "《匯市簡訊》歐元/美元料波動有限，美元買盤或延續至年底" [ref=e248] [cursor=pointer]:
                  - /url: /zh-hant/news/hui-shi-jian-xun-ou-yuan/mei
                  - strong [ref=e249]: 《匯市簡訊》歐元/美元料波動有限，美元買盤或延續至年底
              - generic [ref=e250]:
                - generic [ref=e253]: Reuters News
                - link "全球市場-特朗普將簽署芯片限制法案，華爾街收高美元回落" [ref=e254] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-shi-chang-te-lang-pu-jiang-qian
                  - strong [ref=e255]: 全球市場-特朗普將簽署芯片限制法案，華爾街收高美元回落
              - generic [ref=e256]:
                - generic [ref=e259]: Reuters News
                - link "《全球匯市》美元有望創2022年以來最佳年度表現，延長貿易休戰後人民幣走強" [ref=e260] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-hui-shi-mei-yuan-you-wang
                  - strong [ref=e261]: 《全球匯市》美元有望創2022年以來最佳年度表現，延長貿易休戰後人民幣走強
              - generic [ref=e262]:
                - generic [ref=e265]: Reuters News
                - link "《匯市短評》美國拋售歐元買入日圓干預匯市，對歐元影響更為持久" [ref=e266] [cursor=pointer]:
                  - /url: /zh-hant/news/hui-shi-duan-ping-mei-guo-pao-shou
                  - strong [ref=e267]: 《匯市短評》美國拋售歐元買入日圓干預匯市，對歐元影響更為持久
              - generic [ref=e268]:
                - generic [ref=e271]: Reuters News
                - link "《匯市短評》日圓干預的效果比美元兌日圓匯率所顯示的更為顯著" [ref=e272] [cursor=pointer]:
                  - /url: /zh-hant/news/hui-shi-duan-ping-ri-yuan-gan-yu
                  - strong [ref=e273]: 《匯市短評》日圓干預的效果比美元兌日圓匯率所顯示的更為顯著
              - generic [ref=e274]:
                - generic [ref=e277]: Reuters News
                - link "《匯市簡訊》歐元/美元買盤枯竭，而賣盤依然稀少" [ref=e278] [cursor=pointer]:
                  - /url: /zh-hant/news/hui-shi-jian-xun-ou-yuan/mei
                  - strong [ref=e279]: 《匯市簡訊》歐元/美元買盤枯竭，而賣盤依然稀少
              - generic [ref=e280]:
                - generic [ref=e281]:
                  - generic [ref=e283]: Reuters News
                  - generic [ref=e284]: 19:53 (UTC), 23 undefined 2026
                - link "《全球匯市》美元上漲，通脹和經濟增長數據支撐美聯儲加息押注" [ref=e285] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-hui-shi-mei-yuan-shang-zhang
                  - strong [ref=e286]: 《全球匯市》美元上漲，通脹和經濟增長數據支撐美聯儲加息押注
              - generic [ref=e287]:
                - generic [ref=e288]:
                  - generic [ref=e290]: Reuters News
                  - generic [ref=e291]: 09:41 (UTC), 23 undefined 2026
                - link "《全球匯市》美元接近21個月高點，等待美國公布通脹數據" [ref=e292] [cursor=pointer]:
                  - /url: /zh-hant/news/quan-qiu-hui-shi-mei-yuan-jie-jin
                  - strong [ref=e293]: 《全球匯市》美元接近21個月高點，等待美國公布通脹數據
              - generic [ref=e294]:
                - generic [ref=e295]:
                  - generic [ref=e297]: Reuters News
                  - generic [ref=e298]: 08:48 (UTC), 23 undefined 2026
                - link "《路透晚報》--12月23日新聞摘要（國際版）" [ref=e299] [cursor=pointer]:
                  - /url: /zh-hant/news/lu-tou-wan-bao-12
                  - strong [ref=e300]: 《路透晚報》--12月23日新聞摘要（國際版）
              - generic [ref=e301]:
                - generic [ref=e302]:
                  - generic [ref=e304]: Reuters News
                  - generic [ref=e305]: 07:53 (UTC), 23 undefined 2026
                - link "《匯市簡訊》歐元兌美元仍呈下行態勢" [ref=e306] [cursor=pointer]:
                  - /url: /zh-hant/news/hui-shi-jian-xun-ou-yuan-dui-mei
                  - strong [ref=e307]: 《匯市簡訊》歐元兌美元仍呈下行態勢
        - complementary [ref=e308]
      - generic [ref=e309]:
        - generic [ref=e310]:
          - generic [ref=e312]:
            - heading "用戶意見與評分" [level=2] [ref=e313]
            - generic [ref=e314]: 閱讀我們的客戶回饋，無論他們的經驗水平如何。
          - generic [ref=e315]:
            - region [ref=e316]:
              - generic [ref=e318]:
                - group [ref=e319]:
                  - link [ref=e320] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e323]: 2024-08-29
                    - strong [ref=e324]: d**********
                    - paragraph [ref=e326]: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
                - group [ref=e328]:
                  - link [ref=e329] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e332]: 2022-06-20
                    - strong [ref=e333]: 黃**
                    - paragraph [ref=e335]: 順滑介面
                - group [ref=e337]:
                  - link [ref=e338] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e341]: 2024-06-15
                    - strong [ref=e342]: 孫******
                    - paragraph [ref=e344]: 很簡單
                - group [ref=e346]:
                  - link [ref=e347] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e350]: 2023-07-16
                    - strong [ref=e351]: 何**（A** H*）
                    - paragraph [ref=e353]: 容易操作，有教學影片提示
                - group [ref=e355]:
                  - link [ref=e356] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e359]: 2022-03-03
                    - strong [ref=e360]: K*** C**
                    - paragraph [ref=e362]: 可體驗，有中文。感覺挺好
                - group [ref=e364]:
                  - link [ref=e365] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e368]: 2021-05-05
                    - strong [ref=e369]: 曾***
                    - paragraph [ref=e371]: 大家應該利用Credit card 入錢或提取按金, 我個人就試過, 非常快及方便。
                - group [ref=e373]:
                  - link [ref=e374] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e377]: 2023-02-15
                    - strong [ref=e378]: y*********
                    - paragraph [ref=e380]: 帳號申請與審核快速，商品多樣，支援在台灣使用TradingView交易(有些經紀商不開放台灣用戶使用TradingView下單交易)
                - group "1 of 7" [ref=e382]:
                  - link "2024-08-29 d********** 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦" [ref=e383] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e386]: 2024-08-29
                    - strong [ref=e387]: d**********
                    - paragraph [ref=e389]: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
                - group "2 of 7" [ref=e391]:
                  - link "2022-06-20 黃** 順滑介面" [ref=e392] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e395]: 2022-06-20
                    - strong [ref=e396]: 黃**
                    - paragraph [ref=e398]: 順滑介面
                - group "3 of 7" [ref=e400]:
                  - link "2024-06-15 孫****** 很簡單" [ref=e401] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e404]: 2024-06-15
                    - strong [ref=e405]: 孫******
                    - paragraph [ref=e407]: 很簡單
                - group "4 of 7" [ref=e409]:
                  - link "2023-07-16 何**（A** H*） 容易操作，有教學影片提示" [ref=e410] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e413]: 2023-07-16
                    - strong [ref=e414]: 何**（A** H*）
                    - paragraph [ref=e416]: 容易操作，有教學影片提示
                - group [ref=e418]:
                  - link [ref=e419] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e422]: 2022-03-03
                    - strong [ref=e423]: K*** C**
                    - paragraph [ref=e425]: 可體驗，有中文。感覺挺好
                - group [ref=e427]:
                  - link [ref=e428] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e431]: 2021-05-05
                    - strong [ref=e432]: 曾***
                    - paragraph [ref=e434]: 大家應該利用Credit card 入錢或提取按金, 我個人就試過, 非常快及方便。
                - group [ref=e436]:
                  - link [ref=e437] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e440]: 2023-02-15
                    - strong [ref=e441]: y*********
                    - paragraph [ref=e443]: 帳號申請與審核快速，商品多樣，支援在台灣使用TradingView交易(有些經紀商不開放台灣用戶使用TradingView下單交易)
                - group [ref=e445]:
                  - link [ref=e446] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e449]: 2024-08-29
                    - strong [ref=e450]: d**********
                    - paragraph [ref=e452]: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
                - group [ref=e454]:
                  - link [ref=e455] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e458]: 2022-06-20
                    - strong [ref=e459]: 黃**
                    - paragraph [ref=e461]: 順滑介面
                - group [ref=e463]:
                  - link [ref=e464] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e467]: 2024-06-15
                    - strong [ref=e468]: 孫******
                    - paragraph [ref=e470]: 很簡單
                - group [ref=e472]:
                  - link [ref=e473] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e476]: 2023-07-16
                    - strong [ref=e477]: 何**（A** H*）
                    - paragraph [ref=e479]: 容易操作，有教學影片提示
                - group [ref=e481]:
                  - link [ref=e482] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e485]: 2022-03-03
                    - strong [ref=e486]: K*** C**
                    - paragraph [ref=e488]: 可體驗，有中文。感覺挺好
                - group [ref=e490]:
                  - link [ref=e491] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e494]: 2021-05-05
                    - strong [ref=e495]: 曾***
                    - paragraph [ref=e497]: 大家應該利用Credit card 入錢或提取按金, 我個人就試過, 非常快及方便。
                - group [ref=e499]:
                  - link [ref=e500] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e503]: 2023-02-15
                    - strong [ref=e504]: y*********
                    - paragraph [ref=e506]: 帳號申請與審核快速，商品多樣，支援在台灣使用TradingView交易(有些經紀商不開放台灣用戶使用TradingView下單交易)
              - generic:
                - button "Go to last slide" [ref=e508] [cursor=pointer]
                - button "Next slide" [ref=e509] [cursor=pointer]
            - paragraph [ref=e510]: 展示我們的 4 星和 5 星好評。為遵守 GDPR 要求並保護用戶隱私，用戶的具體資料已被匿名處理
          - generic [ref=e512]:
            - link "4.5" [ref=e513] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e516]: "4.5"
            - link "評級和評論 4.7" [ref=e519] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e521]: 評級和評論
              - strong [ref=e523]: "4.7"
            - link "評級和評論 4.6" [ref=e526] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e528]: 評級和評論
              - strong [ref=e530]: "4.6"
            - link "4.6" [ref=e533] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e536]: "4.6"
        - generic [ref=e540]:
          - heading "三步即可開始交易" [level=2] [ref=e542]
          - generic [ref=e543]:
            - button "1. 建立您的帳戶（須符合資格要求）" [ref=e545] [cursor=pointer]
            - generic [ref=e548]: 1. 建立您的帳戶（須符合資格要求）
            - generic [ref=e549]: 2. 按您的方式入金
            - generic [ref=e550]: 3. 準備就緒後即可開始
  - contentinfo [ref=e552]:
    - generic [ref=e553]:
      - link "Capital.com" [ref=e554] [cursor=pointer]:
        - /url: /zh-hant
        - img [ref=e555]
      - generic [ref=e559]:
        - link [ref=e560] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e561] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e562] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e563] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e564] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e565] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e566]:
        - link "App Store" [ref=e567] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e568] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e569] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=5dfdf303-f53c-4f05-9bbb-ba19a018764c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e570]:
      - generic [ref=e571]:
        - generic [ref=e572]:
          - generic [ref=e573]:
            - generic [ref=e574]: "國家 / 地區:"
            - button "Hong Kong" [ref=e575] [cursor=pointer]:
              - generic [ref=e577]: Hong Kong
          - generic [ref=e578]: •
          - generic [ref=e579]:
            - generic [ref=e580]: "語言:"
            - button "Traditional Chinese" [ref=e581] [cursor=pointer]:
              - generic [ref=e582]: Traditional Chinese
        - generic [ref=e583]:
          - generic [ref=e584]: 您還可以聯絡：
          - link "+442080899989" [ref=e587] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e588]: "+442080899989"
            - strong
          - generic [ref=e589]: •
          - link "support@capital.com" [ref=e591] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e592]: support@capital.com
      - generic [ref=e593]:
        - generic [ref=e594]:
          - strong [ref=e596]: 交易
          - generic [ref=e597]:
            - generic [ref=e598]:
              - generic [ref=e599]: 交易
              - generic [ref=e600]:
                - link "交易差價合約 (CFD)" [ref=e602] [cursor=pointer]:
                  - /url: /zh-hant/ways-to-trade/cfd-trading
                - link "獲取模擬帳戶" [ref=e604] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/demo-account
                - link "開設專業帳戶" [ref=e606] [cursor=pointer]:
                  - /url: /zh-hant/professional
                - link "24/5 指數差價合交易" [ref=e608] [cursor=pointer]:
                  - /url: /zh-hant/ways-to-trade/24h-trading
            - generic [ref=e609]:
              - generic [ref=e610]: 平台
              - generic [ref=e611]:
                - link "網頁版平台" [ref=e613] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/web-platform
                - link "流動版 App" [ref=e615] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mobile-apps
                - link "MT4" [ref=e617] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mt4
            - generic [ref=e618]:
              - generic [ref=e619]: 整合
              - generic [ref=e620]:
                - link "TradingView" [ref=e622] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/trading-view
                - link "MT5" [ref=e624] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mt5
                - link "AI 整合" [ref=e626] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/ai-integration
            - generic [ref=e627]:
              - generic [ref=e628]: 學習
              - generic [ref=e629]:
                - link "交易策略" [ref=e631] [cursor=pointer]:
                  - /url: /zh-hant/learn/trading-strategies
                - link "技術分析" [ref=e633] [cursor=pointer]:
                  - /url: /zh-hant/learn/technical-analysis
                - link "交易心理" [ref=e635] [cursor=pointer]:
                  - /url: /zh-hant/learn/trading-psychology
                - link "學習" [ref=e637] [cursor=pointer]:
                  - /url: /zh-hant/learn
                - link "市場指南" [ref=e639] [cursor=pointer]:
                  - /url: /zh-hant/learn/market-guides
                - link "IPO 交易" [ref=e641] [cursor=pointer]:
                  - /url: /zh-hant/learn/ipo
        - generic [ref=e642]:
          - strong [ref=e644]: 市場
          - generic [ref=e645]:
            - generic [ref=e646]:
              - generic [ref=e647]: 我們的市場
              - generic [ref=e648]:
                - link "市場" [ref=e650] [cursor=pointer]:
                  - /url: /zh-hant/markets
                - link "股票" [ref=e652] [cursor=pointer]:
                  - /url: /zh-hant/markets/shares
                - link "外匯" [ref=e654] [cursor=pointer]:
                  - /url: /zh-hant/markets/forex
                - link "指數" [ref=e656] [cursor=pointer]:
                  - /url: /zh-hant/markets/indices
                - link "大宗商品" [ref=e658] [cursor=pointer]:
                  - /url: /zh-hant/markets/commodities
                - link "加密貨幣" [ref=e660] [cursor=pointer]:
                  - /url: /zh-hant/markets/cryptocurrencies
                - link "債券" [ref=e662] [cursor=pointer]:
                  - /url: /zh-hant/markets/bonds
                - link "利率" [ref=e664] [cursor=pointer]:
                  - /url: /zh-hant/markets/interest-rates
            - generic [ref=e665]:
              - generic [ref=e666]: 市場資訊
              - link "市場分析" [ref=e669] [cursor=pointer]:
                - /url: /zh-hant/analysis
        - link "定價" [ref=e672] [cursor=pointer]:
          - /url: /zh-hant/ways-to-trade/fees-and-charges
          - strong [ref=e673]: 定價
        - generic [ref=e674]:
          - strong [ref=e676]: 關於我們
          - generic [ref=e677]:
            - generic [ref=e678]:
              - generic [ref=e679]: 關於我們
              - generic [ref=e680]:
                - link "公司簡介" [ref=e682] [cursor=pointer]:
                  - /url: /zh-hant/about-us
                - link "我們的辦公室" [ref=e684] [cursor=pointer]:
                  - /url: /zh-hant/about-us/our-offices
                - link "Capital.com 安全嗎？" [ref=e686] [cursor=pointer]:
                  - /url: /zh-hant/security-measures
                - link "我們的商業模式" [ref=e688] [cursor=pointer]:
                  - /url: /zh-hant/about-us/how-capital-makes-money
            - generic [ref=e689]:
              - generic [ref=e690]: 加入我們
              - generic [ref=e691]:
                - link "合作夥伴計劃" [ref=e693] [cursor=pointer]:
                  - /url: /zh-hant/partnerships
                - link "推薦好友" [ref=e695] [cursor=pointer]:
                  - /url: /zh-hant/refer-a-friend
            - generic [ref=e696]:
              - generic [ref=e697]: 幫助
              - generic [ref=e698]:
                - link "說明中心" [ref=e700] [cursor=pointer]:
                  - /url: /zh-hant/help
                - link "客戶脆弱性" [ref=e702] [cursor=pointer]:
                  - /url: /zh-hant/help/client-vulnerability
                - link "聯絡我們" [ref=e704] [cursor=pointer]:
                  - /url: /zh-hant/contact-us
            - generic [ref=e705]:
              - generic [ref=e706]: 法律資訊
              - generic [ref=e707]:
                - link "條款與政策" [ref=e709] [cursor=pointer]:
                  - /url: /zh-hant/terms-and-policies
                - link "投訴" [ref=e711] [cursor=pointer]:
                  - /url: /zh-hant/help/complaints
    - generic [ref=e713]:
      - paragraph [ref=e714]:
        - text: 差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，導致資金快速流失。
        - generic [ref=e715]:
          - text: 數據顯示，
          - strong [ref=e716]: 80.96% 的散戶投資者在使用該提供商服務進行差價合約交易時出現帳戶虧損。
          - text: 在進行交易之前，請確保您充分了解差價合約的運作機制，並仔細評估自己是否有能力承擔資金虧損的高風險。
      - paragraph
      - paragraph [ref=e717]: Capital Com Online Investments Ltd 是一家有限責任公司，公司註冊號碼為 209236B。 Capital Com Online Investments Ltd 在巴哈馬國註冊，由巴哈馬證券委員會授權，許可證號為 SIA-F245。公司註冊辦公室地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
    - generic [ref=e718]:
      - paragraph [ref=e719]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e720]:
        - link "網站地圖" [ref=e721] [cursor=pointer]:
          - /url: /zh-hant/sitemap
        - link "Cookie 設定" [ref=e722] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /zh-hant
        - link "條款及條件" [ref=e723] [cursor=pointer]:
          - /url: /zh-hant/terms-and-policies
        - link "投訴程序 (SCB)" [ref=e724] [cursor=pointer]:
          - /url: /zh-hant/help/complaints
  - button [ref=e725] [cursor=pointer]
  - alert [ref=e727]: 交易 Euro / US Dollar 差價合約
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