# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | exploreAppGalleryBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/com.capital.trading.huawei-huawei"
Received string:    "https://capitalcom.onelink.me/dooT/?cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "洞察市場、 明智交易" [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: 全球範圍
              - text: 差價合約 (CFD) 交易平台
              - text: 6500+ 交易品種
            - button "開立帳戶" [ref=e54] [cursor=pointer]: 開立帳戶
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /zh-hant/trading-platforms/mobile-apps
            - link "IOS" [ref=e59] [cursor=pointer]:
              - /url: /zh-hant/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /zh-hant/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /zh-hant/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /zh-hant/trading-platforms/trading-view
            - link "網頁終端" [ref=e63] [cursor=pointer]:
              - /url: /zh-hant/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "本地支援。 全球連通。" [level=2] [ref=e67]:
            - generic [ref=e68]: 本地支援。
            - text: 全球連通。
          - paragraph [ref=e70]: 本平台由巴哈馬證券委員會 (SCB) 授權並監管
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "6500+ 交易品種 一個決策環境" [level=2] [ref=e77]:
              - text: 6500+ 交易品種
              - text: 一個決策環境
            - link "探索 CFD 市場" [ref=e78] [cursor=pointer]:
              - /url: /zh-hant/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "大宗商品" [ref=e84] [cursor=pointer]:
                - heading "大宗商品" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "加密貨幣" [ref=e89] [cursor=pointer]:
                - heading "加密貨幣" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "外匯" [ref=e94] [cursor=pointer]:
                - heading "外匯" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "股票" [ref=e99] [cursor=pointer]:
                - heading "股票" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "債券" [ref=e104] [cursor=pointer]:
                - heading "債券" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "指數" [ref=e114] [cursor=pointer]:
                - heading "指數" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "利率" [ref=e119] [cursor=pointer]:
                - heading "利率" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "大宗商品" [ref=e124] [cursor=pointer]:
                - heading "大宗商品" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "加密貨幣" [ref=e129] [cursor=pointer]:
                - heading "加密貨幣" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "外匯" [ref=e134] [cursor=pointer]:
                - heading "外匯" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "股票" [ref=e139] [cursor=pointer]:
                - heading "股票" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "債券" [ref=e144] [cursor=pointer]:
                - heading "債券" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "指數" [ref=e154] [cursor=pointer]:
                - heading "指數" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "利率" [ref=e159] [cursor=pointer]:
                - heading "利率" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "大宗商品" [ref=e164] [cursor=pointer]:
                - heading "大宗商品" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "加密貨幣" [ref=e169] [cursor=pointer]:
                - heading "加密貨幣" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "外匯" [ref=e174] [cursor=pointer]:
                - heading "外匯" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "股票" [ref=e179] [cursor=pointer]:
                - heading "股票" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "債券" [ref=e184] [cursor=pointer]:
                - heading "債券" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "指數" [ref=e194] [cursor=pointer]:
                - heading "指數" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "利率" [ref=e199] [cursor=pointer]:
                - heading "利率" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "不同頁面， 同一系統。" [level=2] [ref=e206]:
          - text: 不同頁面，
          - generic [ref=e207]: 同一系統。
        - paragraph [ref=e209]: 多個平台，所有市場，任何裝置。爲您打造方便智能的交易環境。
        - generic [ref=e211]:
          - button "取得 APP" [ref=e212] [cursor=pointer]: 取得 APP
          - link "在桌面版交易" [ref=e213] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e214]:
      - img "PricingScreen background" [ref=e216]
      - generic [ref=e218]:
        - heading "透明的費用結構，讓您安心交易" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "我們的收益來自已執行交易中的點差" [level=3] [ref=e223]
              - paragraph [ref=e225]: 清晰透明，一目瞭然。
            - listitem [ref=e226]:
              - heading "入金及出金均不收取費用" [level=3] [ref=e227]
              - paragraph [ref=e229]: 安全的付款方式。支援銀行轉賬、銀行卡及數碼錢包。
          - generic [ref=e231]:
            - paragraph [ref=e232]: 我們的完整費用結構可在我們的
            - paragraph [ref=e233]:
              - link "收費及費用頁面查閱。" [ref=e234] [cursor=pointer]:
                - /url: /zh-hant/ways-to-trade/fees-and-charges
    - generic [ref=e235]:
      - generic [ref=e237]:
        - img "risk graph 1" [ref=e239]
        - img "risk graph 2" [ref=e241]
      - generic [ref=e242]:
        - generic [ref=e244]:
          - heading "大多數交易者都會虧損" [level=2] [ref=e246]
          - heading "市場環境會影響投資結果" [level=2] [ref=e248]
          - heading "但真正拉開差距的，是每一次決策" [level=2] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e253]:
            - heading "蓄勢待發。" [level=2] [ref=e254]
            - heading "處變不驚。" [level=2] [ref=e255]
          - generic [ref=e256]:
            - generic [ref=e257]:
              - heading "交易前設定止損" [level=3] [ref=e258]
              - img "trading" [ref=e260]
            - generic [ref=e261]:
              - heading "選擇槓桿倍數" [level=3] [ref=e262]
              - img "cfd" [ref=e264]
              - img "leverage" [ref=e266]
            - generic [ref=e267]:
              - heading "確認訂單" [level=3] [ref=e268]
              - img "bottomSheet" [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - heading "數據會説話。 信任，同樣經得起驗證。" [level=2] [ref=e274]:
          - text: 數據會説話。
          - text: 信任，同樣經得起驗證。
        - generic [ref=e275]:
          - img "Award" [ref=e278]
          - generic [ref=e279]:
            - img "Secondary phone" [ref=e282]
            - img "Main phone" [ref=e285]
      - list [ref=e291]:
        - listitem [ref=e292]:
          - link "4.7 App Store 1000+ 則評論" [ref=e293] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e294]:
              - generic [ref=e295]:
                - generic [ref=e296]: "4.7"
                - generic [ref=e297]: App Store
              - generic [ref=e298]: 1000+ 則評論
        - listitem [ref=e299]:
          - link "4.6 Google Play 79000+ 則評論" [ref=e300] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e301]:
              - generic [ref=e302]:
                - generic [ref=e303]: "4.6"
                - generic [ref=e304]: Google Play
              - generic [ref=e305]: 79000+ 則評論
        - listitem [ref=e306]:
          - link "4.5 TradingView 29000+ 則評論" [ref=e307] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e310]: "4.5"
                - generic [ref=e311]: TradingView
              - generic [ref=e312]: 29000+ 則評論
        - listitem [ref=e313]:
          - link "4.6 Trustpilot 15000+ 則評論" [ref=e314] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e315]:
              - generic [ref=e316]:
                - generic [ref=e317]: "4.6"
                - generic [ref=e318]: Trustpilot
              - generic [ref=e319]: 15000+ 則評論
        - listitem [ref=e320]:
          - link "4.7 App Store 1000+ 則評論" [ref=e321] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: "4.7"
                - generic [ref=e325]: App Store
              - generic [ref=e326]: 1000+ 則評論
        - listitem [ref=e327]:
          - link "4.6 Google Play 79000+ 則評論" [ref=e328] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]: "4.6"
                - generic [ref=e332]: Google Play
              - generic [ref=e333]: 79000+ 則評論
        - listitem [ref=e334]:
          - link "4.5 TradingView 29000+ 則評論" [ref=e335] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e336]:
              - generic [ref=e337]:
                - generic [ref=e338]: "4.5"
                - generic [ref=e339]: TradingView
              - generic [ref=e340]: 29000+ 則評論
        - listitem [ref=e341]:
          - link "4.6 Trustpilot 15000+ 則評論" [ref=e342] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: "4.6"
                - generic [ref=e346]: Trustpilot
              - generic [ref=e347]: 15000+ 則評論
        - listitem [ref=e348]:
          - link "4.7 App Store 1000+ 則評論" [ref=e349] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]: "4.7"
                - generic [ref=e353]: App Store
              - generic [ref=e354]: 1000+ 則評論
        - listitem [ref=e355]:
          - link "4.6 Google Play 79000+ 則評論" [ref=e356] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "4.6"
                - generic [ref=e360]: Google Play
              - generic [ref=e361]: 79000+ 則評論
        - listitem [ref=e362]:
          - link "4.5 TradingView 29000+ 則評論" [ref=e363] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e364]:
              - generic [ref=e365]:
                - generic [ref=e366]: "4.5"
                - generic [ref=e367]: TradingView
              - generic [ref=e368]: 29000+ 則評論
        - listitem [ref=e369]:
          - link "4.6 Trustpilot 15000+ 則評論" [ref=e370] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e371]:
              - generic [ref=e372]:
                - generic [ref=e373]: "4.6"
                - generic [ref=e374]: Trustpilot
              - generic [ref=e375]: 15000+ 則評論
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - link "Capital.com" [ref=e379] [cursor=pointer]:
        - /url: /zh-hant
        - img [ref=e380]
      - generic [ref=e384]:
        - link [ref=e385] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e389] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e390] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e391]:
        - link "App Store" [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [active] [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=7f6e236d-2fed-44b6-b96f-c0a8d04c5534&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e395]:
      - generic [ref=e396]:
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]: "國家 / 地區:"
            - button "Hong Kong" [ref=e400] [cursor=pointer]:
              - generic [ref=e402]: Hong Kong
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "語言:"
            - button "Traditional Chinese" [ref=e406] [cursor=pointer]:
              - generic [ref=e407]: Traditional Chinese
        - generic [ref=e408]:
          - generic [ref=e409]: 您還可以聯絡：
          - link "+442080899989" [ref=e412] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e413]: "+442080899989"
            - strong
          - generic [ref=e414]: •
          - link "support@capital.com" [ref=e416] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e417]: support@capital.com
      - generic [ref=e418]:
        - generic [ref=e419]:
          - strong [ref=e421]: 交易
          - generic [ref=e422]:
            - generic [ref=e423]:
              - generic [ref=e424]: 交易
              - generic [ref=e425]:
                - link "交易差價合約 (CFD)" [ref=e427] [cursor=pointer]:
                  - /url: /zh-hant/ways-to-trade/cfd-trading
                - link "獲取模擬帳戶" [ref=e429] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/demo-account
                - link "開設專業帳戶" [ref=e431] [cursor=pointer]:
                  - /url: /zh-hant/professional
                - link "24/5 指數差價合交易" [ref=e433] [cursor=pointer]:
                  - /url: /zh-hant/ways-to-trade/24h-trading
            - generic [ref=e434]:
              - generic [ref=e435]: 平台
              - generic [ref=e436]:
                - link "網頁版平台" [ref=e438] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/web-platform
                - link "流動版 App" [ref=e440] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mobile-apps
                - link "MT4" [ref=e442] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mt4
            - generic [ref=e443]:
              - generic [ref=e444]: 整合
              - generic [ref=e445]:
                - link "TradingView" [ref=e447] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/trading-view
                - link "MT5" [ref=e449] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/mt5
                - link "AI 整合" [ref=e451] [cursor=pointer]:
                  - /url: /zh-hant/trading-platforms/ai-integration
            - generic [ref=e452]:
              - generic [ref=e453]: 學習
              - generic [ref=e454]:
                - link "交易策略" [ref=e456] [cursor=pointer]:
                  - /url: /zh-hant/learn/trading-strategies
                - link "技術分析" [ref=e458] [cursor=pointer]:
                  - /url: /zh-hant/learn/technical-analysis
                - link "交易心理" [ref=e460] [cursor=pointer]:
                  - /url: /zh-hant/learn/trading-psychology
                - link "學習" [ref=e462] [cursor=pointer]:
                  - /url: /zh-hant/learn
                - link "市場指南" [ref=e464] [cursor=pointer]:
                  - /url: /zh-hant/learn/market-guides
                - link "IPO 交易" [ref=e466] [cursor=pointer]:
                  - /url: /zh-hant/learn/ipo
        - generic [ref=e467]:
          - strong [ref=e469]: 市場
          - generic [ref=e470]:
            - generic [ref=e471]:
              - generic [ref=e472]: 我們的市場
              - generic [ref=e473]:
                - link "市場" [ref=e475] [cursor=pointer]:
                  - /url: /zh-hant/markets
                - link "股票" [ref=e477] [cursor=pointer]:
                  - /url: /zh-hant/markets/shares
                - link "外匯" [ref=e479] [cursor=pointer]:
                  - /url: /zh-hant/markets/forex
                - link "指數" [ref=e481] [cursor=pointer]:
                  - /url: /zh-hant/markets/indices
                - link "大宗商品" [ref=e483] [cursor=pointer]:
                  - /url: /zh-hant/markets/commodities
                - link "加密貨幣" [ref=e485] [cursor=pointer]:
                  - /url: /zh-hant/markets/cryptocurrencies
                - link "債券" [ref=e487] [cursor=pointer]:
                  - /url: /zh-hant/markets/bonds
                - link "利率" [ref=e489] [cursor=pointer]:
                  - /url: /zh-hant/markets/interest-rates
            - generic [ref=e490]:
              - generic [ref=e491]: 市場資訊
              - link "市場分析" [ref=e494] [cursor=pointer]:
                - /url: /zh-hant/analysis
        - link "定價" [ref=e497] [cursor=pointer]:
          - /url: /zh-hant/ways-to-trade/fees-and-charges
          - strong [ref=e498]: 定價
        - generic [ref=e499]:
          - strong [ref=e501]: 關於我們
          - generic [ref=e502]:
            - generic [ref=e503]:
              - generic [ref=e504]: 關於我們
              - generic [ref=e505]:
                - link "公司簡介" [ref=e507] [cursor=pointer]:
                  - /url: /zh-hant/about-us
                - link "我們的辦公室" [ref=e509] [cursor=pointer]:
                  - /url: /zh-hant/about-us/our-offices
                - link "Capital.com 安全嗎？" [ref=e511] [cursor=pointer]:
                  - /url: /zh-hant/security-measures
                - link "我們的商業模式" [ref=e513] [cursor=pointer]:
                  - /url: /zh-hant/about-us/how-capital-makes-money
            - generic [ref=e514]:
              - generic [ref=e515]: 加入我們
              - generic [ref=e516]:
                - link "合作夥伴計劃" [ref=e518] [cursor=pointer]:
                  - /url: /zh-hant/partnerships
                - link "推薦好友" [ref=e520] [cursor=pointer]:
                  - /url: /zh-hant/refer-a-friend
            - generic [ref=e521]:
              - generic [ref=e522]: 幫助
              - generic [ref=e523]:
                - link "說明中心" [ref=e525] [cursor=pointer]:
                  - /url: /zh-hant/help
                - link "客戶脆弱性" [ref=e527] [cursor=pointer]:
                  - /url: /zh-hant/help/client-vulnerability
                - link "聯絡我們" [ref=e529] [cursor=pointer]:
                  - /url: /zh-hant/contact-us
            - generic [ref=e530]:
              - generic [ref=e531]: 法律資訊
              - generic [ref=e532]:
                - link "條款與政策" [ref=e534] [cursor=pointer]:
                  - /url: /zh-hant/terms-and-policies
                - link "投訴" [ref=e536] [cursor=pointer]:
                  - /url: /zh-hant/help/complaints
    - generic [ref=e538]:
      - paragraph [ref=e539]:
        - text: 差價合約 (CFD) 是一種複雜的金融工具，利用槓桿交易雖然可能放大收益，但同樣也會加劇虧損風險，導致資金快速流失。
        - generic [ref=e540]:
          - text: 數據顯示，
          - strong [ref=e541]: 80.96% 的散戶投資者在使用該提供商服務進行差價合約交易時出現帳戶虧損。
          - text: 在進行交易之前，請確保您充分了解差價合約的運作機制，並仔細評估自己是否有能力承擔資金虧損的高風險。
      - paragraph
      - paragraph [ref=e542]: Capital Com Online Investments Ltd 是一家有限責任公司，公司註冊號碼為 209236B。 Capital Com Online Investments Ltd 在巴哈馬國註冊，由巴哈馬證券委員會授權，許可證號為 SIA-F245。公司註冊辦公室地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
    - generic [ref=e543]:
      - paragraph [ref=e544]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e545]:
        - link "網站地圖" [ref=e546] [cursor=pointer]:
          - /url: /zh-hant/sitemap
        - link "Cookie 設定" [ref=e547] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /zh-hant
        - link "條款及條件" [ref=e548] [cursor=pointer]:
          - /url: /zh-hant/terms-and-policies
        - link "投訴程序 (SCB)" [ref=e549] [cursor=pointer]:
          - /url: /zh-hant/help/complaints
  - button [ref=e550] [cursor=pointer]
  - alert [ref=e552]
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