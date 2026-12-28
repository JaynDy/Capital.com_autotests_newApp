# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> cryptocurrencies page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاط…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاط…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاط…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاطر عالية قد تؤدي إلى خسارة سريعة للأموال بسبب الرافعة المالية..
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: وتجدر الإشارة إلى أن %80.96 من حسابات المستثمرين الأفراد تخسر الأموال عند تداول عقود الفروقات مع مقدم الخدمة هذا
          - text: .
        - text: يجب أن تفكر مليّا فيما إذا كنت قادرًا على تحمّل مخاطر عالية قد تؤدي إلى خسارة أموالك. يُرجى قراءة بيان الإفصاح عن المخاطر الخاص بنا بعناية
    - generic [ref=e12]:
      - link "Capital.com" [ref=e13] [cursor=pointer]:
        - /url: /ar-int
        - img [ref=e14]
      - generic [ref=e19]:
        - navigation [ref=e20]:
          - button "التداول" [ref=e21]:
            - button "التداول" [ref=e22]:
              - generic [ref=e23]: التداول
          - button "الأسواق" [ref=e24]:
            - button "الأسواق" [ref=e25]:
              - generic [ref=e26]: الأسواق
          - link "التسعير" [ref=e29] [cursor=pointer]:
            - /url: /ar-int/ways-to-trade/fees-and-charges
          - button "من نحن" [ref=e30]:
            - button "من نحن" [ref=e31]:
              - generic [ref=e32]: من نحن
        - button "ar" [ref=e33] [cursor=pointer]:
          - generic [ref=e35]: ar
      - generic [ref=e37]:
        - button "تسجيل الدخول" [ref=e38] [cursor=pointer]: تسجيل الدخول
        - button "افتح حسابًا" [ref=e39] [cursor=pointer]: افتح حسابًا
  - generic [ref=e40]:
    - paragraph [ref=e43]:
      - generic [ref=e44]:
        - link "الرئيسية" [ref=e45] [cursor=pointer]:
          - /url: /ar-int
        - text: •
      - generic [ref=e46]:
        - link "الأسواق" [ref=e47] [cursor=pointer]:
          - /url: /ar-int/markets
        - text: •
      - generic [ref=e48]:
        - link "العملات المشفّرة" [ref=e49] [cursor=pointer]:
          - /url: /ar-int/markets/cryptocurrencies
        - text: •
      - text: Bitcoin to US Dollar
    - generic [ref=e50]:
      - generic [ref=e53]:
        - generic [ref=e55]:
          - heading "تداول Bitcoin to US Dollar - BTC/USD عقد الفروقات" [level=1] [ref=e57]
          - button "أضف إلى اللائحة المفضلة" [ref=e58] [cursor=pointer]: أضف إلى اللائحة المفضلة
        - generic [ref=e59]:
          - generic [ref=e60]:
            - generic [ref=e61]:
              - generic [ref=e62]:
                - strong [ref=e63]: "48085.20"
                - generic [ref=e64]: "-3.06%"
              - link [ref=e65] [cursor=pointer]:
                - /url: ""
            - generic [ref=e66]:
              - generic [ref=e67]:
                - generic [ref=e68]:
                  - button "1 شهر" [ref=e69]
                  - button "5 دقائق" [ref=e70] [cursor=pointer]
                  - button "15 دقيقة" [ref=e71] [cursor=pointer]
                  - button "30 دقيقة" [ref=e72] [cursor=pointer]
                  - button "1 ساعة" [ref=e73] [cursor=pointer]
                  - button "4 ساعات" [ref=e74] [cursor=pointer]
                  - button "1 يوم" [ref=e75] [cursor=pointer]
                  - button "1 أسبوع" [ref=e76] [cursor=pointer]
                - img "BTC/USD" [ref=e78]
              - button "عرض المخطط البياني التفصيلي" [ref=e79] [cursor=pointer]
            - generic [ref=e80]:
              - generic [ref=e81]:
                - link "بيع 48085.20" [ref=e82] [cursor=pointer]:
                  - /url: /instrument?id=2604592722433220
                  - text: بيع
                  - generic [ref=e83]: "48085.20"
                - link "شراء 48135.20" [ref=e84] [cursor=pointer]:
                  - /url: /instrument?id=2604592722433220
                  - text: شراء
                  - generic [ref=e85]: "48135.20"
                - generic [ref=e86]: "50.00"
              - generic [ref=e87]:
                - generic [ref=e88]: "منخفضة: 47690"
                - generic [ref=e89]: "مرتفعة: 50233.5"
              - table [ref=e91]
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - generic [ref=e94]: "البائعون:"
                  - generic [ref=e95]: 16.96%
                - generic [ref=e96]:
                  - generic [ref=e97]: "المشترون:"
                  - generic [ref=e98]: 83.04%
            - generic [ref=e99]:
              - button "ساعات التداول في السوق (التوقيت العالمي المُنسّق)" [ref=e102]:
                - generic [ref=e104] [cursor=pointer]:
                  - paragraph [ref=e105]: ساعات التداول في السوق (التوقيت العالمي المُنسّق)
                  - strong [ref=e106]: مفتوح الآن
              - strong [ref=e108]: الأداء السابق لا يعتبر مؤشرًا يعُتمد عليه للنتائج المستقبلية. الأسعار الموضحة للأسهم هي أرقام استرشادية، وقد تختلف عن الأسعار اللحظية في السوق.
          - generic [ref=e109]:
            - generic [ref=e111]:
              - button "الملخص" [ref=e112]: الملخص
              - button "البيانات التاريخية" [ref=e113] [cursor=pointer]: البيانات التاريخية
            - generic [ref=e117]:
              - strong [ref=e118]: شروط التداول
              - table [ref=e119]:
                - rowgroup [ref=e120]:
                  - 'row "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات" [ref=e121]':
                    - 'cell "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات" [ref=e122]':
                      - generic [ref=e123]:
                        - generic [ref=e124] [cursor=pointer]:
                          - generic [ref=e126]: النوع
                          - generic [ref=e129]:
                            - generic [ref=e130]: هذا السوق المالي متاح للتداول من خلال عقود الفروقات.
                            - generic [ref=e131]:
                              - generic [ref=e132]: "اعرف المزيد عن:"
                              - link "عقود الفروقات" [ref=e133]:
                                - /url: /ar-int/ways-to-trade/cfd-trading
                                - generic [ref=e134]: عقود الفروقات
                        - generic [ref=e135]: عقد الفروقات
                  - row "السبريد 50" [ref=e136]:
                    - cell "السبريد" [ref=e137]
                    - cell "50" [ref=e138]
                  - row "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.06164 % (-$12.33) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة -0.06164%" [ref=e139]:
                    - cell "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.06164 % (-$12.33) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة" [ref=e140]:
                      - generic [ref=e141] [cursor=pointer]:
                        - generic [ref=e143]: رسوم تمويل التبييت لصفقات الشراء
                        - generic [ref=e145]:
                          - strong [ref=e146]: رسوم تمويل التبييت لصفقات الشراء
                          - table [ref=e148]
                          - separator [ref=e149]
                          - generic [ref=e150]:
                            - table [ref=e151]:
                              - rowgroup [ref=e152]:
                                - row "الهامش. استثمارك $1,000.00" [ref=e153]:
                                  - cell "الهامش. استثمارك" [ref=e154]:
                                    - generic [ref=e155]: الهامش. استثمارك
                                  - cell "$1,000.00" [ref=e157]
                                - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.06164 % (-$12.33)" [ref=e158]:
                                  - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة" [ref=e159]:
                                    - generic [ref=e160]:
                                      - text: رسوم التبييت
                                      - generic [ref=e162]: الرسوم من قيمة الصفقة الكاملة
                                  - cell "-0.06164 % (-$12.33)" [ref=e163]:
                                    - generic [ref=e164]: "-0.06164 %"
                                    - generic [ref=e165]: (-$12.33)
                            - paragraph [ref=e166]:
                              - strong [ref=e167]: حجم الصفقة بالرافعة المالية ~$20,000.00
                            - paragraph [ref=e168]:
                              - strong [ref=e169]: الأموال من الرافعة المالية ~ دولار$19,000.00
                          - separator [ref=e170]
                          - link "انتقل إلى المنصة" [ref=e172]:
                            - /url: ""
                            - generic [ref=e173]: انتقل إلى المنصة
                    - cell "-0.06164%" [ref=e174]:
                      - generic [ref=e175]: "-0.06164%"
                  - row "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة 0.01370 % ($2.74) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة 0.01370%" [ref=e176]:
                    - cell "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة 0.01370 % ($2.74) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة" [ref=e177]:
                      - generic [ref=e178] [cursor=pointer]:
                        - generic [ref=e180]: رسوم تمويل التبييت لصفقات البيع على المكشوف
                        - generic [ref=e182]:
                          - strong [ref=e183]: رسوم تمويل التبييت لصفقات البيع على المكشوف
                          - table [ref=e185]
                          - separator [ref=e186]
                          - generic [ref=e187]:
                            - table [ref=e188]:
                              - rowgroup [ref=e189]:
                                - row "الهامش. استثمارك $1,000.00" [ref=e190]:
                                  - cell "الهامش. استثمارك" [ref=e191]:
                                    - generic [ref=e192]: الهامش. استثمارك
                                  - cell "$1,000.00" [ref=e194]
                                - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة 0.01370 % ($2.74)" [ref=e195]:
                                  - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة" [ref=e196]:
                                    - generic [ref=e197]:
                                      - text: رسوم التبييت
                                      - generic [ref=e199]: الرسوم من قيمة الصفقة الكاملة
                                  - cell "0.01370 % ($2.74)" [ref=e200]:
                                    - generic [ref=e201]: 0.01370 %
                                    - generic [ref=e202]: ($2.74)
                            - paragraph [ref=e203]:
                              - strong [ref=e204]: حجم الصفقة بالرافعة المالية ~$20,000.00
                            - paragraph [ref=e205]:
                              - strong [ref=e206]: الأموال من الرافعة المالية ~ دولار$19,000.00
                          - separator [ref=e207]
                          - link "انتقل إلى المنصة" [ref=e209]:
                            - /url: ""
                            - generic [ref=e210]: انتقل إلى المنصة
                    - cell "0.01370%" [ref=e211]:
                      - generic [ref=e212]: 0.01370%
                  - row "وقت تعديل رسوم التبييت 22:00 (UTC)" [ref=e213]:
                    - cell "وقت تعديل رسوم التبييت" [ref=e214]
                    - cell "22:00 (UTC)" [ref=e215]
                  - row "العملة USD" [ref=e216]:
                    - cell "العملة" [ref=e217]
                    - cell "USD" [ref=e218]
                  - row "الحد الأدنى للكمية المتداولة 0.0001" [ref=e219]:
                    - cell "الحد الأدنى للكمية المتداولة" [ref=e220]
                    - cell "0.0001" [ref=e221]
                  - row "الهامش 5.00%" [ref=e222]:
                    - cell "الهامش" [ref=e223]
                    - cell "5.00%" [ref=e224]:
                      - generic [ref=e225]: 5.00%
                  - row "بورصة الأسهم" [ref=e226]:
                    - cell "بورصة الأسهم" [ref=e227]
                    - cell [ref=e228]
                  - row "عمولة الصفقة1 0%" [ref=e229]:
                    - cell "عمولة الصفقة1" [ref=e230]:
                      - text: عمولة الصفقة
                      - superscript [ref=e231]: "1"
                    - cell "0%" [ref=e232]
                  - row "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل. 0.25%" [ref=e233]:
                    - cell "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل." [ref=e234]:
                      - generic [ref=e235] [cursor=pointer]:
                        - generic [ref=e237]: علاوة أمر وقف الخسارة المضمون
                        - generic [ref=e240]: يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل.
                    - cell "0.25%" [ref=e241]:
                      - generic [ref=e242]: 0.25%
              - paragraph [ref=e243]:
                - generic [ref=e244]:
                  - superscript [ref=e245]: "1"
                  - text: إن الرسوم التي نتقاضاها مقابل تنفيذ صفقاتك هي السبريد، أي الفرق بين سعري الشراء والبيع. يُرجى مراجعة قسم
                  - link "التكاليف والرسوم" [ref=e246] [cursor=pointer]:
                    - /url: https://capital.com/ar-int/ways-to-trade/fees-and-charges
                  - text: على موقعنا لمزيد من المعلومات
      - generic [ref=e248]:
        - main [ref=e249]:
          - generic [ref=e251]:
            - heading "تداول Bitcoin to US Dollar - BTC/USD" [level=2] [ref=e252]
            - heading "سعر BTC/USD اليوم" [level=3] [ref=e253]
            - paragraph [ref=e254]: سعر BTC/USD المباشر اليوم هو $48301.1 مع تغير السعر -1347$ (-2.7156%) في آخر 24 ساعة. وصل سعر العملة إلى أعلى مستوى خلال اليوم عند $49871.6 وأدنى مستوى خلال اليوم عند $47625.2. نقوم بتحديث سعر BTC/USD الخاص بنا في الوقت الفعلي.
            - heading "تاريخ أسعار Bitcoin to US Dollar" [level=3] [ref=e255]
            - paragraph [ref=e256]: "تتقلب أسعار العملات في نطاقات الأسعار التالية:"
            - list [ref=e257]:
              - listitem [ref=e258]:
                - text: •
                - paragraph [ref=e259]: "اليومي: $47625.2 - $49871.6"
              - listitem [ref=e260]:
                - text: •
                - paragraph [ref=e261]: "الأسبوعي: $44419.1 - $50638.4"
              - listitem [ref=e262]:
                - text: •
                - paragraph [ref=e263]: "الشهري: $40780.3 - $61405.3"
              - listitem [ref=e264]:
                - text: •
                - paragraph [ref=e265]: "السنوي: $40780.3 - $97912"
            - paragraph [ref=e266]: شاهد المزيد من مخططات سعر BTC/USD المباشرة والأسعار والتاريخ على capital.com. تحقق أيضًا من أحدث تحليلاتنا وأخبارنا للعملات المشفرة الأخرى.
          - generic [ref=e268]:
            - heading "أحدث مقالات العملات المشفرة" [level=2] [ref=e271]
            - generic [ref=e272]:
              - link "توقعات سعر البيتكوين" [ref=e273] [cursor=pointer]:
                - /url: /ar-int/analysis/bitcoin-price-prediction-2030-2050
                - img "توقعات سعر البيتكوين" [ref=e275]
              - generic [ref=e276]:
                - 'link "توقعات سعر البيتكوين: نظرة الجهات الخارجية" [ref=e277] [cursor=pointer]':
                  - /url: /ar-int/analysis/bitcoin-price-prediction-2030-2050
                - generic [ref=e278]: يتداول البيتكوين (BTC) عند نحو 79,725 دولاراً حتى الساعة 9:01 صباحاً بتوقيت غرينتش في 27 أغسطس 2026، بعد أن اجتذبت صناديق البيتكوين الفورية المتداولة في البورصة الأمريكية نحو 500 مليون دولار في 21 أغسطس. اكتشف توقعات أسعار البيتكوين من الجهات الخارجية والتحليل الفني.
                - generic [ref=e279]: 10:49, 30 سبتمبر 2026
            - generic [ref=e280]:
              - link "توقعات سعر عملة Pi Network" [ref=e281] [cursor=pointer]:
                - /url: /ar-int/analysis/pi-network-coin-price-prediction
                - img "توقعات سعر عملة Pi Network" [ref=e283]
              - generic [ref=e284]:
                - 'link "توقعات سعر عملة Pi Network: أهداف سعرية من مصادر مستقلة" [ref=e285] [cursor=pointer]':
                  - /url: /ar-int/analysis/pi-network-coin-price-prediction
                - generic [ref=e286]: اكتشف توقعات سعر عملة Pi Network لعام 2025 وما بعده، وفقًا لآراء المحللين، الأهداف السعرية، واستراتيجيات تداول العقود مقابل الفروقات (CFDs) على منصة Capital.com.
                - generic [ref=e287]: 15:03, 27 يوليو 2025
            - generic [ref=e288]:
              - link "التداول على الإيثيريوم مع اقترابه من مستوى الدعم قصير المدى" [ref=e289] [cursor=pointer]:
                - /url: /ar-int/analysis/ether-november32025-2
                - img "التداول على الإيثيريوم مع اقترابه من مستوى الدعم قصير المدى" [ref=e291]
              - generic [ref=e292]:
                - link "التداول على الإيثيريوم مع اقترابه من مستوى الدعم قصير المدى" [ref=e293] [cursor=pointer]:
                  - /url: /ar-int/analysis/ether-november32025-2
                - generic [ref=e294]: يُظهر كسر السعر دون هذا المستوى الرئيسي ضعفًا إضافيًا في المؤشرات الفنية قصيرة المدى، وقد يختبر ما يُعدّ ميلًا مفرطًا للشراء بين المتداولين الأفراد.
                - generic [ref=e295]: 20:03, 3 نوفمبر 2025
            - generic [ref=e296]:
              - link [ref=e297] [cursor=pointer]:
                - /url: /ar-int/analysis/trump-coin-price-prediction
              - generic [ref=e299]:
                - 'link "مستقبل عملة ترامب المشفرة ($TRUMP): تحليلات وآراء نخبة الخبراء" [ref=e300] [cursor=pointer]':
                  - /url: /ar-int/analysis/trump-coin-price-prediction
                - generic [ref=e301]: نُقدم لكم في هذا التقرير توقعاتنا المُفصلة لسعر عملة ترامب المشفرة لعام 2025 وما بعده، مُدعمة بِرؤى ثاقبة وتحليلات دقيقة من نخبة من محللي وخبراء الأسواق المتخصصين
                - generic [ref=e302]: 19:02, 27 يناير 2025
          - generic [ref=e304]:
            - strong [ref=e306]: أخبار مشابهة
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e312]: Reuters News
                - link "مقدمة 1-العملات المرتبطة بالمخاطر تهبط وسط مخاوف بشأن الرقائق" [ref=e313] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-al-mlat-almrtbtt-balmkhatr-thbt-wst-mkhawf-bshan-alrqayq
                  - strong [ref=e314]: مقدمة 1-العملات المرتبطة بالمخاطر تهبط وسط مخاوف بشأن الرقائق
              - generic [ref=e315]:
                - generic [ref=e318]: Reuters News
                - link "اليورو يتجه لأسوأ أداء سنوي منذ 2015" [ref=e319] [cursor=pointer]:
                  - /url: /ar-int/news/alywrw-ytjh-laswa-ada-snwy-mndh-2015
                  - strong [ref=e320]: اليورو يتجه لأسوأ أداء سنوي منذ 2015
              - generic [ref=e321]:
                - generic [ref=e322]:
                  - generic [ref=e324]: Reuters News
                  - generic [ref=e325]: 15:27 (UTC), 24 ديسمبر 2026
                - link "الدولار يتجه لأفضل أداء سنوي منذ 2022 واليوان يصعد بفضل هدنة تجارية" [ref=e326] [cursor=pointer]:
                  - /url: /ar-int/news/aldwlar-ytjh-lafdl-ada-snwy-mndh-2022-walywan-ys-d-bfdl-hdnt-tjaryt
                  - strong [ref=e327]: الدولار يتجه لأفضل أداء سنوي منذ 2022 واليوان يصعد بفضل هدنة تجارية
              - generic [ref=e328]:
                - generic [ref=e329]:
                  - generic [ref=e331]: Reuters News
                  - generic [ref=e332]: 13:21 (UTC), 23 ديسمبر 2026
                - 'link "متعاملون: الأردن يشتري نحو 60 ألف طن من علف الشعير في مناقصة" [ref=e333] [cursor=pointer]':
                  - /url: /ar-int/news/mt-amlwn-alardn-yshtry-nhw-60-alf-tn-mn-lf-alsh-yr
                  - strong [ref=e334]: "متعاملون: الأردن يشتري نحو 60 ألف طن من علف الشعير في مناقصة"
              - generic [ref=e335]:
                - generic [ref=e336]:
                  - generic [ref=e338]: Reuters News
                  - generic [ref=e339]: 10:16 (UTC), 22 ديسمبر 2026
                - link "مقدمة 1-اليورو يرتفع قليلا قبل صدور بيانات التضخم الأمريكية غدا" [ref=e340] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-alywrw-yrtf-qlyla-qbl-sdwr-byanat-altdkhm-alamrykyt-ghda
                  - strong [ref=e341]: مقدمة 1-اليورو يرتفع قليلا قبل صدور بيانات التضخم الأمريكية غدا
              - generic [ref=e342]:
                - generic [ref=e343]:
                  - generic [ref=e345]: Reuters News
                  - generic [ref=e346]: 01:22 (UTC), 22 ديسمبر 2026
                - link "الدولار يحافظ على قوته قبيل قراءة رئيسية للتضخم الأمريكي" [ref=e347] [cursor=pointer]:
                  - /url: /ar-int/news/aldwlar-yhafz-ly-qwth-qbyl-qra-t-ryysyt-lltdkhm-alamryky
                  - strong [ref=e348]: الدولار يحافظ على قوته قبيل قراءة رئيسية للتضخم الأمريكي
              - generic [ref=e349]:
                - generic [ref=e350]:
                  - generic [ref=e352]: Reuters News
                  - generic [ref=e353]: 20:38 (UTC), 21 ديسمبر 2026
                - link "مقدمة 1-الدولار يتراجع مع صعود الأسهم لتحسن الرغبة في المخاطرة" [ref=e354] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-aldwlar-ytraj-m-s-wd-alashm-lthsn-alrghbt-fy-almkhatrt
                  - strong [ref=e355]: مقدمة 1-الدولار يتراجع مع صعود الأسهم لتحسن الرغبة في المخاطرة
              - generic [ref=e356]:
                - generic [ref=e357]:
                  - generic [ref=e359]: Reuters News
                  - generic [ref=e360]: 03:07 (UTC), 21 ديسمبر 2026
                - link "الدولار يتراجع مع تأهب المتعاملين لعطلة عيد الميلاد" [ref=e361] [cursor=pointer]:
                  - /url: /ar-int/news/aldwlar-ytraj-m-tahb-almt-amlyn-l-tlt-yd-almylad
                  - strong [ref=e362]: الدولار يتراجع مع تأهب المتعاملين لعطلة عيد الميلاد
              - generic [ref=e363]:
                - generic [ref=e364]:
                  - generic [ref=e366]: Reuters News
                  - generic [ref=e367]: 13:56 (UTC), 18 ديسمبر 2026
                - link "بعد هبوطها 46%.. مؤسسات مالية تقلص توقعات بتكوين لعام 2027" [ref=e368] [cursor=pointer]:
                  - /url: /ar-int/news/b-d-hbwtha-46-mwssat-malyt-tqls-twq-at-btkwyn-l-am-2027
                  - strong [ref=e369]: بعد هبوطها 46%.. مؤسسات مالية تقلص توقعات بتكوين لعام 2027
              - generic [ref=e370]:
                - generic [ref=e371]:
                  - generic [ref=e373]: Reuters News
                  - generic [ref=e374]: 01:30 (UTC), 18 ديسمبر 2026
                - link "الين يتراجع والدولار يتجه لتسجيل أطول سلسلة مكاسب منذ 2023" [ref=e375] [cursor=pointer]:
                  - /url: /ar-int/news/alyn-ytraj-waldwlar-ytjh-ltsjyl-atwl-slslt-mkasb-mndh-2023
                  - strong [ref=e376]: الين يتراجع والدولار يتجه لتسجيل أطول سلسلة مكاسب منذ 2023
        - complementary [ref=e377]:
          - generic [ref=e378]:
            - generic [ref=e380]:
              - strong [ref=e381]: الأسواق ذات الصلة
              - generic [ref=e385]:
                - button "الأكثر تداولًا" [ref=e386]: الأكثر تداولًا
                - button "الأسواق الصاروخية" [ref=e387] [cursor=pointer]: الأسواق الصاروخية
                - button "الأسواق المُنهارة" [ref=e388] [cursor=pointer]: الأسواق المُنهارة
                - button "الأكثر تقلبًا" [ref=e389] [cursor=pointer]: الأكثر تقلبًا
              - generic [ref=e390]:
                - generic [ref=e393]:
                  - generic [ref=e395]:
                    - link "Bitcoin/USD" [ref=e396] [cursor=pointer]:
                      - /url: /ar-int/markets/cryptocurrencies/bitcoin-to-us-dollar-alrsm-albyany
                    - generic [ref=e397]: "48135.20"
                  - button "تداول" [ref=e398] [cursor=pointer]
                - generic [ref=e400]:
                  - generic [ref=e401]:
                    - generic [ref=e403]:
                      - link "Ripple/USD" [ref=e404] [cursor=pointer]:
                        - /url: /ar-int/markets/cryptocurrencies/ripple-to-us-dollar-alrsm-albyany
                      - generic [ref=e405]: "0.76851"
                    - button "تداول" [ref=e406] [cursor=pointer]
                  - generic [ref=e407]:
                    - generic [ref=e409]: "-4.220%"
                    - img "Ripple to US Dollar" [ref=e413]
                - generic [ref=e416]:
                  - generic [ref=e418]:
                    - link "Ethereum/USD" [ref=e419] [cursor=pointer]:
                      - /url: /ar-int/markets/cryptocurrencies/ethereum-to-us-dollar-alrsm-albyany
                    - generic [ref=e420]: "1532.08"
                  - button "تداول" [ref=e421] [cursor=pointer]
                - generic [ref=e424]:
                  - generic [ref=e426]:
                    - link "Solana/USD" [ref=e427] [cursor=pointer]:
                      - /url: /ar-int/markets/cryptocurrencies/sol-to-us-dollar-alrsm-albyany-1
                    - generic [ref=e428]: "58.6112"
                  - button "تداول" [ref=e429] [cursor=pointer]
                - generic [ref=e432]:
                  - generic [ref=e434]:
                    - link "PEPE/USD" [ref=e435] [cursor=pointer]:
                      - /url: /ar-int/markets/cryptocurrencies/pepe-to-us-dollar-alrsm-albyany-1
                    - generic [ref=e436]:
                      - text: "0.0"
                      - subscript [ref=e437]: "5"
                      - text: "3752"
                  - button "تداول" [ref=e438] [cursor=pointer]
            - text: الأسعار الموضحة للأسهم هي أرقام استرشادية، وقد تختلف عن الأسعار اللحظية في السوق.
      - generic [ref=e439]:
        - generic [ref=e440]:
          - generic [ref=e442]:
            - heading "ملاحظات المستخدم وتقييماته" [level=2] [ref=e443]
            - generic [ref=e444]: تعرّف على آراء عملائنا من مختلف المستويات، من المبتدئين إلى الخبراء.
          - generic [ref=e445]:
            - region [ref=e446]:
              - generic [ref=e448]:
                - group [ref=e449]:
                  - link [ref=e450] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e453]: 2025-06-30
                    - strong [ref=e454]: K***** A*******
                    - paragraph [ref=e456]: سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة
                - group [ref=e458]:
                  - link [ref=e459] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e462]: 2025-06-21
                    - strong [ref=e463]: k*** H*****
                    - paragraph [ref=e465]: من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع
                - group [ref=e467]:
                  - link [ref=e468] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e471]: 2025-06-13
                    - strong [ref=e472]: ي **ن ***ل***
                    - paragraph [ref=e474]: اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️
                - group [ref=e476]:
                  - link [ref=e477] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e480]: 2025-06-13
                    - strong [ref=e481]: h*******_a****_l***
                    - paragraph [ref=e483]: سريع في تنفيذ الاوامر مع الوسيط
                - group [ref=e485]:
                  - link [ref=e486] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e489]: 2025-05-24
                    - strong [ref=e490]: A****
                    - paragraph [ref=e492]: اولا لان الايداع و السحب سلس جدأ و الاهم يمكن ان تربط المنصة مع منصة tradingView .
                - group [ref=e494]:
                  - link [ref=e495] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e498]: 2025-05-15
                    - strong [ref=e499]: T**** M*******
                    - paragraph [ref=e501]: كانت المتابعه من طرفكم اخ زويا اكثر من رائعه اشكرك على عملك الدرؤب على حل المشاكل الكبيره والصغيره واتمنى لك التوفيق والنجاح
                - group [ref=e503]:
                  - link [ref=e504] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e507]: 2025-05-06
                    - strong [ref=e508]: س ***س *****س***
                    - paragraph [ref=e510]: مصداقية بالتعامل للامانه وأفضل عرض للشاشه والتطبيق بوضوح
                - group [ref=e512]:
                  - link [ref=e513] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e516]: 2025-04-20
                    - strong [ref=e517]: J****M*
                    - paragraph [ref=e519]: سهوله التطبيق والسحب والايداع والمصداقيه
                - group [ref=e521]:
                  - link [ref=e522] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e525]: 2025-04-28
                    - strong [ref=e526]: M***** A*****
                    - paragraph [ref=e528]: من افضل التطبيقات الي مرت عليا جميل جدا سهل للمبتدئين والمعلمين تستطيع ايداع وسحب أموال بدون الرجوع الى اي تطبيقات اخرى تطبيق متكامل وتحت إشراف خدمة عملاء رائعه متفاهمه مع المستخدمين
                - group [ref=e530]:
                  - link [ref=e531] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e534]: 2025-04-01
                    - strong [ref=e535]: A**** S**** A***
                    - paragraph [ref=e537]: نشكر جهودكم الجبارة لجعل المواطنين تزداد ثقتهم في منصتكم الرائعة
                - group [ref=e539]:
                  - link [ref=e540] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e543]: 2025-03-25
                    - strong [ref=e544]: S*******
                    - paragraph [ref=e546]: افضل منصة تداول على الإطلاق سهولة التداول في المنصه وخدمة عملاء تتجاوب معك بسرعة وامان شكراً لكم جميعا فريق منصة كابيتل
                - group [ref=e548]:
                  - link [ref=e549] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e552]: 2025-03-08
                    - strong [ref=e553]: ل *لر***ي***
                    - paragraph [ref=e555]: كابيتال كوم عنوان الفخامه وجوهر الأناقه سعيد بالانضمام لموسوعتكم الماليه . دمتم بود
                - group [ref=e557]:
                  - link [ref=e558] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e561]: 2025-02-17
                    - strong [ref=e562]: m******* h****
                    - paragraph [ref=e564]: تطبيق جيد جدا وسهل الاستخدام انصح المبتدئين بتجربته.
                - group [ref=e566]:
                  - link [ref=e567] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e570]: 2025-02-09
                    - strong [ref=e571]: n**********
                    - paragraph [ref=e573]: صراحة برنامج رائع اشكر القائمين علية ومزيدا من التقدم
                - group "1 of 14" [ref=e575]:
                  - link "2025-06-30 K***** A******* سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة" [ref=e576] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e579]: 2025-06-30
                    - strong [ref=e580]: K***** A*******
                    - paragraph [ref=e582]: سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة
                - group "2 of 14" [ref=e584]:
                  - link "2025-06-21 k*** H***** من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع" [ref=e585] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e588]: 2025-06-21
                    - strong [ref=e589]: k*** H*****
                    - paragraph [ref=e591]: من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع
                - group "3 of 14" [ref=e593]:
                  - link "2025-06-13 ي **ن ***ل*** اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️" [ref=e594] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e597]: 2025-06-13
                    - strong [ref=e598]: ي **ن ***ل***
                    - paragraph [ref=e600]: اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️
                - group "4 of 14" [ref=e602]:
                  - link "2025-06-13 h*******_a****_l*** سريع في تنفيذ الاوامر مع الوسيط" [ref=e603] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e606]: 2025-06-13
                    - strong [ref=e607]: h*******_a****_l***
                    - paragraph [ref=e609]: سريع في تنفيذ الاوامر مع الوسيط
                - group [ref=e611]:
                  - link [ref=e612] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e615]: 2025-05-24
                    - strong [ref=e616]: A****
                    - paragraph [ref=e618]: اولا لان الايداع و السحب سلس جدأ و الاهم يمكن ان تربط المنصة مع منصة tradingView .
                - group [ref=e620]:
                  - link [ref=e621] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e624]: 2025-05-15
                    - strong [ref=e625]: T**** M*******
                    - paragraph [ref=e627]: كانت المتابعه من طرفكم اخ زويا اكثر من رائعه اشكرك على عملك الدرؤب على حل المشاكل الكبيره والصغيره واتمنى لك التوفيق والنجاح
                - group [ref=e629]:
                  - link [ref=e630] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e633]: 2025-05-06
                    - strong [ref=e634]: س ***س *****س***
                    - paragraph [ref=e636]: مصداقية بالتعامل للامانه وأفضل عرض للشاشه والتطبيق بوضوح
                - group [ref=e638]:
                  - link [ref=e639] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e642]: 2025-04-20
                    - strong [ref=e643]: J****M*
                    - paragraph [ref=e645]: سهوله التطبيق والسحب والايداع والمصداقيه
                - group [ref=e647]:
                  - link [ref=e648] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e651]: 2025-04-28
                    - strong [ref=e652]: M***** A*****
                    - paragraph [ref=e654]: من افضل التطبيقات الي مرت عليا جميل جدا سهل للمبتدئين والمعلمين تستطيع ايداع وسحب أموال بدون الرجوع الى اي تطبيقات اخرى تطبيق متكامل وتحت إشراف خدمة عملاء رائعه متفاهمه مع المستخدمين
                - group [ref=e656]:
                  - link [ref=e657] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e660]: 2025-04-01
                    - strong [ref=e661]: A**** S**** A***
                    - paragraph [ref=e663]: نشكر جهودكم الجبارة لجعل المواطنين تزداد ثقتهم في منصتكم الرائعة
                - group [ref=e665]:
                  - link [ref=e666] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e669]: 2025-03-25
                    - strong [ref=e670]: S*******
                    - paragraph [ref=e672]: افضل منصة تداول على الإطلاق سهولة التداول في المنصه وخدمة عملاء تتجاوب معك بسرعة وامان شكراً لكم جميعا فريق منصة كابيتل
                - group [ref=e674]:
                  - link [ref=e675] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e678]: 2025-03-08
                    - strong [ref=e679]: ل *لر***ي***
                    - paragraph [ref=e681]: كابيتال كوم عنوان الفخامه وجوهر الأناقه سعيد بالانضمام لموسوعتكم الماليه . دمتم بود
                - group [ref=e683]:
                  - link [ref=e684] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e687]: 2025-02-17
                    - strong [ref=e688]: m******* h****
                    - paragraph [ref=e690]: تطبيق جيد جدا وسهل الاستخدام انصح المبتدئين بتجربته.
                - group [ref=e692]:
                  - link [ref=e693] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e696]: 2025-02-09
                    - strong [ref=e697]: n**********
                    - paragraph [ref=e699]: صراحة برنامج رائع اشكر القائمين علية ومزيدا من التقدم
                - group [ref=e701]:
                  - link [ref=e702] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e705]: 2025-06-30
                    - strong [ref=e706]: K***** A*******
                    - paragraph [ref=e708]: سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة
                - group [ref=e710]:
                  - link [ref=e711] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e714]: 2025-06-21
                    - strong [ref=e715]: k*** H*****
                    - paragraph [ref=e717]: من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع
                - group [ref=e719]:
                  - link [ref=e720] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e723]: 2025-06-13
                    - strong [ref=e724]: ي **ن ***ل***
                    - paragraph [ref=e726]: اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️
                - group [ref=e728]:
                  - link [ref=e729] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e732]: 2025-06-13
                    - strong [ref=e733]: h*******_a****_l***
                    - paragraph [ref=e735]: سريع في تنفيذ الاوامر مع الوسيط
                - group [ref=e737]:
                  - link [ref=e738] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e741]: 2025-05-24
                    - strong [ref=e742]: A****
                    - paragraph [ref=e744]: اولا لان الايداع و السحب سلس جدأ و الاهم يمكن ان تربط المنصة مع منصة tradingView .
                - group [ref=e746]:
                  - link [ref=e747] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e750]: 2025-05-15
                    - strong [ref=e751]: T**** M*******
                    - paragraph [ref=e753]: كانت المتابعه من طرفكم اخ زويا اكثر من رائعه اشكرك على عملك الدرؤب على حل المشاكل الكبيره والصغيره واتمنى لك التوفيق والنجاح
                - group [ref=e755]:
                  - link [ref=e756] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e759]: 2025-05-06
                    - strong [ref=e760]: س ***س *****س***
                    - paragraph [ref=e762]: مصداقية بالتعامل للامانه وأفضل عرض للشاشه والتطبيق بوضوح
                - group [ref=e764]:
                  - link [ref=e765] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e768]: 2025-04-20
                    - strong [ref=e769]: J****M*
                    - paragraph [ref=e771]: سهوله التطبيق والسحب والايداع والمصداقيه
                - group [ref=e773]:
                  - link [ref=e774] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e777]: 2025-04-28
                    - strong [ref=e778]: M***** A*****
                    - paragraph [ref=e780]: من افضل التطبيقات الي مرت عليا جميل جدا سهل للمبتدئين والمعلمين تستطيع ايداع وسحب أموال بدون الرجوع الى اي تطبيقات اخرى تطبيق متكامل وتحت إشراف خدمة عملاء رائعه متفاهمه مع المستخدمين
                - group [ref=e782]:
                  - link [ref=e783] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e786]: 2025-04-01
                    - strong [ref=e787]: A**** S**** A***
                    - paragraph [ref=e789]: نشكر جهودكم الجبارة لجعل المواطنين تزداد ثقتهم في منصتكم الرائعة
                - group [ref=e791]:
                  - link [ref=e792] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e795]: 2025-03-25
                    - strong [ref=e796]: S*******
                    - paragraph [ref=e798]: افضل منصة تداول على الإطلاق سهولة التداول في المنصه وخدمة عملاء تتجاوب معك بسرعة وامان شكراً لكم جميعا فريق منصة كابيتل
                - group [ref=e800]:
                  - link [ref=e801] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e804]: 2025-03-08
                    - strong [ref=e805]: ل *لر***ي***
                    - paragraph [ref=e807]: كابيتال كوم عنوان الفخامه وجوهر الأناقه سعيد بالانضمام لموسوعتكم الماليه . دمتم بود
                - group [ref=e809]:
                  - link [ref=e810] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e813]: 2025-02-17
                    - strong [ref=e814]: m******* h****
                    - paragraph [ref=e816]: تطبيق جيد جدا وسهل الاستخدام انصح المبتدئين بتجربته.
                - group [ref=e818]:
                  - link [ref=e819] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e822]: 2025-02-09
                    - strong [ref=e823]: n**********
                    - paragraph [ref=e825]: صراحة برنامج رائع اشكر القائمين علية ومزيدا من التقدم
              - generic:
                - button "Go to last slide" [ref=e827] [cursor=pointer]
                - button "Next slide" [ref=e828] [cursor=pointer]
            - paragraph [ref=e829]: نستعرض هنا التقييمات المميزة ذات 4 و5 نجوم. حرصًا على خصوصية عملائنا، تم إخفاء التفاصيل الشخصية للمستخدمين عن عمد تماشيًا مع متطلبات لائحة حماية البيانات العامة (GDPR)
          - generic [ref=e831]:
            - link "4.5" [ref=e832] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e835]: "4.5"
            - link "التقييمات والمراجعات 4.7" [ref=e838] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e840]: التقييمات والمراجعات
              - strong [ref=e842]: "4.7"
            - link "التقييمات والمراجعات 4.6" [ref=e845] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e847]: التقييمات والمراجعات
              - strong [ref=e849]: "4.6"
            - link "4.6" [ref=e852] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e855]: "4.6"
        - generic [ref=e859]:
          - heading "ثلاث خطوات للبدء" [level=2] [ref=e861]
          - generic [ref=e862]:
            - button "1. أنشئ حسابك (وفقًا لمعايير الأهلية)" [ref=e864] [cursor=pointer]
            - generic [ref=e867]: 1. أنشئ حسابك (وفقًا لمعايير الأهلية)
            - generic [ref=e868]: 2. أودع الأموال بالشروط التي تناسبك
            - generic [ref=e869]: 3. ابدأ عندما تكون مستعدًا
  - contentinfo [ref=e871]:
    - generic [ref=e872]:
      - link "Capital.com" [ref=e873] [cursor=pointer]:
        - /url: /ar-int
        - img [ref=e874]
      - generic [ref=e878]:
        - link [ref=e879] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e880] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e881] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e882] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e883] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e884] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e885]:
        - link "App Store" [ref=e886] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e887] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e888] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=72eb10a4-e84a-4350-93db-0bcd95ed9d33&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e889]:
      - generic [ref=e890]:
        - generic [ref=e891]:
          - generic [ref=e892]:
            - generic [ref=e893]: "البلد / المنطقة:"
            - button "Egypt" [ref=e894] [cursor=pointer]:
              - generic [ref=e896]: Egypt
          - generic [ref=e897]: •
          - generic [ref=e898]:
            - generic [ref=e899]: "اللغة:"
            - button "Arabic" [ref=e900] [cursor=pointer]:
              - generic [ref=e901]: Arabic
        - generic [ref=e902]:
          - generic [ref=e903]: "كما يمكنك الاتصال بنا على:"
          - link "+442080733333" [ref=e906] [cursor=pointer]:
            - /url: tel:+442080733333
            - strong [ref=e907]: "+442080733333"
            - strong
          - generic [ref=e908]: •
          - link "support@capital.com" [ref=e910] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e911]: support@capital.com
      - generic [ref=e912]:
        - generic [ref=e913]:
          - strong [ref=e915]: التداول
          - generic [ref=e916]:
            - generic [ref=e917]:
              - generic [ref=e918]: التداول
              - generic [ref=e919]:
                - generic [ref=e920]:
                  - link "تداول عقود الفروقات" [ref=e921] [cursor=pointer]:
                    - /url: /ar-int/ways-to-trade/cfd-trading
                  - link "حاسبة عقود الفروقات" [ref=e924] [cursor=pointer]:
                    - /url: /ar-int/ways-to-trade/cfd-trading/cfd-calculator
                - link "احصل على حساب تجريبي" [ref=e926] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/demo-account
                - link "احصل على حسابك الاحترافي" [ref=e928] [cursor=pointer]:
                  - /url: /ar-int/professional
                - link "الاسترداد النقدي" [ref=e930] [cursor=pointer]:
                  - /url: /ar-int/ways-to-trade/rebates
            - generic [ref=e931]:
              - generic [ref=e932]: المنصات
              - generic [ref=e933]:
                - link "منصة الويب" [ref=e935] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/web-platform
                - link "تطبيق الجوّال" [ref=e937] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mobile-apps
            - generic [ref=e938]:
              - generic [ref=e939]: التكاملات
              - generic [ref=e940]:
                - link "TradingView" [ref=e942] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/trading-view
                - link "MT4" [ref=e944] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mt4
                - link "MT5" [ref=e946] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mt5
                - link "الدمج مع الذكاء الاصطناعي" [ref=e948] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/ai-integration
            - generic [ref=e949]:
              - generic [ref=e950]: تعلّم التداول
              - generic [ref=e951]:
                - link "استراتيجيات التداول" [ref=e953] [cursor=pointer]:
                  - /url: /ar-int/learn/trading-strategies
                - link "التحليل الفني" [ref=e955] [cursor=pointer]:
                  - /url: /ar-int/learn/technical-analysis
                - link "سيكولوجية التداول" [ref=e957] [cursor=pointer]:
                  - /url: /ar-int/learn/trading-psychology
                - generic [ref=e958]:
                  - link "تعلّم التداول" [ref=e959] [cursor=pointer]:
                    - /url: /ar-int/learn
                  - link "التداول على الطروحات العامة الأولية (IPO)" [ref=e962] [cursor=pointer]:
                    - /url: /ar-int/learn/ipo
                - link "أدلة السوق" [ref=e964] [cursor=pointer]:
                  - /url: /ar-int/learn/market-guides
        - generic [ref=e965]:
          - strong [ref=e967]: الأسواق
          - generic [ref=e968]:
            - generic [ref=e969]:
              - generic [ref=e970]: أسواقنا
              - generic [ref=e971]:
                - link "الأسواق" [ref=e973] [cursor=pointer]:
                  - /url: /ar-int/markets
                - link "الأسهم" [ref=e975] [cursor=pointer]:
                  - /url: /ar-int/markets/shares
                - link "الفوركس" [ref=e977] [cursor=pointer]:
                  - /url: /ar-int/markets/forex
                - link "المؤشرات" [ref=e979] [cursor=pointer]:
                  - /url: /ar-int/markets/indices
                - link "السلع" [ref=e981] [cursor=pointer]:
                  - /url: /ar-int/markets/commodities
                - link "العملات المشفّرة" [ref=e983] [cursor=pointer]:
                  - /url: /ar-int/markets/cryptocurrencies
                - link "السندات" [ref=e985] [cursor=pointer]:
                  - /url: /ar-int/markets/bonds
                - link "أسعار الفائدة" [ref=e987] [cursor=pointer]:
                  - /url: /ar-int/markets/interest-rates
            - generic [ref=e988]:
              - generic [ref=e989]: معلومات السوق
              - link "تحليل السوق" [ref=e992] [cursor=pointer]:
                - /url: /ar-int/analysis
        - link "التسعير" [ref=e995] [cursor=pointer]:
          - /url: /ar-int/ways-to-trade/fees-and-charges
          - strong [ref=e996]: التسعير
        - generic [ref=e997]:
          - strong [ref=e999]: من نحن
          - generic [ref=e1000]:
            - generic [ref=e1001]:
              - generic [ref=e1002]: من نحن
              - generic [ref=e1003]:
                - link "من نحن" [ref=e1005] [cursor=pointer]:
                  - /url: /ar-int/about-us
                - link "مكاتبنا" [ref=e1007] [cursor=pointer]:
                  - /url: /ar-int/about-us/our-offices
                - link "هل capital.com آمن؟" [ref=e1009] [cursor=pointer]:
                  - /url: /ar-int/security-measures
                - link "نموذج أعمالنا" [ref=e1011] [cursor=pointer]:
                  - /url: /ar-int/about-us/how-capital-makes-money
            - generic [ref=e1012]:
              - generic [ref=e1013]: اعمل معنا
              - generic [ref=e1014]:
                - link "برامج الشراكة" [ref=e1016] [cursor=pointer]:
                  - /url: /ar-int/partnerships
                - link "دعوة الأصدقاء" [ref=e1018] [cursor=pointer]:
                  - /url: /ar-int/refer-a-friend
            - generic [ref=e1019]:
              - generic [ref=e1020]: المساعدة
              - generic [ref=e1021]:
                - link "مركز المساعدة" [ref=e1023] [cursor=pointer]:
                  - /url: /ar-int/help
                - link "تعرّض العملاء للمخاطر" [ref=e1025] [cursor=pointer]:
                  - /url: /ar-int/help/client-vulnerability
                - link "تواصل معنا" [ref=e1027] [cursor=pointer]:
                  - /url: /ar-int/contact-us
            - generic [ref=e1028]:
              - generic [ref=e1029]: قانوني
              - generic [ref=e1030]:
                - link "الشروط والسياسات" [ref=e1032] [cursor=pointer]:
                  - /url: /ar-int/terms-and-policies
                - link "الشكاوى" [ref=e1034] [cursor=pointer]:
                  - /url: /ar-int/help/complaints
    - generic [ref=e1036]:
      - paragraph [ref=e1037]:
        - text: عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاطر عالية قد تؤدي إلى خسارة سريعة للأموال بسبب الرافعة المالية..
        - generic [ref=e1038]:
          - generic [ref=e1039]:
            - strong [ref=e1040]: وتجدر الإشارة إلى أن %80.96 من حسابات المستثمرين الأفراد تخسر الأموال عند تداول عقود الفروقات مع مقدم الخدمة هذا
            - text: .
          - text: يجب أن تفكر مليّا فيما إذا كنت قادرًا على تحمّل مخاطر عالية قد تؤدي إلى خسارة أموالك. يُرجى قراءة بيان الإفصاح عن المخاطر الخاص بنا بعناية
      - paragraph
      - paragraph [ref=e1041]: شركة Capital Com Online Investments Ltd هي شركة ذات مسؤولية محدودة تحمل رقم 209236B، وهي مُسجلة في كومنولث جزر البهاما ومُرخصة من قبل هيئة الأوراق المالية في جزر البهاما تحت رقم ترخيص SIA-F245. يقع المكتب المُسجّل للشركة في 3 بايسايد إكزكيوتيف بارك، شارع بليك-ويست باي، ص. ب. 13012، ناسو، جزر البهاما.
    - generic [ref=e1042]:
      - paragraph [ref=e1043]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e1044]:
        - link "خريطة الموقع" [ref=e1045] [cursor=pointer]:
          - /url: /ar-int/sitemap
        - link "إعدادات ملفات تعريف الارتباط" [ref=e1046] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /ar-int
        - link "الشروط والسياسات" [ref=e1047] [cursor=pointer]:
          - /url: /ar-int/terms-and-policies
        - link "إجراءات تقديم الشكاوى (SCB)" [ref=e1048] [cursor=pointer]:
          - /url: /ar-int/help/complaints
  - button [ref=e1049] [cursor=pointer]
  - alert [ref=e1051]: الرسم البياني لأسعار BTC/USD | سعر Bitcoin to US Dollar المباشر | Capital.com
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