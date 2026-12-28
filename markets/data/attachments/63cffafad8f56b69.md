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
  - text: 差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，导致资金快速流失。数据显示，
  - strong: 80.96% 的散户投资者在使用该提供商服务进行差价合约交易时出现账户亏损。
  - text: 在进行交易之前，请确保您充分了解差价合约的运作机制，并仔细评估自己是否有能力承担资金亏损的高风险。
  - link "Capital.com":
    - /url: /zh-hans
    - img
  - navigation:
    - button "交易":
      - button "交易"
    - button "市场":
      - button "市场"
    - link "定价":
      - /url: /zh-hans/ways-to-trade/fees-and-charges
    - button "关于我们":
      - button "关于我们"
  - button "zh"
  - button "登录"
  - button "开立账户"
- paragraph:
  - link "首页":
    - /url: /zh-hans
  - text: •
  - link "市场":
    - /url: /zh-hans/markets
  - text: •
  - link "外汇":
    - /url: /zh-hans/markets/forex
  - text: •Euro / US Dollar
- heading "交易 Euro / US Dollar 差价合约" [level=1]
- button "添加到收藏夹"
- strong: "1.06776"
- text: "-0.23%"
- link:
  - /url: ""
- button "1 分钟"
- button "5 分钟"
- button "15 分钟"
- button "30 分钟"
- button "1 小时"
- button "4 小时"
- button "1 天"
- button "1 周"
- img "EUR/USD"
- button "查看详细图表"
- link "卖出 1.06776":
  - /url: /instrument?id=93810675766468
- link "买入 1.06783":
  - /url: /instrument?id=93810675766468
- text: "0.00007 低点: 1.06703 高点: 1.07165"
- table
- text: 卖方： 32.69% 买方： 67.31%
- button "市场交易时间 (UTC)":
  - paragraph: 市场交易时间 (UTC)
  - strong: 立即开立
- strong: 過往表現並非未來業績的可靠指標. 所示股价仅供参考，可能与实时市价存在差异。
- button "内容概览"
- button "历史数据"
- strong: 交易条件
- table:
  - rowgroup:
    - 'row "类型 该金融市场可进行差价合约交易。 了解更多: 差价合约 差价合约"':
      - 'cell "类型 该金融市场可进行差价合约交易。 了解更多: 差价合约 差价合约"':
        - text: "类型 该金融市场可进行差价合约交易。 了解更多:"
        - link "差价合约":
          - /url: /zh-hans/ways-to-trade/cfd-trading
        - text: 差价合约
    - row "点差 0.00007":
      - cell "点差"
      - cell "0.00007"
    - row "长仓隔夜仓息调整 长仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00783 % (-$7.83) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台 -0.00783%":
      - cell "长仓隔夜仓息调整 长仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00783 % (-$7.83) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台":
        - text: 长仓隔夜仓息调整
        - strong: 长仓隔夜仓息调整
        - table
        - separator
        - table:
          - rowgroup:
            - row "保证金。您的投资 $1,000.00":
              - cell "保证金。您的投资"
              - cell "$1,000.00"
            - row "隔夜仓息 来自头寸全值的费用 -0.00783 % (-$7.83)":
              - cell "隔夜仓息 来自头寸全值的费用"
              - cell "-0.00783 % (-$7.83)"
        - paragraph:
          - strong: 使用杠杆的交易规模（大约值）$100,000.00
        - paragraph:
          - strong: 来自杠杆的资金 - 美元（大约值）$99,000.00
        - separator
        - link "前往平台":
          - /url: ""
      - cell "-0.00783%"
    - row "短仓隔夜仓息调整 短仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00039 % (-$0.39) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台 -0.00039%":
      - cell "短仓隔夜仓息调整 短仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00039 % (-$0.39) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台":
        - text: 短仓隔夜仓息调整
        - strong: 短仓隔夜仓息调整
        - table
        - separator
        - table:
          - rowgroup:
            - row "保证金。您的投资 $1,000.00":
              - cell "保证金。您的投资"
              - cell "$1,000.00"
            - row "隔夜仓息 来自头寸全值的费用 -0.00039 % (-$0.39)":
              - cell "隔夜仓息 来自头寸全值的费用"
              - cell "-0.00039 % (-$0.39)"
        - paragraph:
          - strong: 使用杠杆的交易规模（大约值）$100,000.00
        - paragraph:
          - strong: 来自杠杆的资金 - 美元（大约值）$99,000.00
        - separator
        - link "前往平台":
          - /url: ""
      - cell "-0.00039%"
    - row "隔夜调整仓息时间 22:00 (UTC)":
      - cell "隔夜调整仓息时间"
      - cell "22:00 (UTC)"
    - row "货币 USD":
      - cell "货币"
      - cell "USD"
    - row "最低成交量 100":
      - cell "最低成交量"
      - cell "100"
    - row "保证金 1.00%":
      - cell "保证金"
      - cell "1.00%"
    - row "证券交易所":
      - cell "证券交易所"
      - cell
    - row "交易佣金1 0%":
      - cell "交易佣金1":
        - text: 交易佣金
        - superscript: "1"
      - cell "0%"
    - row "保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的“服务费用”页面。 0.01%":
      - cell "保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的“服务费用”页面。":
        - text: 保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的
        - link "“服务费用”":
          - /url: /zh-hans/ways-to-trade/fees-and-charges
        - text: 页面。
      - cell "0.01%"
- paragraph:
  - superscript: "1"
  - text: 我们执行交易收取的费用是点差，即买入价和卖出价之间的差额。有关更多信息，请参阅我们网站上的
  - link "收费":
    - /url: https://capital.com/zh-hans/ways-to-trade/fees-and-charges
  - text: 页面
- main:
  - heading "交易 Euro / US Dollar" [level=2]
  - heading "最新货币文章" [level=2]
  - link "美元指数（DXY）预测":
    - /url: /zh-hans/analysis/usd-forecast
    - img "美元指数（DXY）预测"
  - link "美元指数（DXY）预测：美联储政策、通胀与非农就业数据":
    - /url: /zh-hans/analysis/usd-forecast
  - text: 美元指数（DXY）衡量美元兑一篮子主要货币的表现。2026年9月，美联储自2023年以来首次加息后，美元指数走高，同期油价下跌。过往表现并非未来结果的可靠指标。 10:33, 2 十月 2026
  - link "日元走势预测：第三方价格目标":
    - /url: /zh-hans/analysis/usd-to-jpy-forecast
    - img "日元走势预测：第三方价格目标"
  - link "美元兑日元预测：冰见野良三与沃什释放政策信号":
    - /url: /zh-hans/analysis/usd-to-jpy-forecast
  - text: 美元兑日元现报 159.34 日元。日本央行副总裁冰见野良三在埼玉发表演说，市场并静待美联储主席凯文·沃什于 8 月 28 日在杰克逊霍尔发表谈话。本文整理第三方美元兑日元目标价及技术分析。过往表现并非未来业绩的可靠指标。 07:01, 2 九月 2026
  - link:
    - /url: /zh-hans/analysis/usd-jpy-nears-160-as-markets-await-japan-s-inflation-data
  - link "美元兑日元逼近 160，市场静待日本通胀数据":
    - /url: /zh-hans/analysis/usd-jpy-nears-160-as-markets-await-japan-s-inflation-data
  - text: 美元兑日元徘徊于 160 附近，交易者聚焦日本最新通胀数据 07:27, 1 九月 2026
  - strong
  - text: Reuters News
  - link "《全球汇市》市场情绪脆弱推动美元走强，警惕日圆干预风险":
    - /url: /zh-hans/news/quan-qiu-hui-shi-shi-chang-qing-xu
    - strong: 《全球汇市》市场情绪脆弱推动美元走强，警惕日圆干预风险
  - text: Reuters News
  - link "《路透晚报》--12月28日新闻摘要（国际版）":
    - /url: /zh-hans/news/lu-tou-wan-bao-12
    - strong: 《路透晚报》--12月28日新闻摘要（国际版）
  - text: Reuters News
  - link "《全球汇市》对风险敏感的英镑和澳新货币走低；日圆面临干预风险":
    - /url: /zh-hans/news/quan-qiu-hui-shi-dui-feng-xian-min
    - strong: 《全球汇市》对风险敏感的英镑和澳新货币走低；日圆面临干预风险
  - text: Reuters News
  - link "《全球汇市》欧元料创2015年以来最差年度表现，日圆逼近干预警戒线":
    - /url: /zh-hans/news/quan-qiu-hui-shi-ou-yuan-liao-chuang
    - strong: 《全球汇市》欧元料创2015年以来最差年度表现，日圆逼近干预警戒线
  - text: Reuters News
  - link "《全球市场》全球股市开局低迷，美国对华芯片限制法案引发担忧":
    - /url: /zh-hans/news/quan-qiu-shi-chang-quan-qiu-gu-shi
    - strong: 《全球市场》全球股市开局低迷，美国对华芯片限制法案引发担忧
  - text: Reuters News 08:44 (UTC), 25 undefined 2026
  - link "《路透晚报》--12月25日新闻摘要（国际版）":
    - /url: /zh-hans/news/lu-tou-wan-bao-12
    - strong: 《路透晚报》--12月25日新闻摘要（国际版）
  - text: Reuters News 00:44 (UTC), 25 undefined 2026
  - link "《汇市简讯》欧元/美元料波动有限，美元买盘或延续至年底":
    - /url: /zh-hans/news/hui-shi-jian-xun-ou-yuan/mei
    - strong: 《汇市简讯》欧元/美元料波动有限，美元买盘或延续至年底
  - text: Reuters News 19:40 (UTC), 24 undefined 2026
  - link "全球市场-特朗普将签署芯片限制法案，华尔街收高美元回落":
    - /url: /zh-hans/news/quan-qiu-shi-chang-te-lang-pu-jiang-qian
    - strong: 全球市场-特朗普将签署芯片限制法案，华尔街收高美元回落
  - text: Reuters News 19:03 (UTC), 24 undefined 2026
  - link "《全球汇市》美元有望创2022年以来最佳年度表现，延长贸易休战后人民币走强":
    - /url: /zh-hans/news/quan-qiu-hui-shi-mei-yuan-you-wang
    - strong: 《全球汇市》美元有望创2022年以来最佳年度表现，延长贸易休战后人民币走强
  - text: Reuters News 08:46 (UTC), 24 undefined 2026
  - link "《汇市短评》美国抛售欧元买入日圆干预汇市，对欧元影响更为持久":
    - /url: /zh-hans/news/hui-shi-duan-ping-mei-guo-pao-shou
    - strong: 《汇市短评》美国抛售欧元买入日圆干预汇市，对欧元影响更为持久
- complementary
- heading "用户反馈与评分" [level=2]
- text: 阅读我们的客户反馈，无论他们的经验水平如何。
- region:
  - group "1 of 8":
    - link "2025-06-30 b************** 好，杠杆自由":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-30
      - strong: b**************
      - paragraph: 好，杠杆自由
  - group "2 of 8":
    - link "2025-02-15 j** 不错！页面简洁实用，用起来顺畅":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-02-15
      - strong: j**
      - paragraph: 不错！页面简洁实用，用起来顺畅
  - group "3 of 8":
    - link "2024-06-22 Y****** 一个好喜欢平台，操作方便":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2024-06-22
      - strong: Y******
      - paragraph: 一个好喜欢平台，操作方便
  - group "4 of 8":
    - link "2022-01-05 峻** 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8ed917d5-0f96-473e-a669-c7aace6379d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2022-01-05
      - strong: 峻**
      - paragraph: 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了
  - button "Go to last slide"
  - button "Next slide"
- paragraph: 展示我们的 4 星和 5 星好评。为遵守 GDPR 要求并保护用户隐私，用户的具体信息已被匿名处理
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "评分与评论 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=8ed917d5-0f96-473e-a669-c7aace6379d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: 评分与评论
  - strong: "4.7"
- link "评分与评论 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8ed917d5-0f96-473e-a669-c7aace6379d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: 评分与评论
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "三步即可开始交易" [level=2]
- button "1. 创建您的账户（须符合资格要求）"
- text: 1. 创建您的账户（须符合资格要求） 2. 按您的方式存款 3. 准备就绪后即可开始
- contentinfo:
  - link "Capital.com":
    - /url: /zh-hans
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=8ed917d5-0f96-473e-a669-c7aace6379d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8ed917d5-0f96-473e-a669-c7aace6379d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=8ed917d5-0f96-473e-a669-c7aace6379d7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "国家/地区:"
  - button
  - text: "• 语言:"
  - button
  - text: 您还可以联系：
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
  - link "交易差价合约 (CFD)":
    - /url: /zh-hans/ways-to-trade/cfd-trading
  - link "获取模拟账户":
    - /url: /zh-hans/trading-platforms/demo-account
  - link "开设专业账户":
    - /url: /zh-hans/professional
  - link "24/5 指数差价合约交易":
    - /url: /zh-hans/ways-to-trade/24h-trading
  - text: 平台
  - link "网页版平台":
    - /url: /zh-hans/trading-platforms/web-platform
  - link "手机 App":
    - /url: /zh-hans/trading-platforms/mobile-apps
  - link "TradingView":
    - /url: /zh-hans/trading-platforms/trading-view
  - link "MT4":
    - /url: /zh-hans/trading-platforms/mt4
  - text: 学习
  - link "交易策略":
    - /url: /zh-hans/learn/trading-strategies
  - link "技术分析":
    - /url: /zh-hans/learn/technical-analysis
  - link "交易心理":
    - /url: /zh-hans/learn/trading-psychology
  - link "学习":
    - /url: /zh-hans/learn
  - link "市场指南":
    - /url: /zh-hans/learn/market-guides
  - link "IPO 交易":
    - /url: /zh-hans/learn/ipo
  - strong: 市场
  - text: 我们的市场
  - link "市场":
    - /url: /zh-hans/markets
  - link "股票":
    - /url: /zh-hans/markets/shares
  - link "外汇":
    - /url: /zh-hans/markets/forex
  - link "指数":
    - /url: /zh-hans/markets/indices
  - link "大宗商品":
    - /url: /zh-hans/markets/commodities
  - link "加密货币":
    - /url: /zh-hans/markets/cryptocurrencies
  - link "债券":
    - /url: /zh-hans/markets/bonds
  - link "利率":
    - /url: /zh-hans/markets/interest-rates
  - text: 市场信息
  - link "市场分析":
    - /url: /zh-hans/analysis
  - link "定价":
    - /url: /zh-hans/ways-to-trade/fees-and-charges
    - strong: 定价
  - strong: 关于我们
  - text: 关于我们
  - link "公司简介":
    - /url: /zh-hans/about-us
  - link "我们的办公室":
    - /url: /zh-hans/about-us/our-offices
  - link "Capital.com 安全吗？":
    - /url: /zh-hans/security-measures
  - link "我们的商业模式":
    - /url: /zh-hans/about-us/how-capital-makes-money
  - text: 加入我们
  - link "合作伙伴计划":
    - /url: /zh-hans/partnerships
  - link "推荐好友":
    - /url: /zh-hans/refer-a-friend
  - text: 帮助
  - link "帮助中心":
    - /url: /zh-hans/help
  - link "客户脆弱性":
    - /url: /zh-hans/help/client-vulnerability
  - link "联系我们":
    - /url: /zh-hans/contact-us
  - text: 法律信息
  - link "条款与政策":
    - /url: /zh-hans/terms-and-policies
  - link "投诉":
    - /url: /zh-hans/help/complaints
  - paragraph:
    - text: 差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，导致资金快速流失。数据显示，
    - strong: 80.96% 的散户投资者在使用该提供商服务进行差价合约交易时出现账户亏损。
    - text: 在进行交易之前，请确保您充分了解差价合约的运作机制，并仔细评估自己是否有能力承担资金亏损的高风险。
  - paragraph
  - paragraph: Capital Com Online Investments Ltd 是一家有限责任公司，公司注册号为 209236B。Capital Com Online Investments Ltd 在巴哈马国注册，由巴哈马证券委员会授权，许可证号为 SIA-F245。公司注册办事处地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
  - paragraph: © 2026 Capital Com Online Investments Ltd
  - link "网站地图":
    - /url: /zh-hans/sitemap
  - link "Cookie 设置":
    - /url: ""
  - link:
    - /url: /zh-hans
  - link "条款和政策":
    - /url: /zh-hans/terms-and-policies
  - link "投诉程序 (SCB)":
    - /url: /zh-hans/help/complaints
- button
- alert: 交易 Euro / US Dollar 差价合约
```

# Test source

```ts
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
> 102 |     await expect(locator).toBeVisible();
      |                           ^ Error: expect(locator).toBeVisible() failed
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
  129 |     await locator.click({ timeout: 5000 });
  130 |     const newPage = newPagePromise ? await newPagePromise : null;
  131 | 
  132 |     return { skipped: false, locator, newPage };
  133 |   }
  134 | }
  135 | 
```