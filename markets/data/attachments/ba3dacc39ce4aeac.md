# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> commodities page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 2000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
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
      - <span>差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gSmMd">…</div> intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
  - generic [ref=e39]:
    - paragraph [ref=e42]:
      - generic [ref=e43]:
        - link "首页" [ref=e44] [cursor=pointer]:
          - /url: /zh-hans
        - text: •
      - generic [ref=e45]:
        - link "市场" [ref=e46] [cursor=pointer]:
          - /url: /zh-hans/markets
        - text: •
      - generic [ref=e47]:
        - link "大宗商品" [ref=e48] [cursor=pointer]:
          - /url: /zh-hans/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "交易 Gold Spot 差价合约" [level=1] [ref=e56]
          - button "添加到收藏夹" [ref=e57] [cursor=pointer]: 添加到收藏夹
        - generic [ref=e58]:
          - generic [ref=e60]:
            - strong [ref=e61]: 当前暂时无法进行市场交易
            - generic [ref=e62]: "当前市场信息 截至 ##DATE##"
          - generic [ref=e67]:
            - strong [ref=e68]: 交易条件
            - table [ref=e69]:
              - rowgroup [ref=e70]:
                - 'row "类型 该金融市场可进行差价合约交易。 了解更多: 差价合约 差价合约" [ref=e71]':
                  - 'cell "类型 该金融市场可进行差价合约交易。 了解更多: 差价合约 差价合约" [ref=e72]':
                    - generic [ref=e73]:
                      - generic [ref=e74] [cursor=pointer]:
                        - generic [ref=e76]: 类型
                        - generic [ref=e79]:
                          - generic [ref=e80]: 该金融市场可进行差价合约交易。
                          - generic [ref=e81]:
                            - generic [ref=e82]: "了解更多:"
                            - link "差价合约" [ref=e83]:
                              - /url: /zh-hans/ways-to-trade/cfd-trading
                              - generic [ref=e84]: 差价合约
                      - generic [ref=e85]: 差价合约
                - row "点差 0.5" [ref=e86]:
                  - cell "点差" [ref=e87]
                  - cell "0.5" [ref=e88]
                - row "长仓隔夜仓息调整 长仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00411 % (-$4.11) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台 -0.00411%" [ref=e89]:
                  - cell "长仓隔夜仓息调整 长仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00411 % (-$4.11) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台" [ref=e90]:
                    - generic [ref=e91] [cursor=pointer]:
                      - generic [ref=e93]: 长仓隔夜仓息调整
                      - generic [ref=e95]:
                        - strong [ref=e96]: 长仓隔夜仓息调整
                        - table [ref=e98]
                        - separator [ref=e99]
                        - generic [ref=e100]:
                          - table [ref=e101]:
                            - rowgroup [ref=e102]:
                              - row "保证金。您的投资 $1,000.00" [ref=e103]:
                                - cell "保证金。您的投资" [ref=e104]:
                                  - generic [ref=e105]: 保证金。您的投资
                                - cell "$1,000.00" [ref=e107]
                              - row "隔夜仓息 来自头寸全值的费用 -0.00411 % (-$4.11)" [ref=e108]:
                                - cell "隔夜仓息 来自头寸全值的费用" [ref=e109]:
                                  - generic [ref=e110]:
                                    - text: 隔夜仓息
                                    - generic [ref=e112]: 来自头寸全值的费用
                                - cell "-0.00411 % (-$4.11)" [ref=e113]:
                                  - generic [ref=e114]: "-0.00411 %"
                                  - generic [ref=e115]: (-$4.11)
                          - paragraph [ref=e116]:
                            - strong [ref=e117]: 使用杠杆的交易规模（大约值）$100,000.00
                          - paragraph [ref=e118]:
                            - strong [ref=e119]: 来自杠杆的资金 - 美元（大约值）$99,000.00
                        - separator [ref=e120]
                        - link "前往平台" [ref=e122]:
                          - /url: ""
                          - generic [ref=e123]: 前往平台
                  - cell "-0.00411%" [ref=e124]:
                    - generic [ref=e125]: "-0.00411%"
                - row "短仓隔夜仓息调整 短仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00411 % (-$4.11) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台 -0.00411%" [ref=e126]:
                  - cell "短仓隔夜仓息调整 短仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.00411 % (-$4.11) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台" [ref=e127]:
                    - generic [ref=e128] [cursor=pointer]:
                      - generic [ref=e130]: 短仓隔夜仓息调整
                      - generic [ref=e132]:
                        - strong [ref=e133]: 短仓隔夜仓息调整
                        - table [ref=e135]
                        - separator [ref=e136]
                        - generic [ref=e137]:
                          - table [ref=e138]:
                            - rowgroup [ref=e139]:
                              - row "保证金。您的投资 $1,000.00" [ref=e140]:
                                - cell "保证金。您的投资" [ref=e141]:
                                  - generic [ref=e142]: 保证金。您的投资
                                - cell "$1,000.00" [ref=e144]
                              - row "隔夜仓息 来自头寸全值的费用 -0.00411 % (-$4.11)" [ref=e145]:
                                - cell "隔夜仓息 来自头寸全值的费用" [ref=e146]:
                                  - generic [ref=e147]:
                                    - text: 隔夜仓息
                                    - generic [ref=e149]: 来自头寸全值的费用
                                - cell "-0.00411 % (-$4.11)" [ref=e150]:
                                  - generic [ref=e151]: "-0.00411 %"
                                  - generic [ref=e152]: (-$4.11)
                          - paragraph [ref=e153]:
                            - strong [ref=e154]: 使用杠杆的交易规模（大约值）$100,000.00
                          - paragraph [ref=e155]:
                            - strong [ref=e156]: 来自杠杆的资金 - 美元（大约值）$99,000.00
                        - separator [ref=e157]
                        - link "前往平台" [ref=e159]:
                          - /url: ""
                          - generic [ref=e160]: 前往平台
                  - cell "-0.00411%" [ref=e161]:
                    - generic [ref=e162]: "-0.00411%"
                - row "隔夜调整仓息时间 22:00 (UTC)" [ref=e163]:
                  - cell "隔夜调整仓息时间" [ref=e164]
                  - cell "22:00 (UTC)" [ref=e165]
                - row "货币 USD" [ref=e166]:
                  - cell "货币" [ref=e167]
                  - cell "USD" [ref=e168]
                - row "最低成交量 0.01" [ref=e169]:
                  - cell "最低成交量" [ref=e170]
                  - cell "0.01" [ref=e171]
                - row "保证金 1.00%" [ref=e172]:
                  - cell "保证金" [ref=e173]
                  - cell "1.00%" [ref=e174]:
                    - generic [ref=e175]: 1.00%
                - row "证券交易所" [ref=e176]:
                  - cell "证券交易所" [ref=e177]
                  - cell [ref=e178]
                - row "交易佣金1 0%" [ref=e179]:
                  - cell "交易佣金1" [ref=e180]:
                    - text: 交易佣金
                    - superscript [ref=e181]: "1"
                  - cell "0%" [ref=e182]
                - row "保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的“服务费用”页面。 0.03%" [ref=e183]:
                  - cell "保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的“服务费用”页面。" [ref=e184]:
                    - generic [ref=e185] [cursor=pointer]:
                      - generic [ref=e187]: 保证止损溢价
                      - generic [ref=e190]:
                        - text: 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的
                        - link "“服务费用”" [ref=e191]:
                          - /url: /zh-hans/ways-to-trade/fees-and-charges
                        - text: 页面。
                  - cell "0.03%" [ref=e192]:
                    - generic [ref=e193]: 0.03%
            - paragraph [ref=e194]:
              - generic [ref=e195]:
                - superscript [ref=e196]: "1"
                - text: 我们执行交易收取的费用是点差，即买入价和卖出价之间的差额。有关更多信息，请参阅我们网站上的
                - link "收费" [ref=e197] [cursor=pointer]:
                  - /url: https://capital.com/zh-hans/ways-to-trade/fees-and-charges
                - text: 页面
      - generic [ref=e199]:
        - main [ref=e200]:
          - generic [ref=e202]:
            - heading "交易 Gold Spot（黄金现货）" [level=2] [ref=e203]
            - paragraph [ref=e204]: 黄金是一种具有多种独特属性的光泽贵金属。它色泽亮丽、延展性强、耐久性好，且在自然界中通常以相对纯净的形式存在。黄金的价值远超其工业用途，是交易最广泛的金属商品之一。
            - paragraph [ref=e205]: 黄金与许多资产类别的相关性较低，因此是一种有时被纳入多元化策略的资产。多年来，该金属吸引了众多希望平衡投资组合、并在不同市场环境下进行对冲的国际投资者，尤其是在金融不确定性、通胀、通缩或货币贬值时期。与其他用于投资的贵金属相比，黄金常被视为一种避险资产，但其价格同样可能下跌，这一特性并不能保证规避损失。
            - paragraph [ref=e206]: 与大多数商品一样，黄金现货价格受供需关系的影响。
            - paragraph [ref=e207]: 黄金矿藏稀少且难以勘探，因此开采过程耗时且成本高昂。中国、澳大利亚、俄罗斯、美国、加拿大、印度尼西亚、秘鲁和南非是全球最大的黄金生产国。
            - paragraph [ref=e208]: 然而，历史上开采出的大部分黄金仍以珠宝或金条等可获取的形式存在，并可能重新流入市场。鉴于地上储存的黄金数量远超其年产量，黄金价格尤其受到市场情绪变化、供需关系以及其他市场因素的影响。
            - paragraph [ref=e209]: 黄金市场与其他市场一样，也会受到投机行为和波动性的影响。珠宝行业的需求相对稳定，但经济衰退可能导致该行业需求出现暂时性下降。
            - heading "交易 Gold Spot（黄金）CFD" [level=3] [ref=e210]
            - paragraph [ref=e211]: Gold Spot（代码：Gold）是反映特定原材料或自然资源价格的商品市场工具。在 Capital.com，您可以通过差价合约（CFD）进行交易，这种方式让您可以对价格变动进行投机，而无需实际拥有该实物资产。这意味着您可以根据对市场走势的判断选择做多或做空。*
            - paragraph [ref=e212]: 许多交易者会关注当日 Gold Spot 价格，以便及时掌握市场情绪的短期变化。
            - paragraph [ref=e213]: "*CFD 以保证金方式交易。杠杆会同时放大盈利和亏损。"
            - heading "今日 Gold Spot 价格" [level=3] [ref=e214]
            - paragraph [ref=e215]: 该品种以美元计价，目前交易价格约为 4137.48。
            - heading "实时价格概览" [level=3] [ref=e216]
            - paragraph [ref=e217]: 以下是当前 Gold Spot 价格及其近期交易区间的概览。
            - list [ref=e218]:
              - listitem [ref=e219]: • 日内区间：4131.08 – 4169.76
              - listitem [ref=e220]: • 日内变动：-30.13（-0.7236%）
              - listitem [ref=e221]: • 周内区间：4103.38 – 4226.14
              - listitem [ref=e222]: • 月内区间：4103.38 – 4442.8
              - listitem [ref=e223]: • 年内区间：3886.57 – 5595.25
            - heading "为什么通过 Capital.com 交易 Gold Spot 价格的商品 CFD？" [level=3] [ref=e224]
            - paragraph [ref=e225]: Capital.com 提供用于分析实时市场价格的多种工具和功能。
            - heading "高级图表与分析" [level=3] [ref=e226]
            - paragraph [ref=e227]: 使用互动工具详细研究 Gold Spot 价格图表。
            - list [ref=e228]:
              - listitem [ref=e229]: • 访问 100 种技术指标
              - listitem [ref=e230]: • 可选择 12 种图表类型
              - listitem [ref=e231]: • 分析快速、互动的图表工具
            - heading "丰富的市场品类" [level=3] [ref=e232]
            - paragraph [ref=e233]: 加入超过 880,000 名全球交易者，探索以下品类：
            - list [ref=e234]:
              - listitem [ref=e235]: • 4,500 种股票 CFD
              - listitem [ref=e236]: • 65 种商品 CFD
              - listitem [ref=e237]: • 35 种指数 CFD
              - listitem [ref=e238]: • 120 种外汇货币对
            - heading "用户评分平台" [level=3] [ref=e239]
            - list [ref=e240]:
              - listitem [ref=e241]: • TradingView 评分：4.6
              - listitem [ref=e242]: • App Store 评分：4.7
              - listitem [ref=e243]: • Google Play 评分：4.6
              - listitem [ref=e244]: • Trustpilot 评分：4.6
            - heading "哪些因素会影响 Gold Spot 的价格？" [level=3] [ref=e245]
            - paragraph [ref=e246]: Gold Spot（黄金）价格可能受到多种市场因素的影响，包括：
            - list [ref=e247]:
              - listitem [ref=e248]: • 供需动态
              - listitem [ref=e249]: • 全球经济状况
              - listitem [ref=e250]: • 影响生产或运输的地缘政治事件
              - listitem [ref=e251]: • 季节性趋势
              - listitem [ref=e252]: • 市场情绪与风险偏好
              - listitem [ref=e253]: • 货币汇率波动
            - paragraph [ref=e254]: 这些因素可能以复杂的方式相互作用，既会引发短期波动，也会形成长期趋势。
            - heading "Gold Spot 价格预测" [level=3] [ref=e255]
            - paragraph [ref=e256]: Gold Spot 价格预测通常参考近期新闻、公司动态及更广泛的经济因素，而非设定固定的目标价位。一些交易者会结合技术分析与基本面洞察，评估未来潜在的价格走势。但分析师的预测往往并不准确，过往表现并不能可靠地预示未来的结果。
            - paragraph [ref=e257]: 一些交易者并不依赖单一的市场展望，而是持续关注分析动态和实时数据。市场分析和数据可能随时间变化，并不能可靠地预示未来表现。
            - heading "如何交易 Gold Spot 商品 CFD" [level=3] [ref=e258]
            - paragraph [ref=e259]: 通过 CFD 交易，您无需持有相关实物商品：
            - list [ref=e260]:
              - listitem [ref=e261]: • 多头仓位（买入）会在价格上涨时增值
              - listitem [ref=e262]: • 空头仓位（卖出）会在价格下跌时增值
            - paragraph [ref=e263]: 杠杆会同时放大盈利和亏损。
            - heading "交易商品 CFD 的风险" [level=3] [ref=e264]
            - paragraph [ref=e265]: 主要风险包括：
            - list [ref=e266]:
              - listitem [ref=e267]: • 市场波动性较高
              - listitem [ref=e268]: • 杠杆会同时放大亏损和盈利
              - listitem [ref=e269]: • 隔夜持仓需承担融资成本
              - listitem [ref=e270]: • 不拥有相关商品的所有权
          - generic [ref=e272]:
            - heading "最新大宗商品文章" [level=2] [ref=e275]
            - generic [ref=e276]:
              - link "金价走势预测" [ref=e277] [cursor=pointer]:
                - /url: /zh-hans/analysis/gold-price-forecast
                - img "金价走势预测" [ref=e279]
              - generic [ref=e280]:
                - link "黄金（XAU/USD）价格预测：美元走强、7月通胀" [ref=e281] [cursor=pointer]:
                  - /url: /zh-hans/analysis/gold-price-forecast
                - generic [ref=e282]: 黄金现货（XAU）于2026年8月27日UTC时间上午9:44报4,582.82美元，此前7月核心PCE通胀同比上涨3.3%。了解第三方黄金目标价及技术分析。过往表现并非未来业绩的可靠指标。
                - generic [ref=e283]: 07:30, 3 九月 2026
            - generic [ref=e284]:
              - link [ref=e285] [cursor=pointer]:
                - /url: /zh-hans/analysis/gold-eyes-5-000-as-warsh-takes-centre-stage
              - generic [ref=e287]:
                - link "沃什成为市场焦点，黄金剑指5,000美元" [ref=e288] [cursor=pointer]:
                  - /url: /zh-hans/analysis/gold-eyes-5-000-as-warsh-takes-centre-stage
                - generic [ref=e289]: 美元走弱，加上市场对美联储加息的预期降温，继续为贵金属提供支持，推动金价进一步走高。
                - generic [ref=e290]: 07:11, 25 八月 2026
            - generic [ref=e291]:
              - link "黄金突破关键区间，市场信心成为核心交易主线" [ref=e292] [cursor=pointer]:
                - /url: /zh-hans/analysis/gold-technical-breakout-analysis
                - img "黄金突破关键区间，市场信心成为核心交易主线" [ref=e294]
              - generic [ref=e295]:
                - link "黄金突破关键区间，市场信心成为核心交易主线" [ref=e296] [cursor=pointer]:
                  - /url: /zh-hans/analysis/gold-technical-breakout-analysis
                - generic [ref=e297]: 新年伊始，黄金市场呈现出一种“似曾相识却依然引人关注”的走势。
                - generic [ref=e298]: 09:22, 13 一月 2026
            - generic [ref=e299]:
              - link "黄金突破盘整区" [ref=e300] [cursor=pointer]:
                - /url: /zh-hans/analysis/gold-breaks-the-coil
                - img "黄金突破盘整区" [ref=e302]
              - generic [ref=e303]:
                - link "黄金突破盘整区" [ref=e304] [cursor=pointer]:
                  - /url: /zh-hans/analysis/gold-breaks-the-coil
                - generic [ref=e305]: 经过超过一周的盘整震荡后，黄金周一终于向上突破，走出清晰的突破行情。本轮涨势突破了三角形整理形态的上轨，突破了上周与前一周的高点，并在当日收盘时站上全日高位。
                - generic [ref=e306]: 18:27, 14 十一月 2025
          - generic [ref=e308]:
            - generic [ref=e309]:
              - strong
            - generic [ref=e311]:
              - generic [ref=e312]:
                - generic [ref=e315]: Reuters News
                - link "****《收盘快速浏览》--金属与能源等市场12月24日报导****" [ref=e316] [cursor=pointer]:
                  - /url: /zh-hans/news/shou-pan-kuai-su-liu
                  - strong [ref=e317]: "****《收盘快速浏览》--金属与能源等市场12月24日报导****"
              - generic [ref=e318]:
                - generic [ref=e321]: Reuters News
                - link "全球金市：金价势将连续第三周下跌，受美联储加息担忧影响" [ref=e322] [cursor=pointer]:
                  - /url: /zh-hans/news/quan-qiu-jin-shi-jin-jia-shi-jiang-lian
                  - strong [ref=e323]: 全球金市：金价势将连续第三周下跌，受美联储加息担忧影响
              - generic [ref=e324]:
                - generic [ref=e327]: Reuters News
                - link "LBMA调查后恢复贵金属数据门户访问" [ref=e328] [cursor=pointer]:
                  - /url: /zh-hans/news/lbma-diao-cha-hou-hui-fu-gui
                  - strong [ref=e329]: LBMA调查后恢复贵金属数据门户访问
              - generic [ref=e330]:
                - generic [ref=e333]: Reuters News
                - link "南非汇市：兰特在假期清淡交投中小涨，因大宗商品价格走强" [ref=e334] [cursor=pointer]:
                  - /url: /zh-hans/news/nan-fei-hui-shi-lan-te-zai-jia-qi
                  - strong [ref=e335]: 南非汇市：兰特在假期清淡交投中小涨，因大宗商品价格走强
              - generic [ref=e336]:
                - generic [ref=e339]: Reuters News
                - link "全球市场-中美贸易休战延长提振股市，美元坚挺" [ref=e340] [cursor=pointer]:
                  - /url: /zh-hans/news/quan-qiu-shi-chang-zhong-mei-mao-yi-xiu
                  - strong [ref=e341]: 全球市场-中美贸易休战延长提振股市，美元坚挺
              - generic [ref=e342]:
                - generic [ref=e345]: Reuters News
                - link "全球市场-中美贸易休战提振圣诞股市" [ref=e346] [cursor=pointer]:
                  - /url: /zh-hans/news/quan-qiu-shi-chang-zhong-mei-mao-yi-xiu
                  - strong [ref=e347]: 全球市场-中美贸易休战提振圣诞股市
              - generic [ref=e348]:
                - generic [ref=e349]:
                  - generic [ref=e351]: Reuters News
                  - generic [ref=e352]: 07:03 (UTC), 24 undefined 2026
                - link "《全球汇市》离岸人民币创八个月来最大单日涨幅，中美贸易休战延长" [ref=e353] [cursor=pointer]:
                  - /url: /zh-hans/news/quan-qiu-hui-shi-li-an-ren-min
                  - strong [ref=e354]: 《全球汇市》离岸人民币创八个月来最大单日涨幅，中美贸易休战延长
              - generic [ref=e355]:
                - generic [ref=e356]:
                  - generic [ref=e358]: Reuters News
                  - generic [ref=e359]: 06:35 (UTC), 24 undefined 2026
                - link "全球市场-中美贸易休战提振圣诞股市" [ref=e360] [cursor=pointer]:
                  - /url: /zh-hans/news/quan-qiu-shi-chang-zhong-mei-mao-yi-xiu
                  - strong [ref=e361]: 全球市场-中美贸易休战提振圣诞股市
              - generic [ref=e362]:
                - generic [ref=e363]:
                  - generic [ref=e365]: Reuters News
                  - generic [ref=e366]: 05:17 (UTC), 24 undefined 2026
                - link "全球金市：金价小涨但周线料下跌，美联储加息预期构成压力" [ref=e367] [cursor=pointer]:
                  - /url: /zh-hans/news/quan-qiu-jin-shi-jin-jia-xiao-zhang-dan
                  - strong [ref=e368]: 全球金市：金价小涨但周线料下跌，美联储加息预期构成压力
              - generic [ref=e369]:
                - generic [ref=e370]:
                  - generic [ref=e372]: Reuters News
                  - generic [ref=e373]: 04:36 (UTC), 24 undefined 2026
                - link "重温稿-全球市场-中美贸易休战延长提振圣诞股市" [ref=e374] [cursor=pointer]:
                  - /url: /zh-hans/news/zhong-wen-gao-quan-qiu-shi-chang-zhong
                  - strong [ref=e375]: 重温稿-全球市场-中美贸易休战延长提振圣诞股市
        - complementary [ref=e376]:
          - generic [ref=e377]:
            - generic [ref=e379]:
              - strong [ref=e380]: 相关市场
              - generic [ref=e384]:
                - button "最常交易" [ref=e385]: 最常交易
                - button "涨幅最高" [ref=e386] [cursor=pointer]: 涨幅最高
                - button "跌幅最高" [ref=e387] [cursor=pointer]: 跌幅最高
                - button "波幅最大" [ref=e388] [cursor=pointer]: 波幅最大
              - generic [ref=e389]:
                - generic [ref=e391]:
                  - generic [ref=e392]:
                    - generic [ref=e394]:
                      - link "Gold" [ref=e395] [cursor=pointer]:
                        - /url: /zh-hans/markets/commodities/gold-spot-shang-pin
                      - generic [ref=e396]: "3637.12"
                    - button "交易" [ref=e397] [cursor=pointer]
                  - generic [ref=e398]:
                    - generic [ref=e400]: 0.32%
                    - img "Gold Spot" [ref=e404]
                - generic [ref=e407]:
                  - generic [ref=e409]:
                    - link "Crude Oil Spot" [ref=e410] [cursor=pointer]:
                      - /url: /zh-hans/markets/commodities/us-crude-oil-spot-shang-pin-1
                    - generic [ref=e411]: "80.430"
                  - button "交易" [ref=e412] [cursor=pointer]
                - generic [ref=e415]:
                  - generic [ref=e417]:
                    - link "Natural Gas" [ref=e418] [cursor=pointer]:
                      - /url: /zh-hans/markets/commodities/us-natural-gas-spot-shang-pin
                    - generic [ref=e419]: "3.0736"
                  - button "交易" [ref=e420] [cursor=pointer]
                - generic [ref=e423]:
                  - generic [ref=e425]:
                    - link "Silver" [ref=e426] [cursor=pointer]:
                      - /url: /zh-hans/markets/commodities/silver-spot-shang-pin
                    - generic [ref=e427]: "42.662"
                  - button "交易" [ref=e428] [cursor=pointer]
                - generic [ref=e431]:
                  - generic [ref=e433]:
                    - link "Brent Oil Spot" [ref=e434] [cursor=pointer]:
                      - /url: /zh-hans/markets/commodities/brent-crude-oil-spot-shang-pin
                    - generic [ref=e435]: "88.268"
                  - button "交易" [ref=e436] [cursor=pointer]
            - text: 所示股价仅供参考，可能与实时市价存在差异。
      - generic [ref=e437]:
        - generic [ref=e438]:
          - generic [ref=e440]:
            - heading "用户反馈与评分" [level=2] [ref=e441]
            - generic [ref=e442]: 阅读我们的客户反馈，无论他们的经验水平如何。
          - generic [ref=e443]:
            - region [ref=e444]:
              - generic [ref=e446]:
                - group [ref=e447]:
                  - link [ref=e448] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e451]: 2025-06-30
                    - strong [ref=e452]: b**************
                    - paragraph [ref=e454]: 好，杠杆自由
                - group [ref=e456]:
                  - link [ref=e457] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e460]: 2025-02-15
                    - strong [ref=e461]: j**
                    - paragraph [ref=e463]: 不错！页面简洁实用，用起来顺畅
                - group [ref=e465]:
                  - link [ref=e466] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e469]: 2024-06-22
                    - strong [ref=e470]: Y******
                    - paragraph [ref=e472]: 一个好喜欢平台，操作方便
                - group [ref=e474]:
                  - link [ref=e475] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e478]: 2022-01-05
                    - strong [ref=e479]: 峻**
                    - paragraph [ref=e481]: 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了
                - group [ref=e483]:
                  - link [ref=e484] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e487]: 2024-05-30
                    - strong [ref=e488]: A*
                    - paragraph [ref=e490]: 简单快捷的的交易软件 很好，操作简单特别方便。
                - group [ref=e492]:
                  - link [ref=e493] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e496]: 2024-04-02
                    - strong [ref=e497]: Y*
                    - paragraph [ref=e499]: 点差有点大 其他满分 一样能改善点差谢谢
                - group [ref=e501]:
                  - link [ref=e502] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e505]: 2021-03-11
                    - strong [ref=e506]: r*********
                    - paragraph [ref=e508]: 非常好 我赚了不少钱
                - group [ref=e510]:
                  - link [ref=e511] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e514]: 2021-07-29
                    - strong [ref=e515]: s******* c***
                    - paragraph [ref=e517]: 客服很好，解决了问题。简单好用
                - group "1 of 8" [ref=e519]:
                  - link "2025-06-30 b************** 好，杠杆自由" [ref=e520] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e523]: 2025-06-30
                    - strong [ref=e524]: b**************
                    - paragraph [ref=e526]: 好，杠杆自由
                - group "2 of 8" [ref=e528]:
                  - link "2025-02-15 j** 不错！页面简洁实用，用起来顺畅" [ref=e529] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e532]: 2025-02-15
                    - strong [ref=e533]: j**
                    - paragraph [ref=e535]: 不错！页面简洁实用，用起来顺畅
                - group "3 of 8" [ref=e537]:
                  - link "2024-06-22 Y****** 一个好喜欢平台，操作方便" [ref=e538] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e541]: 2024-06-22
                    - strong [ref=e542]: Y******
                    - paragraph [ref=e544]: 一个好喜欢平台，操作方便
                - group "4 of 8" [ref=e546]:
                  - link "2022-01-05 峻** 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了" [ref=e547] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e550]: 2022-01-05
                    - strong [ref=e551]: 峻**
                    - paragraph [ref=e553]: 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了
                - group [ref=e555]:
                  - link [ref=e556] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e559]: 2024-05-30
                    - strong [ref=e560]: A*
                    - paragraph [ref=e562]: 简单快捷的的交易软件 很好，操作简单特别方便。
                - group [ref=e564]:
                  - link [ref=e565] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e568]: 2024-04-02
                    - strong [ref=e569]: Y*
                    - paragraph [ref=e571]: 点差有点大 其他满分 一样能改善点差谢谢
                - group [ref=e573]:
                  - link [ref=e574] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e577]: 2021-03-11
                    - strong [ref=e578]: r*********
                    - paragraph [ref=e580]: 非常好 我赚了不少钱
                - group [ref=e582]:
                  - link [ref=e583] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e586]: 2021-07-29
                    - strong [ref=e587]: s******* c***
                    - paragraph [ref=e589]: 客服很好，解决了问题。简单好用
                - group [ref=e591]:
                  - link [ref=e592] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e595]: 2025-06-30
                    - strong [ref=e596]: b**************
                    - paragraph [ref=e598]: 好，杠杆自由
                - group [ref=e600]:
                  - link [ref=e601] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e604]: 2025-02-15
                    - strong [ref=e605]: j**
                    - paragraph [ref=e607]: 不错！页面简洁实用，用起来顺畅
                - group [ref=e609]:
                  - link [ref=e610] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e613]: 2024-06-22
                    - strong [ref=e614]: Y******
                    - paragraph [ref=e616]: 一个好喜欢平台，操作方便
                - group [ref=e618]:
                  - link [ref=e619] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e622]: 2022-01-05
                    - strong [ref=e623]: 峻**
                    - paragraph [ref=e625]: 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了
                - group [ref=e627]:
                  - link [ref=e628] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e631]: 2024-05-30
                    - strong [ref=e632]: A*
                    - paragraph [ref=e634]: 简单快捷的的交易软件 很好，操作简单特别方便。
                - group [ref=e636]:
                  - link [ref=e637] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e640]: 2024-04-02
                    - strong [ref=e641]: Y*
                    - paragraph [ref=e643]: 点差有点大 其他满分 一样能改善点差谢谢
                - group [ref=e645]:
                  - link [ref=e646] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e649]: 2021-03-11
                    - strong [ref=e650]: r*********
                    - paragraph [ref=e652]: 非常好 我赚了不少钱
                - group [ref=e654]:
                  - link [ref=e655] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e658]: 2021-07-29
                    - strong [ref=e659]: s******* c***
                    - paragraph [ref=e661]: 客服很好，解决了问题。简单好用
              - generic:
                - button "Go to last slide" [ref=e663] [cursor=pointer]
                - button "Next slide" [ref=e664] [cursor=pointer]
            - paragraph [ref=e665]: 展示我们的 4 星和 5 星好评。为遵守 GDPR 要求并保护用户隐私，用户的具体信息已被匿名处理
          - generic [ref=e667]:
            - link "4.5" [ref=e668] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e671]: "4.5"
            - link "评分与评论 4.7" [ref=e674] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e676]: 评分与评论
              - strong [ref=e678]: "4.7"
            - link "评分与评论 4.6" [ref=e681] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e683]: 评分与评论
              - strong [ref=e685]: "4.6"
            - link "4.6" [ref=e688] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e691]: "4.6"
        - generic [ref=e695]:
          - heading "三步即可开始交易" [level=2] [ref=e697]
          - generic [ref=e698]:
            - button "1. 创建您的账户（须符合资格要求）" [ref=e700] [cursor=pointer]
            - generic [ref=e703]: 1. 创建您的账户（须符合资格要求）
            - generic [ref=e704]: 2. 按您的方式存款
            - generic [ref=e705]: 3. 准备就绪后即可开始
  - contentinfo [ref=e707]:
    - generic [ref=e708]:
      - link "Capital.com" [ref=e709] [cursor=pointer]:
        - /url: /zh-hans
        - img [ref=e710]
      - generic [ref=e714]:
        - link [ref=e715] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e716] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e717] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e718] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e719] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e720] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e721]:
        - link "App Store" [ref=e722] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e723] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e724] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=8e849370-feaf-48bd-ab0a-d446deba0183&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e725]:
      - generic [ref=e726]:
        - generic [ref=e727]:
          - generic [ref=e728]:
            - generic [ref=e729]: "国家/地区:"
            - button [ref=e730] [cursor=pointer]
          - generic [ref=e732]: •
          - generic [ref=e733]:
            - generic [ref=e734]: "语言:"
            - button [ref=e735] [cursor=pointer]
        - generic [ref=e736]:
          - generic [ref=e737]: 您还可以联系：
          - link "+442080899989" [ref=e740] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e741]: "+442080899989"
            - strong
          - generic [ref=e742]: •
          - link "support@capital.com" [ref=e744] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e745]: support@capital.com
      - generic [ref=e746]:
        - generic [ref=e747]:
          - strong [ref=e749]: 交易
          - generic [ref=e750]:
            - generic [ref=e751]:
              - generic [ref=e752]: 交易
              - generic [ref=e753]:
                - link "交易差价合约 (CFD)" [ref=e755] [cursor=pointer]:
                  - /url: /zh-hans/ways-to-trade/cfd-trading
                - link "获取模拟账户" [ref=e757] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/demo-account
                - link "开设专业账户" [ref=e759] [cursor=pointer]:
                  - /url: /zh-hans/professional
                - link "24/5 指数差价合约交易" [ref=e761] [cursor=pointer]:
                  - /url: /zh-hans/ways-to-trade/24h-trading
            - generic [ref=e762]:
              - generic [ref=e763]: 平台
              - generic [ref=e764]:
                - link "网页版平台" [ref=e766] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/web-platform
                - link "手机 App" [ref=e768] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/mobile-apps
                - link "TradingView" [ref=e770] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/trading-view
                - link "MT4" [ref=e772] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/mt4
            - generic [ref=e773]:
              - generic [ref=e774]: 学习
              - generic [ref=e775]:
                - link "交易策略" [ref=e777] [cursor=pointer]:
                  - /url: /zh-hans/learn/trading-strategies
                - link "技术分析" [ref=e779] [cursor=pointer]:
                  - /url: /zh-hans/learn/technical-analysis
                - link "交易心理" [ref=e781] [cursor=pointer]:
                  - /url: /zh-hans/learn/trading-psychology
                - link "学习" [ref=e783] [cursor=pointer]:
                  - /url: /zh-hans/learn
                - link "市场指南" [ref=e785] [cursor=pointer]:
                  - /url: /zh-hans/learn/market-guides
                - link "IPO 交易" [ref=e787] [cursor=pointer]:
                  - /url: /zh-hans/learn/ipo
        - generic [ref=e788]:
          - strong [ref=e790]: 市场
          - generic [ref=e791]:
            - generic [ref=e792]:
              - generic [ref=e793]: 我们的市场
              - generic [ref=e794]:
                - link "市场" [ref=e796] [cursor=pointer]:
                  - /url: /zh-hans/markets
                - link "股票" [ref=e798] [cursor=pointer]:
                  - /url: /zh-hans/markets/shares
                - link "外汇" [ref=e800] [cursor=pointer]:
                  - /url: /zh-hans/markets/forex
                - link "指数" [ref=e802] [cursor=pointer]:
                  - /url: /zh-hans/markets/indices
                - link "大宗商品" [ref=e804] [cursor=pointer]:
                  - /url: /zh-hans/markets/commodities
                - link "加密货币" [ref=e806] [cursor=pointer]:
                  - /url: /zh-hans/markets/cryptocurrencies
                - link "债券" [ref=e808] [cursor=pointer]:
                  - /url: /zh-hans/markets/bonds
                - link "利率" [ref=e810] [cursor=pointer]:
                  - /url: /zh-hans/markets/interest-rates
            - generic [ref=e811]:
              - generic [ref=e812]: 市场信息
              - link "市场分析" [ref=e815] [cursor=pointer]:
                - /url: /zh-hans/analysis
        - link "定价" [ref=e818] [cursor=pointer]:
          - /url: /zh-hans/ways-to-trade/fees-and-charges
          - strong [ref=e819]: 定价
        - generic [ref=e820]:
          - strong [ref=e822]: 关于我们
          - generic [ref=e823]:
            - generic [ref=e824]:
              - generic [ref=e825]: 关于我们
              - generic [ref=e826]:
                - link "公司简介" [ref=e828] [cursor=pointer]:
                  - /url: /zh-hans/about-us
                - link "我们的办公室" [ref=e830] [cursor=pointer]:
                  - /url: /zh-hans/about-us/our-offices
                - link "Capital.com 安全吗？" [ref=e832] [cursor=pointer]:
                  - /url: /zh-hans/security-measures
                - link "我们的商业模式" [ref=e834] [cursor=pointer]:
                  - /url: /zh-hans/about-us/how-capital-makes-money
            - generic [ref=e835]:
              - generic [ref=e836]: 加入我们
              - generic [ref=e837]:
                - link "合作伙伴计划" [ref=e839] [cursor=pointer]:
                  - /url: /zh-hans/partnerships
                - link "推荐好友" [ref=e841] [cursor=pointer]:
                  - /url: /zh-hans/refer-a-friend
            - generic [ref=e842]:
              - generic [ref=e843]: 帮助
              - generic [ref=e844]:
                - link "帮助中心" [ref=e846] [cursor=pointer]:
                  - /url: /zh-hans/help
                - link "客户脆弱性" [ref=e848] [cursor=pointer]:
                  - /url: /zh-hans/help/client-vulnerability
                - link "联系我们" [ref=e850] [cursor=pointer]:
                  - /url: /zh-hans/contact-us
            - generic [ref=e851]:
              - generic [ref=e852]: 法律信息
              - generic [ref=e853]:
                - link "条款与政策" [ref=e855] [cursor=pointer]:
                  - /url: /zh-hans/terms-and-policies
                - link "投诉" [ref=e857] [cursor=pointer]:
                  - /url: /zh-hans/help/complaints
    - generic [ref=e859]:
      - paragraph [ref=e860]:
        - text: 差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，导致资金快速流失。
        - generic [ref=e861]:
          - text: 数据显示，
          - strong [ref=e862]: 80.96% 的散户投资者在使用该提供商服务进行差价合约交易时出现账户亏损。
          - text: 在进行交易之前，请确保您充分了解差价合约的运作机制，并仔细评估自己是否有能力承担资金亏损的高风险。
      - paragraph [ref=e863]
      - paragraph [ref=e864]: Capital Com Online Investments Ltd 是一家有限责任公司，公司注册号为 209236B。Capital Com Online Investments Ltd 在巴哈马国注册，由巴哈马证券委员会授权，许可证号为 SIA-F245。公司注册办事处地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
    - generic [ref=e865]:
      - paragraph [ref=e866]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e867]:
        - link "网站地图" [ref=e868] [cursor=pointer]:
          - /url: /zh-hans/sitemap
        - link "Cookie 设置" [ref=e869] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /zh-hans
        - link "条款和政策" [ref=e870] [cursor=pointer]:
          - /url: /zh-hans/terms-and-policies
        - link "投诉程序 (SCB)" [ref=e871] [cursor=pointer]:
          - /url: /zh-hans/help/complaints
  - button [ref=e872] [cursor=pointer]
  - alert [ref=e874]: 交易 Gold Spot 差价合约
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