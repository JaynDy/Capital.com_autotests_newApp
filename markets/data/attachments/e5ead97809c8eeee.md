# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> bonds page | tradingInstrument | longPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 2000ms exceeded.
Call log:
  - waiting for locator('tbody tr').nth(2).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>保证止损溢价</span> from <tr>…</tr> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span>保证止损溢价</span> from <tr>…</tr> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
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
        - link "债券" [ref=e48] [cursor=pointer]:
          - /url: /zh-hans/markets/bonds
        - text: •
      - text: US Treasury Bond Spot
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "交易 US Treasury Bond Spot - US 差价合约" [level=1] [ref=e56]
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
                - row "点差 0.06" [ref=e86]:
                  - cell "点差" [ref=e87]
                  - cell "0.06" [ref=e88]
                - row "长仓隔夜仓息调整 长仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.01096 % (-$10.96) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台 -0.01096%" [ref=e89]:
                  - cell "长仓隔夜仓息调整 长仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.01096 % (-$10.96) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台" [ref=e90]:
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
                              - row "隔夜仓息 来自头寸全值的费用 -0.01096 % (-$10.96)" [ref=e108]:
                                - cell "隔夜仓息 来自头寸全值的费用" [ref=e109]:
                                  - generic [ref=e110]:
                                    - text: 隔夜仓息
                                    - generic [ref=e112]: 来自头寸全值的费用
                                - cell "-0.01096 % (-$10.96)" [ref=e113]:
                                  - generic [ref=e114]: "-0.01096 %"
                                  - generic [ref=e115]: (-$10.96)
                          - paragraph [ref=e116]:
                            - strong [ref=e117]: 使用杠杆的交易规模（大约值）$100,000.00
                          - paragraph [ref=e118]:
                            - strong [ref=e119]: 来自杠杆的资金 - 美元（大约值）$99,000.00
                        - separator [ref=e120]
                        - link "前往平台" [ref=e122]:
                          - /url: ""
                          - generic [ref=e123]: 前往平台
                  - cell "-0.01096%" [ref=e124]:
                    - generic [ref=e125]: "-0.01096%"
                - row "短仓隔夜仓息调整 短仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.01096 % (-$10.96) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台 -0.01096%" [ref=e126]:
                  - cell "短仓隔夜仓息调整 短仓隔夜仓息调整 保证金。您的投资 $1,000.00 隔夜仓息 来自头寸全值的费用 -0.01096 % (-$10.96) 使用杠杆的交易规模（大约值）$100,000.00 来自杠杆的资金 - 美元（大约值）$99,000.00 前往平台" [ref=e127]:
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
                              - row "隔夜仓息 来自头寸全值的费用 -0.01096 % (-$10.96)" [ref=e145]:
                                - cell "隔夜仓息 来自头寸全值的费用" [ref=e146]:
                                  - generic [ref=e147]:
                                    - text: 隔夜仓息
                                    - generic [ref=e149]: 来自头寸全值的费用
                                - cell "-0.01096 % (-$10.96)" [ref=e150]:
                                  - generic [ref=e151]: "-0.01096 %"
                                  - generic [ref=e152]: (-$10.96)
                          - paragraph [ref=e153]:
                            - strong [ref=e154]: 使用杠杆的交易规模（大约值）$100,000.00
                          - paragraph [ref=e155]:
                            - strong [ref=e156]: 来自杠杆的资金 - 美元（大约值）$99,000.00
                        - separator [ref=e157]
                        - link "前往平台" [ref=e159]:
                          - /url: ""
                          - generic [ref=e160]: 前往平台
                  - cell "-0.01096%" [ref=e161]:
                    - generic [ref=e162]: "-0.01096%"
                - row "隔夜调整仓息时间 22:00 (UTC)" [ref=e163]:
                  - cell "隔夜调整仓息时间" [ref=e164]
                  - cell "22:00 (UTC)" [ref=e165]
                - row "货币 USD" [ref=e166]:
                  - cell "货币" [ref=e167]
                  - cell "USD" [ref=e168]
                - row "最低成交量 0.1" [ref=e169]:
                  - cell "最低成交量" [ref=e170]
                  - cell "0.1" [ref=e171]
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
                - row "保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的“服务费用”页面。 0.1%" [ref=e183]:
                  - cell "保证止损溢价 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的“服务费用”页面。" [ref=e184]:
                    - generic [ref=e185] [cursor=pointer]:
                      - generic [ref=e187]: 保证止损溢价
                      - generic [ref=e190]:
                        - text: 保证止损 (GSL) 费用仅在 GSL 被触发时收取。更多详情请参阅我们网站的
                        - link "“服务费用”" [ref=e191]:
                          - /url: /zh-hans/ways-to-trade/fees-and-charges
                        - text: 页面。
                  - cell "0.1%" [ref=e192]:
                    - generic [ref=e193]: 0.1%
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
            - heading "交易 US Treasury Bond Spot - US" [level=2] [ref=e203]
            - text: Price constructed using front two months of US Treasury Bond futures.
            - text: Each day at 21:59:55 UTC, the undated commodity price is adjusted to reflect the difference between the settlement price of front- and back-month futures. At the same time, a matching cash adjustment is applied — ensuring the overall position remains neutral as the roll progresses. This cash adjustment is fully offset by the running profit or loss on the position.
            - text: US T-Bond (30 year)
        - complementary [ref=e204]:
          - generic [ref=e205]:
            - generic [ref=e207]:
              - strong [ref=e208]: 相关市场
              - generic [ref=e212]:
                - button "最常交易" [ref=e213]: 最常交易
                - button "涨幅最高" [ref=e214] [cursor=pointer]: 涨幅最高
                - button "跌幅最高" [ref=e215] [cursor=pointer]: 跌幅最高
                - button "波幅最大" [ref=e216] [cursor=pointer]: 波幅最大
              - generic [ref=e217]:
                - generic [ref=e219]:
                  - generic [ref=e220]:
                    - generic [ref=e222]:
                      - link "US Treasury Bond" [ref=e223] [cursor=pointer]:
                        - /url: /zh-hans/markets/bonds/us-treasury-bond-spot
                      - generic [ref=e224]: "105.68"
                    - button "交易" [ref=e225] [cursor=pointer]
                  - generic [ref=e228]: "-0.15%"
                - generic [ref=e233]:
                  - generic [ref=e235]:
                    - link "US 10-Year T-Note" [ref=e236] [cursor=pointer]:
                      - /url: /zh-hans/markets/bonds/us-10-year-t-note-spot
                    - generic [ref=e237]: "105.91"
                  - button "交易" [ref=e238] [cursor=pointer]
                - generic [ref=e241]:
                  - generic [ref=e243]:
                    - link "German Bobl - Mar 2027" [ref=e244] [cursor=pointer]:
                      - /url: /zh-hans/markets/bonds/german-bobl-mar-2027
                    - generic [ref=e245]: "112.96"
                  - button "交易" [ref=e246] [cursor=pointer]
                - generic [ref=e249]:
                  - generic [ref=e251]:
                    - link "German Buxl - Mar 2027" [ref=e252] [cursor=pointer]:
                      - /url: /zh-hans/markets/bonds/german-buxl-mar-2027
                    - generic [ref=e253]: "105.03"
                  - button "交易" [ref=e254] [cursor=pointer]
                - generic [ref=e257]:
                  - generic [ref=e259]:
                    - link "US 10-Year T-Note - Mar 2027" [ref=e260] [cursor=pointer]:
                      - /url: /zh-hans/markets/bonds/us-10-year-t-note-mar-2027
                    - generic [ref=e261]: "105.96"
                  - button "交易" [ref=e262] [cursor=pointer]
            - text: 所示股价仅供参考，可能与实时市价存在差异。
      - generic [ref=e263]:
        - generic [ref=e264]:
          - generic [ref=e266]:
            - heading "用户反馈与评分" [level=2] [ref=e267]
            - generic [ref=e268]: 阅读我们的客户反馈，无论他们的经验水平如何。
          - generic [ref=e269]:
            - generic [ref=e271]:
              - link "2025-06-30 b************** 好，杠杆自由" [ref=e272] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e275]: 2025-06-30
                - strong [ref=e276]: b**************
                - paragraph [ref=e278]: 好，杠杆自由
              - link "2025-02-15 j** 不错！页面简洁实用，用起来顺畅" [ref=e280] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e283]: 2025-02-15
                - strong [ref=e284]: j**
                - paragraph [ref=e286]: 不错！页面简洁实用，用起来顺畅
              - link "2024-06-22 Y****** 一个好喜欢平台，操作方便" [ref=e288] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e291]: 2024-06-22
                - strong [ref=e292]: Y******
                - paragraph [ref=e294]: 一个好喜欢平台，操作方便
              - link "2022-01-05 峻** 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了" [ref=e296] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e299]: 2022-01-05
                - strong [ref=e300]: 峻**
                - paragraph [ref=e302]: 不错好用，如果可以添加更多货币会更加多投资者用这个软件，还有就是平台的涨跌能和别的一致那就最好不过了
              - link "2024-05-30 A* 简单快捷的的交易软件 很好，操作简单特别方便。" [ref=e304] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e307]: 2024-05-30
                - strong [ref=e308]: A*
                - paragraph [ref=e310]: 简单快捷的的交易软件 很好，操作简单特别方便。
              - link "2024-04-02 Y* 点差有点大 其他满分 一样能改善点差谢谢" [ref=e312] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e315]: 2024-04-02
                - strong [ref=e316]: Y*
                - paragraph [ref=e318]: 点差有点大 其他满分 一样能改善点差谢谢
              - link "2021-03-11 r********* 非常好 我赚了不少钱" [ref=e320] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e323]: 2021-03-11
                - strong [ref=e324]: r*********
                - paragraph [ref=e326]: 非常好 我赚了不少钱
              - link "2021-07-29 s******* c*** 客服很好，解决了问题。简单好用" [ref=e328] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e331]: 2021-07-29
                - strong [ref=e332]: s******* c***
                - paragraph [ref=e334]: 客服很好，解决了问题。简单好用
            - paragraph [ref=e336]: 展示我们的 4 星和 5 星好评。为遵守 GDPR 要求并保护用户隐私，用户的具体信息已被匿名处理
          - generic [ref=e338]:
            - link "4.5" [ref=e339] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e342]: "4.5"
            - link "评分与评论 4.7" [ref=e345] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e347]: 评分与评论
              - strong [ref=e349]: "4.7"
            - link "评分与评论 4.6" [ref=e352] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e354]: 评分与评论
              - strong [ref=e356]: "4.6"
            - link "4.6" [ref=e359] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e362]: "4.6"
        - generic [ref=e366]:
          - heading "三步即可开始交易" [level=2] [ref=e368]
          - generic [ref=e369]:
            - button "1. 创建您的账户（须符合资格要求）" [ref=e371] [cursor=pointer]
            - generic [ref=e374]: 1. 创建您的账户（须符合资格要求）
            - generic [ref=e375]: 2. 按您的方式存款
            - generic [ref=e376]: 3. 准备就绪后即可开始
  - contentinfo [ref=e378]:
    - generic [ref=e379]:
      - link "Capital.com" [ref=e380] [cursor=pointer]:
        - /url: /zh-hans
        - img [ref=e381]
      - generic [ref=e385]:
        - link [ref=e386] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e389] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e390] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e391] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e392]:
        - link "App Store" [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e395] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=7addaf60-1e72-4fd4-95aa-6850c418b34a&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e396]:
      - generic [ref=e397]:
        - generic [ref=e398]:
          - generic [ref=e399]:
            - generic [ref=e400]: "国家/地区:"
            - button [ref=e401] [cursor=pointer]
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "语言:"
            - button [ref=e406] [cursor=pointer]
        - generic [ref=e407]:
          - generic [ref=e408]: 您还可以联系：
          - link "+442080899989" [ref=e411] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e412]: "+442080899989"
            - strong
          - generic [ref=e413]: •
          - link "support@capital.com" [ref=e415] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e416]: support@capital.com
      - generic [ref=e417]:
        - generic [ref=e418]:
          - strong [ref=e420]: 交易
          - generic [ref=e421]:
            - generic [ref=e422]:
              - generic [ref=e423]: 交易
              - generic [ref=e424]:
                - link "交易差价合约 (CFD)" [ref=e426] [cursor=pointer]:
                  - /url: /zh-hans/ways-to-trade/cfd-trading
                - link "获取模拟账户" [ref=e428] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/demo-account
                - link "开设专业账户" [ref=e430] [cursor=pointer]:
                  - /url: /zh-hans/professional
                - link "24/5 指数差价合约交易" [ref=e432] [cursor=pointer]:
                  - /url: /zh-hans/ways-to-trade/24h-trading
            - generic [ref=e433]:
              - generic [ref=e434]: 平台
              - generic [ref=e435]:
                - link "网页版平台" [ref=e437] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/web-platform
                - link "手机 App" [ref=e439] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/mobile-apps
                - link "TradingView" [ref=e441] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/trading-view
                - link "MT4" [ref=e443] [cursor=pointer]:
                  - /url: /zh-hans/trading-platforms/mt4
            - generic [ref=e444]:
              - generic [ref=e445]: 学习
              - generic [ref=e446]:
                - link "交易策略" [ref=e448] [cursor=pointer]:
                  - /url: /zh-hans/learn/trading-strategies
                - link "技术分析" [ref=e450] [cursor=pointer]:
                  - /url: /zh-hans/learn/technical-analysis
                - link "交易心理" [ref=e452] [cursor=pointer]:
                  - /url: /zh-hans/learn/trading-psychology
                - link "学习" [ref=e454] [cursor=pointer]:
                  - /url: /zh-hans/learn
                - link "市场指南" [ref=e456] [cursor=pointer]:
                  - /url: /zh-hans/learn/market-guides
                - link "IPO 交易" [ref=e458] [cursor=pointer]:
                  - /url: /zh-hans/learn/ipo
        - generic [ref=e459]:
          - strong [ref=e461]: 市场
          - generic [ref=e462]:
            - generic [ref=e463]:
              - generic [ref=e464]: 我们的市场
              - generic [ref=e465]:
                - link "市场" [ref=e467] [cursor=pointer]:
                  - /url: /zh-hans/markets
                - link "股票" [ref=e469] [cursor=pointer]:
                  - /url: /zh-hans/markets/shares
                - link "外汇" [ref=e471] [cursor=pointer]:
                  - /url: /zh-hans/markets/forex
                - link "指数" [ref=e473] [cursor=pointer]:
                  - /url: /zh-hans/markets/indices
                - link "大宗商品" [ref=e475] [cursor=pointer]:
                  - /url: /zh-hans/markets/commodities
                - link "加密货币" [ref=e477] [cursor=pointer]:
                  - /url: /zh-hans/markets/cryptocurrencies
                - link "债券" [ref=e479] [cursor=pointer]:
                  - /url: /zh-hans/markets/bonds
                - link "利率" [ref=e481] [cursor=pointer]:
                  - /url: /zh-hans/markets/interest-rates
            - generic [ref=e482]:
              - generic [ref=e483]: 市场信息
              - link "市场分析" [ref=e486] [cursor=pointer]:
                - /url: /zh-hans/analysis
        - link "定价" [ref=e489] [cursor=pointer]:
          - /url: /zh-hans/ways-to-trade/fees-and-charges
          - strong [ref=e490]: 定价
        - generic [ref=e491]:
          - strong [ref=e493]: 关于我们
          - generic [ref=e494]:
            - generic [ref=e495]:
              - generic [ref=e496]: 关于我们
              - generic [ref=e497]:
                - link "公司简介" [ref=e499] [cursor=pointer]:
                  - /url: /zh-hans/about-us
                - link "我们的办公室" [ref=e501] [cursor=pointer]:
                  - /url: /zh-hans/about-us/our-offices
                - link "Capital.com 安全吗？" [ref=e503] [cursor=pointer]:
                  - /url: /zh-hans/security-measures
                - link "我们的商业模式" [ref=e505] [cursor=pointer]:
                  - /url: /zh-hans/about-us/how-capital-makes-money
            - generic [ref=e506]:
              - generic [ref=e507]: 加入我们
              - generic [ref=e508]:
                - link "合作伙伴计划" [ref=e510] [cursor=pointer]:
                  - /url: /zh-hans/partnerships
                - link "推荐好友" [ref=e512] [cursor=pointer]:
                  - /url: /zh-hans/refer-a-friend
            - generic [ref=e513]:
              - generic [ref=e514]: 帮助
              - generic [ref=e515]:
                - link "帮助中心" [ref=e517] [cursor=pointer]:
                  - /url: /zh-hans/help
                - link "客户脆弱性" [ref=e519] [cursor=pointer]:
                  - /url: /zh-hans/help/client-vulnerability
                - link "联系我们" [ref=e521] [cursor=pointer]:
                  - /url: /zh-hans/contact-us
            - generic [ref=e522]:
              - generic [ref=e523]: 法律信息
              - generic [ref=e524]:
                - link "条款与政策" [ref=e526] [cursor=pointer]:
                  - /url: /zh-hans/terms-and-policies
                - link "投诉" [ref=e528] [cursor=pointer]:
                  - /url: /zh-hans/help/complaints
    - generic [ref=e530]:
      - paragraph [ref=e531]:
        - text: 差价合约 (CFD) 是一种复杂的金融工具，利用杠杆交易虽然可能放大收益，但同样也会加剧亏损风险，导致资金快速流失。
        - generic [ref=e532]:
          - text: 数据显示，
          - strong [ref=e533]: 80.96% 的散户投资者在使用该提供商服务进行差价合约交易时出现账户亏损。
          - text: 在进行交易之前，请确保您充分了解差价合约的运作机制，并仔细评估自己是否有能力承担资金亏损的高风险。
      - paragraph [ref=e534]
      - paragraph [ref=e535]: Capital Com Online Investments Ltd 是一家有限责任公司，公司注册号为 209236B。Capital Com Online Investments Ltd 在巴哈马国注册，由巴哈马证券委员会授权，许可证号为 SIA-F245。公司注册办事处地址是：#3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Nassau, The Bahamas。
    - generic [ref=e536]:
      - paragraph [ref=e537]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e538]:
        - link "网站地图" [ref=e539] [cursor=pointer]:
          - /url: /zh-hans/sitemap
        - link "Cookie 设置" [ref=e540] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /zh-hans
        - link "条款和政策" [ref=e541] [cursor=pointer]:
          - /url: /zh-hans/terms-and-policies
        - link "投诉程序 (SCB)" [ref=e542] [cursor=pointer]:
          - /url: /zh-hans/help/complaints
  - button [ref=e543] [cursor=pointer]
  - alert [ref=e545]: 交易 US Treasury Bond Spot - US 差价合约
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