# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> shares page | tradingInstrument | tradedBtn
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
  - link "股票":
    - /url: /zh-hant/markets/shares
  - text: •NVIDIA Corp
- heading "交易 NVIDIA Corp - NVDA 差價合約" [level=1]
- button "新增到我的最愛"
- strong: "152.55"
- text: +0.69%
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
- link "賣出 152.55":
  - /url: /instrument?id=16150730595456196
  - text: 賣出
  - paragraph: "152.55"
- link "買入 152.88":
  - /url: /instrument?id=16150730595456196
  - text: 買入
  - paragraph: "152.88"
- text: "0.33 低點: 146.32 高點: 154.37"
- table
- text: 賣方： 4.96% 買方： 95.04%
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
    - row "點差 0.36":
      - cell "點差"
      - cell "0.36"
    - row "長倉隔夜倉息調整 長倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.02249 % (-$4.50) 使用杠杆的交易規模（大約值）$20,000.00 來自杠杆的資金 - 美元（大約值）$19,000.00 前往平台 -0.02249%":
      - cell "長倉隔夜倉息調整 長倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 -0.02249 % (-$4.50) 使用杠杆的交易規模（大約值）$20,000.00 來自杠杆的資金 - 美元（大約值）$19,000.00 前往平台":
        - text: 長倉隔夜倉息調整
        - strong: 長倉隔夜倉息調整
        - table
        - separator
        - table:
          - rowgroup:
            - row "保證金。您的投資 $1,000.00":
              - cell "保證金。您的投資"
              - cell "$1,000.00"
            - row "隔夜倉息 來自頭寸全值的費用 -0.02249 % (-$4.50)":
              - cell "隔夜倉息 來自頭寸全值的費用"
              - cell "-0.02249 % (-$4.50)"
        - paragraph:
          - strong: 使用杠杆的交易規模（大約值）$20,000.00
        - paragraph:
          - strong: 來自杠杆的資金 - 美元（大約值）$19,000.00
        - separator
        - link "前往平台":
          - /url: ""
      - cell "-0.02249%"
    - row "短倉隔夜倉息調整 短倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 0.00026 % ($0.05) 使用杠杆的交易規模（大約值）$20,000.00 來自杠杆的資金 - 美元（大約值）$19,000.00 前往平台 0.00026%":
      - cell "短倉隔夜倉息調整 短倉隔夜倉息調整 保證金。您的投資 $1,000.00 隔夜倉息 來自頭寸全值的費用 0.00026 % ($0.05) 使用杠杆的交易規模（大約值）$20,000.00 來自杠杆的資金 - 美元（大約值）$19,000.00 前往平台":
        - text: 短倉隔夜倉息調整
        - strong: 短倉隔夜倉息調整
        - table
        - separator
        - table:
          - rowgroup:
            - row "保證金。您的投資 $1,000.00":
              - cell "保證金。您的投資"
              - cell "$1,000.00"
            - row "隔夜倉息 來自頭寸全值的費用 0.00026 % ($0.05)":
              - cell "隔夜倉息 來自頭寸全值的費用"
              - cell "0.00026 % ($0.05)"
        - paragraph:
          - strong: 使用杠杆的交易規模（大約值）$20,000.00
        - paragraph:
          - strong: 來自杠杆的資金 - 美元（大約值）$19,000.00
        - separator
        - link "前往平台":
          - /url: ""
      - cell "0.00026%"
    - row "隔夜倉息調整時間 22:00 (UTC)":
      - cell "隔夜倉息調整時間"
      - cell "22:00 (UTC)"
    - row "貨幣 USD":
      - cell "貨幣"
      - cell "USD"
    - row "最低成交量 0.1":
      - cell "最低成交量"
      - cell "0.1"
    - row "保證金 5.00%":
      - cell "保證金"
      - cell "5.00%"
    - row "證券交易所 United States of America":
      - cell "證券交易所"
      - cell "United States of America"
    - row "交易佣金1 0%":
      - cell "交易佣金1":
        - text: 交易佣金
        - superscript: "1"
      - cell "0%"
    - row "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。 0.5%":
      - cell "保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的「服務費用」 頁面。":
        - text: 保證止損溢價 保證止損 (GSL) 費用僅在 GSL 被觸發時收取。更多詳情請參閱我們網站的
        - link "「服務費用」":
          - /url: /zh-hant/ways-to-trade/fees-and-charges
        - text: 頁面。
      - cell "0.5%"
- paragraph:
  - superscript: "1"
  - text: 我們執行交易收取的費用是點差，即買入價和賣出價之間的差額。有關更多資訊，請參閱我們網站上的
  - link "收費":
    - /url: https://capital.com/zh-hant/ways-to-trade/fees-and-charges
  - text: 頁面
- strong: 主要統計數據
- table:
  - rowgroup:
    - row "前收盤價 151.5":
      - cell "前收盤價"
      - cell "151.5"
    - row "開倉 151.61":
      - cell "開倉"
      - cell "151.61"
    - row "1 年變化 -14.31%":
      - cell "1 年變化"
      - cell "-14.31%"
    - row "日區間 151.45 - 154.33":
      - cell "日區間"
      - cell "151.45 - 154.33"
- main:
  - heading "交易 NVIDIA Corp - NVDA" [level=2]
  - heading "最新股票文章" [level=2]
  - link:
    - /url: /zh-hant/analysis/nvidia-nvda-stock-forecast
  - link "NVIDIA 股價預測：第三季財報與執行長交接":
    - /url: /zh-hant/analysis/nvidia-nvda-stock-forecast
  - text: 美國半導體巨頭 NVIDIA（NVDA）於 2026 年 11 月 17 日公布 2027 財年第三季營收達 1,158 億美元，年增 103%。深入了解第三方目標價與技術分析。過往表現並非未來結果的可靠指標。 10:30, 20 11月 2026
  - link:
    - /url: /zh-hant/learn/golden-cross-vs-death-cross-guide
  - link "黃金交叉意思詳解：黃金交叉與死亡交叉完整技術分析指南":
    - /url: /zh-hant/learn/golden-cross-vs-death-cross-guide
  - text: 在技術分析的領域中，黃金交叉與死亡交叉幾乎是每一位投資者最早接觸到的圖表形態。打開任何一張股票走勢圖，無論是恒生指數、騰訊，抑或美股的標普500，當兩條移動平均線交錯而過，圖表分析師與財經媒體往往會立即將焦點集中於該交叉點——因為這個位置，常被視為趨勢由弱轉強、或由強轉弱的關鍵轉捩點。 07:48, 13 7月 2026
  - link "SpaceX 產業鏈與受惠股分析示意圖":
    - /url: /zh-hant/analysis/spacex-supply-chain-stocks
    - img "SpaceX 產業鏈與受惠股分析示意圖"
  - link "SpaceX 產業鏈與受惠股：從太空到 AI 再到防務":
    - /url: /zh-hant/analysis/spacex-supply-chain-stocks
  - text: 全面解析 SpaceX 產業鏈：從火箭推進、衛星載荷到地面段，逐一檢視美股、A股與港股受惠標的的功能對標與實際供貨差異，評估估值修復風險與跨市場波動傳導。 07:58, 22 6月 2026
  - link:
    - /url: /zh-hant/analysis/ai-supply-chain-investment-risks-and-opportunities
  - link "AI供應鏈股解析：從基礎設施到個股風險的全景評估":
    - /url: /zh-hant/analysis/ai-supply-chain-investment-risks-and-opportunities
  - text: 從記憶體到散熱，探索 AI 熱潮背後的成長動力與估值壓力。 07:34, 11 6月 2026
  - strong
  - text: Reuters News
  - link "全球市場-隨著美元走軟，12月股市高開，美聯儲和人工智能成為市場焦點":
    - /url: /zh-hant/news/quan-qiu-shi-chang-sui-zhu-mei-yuan-zou
    - strong: 全球市場-隨著美元走軟，12月股市高開，美聯儲和人工智能成為市場焦點
  - text: Reuters News
  - link "台灣匯市：台幣量增微收升尾盤央行進場調節，短線偏弱關注外資動向":
    - /url: /zh-hant/news/tai-wan-hui-shi-tai-bi-liang-zeng-wei
    - strong: 台灣匯市：台幣量增微收升尾盤央行進場調節，短線偏弱關注外資動向
  - text: Reuters News
  - link "《路透晚報》--12月1日新聞摘要（國際版）":
    - /url: /zh-hant/news/lu-tou-wan-bao-12
    - strong: 《路透晚報》--12月1日新聞摘要（國際版）
  - text: Reuters News
  - link "《焦點》Megaspeed逾130億美元AI算力交易曝光，涉及阿里巴巴等客戶":
    - /url: /zh-hant/news/jiao-dian-megasp
    - strong: 《焦點》Megaspeed逾130億美元AI算力交易曝光，涉及阿里巴巴等客戶
  - text: Reuters News
  - link "新聞摘要-《華爾街日報》——12月1日":
    - /url: /zh-hant/news/xin-wen-zhai-yao-hua-er-jie-ri
    - strong: 新聞摘要-《華爾街日報》——12月1日
  - text: Reuters News
  - link "馬來西亞要求美國提供進口英偉達先進芯片的企業名單":
    - /url: /zh-hant/news/ma-lai-xi-ya-yao-qiu-mei-guo-ti-gong
    - strong: 馬來西亞要求美國提供進口英偉達先進芯片的企業名單
  - button
  - text: Reuters News
  - link "《獨家新聞》內部記錄顯示，Megaspeed與中國企業涉及Nvidia交易總額達130億美元":
    - /url: /zh-hant/news/du-jia-xin-wen-nei-bu-ji-lu
    - strong: 《獨家新聞》內部記錄顯示，Megaspeed與中國企業涉及Nvidia交易總額達130億美元
  - text: Reuters News
  - link "更新版 1-中國匯市：人民幣收小跌結束三連漲，多空因素交織短期缺乏方向":
    - /url: /zh-hant/news/geng-xin-ban-1-zhong-guo-hui-shi
    - strong: 更新版 1-中國匯市：人民幣收小跌結束三連漲，多空因素交織短期缺乏方向
  - button
  - text: Reuters News
  - link "日本股市：日經指數收漲追隨美股漲勢；Nvidia供應商揖斐電大漲":
    - /url: /zh-hant/news/ri-ben-gu-shi-ri-jing-zhi-shu-shou
    - strong: 日本股市：日經指數收漲追隨美股漲勢；Nvidia供應商揖斐電大漲
  - text: Reuters News
  - link "意大利——12月1日需關注的因素":
    - /url: /zh-hant/news/yi-da-li-12yue1ri
    - strong: 意大利——12月1日需關注的因素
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
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2022-06-20
      - strong: 黃**
      - paragraph: 順滑介面
  - group "3 of 7":
    - link "2024-06-15 孫****** 很簡單":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2024-06-15
      - strong: 孫******
      - paragraph: 很簡單
  - group "4 of 7":
    - link "2023-07-16 何**（A** H*） 容易操作，有教學影片提示":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: 評級和評論
  - strong: "4.7"
- link "評級和評論 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=cb5e0835-68e5-4566-810c-f70e6e833fca&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
- alert: 交易 NVIDIA Corp - NVDA 差價合約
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