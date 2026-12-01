# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> forex page | tradingInstrument | tradedBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-type="wdg_most_traded_btn"]').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('[data-type="wdg_most_traded_btn"]').first()

```

```yaml
- banner:
  - text: 差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，導致資金快速流失。數據顯示，
  - strong: 80.96% 的散戶投資者在使用該提供商服務進行差價合約交易時出現帳戶虧損。
  - text: 在進行交易之前，請確保您充分了解差價合約的運作機制，並仔細評估自己是否有能力承擔資金虧損的高風險。
  - link "Capital.com":
    - /url: /zh-hant
    - img
  - navigation:
    - button "交易":
      - button "交易"
    - button "市場":
      - button "市場"
    - link "定價":
      - /url: /zh-hant/ways-to-trade/fees-and-charges
    - button "關於我們":
      - button "關於我們"
  - button "zh"
  - button "登入"
  - button "開設賬戶"
- paragraph:
  - link "首頁":
    - /url: /zh-hant
  - text: •
  - link "市場":
    - /url: /zh-hant/markets
  - text: •
  - link "外匯":
    - /url: /zh-hant/markets/forex
  - text: •Euro / US Dollar
- heading "交易 Euro / US Dollar 差價合約" [level=1]
- button "新增到我的最愛"
- strong: "1.09129"
- text: +0.28%
- link:
  - /url: ""
- button "1 分鐘"
- button "5 分鐘"
- button "15 分鐘"
- button "30 分鐘"
- button "1 小時"
- button "4 小時"
- button "1 天"
- button "1 周"
- img
- button "查看詳細圖表"
- link "賣出 1.09129":
  - /url: /instrument?id=93810675766468
  - text: 賣出
  - paragraph: "1.09129"
- link "買入 1.09136":
  - /url: /instrument?id=93810675766468
  - text: 買入
  - paragraph: "1.09136"
- text: "0.00007 低點: 1.08691 高點: 1.09389"
- table
- text: 賣方： 32.32% 買方： 67.68%
- button "市場交易時間 (UTC)":
  - paragraph: 市場交易時間 (UTC)
  - strong: 立即開立
- strong: 過往表現並非未來業績的可靠指標. 所示股價僅供參考，可能與實時市價存在差異。
- button "內容概覽"
- button "歷史數據"
- strong: 交易條件
- table:
  - rowgroup:
    - row "類型 該金融市場可進行差價合約交易。 了解更多： 差價合約 差價合約":
      - cell "類型 該金融市場可進行差價合約交易。 了解更多： 差價合約 差價合約":
        - text: 類型 該金融市場可進行差價合約交易。 了解更多：
        - link "差價合約":
          - /url: /zh-hant/ways-to-trade/cfd-trading
        - text: 差價合約
    - row "點差 0.00007":
      - cell "點差"
      - cell "0.00007"
    - row "長倉隔夜倉息調整 長倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00806 % (-$8.06) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台 -0.00806%":
      - cell "長倉隔夜倉息調整 長倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00806 % (-$8.06) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台":
        - text: 長倉隔夜倉息調整
        - strong: 長倉隔夜倉息調整
        - table
        - separator
        - table:
          - rowgroup:
            - row "保證金。您的投資 $1,000.00":
              - cell "保證金。您的投資"
              - cell "$1,000.00"
            - row "隔夜倉息 來自頭寸全值的費用 -0.00806 % (-$8.06)":
              - cell "隔夜倉息 來自頭寸全值的費用"
              - cell "-0.00806 % (-$8.06)"
        - paragraph:
          - strong: 使用杠杆的交易規模（大約值）$100,000.00
        - paragraph:
          - strong: 來自杠杆的資金 - 美元（大約值）$99,000.00
        - separator
        - link "前往平台":
          - /url: ""
      - cell "-0.00806%"
    - row "短倉隔夜倉息調整 短倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00016 % (-$0.16) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台 -0.00016%":
      - cell "短倉隔夜倉息調整 短倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.00016 % (-$0.16) 使用杠杆的交易規模（大約值）$100,000.00 來自杠杆的資金 - 美元（大約值）$99,000.00 前往平台":
        - text: 短倉隔夜倉息調整
        - strong: 短倉隔夜倉息調整
        - table
        - separator
        - table:
          - rowgroup:
            - row "保證金。您的投資 $1,000.00":
              - cell "保證金。您的投資"
              - cell "$1,000.00"
            - row "隔夜倉息 來自頭寸全值的費用 -0.00016 % (-$0.16)":
              - cell "隔夜倉息 來自頭寸全值的費用"
              - cell "-0.00016 % (-$0.16)"
        - paragraph:
          - strong: 使用杠杆的交易規模（大約值）$100,000.00
        - paragraph:
          - strong: 來自杠杆的資金 - 美元（大約值）$99,000.00
        - separator
        - link "前往平台":
          - /url: ""
      - cell "-0.00016%"
    - row "隔夜倉息調整時間 22:00 (UTC)":
      - cell "隔夜倉息調整時間"
      - cell "22:00 (UTC)"
    - row "貨幣 USD":
      - cell "貨幣"
      - cell "USD"
    - row "最低成交量 100":
      - cell "最低成交量"
      - cell "100"
    - row "保證金 1.00%":
      - cell "保證金"
      - cell "1.00%"
    - row "證券交易所":
      - cell "證券交易所"
      - cell
    - row "交易佣金1 0%":
      - cell "交易佣金1":
        - text: 交易佣金
        - superscript: "1"
      - cell "0%"
    - row "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。 0.01%":
      - cell "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。":
        - text: 保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的
        - link "「服務費用」":
          - /url: /zh-hant/ways-to-trade/fees-and-charges
        - text: 頁面。
      - cell "0.01%"
- paragraph:
  - superscript: "1"
  - text: 我們執行交易收取的費用是點差，即買入價和賣出價之間的差額。有關更多資訊，請參閱我們網站上的
  - link "收費":
    - /url: https://capital.com/zh-hant/ways-to-trade/fees-and-charges
  - text: 頁面
- main:
  - heading "交易 Euro / US Dollar" [level=2]
  - heading "最新貨幣文章" [level=2]
  - link:
    - /url: /zh-hant/analysis/euro-forecast
  - link "歐元/美元預測：美元走強與荷莫茲海峽緊張局勢":
    - /url: /zh-hant/analysis/euro-forecast
  - text: 2026年7月中旬，歐元/美元在1.1400附近交投，美元走強、荷莫茲海峽緊張局勢及法國政治風險皆影響著這一貨幣對。一同了解第三方對歐元/美元的預測與技術分析。過往表現並非未來結果的可靠指標 09:03, 5 11月 2026
  - link "美元指數（DXY）預測":
    - /url: /zh-hant/analysis/usd-forecast
    - img "美元指數（DXY）預測"
  - link "美元指數（DXY）預測：聯儲局政策、通脹與非農就業數據":
    - /url: /zh-hant/analysis/usd-forecast
  - text: 美元指數（DXY）衡量美元兌一籃子主要貨幣的表現。2026年9月，聯儲局自2023年以來首次加息後，美元指數走高，同期油價下跌。過往表現並非未來結果的可靠指標。 10:24, 2 10月 2026
  - link "日圓走勢預測":
    - /url: /zh-hant/analysis/usd-to-jpy-forecast
    - img "日圓走勢預測"
  - link "美元兌日圓預測：冰見野良三與沃什釋放政策訊號":
    - /url: /zh-hant/analysis/usd-to-jpy-forecast
  - text: 美元兌日圓現報 159.34 日圓。日本央行副總裁冰見野良三在埼玉發表演說，市場並靜待聯準會主席凱文·沃什於 8 月 28 日在傑克森霍爾發表談話。本文整理第三方美元兌日圓目標價及技術分析。過往表現並非未來業績的可靠指標。 07:16, 2 9月 2026
  - link:
    - /url: /zh-hant/analysis/usd-jpy-nears-160-as-markets-await-japan-s-inflation-data
  - link "美元兌日圓逼近 160，市場靜待日本通脹數據":
    - /url: /zh-hant/analysis/usd-jpy-nears-160-as-markets-await-japan-s-inflation-data
  - text: 美元兌日圓徘徊於 160 附近，交易者聚焦日本最新通脹數據 07:26, 1 9月 2026
  - strong
  - text: Reuters News
  - link "《匯市短評》新興匯市未陷危機，但風險正層層疊加":
    - /url: /zh-hant/news/hui-shi-duan-ping-xin-xing-hui-shi
    - strong: 《匯市短評》新興匯市未陷危機，但風險正層層疊加
  - text: Reuters News
  - link "《匯市簡訊》歐元兌美元在關鍵水平出現反彈":
    - /url: /zh-hant/news/hui-shi-jian-xun-ou-yuan-dui-mei
    - strong: 《匯市簡訊》歐元兌美元在關鍵水平出現反彈
  - text: Reuters News
  - link "《匯市短評》美元指數上看一目均衡雲區阻力":
    - /url: /zh-hant/news/hui-shi-duan-ping-mei-yuan-zhi-shu
    - strong: 《匯市短評》美元指數上看一目均衡雲區阻力
  - text: Reuters News
  - link "《匯市短評》人民幣貿易加權匯率料迎來歷史性突破，探向紀錄高點":
    - /url: /zh-hant/news/hui-shi-duan-ping-ren-min-bi-mao
    - strong: 《匯市短評》人民幣貿易加權匯率料迎來歷史性突破，探向紀錄高點
  - text: Reuters News
  - link "《匯市簡訊》歐元兌英鎊：依然偏空，但缺乏確認信號":
    - /url: /zh-hant/news/hui-shi-jian-xun-ou-yuan-dui-ying
    - strong: 《匯市簡訊》歐元兌英鎊：依然偏空，但缺乏確認信號
  - text: Reuters News
  - link "《全球匯市》美元在20個月高點附近震盪，關注美國就業數據":
    - /url: /zh-hant/news/quan-qiu-hui-shi-mei-yuan-zai2
    - strong: 《全球匯市》美元在20個月高點附近震盪，關注美國就業數據
  - text: Reuters News
  - link "《全球匯市》美元徘徊在20個月高點附近，關注美國就業數據":
    - /url: /zh-hant/news/quan-qiu-hui-shi-mei-yuan-pai-huai
    - strong: 《全球匯市》美元徘徊在20個月高點附近，關注美國就業數據
  - text: Reuters News
  - link "《全球匯市》美元有望創去年7月來最強月度表現，市場聚焦AI相關交易":
    - /url: /zh-hant/news/quan-qiu-hui-shi-mei-yuan-you-wang
    - strong: 《全球匯市》美元有望創去年7月來最強月度表現，市場聚焦AI相關交易
  - text: Reuters News
  - link "歐洲匯市：英鎊持穩，投資者權衡風險偏好和利率前景":
    - /url: /zh-hant/news/ou-zhou-hui-shi-ying-bang-chi-wen
    - strong: 歐洲匯市：英鎊持穩，投資者權衡風險偏好和利率前景
  - text: Reuters News
  - link "《匯市簡訊》歐元兌美元多頭有季節性因素和關鍵支撐等利好撐腰":
    - /url: /zh-hant/news/hui-shi-jian-xun-ou-yuan-dui-mei
    - strong: 《匯市簡訊》歐元兌美元多頭有季節性因素和關鍵支撐等利好撐腰
- complementary
- heading "用戶意見與評分" [level=2]
- text: 閱讀我們的客戶回饋，無論他們的經驗水平如何。
- region:
  - group "1 of 7":
    - link "2024-08-29 d********** 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2024-08-29
      - strong: d**********
      - paragraph: 操作簡單，安全可靠！對新手太友好啦~已經推薦給周圍的朋友啦
  - group "2 of 7":
    - link "2022-06-20 黃** 順滑介面":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2022-06-20
      - strong: 黃**
      - paragraph: 順滑介面
  - group "3 of 7":
    - link "2024-06-15 孫****** 很簡單":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2024-06-15
      - strong: 孫******
      - paragraph: 很簡單
  - group "4 of 7":
    - link "2023-07-16 何**（A** H*） 容易操作，有教學影片提示":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2023-07-16
      - strong: 何**（A** H*）
      - paragraph: 容易操作，有教學影片提示
  - button "Go to last slide"
  - button "Next slide"
- paragraph: 展示我們的 4 星和 5 星好評。為遵守 GDPR 要求並保護用戶隱私，用戶的具體資料已被匿名處理
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "評級和評論 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: 評級和評論
  - strong: "4.7"
- link "評級和評論 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: 評級和評論
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "三步即可開始交易" [level=2]
- button
- text: 1. 建立您的帳戶（須符合資格要求） 2. 按您的方式入金 3. 準備就緒後即可開始
- contentinfo:
  - link "Capital.com":
    - /url: /zh-hant
    - img
  - link:
    - /url: https://twitter.com/capitalcom
  - link:
    - /url: https://www.linkedin.com/company/capital.com/
  - link:
    - /url: https://www.instagram.com/capitalcom/
  - link:
    - /url: https://www.tiktok.com/@capitalcom_international
  - link:
    - /url: https://www.facebook.com/capitalcom/
  - link:
    - /url: https://www.reddit.com/r/capitalcom/
  - link "App Store":
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3acf442c-24dc-4e1f-96e6-f5b9008bba75&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "國家 / 地區:"
  - button "Hong Kong"
  - text: "• 語言:"
  - button "Traditional Chinese"
  - text: 您還可以聯絡：
  - link "+442080899989":
    - /url: tel:+442080899989
    - strong: "+442080899989"
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: 交易
  - text: 交易
  - link "交易差價合約 (CFD)":
    - /url: /zh-hant/ways-to-trade/cfd-trading
  - link "獲取模擬帳戶":
    - /url: /zh-hant/trading-platforms/demo-account
  - link "開設專業帳戶":
    - /url: /zh-hant/professional
  - link "24/5 指數差價合交易":
    - /url: /zh-hant/ways-to-trade/24h-trading
  - text: 平台
  - link "網頁版平台":
    - /url: /zh-hant/trading-platforms/web-platform
  - link "流動版 App":
    - /url: /zh-hant/trading-platforms/mobile-apps
  - link "MT4":
    - /url: /zh-hant/trading-platforms/mt4
  - text: 整合
  - link "TradingView":
    - /url: /zh-hant/trading-platforms/trading-view
  - link "MT5":
    - /url: /zh-hant/trading-platforms/mt5
  - link "AI 整合":
    - /url: /zh-hant/trading-platforms/ai-integration
  - text: 學習
  - link "交易策略":
    - /url: /zh-hant/learn/trading-strategies
  - link "技術分析":
    - /url: /zh-hant/learn/technical-analysis
  - link "交易心理":
    - /url: /zh-hant/learn/trading-psychology
  - link "學習":
    - /url: /zh-hant/learn
  - link "市場指南":
    - /url: /zh-hant/learn/market-guides
  - link "IPO 交易":
    - /url: /zh-hant/learn/ipo
  - strong: 市場
  - text: 我們的市場
  - link "市場":
    - /url: /zh-hant/markets
  - link "股票":
    - /url: /zh-hant/markets/shares
  - link "外匯":
    - /url: /zh-hant/markets/forex
  - link "指數":
    - /url: /zh-hant/markets/indices
  - link "大宗商品":
    - /url: /zh-hant/markets/commodities
  - link "加密貨幣":
    - /url: /zh-hant/markets/cryptocurrencies
  - link "債券":
    - /url: /zh-hant/markets/bonds
  - link "利率":
    - /url: /zh-hant/markets/interest-rates
  - text: 市場資訊
  - link "市場分析":
    - /url: /zh-hant/analysis
  - link "定價":
    - /url: /zh-hant/ways-to-trade/fees-and-charges
    - strong: 定價
  - strong: 關於我們
  - text: 關於我們
  - link "公司簡介":
    - /url: /zh-hant/about-us
  - link "我們的辦公室":
    - /url: /zh-hant/about-us/our-offices
  - link "Capital.com 安全嗎？":
    - /url: /zh-hant/security-measures
  - link "我們的商業模式":
    - /url: /zh-hant/about-us/how-capital-makes-money
  - text: 加入我們
  - link "合作夥伴計劃":
    - /url: /zh-hant/partnerships
  - link "推薦好友":
    - /url: /zh-hant/refer-a-friend
  - text: 幫助
  - link "說明中心":
    - /url: /zh-hant/help
  - link "客戶脆弱性":
    - /url: /zh-hant/help/client-vulnerability
  - link "聯絡我們":
    - /url: /zh-hant/contact-us
  - text: 法律資訊
  - link "條款與政策":
    - /url: /zh-hant/terms-and-policies
  - link "投訴":
    - /url: /zh-hant/help/complaints
  - paragraph:
    - text: 差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，導致資金快速流失。數據顯示，
    - strong: 80.96% 的散戶投資者在使用該提供商服務進行差價合約交易時出現帳戶虧損。
    - text: 在進行交易之前，請確保您充分了解差價合約的運作機制，並仔細評估自己是否有能力承擔資金虧損的高風險。
  - paragraph
  - paragraph: Capital Com Online Investments Ltd 是一家有限責任公司，公司註冊號碼為 209236B。 Capital Com Online Investments Ltd 在巴哈馬國註冊，由巴哈馬證券委員會授權，許可證號為 SIA-F245。公司註冊辦公室地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
  - paragraph: © 2026 Capital Com Online Investments Ltd
  - link "網站地圖":
    - /url: /zh-hant/sitemap
  - link "Cookie 設定":
    - /url: ""
  - link:
    - /url: /zh-hant
  - link "條款及條件":
    - /url: /zh-hant/terms-and-policies
  - link "投訴程序 (SCB)":
    - /url: /zh-hant/help/complaints
- button
- alert: 交易 Euro / US Dollar 差價合約
```

# Test source

```ts
  1   | import { expect } from "@playwright/test";
  2   | 
  3   | export class CTAComponent {
  4   |   constructor(page, sectionConfig) {
  5   |     this.page = page;
  6   |     // this.root = page.locator(sectionConfig.root);
  7   |     this.actions = sectionConfig.actions || {};
  8   |     this.helpers = sectionConfig.helpers || {};
  9   |     this.setup = sectionConfig.setup;
  10  |     // this.skipRootValidation = sectionConfig.skipRootValidation;
  11  |     this.root = this.resolveLocator(sectionConfig.root);
  12  |   }
  13  | 
  14  |   async expectVisible() {
  15  |     await expect(this.root).toBeVisible({ timeout: 20000 });
  16  |   }
  17  | 
  18  |   resolveLocator(locatorConfig) {
  19  |     if (!locatorConfig) {
  20  |       throw new Error("Locator is undefined in CTA config");
  21  |     }
  22  | 
  23  |     if (
  24  |       typeof locatorConfig !== "string" &&
  25  |       typeof locatorConfig !== "function"
  26  |     ) {
  27  |       throw new Error(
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
> 101 |     await expect(locator).toBeVisible();
      |                           ^ Error: expect(locator).toBeVisible() failed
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
  128 |     await locator.click({ timeout: 2000 });
  129 |     const newPage = newPagePromise ? await newPagePromise : null;
  130 | 
  131 |     return { skipped: false, locator, newPage };
  132 |   }
  133 | }
  134 | 
```