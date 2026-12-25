# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | downloadAppStoreBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/id1230088754"
Received string:    "https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: 差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，导致资金快速流失。
      - generic [ref=e8]:
        - text: 数据显示，
        - strong [ref=e9]: 80.96% 的散户投资者在使用该提供商服务进行差价合约交易时出现账户亏损。
        - text: 在进行交易之前，请确保您充分了解差价合约的运作机制，并仔细评估自己是否有能力承担资金亏损的高风险。
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /zh-hans
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "交易" [ref=e20]:
            - button "交易" [ref=e21]:
              - generic [ref=e22]: 交易
          - button "市场" [ref=e23]:
            - button "市场" [ref=e24]:
              - generic [ref=e25]: 市场
          - link "定价" [ref=e28] [cursor=pointer]:
            - /url: /zh-hans/ways-to-trade/fees-and-charges
          - button "关于我们" [ref=e29]:
            - button "关于我们" [ref=e30]:
              - generic [ref=e31]: 关于我们
        - button "zh" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: zh
      - generic [ref=e36]:
        - button "登录" [ref=e37] [cursor=pointer]: 登录
        - button "开立账户" [ref=e38] [cursor=pointer]: 开立账户
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "洞察市场、 明智交易" [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: 全球范围
              - text: 差价合约 (CFD) 交易平台
              - text: 6500+ 交易品种
            - button "开立账户" [ref=e54] [cursor=pointer]: 开立账户
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /zh-hans/trading-platforms/mobile-apps
            - link "iOS" [ref=e59] [cursor=pointer]:
              - /url: /zh-hans/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /zh-hans/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /zh-hans/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /zh-hans/trading-platforms/trading-view
            - link "网页终端" [ref=e63] [cursor=pointer]:
              - /url: /zh-hans/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "本地支持。 全球连通。" [level=2] [ref=e67]:
            - generic [ref=e68]: 本地支持。
            - text: 全球连通。
          - paragraph [ref=e70]: 本平台由巴哈马证券委员会 (SCB) 授权并监管
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "6500+ 交易品种 一个决策环境" [level=2] [ref=e77]:
              - text: 6500+ 交易品种
              - text: 一个决策环境
            - link "探索 CFD 市场" [ref=e78] [cursor=pointer]:
              - /url: /zh-hans/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "大宗商品" [ref=e84] [cursor=pointer]:
                - heading "大宗商品" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "加密货币" [ref=e89] [cursor=pointer]:
                - heading "加密货币" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "外汇" [ref=e94] [cursor=pointer]:
                - heading "外汇" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "股票" [ref=e99] [cursor=pointer]:
                - heading "股票" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "债券" [ref=e104] [cursor=pointer]:
                - heading "债券" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "指数" [ref=e114] [cursor=pointer]:
                - heading "指数" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "利率" [ref=e119] [cursor=pointer]:
                - heading "利率" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "大宗商品" [ref=e124] [cursor=pointer]:
                - heading "大宗商品" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "加密货币" [ref=e129] [cursor=pointer]:
                - heading "加密货币" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "外汇" [ref=e134] [cursor=pointer]:
                - heading "外汇" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "股票" [ref=e139] [cursor=pointer]:
                - heading "股票" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "债券" [ref=e144] [cursor=pointer]:
                - heading "债券" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "指数" [ref=e154] [cursor=pointer]:
                - heading "指数" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "利率" [ref=e159] [cursor=pointer]:
                - heading "利率" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "大宗商品" [ref=e164] [cursor=pointer]:
                - heading "大宗商品" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "加密货币" [ref=e169] [cursor=pointer]:
                - heading "加密货币" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "外汇" [ref=e174] [cursor=pointer]:
                - heading "外汇" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "股票" [ref=e179] [cursor=pointer]:
                - heading "股票" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "债券" [ref=e184] [cursor=pointer]:
                - heading "债券" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "指数" [ref=e194] [cursor=pointer]:
                - heading "指数" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "利率" [ref=e199] [cursor=pointer]:
                - heading "利率" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "不同页面， 同一系统。" [level=2] [ref=e206]:
          - text: 不同页面，
          - generic [ref=e207]: 同一系统。
        - paragraph [ref=e209]: 多平台、全市场、任意设备。为您打造方便智能的交易环境。
        - generic [ref=e211]:
          - button "获取 App" [ref=e212] [cursor=pointer]: 获取 App
          - link "在桌面端交易" [ref=e213] [cursor=pointer]:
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
        - heading "透明的费用结构，让您安心交易" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "我们的收益来自已执行交易中的点差" [level=3] [ref=e223]
              - paragraph [ref=e225]: 清晰透明、一目了然。
            - listitem [ref=e226]:
              - heading "无手续费存款和提款" [level=3] [ref=e227]
              - paragraph [ref=e229]: 安全的支付方式。支持银行转账、银行卡和数字钱包。
          - generic [ref=e231]:
            - paragraph [ref=e232]: 我们的完整费用结构可在我们的
            - paragraph [ref=e233]:
              - link "收费及费用页面查阅。" [ref=e234] [cursor=pointer]:
                - /url: /zh-hans/ways-to-trade/fees-and-charges
    - generic [ref=e235]:
      - generic [ref=e237]:
        - img "risk graph 1" [ref=e239]
        - img "risk graph 2" [ref=e241]
      - generic [ref=e242]:
        - generic [ref=e244]:
          - heading "大多数交易者都会亏损" [level=2] [ref=e246]
          - heading "市场环境会影响投资结果" [level=2] [ref=e248]
          - heading "但真正拉开差距的，是每一次决策" [level=2] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e253]:
            - heading "蓄势待发。" [level=2] [ref=e254]
            - heading "处变不惊。" [level=2] [ref=e255]
          - generic [ref=e256]:
            - generic [ref=e257]:
              - heading "交易前设置止损" [level=3] [ref=e258]
              - img "trading" [ref=e260]
            - generic [ref=e261]:
              - heading "选择杠杆" [level=3] [ref=e262]
              - img "cfd" [ref=e264]
              - img "leverage" [ref=e266]
            - generic [ref=e267]:
              - heading "确认订单" [level=3] [ref=e268]
              - img "bottomSheet" [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - heading "数据会说话。 信任，同样经得起验证。" [level=2] [ref=e274]:
          - text: 数据会说话。
          - text: 信任，同样经得起验证。
        - generic [ref=e275]:
          - img "Award" [ref=e278]
          - generic [ref=e279]:
            - img "Secondary phone" [ref=e282]
            - img "Main phone" [ref=e285]
      - list [ref=e291]:
        - listitem [ref=e292]:
          - link "4.7 App Store 1000+ 条评价" [ref=e293] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e294]:
              - generic [ref=e295]:
                - generic [ref=e296]: "4.7"
                - generic [ref=e297]: App Store
              - generic [ref=e298]: 1000+ 条评价
        - listitem [ref=e299]:
          - link "4.6 Google Play 79000+ 条评价" [ref=e300] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e301]:
              - generic [ref=e302]:
                - generic [ref=e303]: "4.6"
                - generic [ref=e304]: Google Play
              - generic [ref=e305]: 79000+ 条评价
        - listitem [ref=e306]:
          - link "4.5 TradingView 29000+ 条评价" [ref=e307] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e310]: "4.5"
                - generic [ref=e311]: TradingView
              - generic [ref=e312]: 29000+ 条评价
        - listitem [ref=e313]:
          - link "4.6 Trustpilot 15000+ 条评价" [ref=e314] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e315]:
              - generic [ref=e316]:
                - generic [ref=e317]: "4.6"
                - generic [ref=e318]: Trustpilot
              - generic [ref=e319]: 15000+ 条评价
        - listitem [ref=e320]:
          - link "4.7 App Store 1000+ 条评价" [ref=e321] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: "4.7"
                - generic [ref=e325]: App Store
              - generic [ref=e326]: 1000+ 条评价
        - listitem [ref=e327]:
          - link "4.6 Google Play 79000+ 条评价" [ref=e328] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]: "4.6"
                - generic [ref=e332]: Google Play
              - generic [ref=e333]: 79000+ 条评价
        - listitem [ref=e334]:
          - link "4.5 TradingView 29000+ 条评价" [ref=e335] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e336]:
              - generic [ref=e337]:
                - generic [ref=e338]: "4.5"
                - generic [ref=e339]: TradingView
              - generic [ref=e340]: 29000+ 条评价
        - listitem [ref=e341]:
          - link "4.6 Trustpilot 15000+ 条评价" [ref=e342] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: "4.6"
                - generic [ref=e346]: Trustpilot
              - generic [ref=e347]: 15000+ 条评价
        - listitem [ref=e348]:
          - link "4.7 App Store 1000+ 条评价" [ref=e349] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]: "4.7"
                - generic [ref=e353]: App Store
              - generic [ref=e354]: 1000+ 条评价
        - listitem [ref=e355]:
          - link "4.6 Google Play 79000+ 条评价" [ref=e356] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "4.6"
                - generic [ref=e360]: Google Play
              - generic [ref=e361]: 79000+ 条评价
        - listitem [ref=e362]:
          - link "4.5 TradingView 29000+ 条评价" [ref=e363] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e364]:
              - generic [ref=e365]:
                - generic [ref=e366]: "4.5"
                - generic [ref=e367]: TradingView
              - generic [ref=e368]: 29000+ 条评价
        - listitem [ref=e369]:
          - link "4.6 Trustpilot 15000+ 条评价" [ref=e370] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e371]:
              - generic [ref=e372]:
                - generic [ref=e373]: "4.6"
                - generic [ref=e374]: Trustpilot
              - generic [ref=e375]: 15000+ 条评价
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - link "Capital.com" [ref=e379] [cursor=pointer]:
        - /url: /zh-hans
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
        - link "App Store" [active] [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e395]:
      - generic [ref=e396]:
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]: "国家/地区:"
            - button "Serbia" [ref=e400] [cursor=pointer]:
              - generic [ref=e402]: Serbia
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "语言:"
            - button "Simplified Chinese" [ref=e406] [cursor=pointer]:
              - generic [ref=e407]: Simplified Chinese
        - generic [ref=e408]:
          - generic [ref=e409]: 您还可以联系：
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
                - link "交易差价合约 (CFD)" [ref=e427] [cursor=pointer]:
                  - /url: /zh-hans/ways-to-trade/cfd-trading
                - link "获取模拟账户" [ref=e429] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/demo-account
                - link "开设专业账户" [ref=e431] [cursor=pointer]:
                  - /url: /zh-hans/professional
                - link "24/5 指数差价合约交易" [ref=e433] [cursor=pointer]:
                  - /url: /zh-hans/ways-to-trade/24h-trading
            - generic [ref=e434]:
              - generic [ref=e435]: 平台
              - generic [ref=e436]:
                - link "网页版平台" [ref=e438] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/web-platform
                - link "手机 App" [ref=e440] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/mobile-apps
                - link "TradingView" [ref=e442] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/trading-view
                - link "MT4" [ref=e444] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/mt4
            - generic [ref=e445]:
              - generic [ref=e446]: 学习
              - generic [ref=e447]:
                - link "交易策略" [ref=e449] [cursor=pointer]:
                  - /url: /zh-hans/learn/trading-strategies
                - link "技术分析" [ref=e451] [cursor=pointer]:
                  - /url: /zh-hans/learn/technical-analysis
                - link "交易心理" [ref=e453] [cursor=pointer]:
                  - /url: /zh-hans/learn/trading-psychology
                - link "学习" [ref=e455] [cursor=pointer]:
                  - /url: /zh-hans/learn
                - link "市场指南" [ref=e457] [cursor=pointer]:
                  - /url: /zh-hans/learn/market-guides
                - link "IPO 交易" [ref=e459] [cursor=pointer]:
                  - /url: /zh-hans/learn/ipo
        - generic [ref=e460]:
          - strong [ref=e462]: 市场
          - generic [ref=e463]:
            - generic [ref=e464]:
              - generic [ref=e465]: 我们的市场
              - generic [ref=e466]:
                - link "市场" [ref=e468] [cursor=pointer]:
                  - /url: /zh-hans/markets
                - link "股票" [ref=e470] [cursor=pointer]:
                  - /url: /zh-hans/markets/shares
                - link "外汇" [ref=e472] [cursor=pointer]:
                  - /url: /zh-hans/markets/forex
                - link "指数" [ref=e474] [cursor=pointer]:
                  - /url: /zh-hans/markets/indices
                - link "大宗商品" [ref=e476] [cursor=pointer]:
                  - /url: /zh-hans/markets/commodities
                - link "加密货币" [ref=e478] [cursor=pointer]:
                  - /url: /zh-hans/markets/cryptocurrencies
                - link "债券" [ref=e480] [cursor=pointer]:
                  - /url: /zh-hans/markets/bonds
                - link "利率" [ref=e482] [cursor=pointer]:
                  - /url: /zh-hans/markets/interest-rates
            - generic [ref=e483]:
              - generic [ref=e484]: 市场信息
              - link "市场分析" [ref=e487] [cursor=pointer]:
                - /url: /zh-hans/analysis
        - link "定价" [ref=e490] [cursor=pointer]:
          - /url: /zh-hans/ways-to-trade/fees-and-charges
          - strong [ref=e491]: 定价
        - generic [ref=e492]:
          - strong [ref=e494]: 关于我们
          - generic [ref=e495]:
            - generic [ref=e496]:
              - generic [ref=e497]: 关于我们
              - generic [ref=e498]:
                - link "公司简介" [ref=e500] [cursor=pointer]:
                  - /url: /zh-hans/about-us
                - link "我们的办公室" [ref=e502] [cursor=pointer]:
                  - /url: /zh-hans/about-us/our-offices
                - link "Capital.com 安全吗？" [ref=e504] [cursor=pointer]:
                  - /url: /zh-hans/security-measures
                - link "我们的商业模式" [ref=e506] [cursor=pointer]:
                  - /url: /zh-hans/about-us/how-capital-makes-money
            - generic [ref=e507]:
              - generic [ref=e508]: 加入我们
              - generic [ref=e509]:
                - link "合作伙伴计划" [ref=e511] [cursor=pointer]:
                  - /url: /zh-hans/partnerships
                - link "推荐好友" [ref=e513] [cursor=pointer]:
                  - /url: /zh-hans/refer-a-friend
            - generic [ref=e514]:
              - generic [ref=e515]: 帮助
              - generic [ref=e516]:
                - link "帮助中心" [ref=e518] [cursor=pointer]:
                  - /url: /zh-hans/help
                - link "客户脆弱性" [ref=e520] [cursor=pointer]:
                  - /url: /zh-hans/help/client-vulnerability
                - link "联系我们" [ref=e522] [cursor=pointer]:
                  - /url: /zh-hans/contact-us
            - generic [ref=e523]:
              - generic [ref=e524]: 法律信息
              - generic [ref=e525]:
                - link "条款与政策" [ref=e527] [cursor=pointer]:
                  - /url: /zh-hans/terms-and-policies
                - link "投诉" [ref=e529] [cursor=pointer]:
                  - /url: /zh-hans/help/complaints
    - generic [ref=e531]:
      - paragraph [ref=e532]:
        - text: 差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，导致资金快速流失。
        - generic [ref=e533]:
          - text: 数据显示，
          - strong [ref=e534]: 80.96% 的散户投资者在使用该提供商服务进行差价合约交易时出现账户亏损。
          - text: 在进行交易之前，请确保您充分了解差价合约的运作机制，并仔细评估自己是否有能力承担资金亏损的高风险。
      - paragraph [ref=e535]
      - paragraph [ref=e536]: Capital Com Online Investments Ltd 是一家有限责任公司，公司注册号为 209236B。Capital Com Online Investments Ltd 在巴哈马国注册，由巴哈马证券委员会授权，许可证号为 SIA-F245。公司注册办事处地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
    - generic [ref=e537]:
      - paragraph [ref=e538]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e539]:
        - link "网站地图" [ref=e540] [cursor=pointer]:
          - /url: /zh-hans/sitemap
        - link "Cookie 设置" [ref=e541] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /zh-hans
        - link "条款和政策" [ref=e542] [cursor=pointer]:
          - /url: /zh-hans/terms-and-policies
        - link "投诉程序 (SCB)" [ref=e543] [cursor=pointer]:
          - /url: /zh-hans/help/complaints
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