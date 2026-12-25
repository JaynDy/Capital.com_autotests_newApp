# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> markets page | tradingInstrument | longPositionGoToPlatformBtn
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
      - <span>علاوة أمر وقف الخسارة المضمون</span> from <tr>…</tr> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span>علاوة أمر وقف الخسارة المضمون</span> from <tr>…</tr> subtree intercepts pointer events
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
      - <span>علاوة أمر وقف الخسارة المضمون</span> from <tr>…</tr> subtree intercepts pointer events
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
        - link "السلع" [ref=e49] [cursor=pointer]:
          - /url: /ar-int/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e50]:
      - generic [ref=e53]:
        - generic [ref=e55]:
          - heading "تداول Gold Spot عقد الفروقات" [level=1] [ref=e57]
          - button "أضف إلى اللائحة المفضلة" [ref=e58] [cursor=pointer]: أضف إلى اللائحة المفضلة
        - generic [ref=e59]:
          - generic [ref=e61]:
            - strong [ref=e62]: السوق غير متاح في الوقت الحالي
            - generic [ref=e63]: يتم عرض معلومات السوق
          - generic [ref=e68]:
            - strong [ref=e69]: شروط التداول
            - table [ref=e70]:
              - rowgroup [ref=e71]:
                - 'row "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات" [ref=e72]':
                  - 'cell "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات" [ref=e73]':
                    - generic [ref=e74]:
                      - generic [ref=e75] [cursor=pointer]:
                        - generic [ref=e77]: النوع
                        - generic [ref=e80]:
                          - generic [ref=e81]: هذا السوق المالي متاح للتداول من خلال عقود الفروقات.
                          - generic [ref=e82]:
                            - generic [ref=e83]: "اعرف المزيد عن:"
                            - link "عقود الفروقات" [ref=e84]:
                              - /url: /ar-int/ways-to-trade/cfd-trading
                              - generic [ref=e85]: عقود الفروقات
                      - generic [ref=e86]: عقد الفروقات
                - row "السبريد 0.5" [ref=e87]:
                  - cell "السبريد" [ref=e88]
                  - cell "0.5" [ref=e89]
                - row "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00411 % (-$4.11) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة -0.00411%" [ref=e90]:
                  - cell "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00411 % (-$4.11) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة" [ref=e91]:
                    - generic [ref=e92] [cursor=pointer]:
                      - generic [ref=e94]: رسوم تمويل التبييت لصفقات الشراء
                      - generic [ref=e96]:
                        - strong [ref=e97]: رسوم تمويل التبييت لصفقات الشراء
                        - table [ref=e99]
                        - separator [ref=e100]
                        - generic [ref=e101]:
                          - table [ref=e102]:
                            - rowgroup [ref=e103]:
                              - row "الهامش. استثمارك $1,000.00" [ref=e104]:
                                - cell "الهامش. استثمارك" [ref=e105]:
                                  - generic [ref=e106]: الهامش. استثمارك
                                - cell "$1,000.00" [ref=e108]
                              - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00411 % (-$4.11)" [ref=e109]:
                                - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة" [ref=e110]:
                                  - generic [ref=e111]:
                                    - text: رسوم التبييت
                                    - generic [ref=e113]: الرسوم من قيمة الصفقة الكاملة
                                - cell "-0.00411 % (-$4.11)" [ref=e114]:
                                  - generic [ref=e115]: "-0.00411 %"
                                  - generic [ref=e116]: (-$4.11)
                          - paragraph [ref=e117]:
                            - strong [ref=e118]: حجم الصفقة بالرافعة المالية ~$100,000.00
                          - paragraph [ref=e119]:
                            - strong [ref=e120]: الأموال من الرافعة المالية ~ دولار$99,000.00
                        - separator [ref=e121]
                        - link "انتقل إلى المنصة" [ref=e123]:
                          - /url: ""
                          - generic [ref=e124]: انتقل إلى المنصة
                  - cell "-0.00411%" [ref=e125]:
                    - generic [ref=e126]: "-0.00411%"
                - row "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00411 % (-$4.11) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة -0.00411%" [ref=e127]:
                  - cell "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00411 % (-$4.11) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة" [ref=e128]:
                    - generic [ref=e129] [cursor=pointer]:
                      - generic [ref=e131]: رسوم تمويل التبييت لصفقات البيع على المكشوف
                      - generic [ref=e133]:
                        - strong [ref=e134]: رسوم تمويل التبييت لصفقات البيع على المكشوف
                        - table [ref=e136]
                        - separator [ref=e137]
                        - generic [ref=e138]:
                          - table [ref=e139]:
                            - rowgroup [ref=e140]:
                              - row "الهامش. استثمارك $1,000.00" [ref=e141]:
                                - cell "الهامش. استثمارك" [ref=e142]:
                                  - generic [ref=e143]: الهامش. استثمارك
                                - cell "$1,000.00" [ref=e145]
                              - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00411 % (-$4.11)" [ref=e146]:
                                - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة" [ref=e147]:
                                  - generic [ref=e148]:
                                    - text: رسوم التبييت
                                    - generic [ref=e150]: الرسوم من قيمة الصفقة الكاملة
                                - cell "-0.00411 % (-$4.11)" [ref=e151]:
                                  - generic [ref=e152]: "-0.00411 %"
                                  - generic [ref=e153]: (-$4.11)
                          - paragraph [ref=e154]:
                            - strong [ref=e155]: حجم الصفقة بالرافعة المالية ~$100,000.00
                          - paragraph [ref=e156]:
                            - strong [ref=e157]: الأموال من الرافعة المالية ~ دولار$99,000.00
                        - separator [ref=e158]
                        - link "انتقل إلى المنصة" [ref=e160]:
                          - /url: ""
                          - generic [ref=e161]: انتقل إلى المنصة
                  - cell "-0.00411%" [ref=e162]:
                    - generic [ref=e163]: "-0.00411%"
                - row "وقت تعديل رسوم التبييت 22:00 (UTC)" [ref=e164]:
                  - cell "وقت تعديل رسوم التبييت" [ref=e165]
                  - cell "22:00 (UTC)" [ref=e166]
                - row "العملة USD" [ref=e167]:
                  - cell "العملة" [ref=e168]
                  - cell "USD" [ref=e169]
                - row "الحد الأدنى للكمية المتداولة 0.01" [ref=e170]:
                  - cell "الحد الأدنى للكمية المتداولة" [ref=e171]
                  - cell "0.01" [ref=e172]
                - row "الهامش 1.00%" [ref=e173]:
                  - cell "الهامش" [ref=e174]
                  - cell "1.00%" [ref=e175]:
                    - generic [ref=e176]: 1.00%
                - row "بورصة الأسهم" [ref=e177]:
                  - cell "بورصة الأسهم" [ref=e178]
                  - cell [ref=e179]
                - row "عمولة الصفقة1 0%" [ref=e180]:
                  - cell "عمولة الصفقة1" [ref=e181]:
                    - text: عمولة الصفقة
                    - superscript [ref=e182]: "1"
                  - cell "0%" [ref=e183]
                - row "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل. 0.03%" [ref=e184]:
                  - cell "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل." [ref=e185]:
                    - generic [ref=e186] [cursor=pointer]:
                      - generic [ref=e188]: علاوة أمر وقف الخسارة المضمون
                      - generic [ref=e191]: يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل.
                  - cell "0.03%" [ref=e192]:
                    - generic [ref=e193]: 0.03%
            - paragraph [ref=e194]:
              - generic [ref=e195]:
                - superscript [ref=e196]: "1"
                - text: إن الرسوم التي نتقاضاها مقابل تنفيذ صفقاتك هي السبريد، أي الفرق بين سعري الشراء والبيع. يُرجى مراجعة قسم
                - link "التكاليف والرسوم" [ref=e197] [cursor=pointer]:
                  - /url: https://capital.com/ar-int/ways-to-trade/fees-and-charges
                - text: على موقعنا لمزيد من المعلومات
      - generic [ref=e199]:
        - main [ref=e200]:
          - generic [ref=e202]:
            - heading "تداول Gold Spot" [level=2] [ref=e203]
            - paragraph [ref=e204]: الذهب معدن ثمين لامع يتميز بخصائص فريدة عديدة. فهو جاذب في لونه ولمعانه، قابل للطرق بدرجة عالية، متين، وغالبًا ما يوجد في الطبيعة بشكل نقي نسبيًا. وتتجاوز قيمة الذهب استخدامه الصناعي بكثير، إذ يُعد من أكثر السلع المعدنية تداولًا على مستوى العالم.
            - paragraph [ref=e205]: يتميز الذهب بارتباط أقل مع العديد من فئات الأصول الأخرى، مما يجعله أصلًا يُستخدم أحيانًا ضمن استراتيجيات التنويع. وعلى مدى عقود، جذب هذا المعدن مستثمرين دوليين يسعون لتحقيق التوازن في محافظهم والتحوط في سياقات سوقية مختلفة، لا سيما خلال فترات عدم الاستقرار المالي أو التضخم أو الانكماش أو انخفاض قيمة العملة. وبالمقارنة مع المعادن الثمينة الأخرى المستخدمة في الاستثمار، يُنظر إلى الذهب غالبًا كملاذ آمن، مع أن سعره قد ينخفض أيضًا، وهذه الخاصية لا تضمن الحماية من الخسائر.
            - paragraph [ref=e206]: كما هو الحال في معظم السلع، فإن سعر Gold Spot يتحدد بقوانين العرض والطلب.
            - paragraph [ref=e207]: تُعد رواسب الذهب نادرة ويصعب العثور عليها، مما يجعل استخراجه من المناجم عملية تستغرق وقتًا طويلًا ومكلفة. وتُعد الصين وأستراليا وروسيا والولايات المتحدة وكندا وإندونيسيا وبيرو وجنوب أفريقيا من أكبر الدول المنتجة لهذا المعدن في العالم.
            - paragraph [ref=e208]: ومع ذلك، لا تزال معظم كميات الذهب التي استُخرجت على مر التاريخ موجودة في شكل يمكن الوصول إليه، مثل المجوهرات أو السبائك، ويمكن إعادتها إلى السوق. ونظرًا للكمية الكبيرة من المعدن المخزّنة فوق سطح الأرض مقارنة بإنتاجه السنوي، فإن سعر الذهب يتأثر بشكل خاص بتغيرات المعنويات السائدة في السوق، وكذلك بالعرض والطلب وعوامل سوقية أخرى.
            - paragraph [ref=e209]: يخضع سوق الذهب للمضاربة والتقلبات كما هو الحال في أي سوق آخر. ويظل الطلب على المجوهرات مستقرًا إلى حد كبير. ومع ذلك، قد تؤدي فترات التراجع الاقتصادي إلى انخفاض مؤقت في الطلب من هذا القطاع.
            - heading "تداول عقود الفروقات (CFD) على Gold Spot (Gold)" [level=3] [ref=e210]
            - paragraph [ref=e211]: "يُعد Gold Spot (الرمز: Gold) أداة سوق سلعية تعكس سعر مادة خام أو مورد طبيعي محدد. وعلى Capital.com، يمكن تداوله في صورة عقد فروقات (CFD)، وهو ما يتيح لك المضاربة على تغيرات السعر دون امتلاك الأصل المادي فعليًا. وهذا يعني أنه يمكنك فتح مركز شراء (long) أو بيع (short) حسب توقعاتك لحركة السوق.*"
            - paragraph [ref=e212]: يتابع كثير من المتداولين سعر Gold Spot اليوم للبقاء على دراية بالتحولات قصيرة المدى في معنويات السوق.
            - paragraph [ref=e213]: "*يتم تداول عقود الفروقات (CFDs) بالهامش. وتؤدي الرافعة المالية إلى تضخيم الأرباح والخسائر على حد سواء."
            - heading "سعر Gold Spot اليوم" [level=3] [ref=e214]
            - paragraph [ref=e215]: يتم تسعير هذه الأداة بالدولار ($)، وهي تتداول حاليًا عند مستوى يقارب 4137.48.
            - heading "نظرة عامة على السعر المباشر" [level=4] [ref=e216]
            - paragraph [ref=e217]: فيما يلي نظرة عامة على سعر Gold Spot الحالي ونطاقات التداول الأخيرة.
            - list [ref=e218]:
              - listitem [ref=e219]: "• النطاق اليومي: 4131.08 – 4169.76"
              - listitem [ref=e220]: "• الحركة اليومية: -30.13 (-0.7236%)"
              - listitem [ref=e221]: "• النطاق الأسبوعي: 4103.38 – 4226.14"
              - listitem [ref=e222]: "• النطاق الشهري: 4103.38 – 4442.8"
              - listitem [ref=e223]: "• النطاق السنوي: 3886.57 – 5595.25"
            - heading "لماذا تتداول عقود الفروقات على السلع لسعر Gold Spot مع Capital.com؟" [level=3] [ref=e224]
            - paragraph [ref=e225]: توفّر Capital.com أدوات وميزات لتحليل أسعار السوق المباشرة.
            - heading "أدوات رسوم بيانية وتحليل متقدمة" [level=4] [ref=e226]
            - paragraph [ref=e227]: استخدم أدوات تفاعلية لدراسة الرسم البياني لسعر Gold Spot بالتفصيل.
            - list [ref=e228]:
              - listitem [ref=e229]: • الوصول إلى 100 مؤشر فني
              - listitem [ref=e230]: • الاختيار من بين 12 نوعًا من الرسوم البيانية
              - listitem [ref=e231]: • تحليل سريع باستخدام أدوات رسوم بيانية تفاعلية
            - heading "تنوع واسع في الأسواق" [level=4] [ref=e232]
            - paragraph [ref=e233]: "انضم إلى أكثر من 880,000 متداول حول العالم، واستكشف أكثر من:"
            - list [ref=e234]:
              - listitem [ref=e235]: • 4,500 عقد فروقات على الأسهم
              - listitem [ref=e236]: • 65 عقد فروقات على السلع
              - listitem [ref=e237]: • 35 عقد فروقات على المؤشرات
              - listitem [ref=e238]: • 120 زوجًا من أزواج الفوركس
            - heading "منصات مقيّمة من المستخدمين" [level=4] [ref=e239]
            - list [ref=e240]:
              - listitem [ref=e241]: "• تقييم TradingView: 4.6"
              - listitem [ref=e242]: "• تقييم App Store: 4.7"
              - listitem [ref=e243]: "• تقييم Google Play: 4.6"
              - listitem [ref=e244]: "• تقييم Trustpilot: 4.6"
            - heading "ما العوامل التي تؤثر على سعر Gold Spot؟" [level=3] [ref=e245]
            - paragraph [ref=e246]: "قد يتأثر سعر Gold Spot (Gold) بعدة عوامل سوقية، من بينها:"
            - list [ref=e247]:
              - listitem [ref=e248]: • ديناميكيات العرض والطلب
              - listitem [ref=e249]: • الأوضاع الاقتصادية العالمية
              - listitem [ref=e250]: • الأحداث الجيوسياسية التي تؤثر على الإنتاج أو النقل
              - listitem [ref=e251]: • الاتجاهات الموسمية
              - listitem [ref=e252]: • معنويات السوق ومدى تقبّل المخاطر
              - listitem [ref=e253]: • تقلبات أسعار العملات
            - paragraph [ref=e254]: وقد تتفاعل هذه العوامل فيما بينها بطرق معقدة، بما يساهم في تحركات قصيرة المدى واتجاهات أطول مدى على حد سواء.
            - heading "توقعات سعر Gold Spot" [level=3] [ref=e255]
            - paragraph [ref=e256]: عادةً ما تشير توقعات سعر Gold Spot إلى الأخبار الأخيرة وتحديثات الشركات والعوامل الاقتصادية الأوسع، بدلًا من مستويات سعرية ثابتة. يستخدم بعض المتداولين مزيجًا من التحليل الفني والرؤى الأساسية لتقييم التحركات المحتملة للسعر في المستقبل. ومع ذلك، غالبًا ما تكون توقعات المحللين غير دقيقة، والأداء السابق ليس مؤشرًا موثوقًا على النتائج المستقبلية.
            - paragraph [ref=e257]: وبدلًا من الاعتماد على رؤية واحدة، يتابع بعض المتداولين التحليلات المستمرة والبيانات اللحظية. وقد تتغير التحليلات والبيانات السوقية بمرور الوقت، ولا تُعد مؤشرًا موثوقًا على الأداء المستقبلي.
            - heading "كيفية تداول عقود الفروقات على سلعة Gold Spot" [level=3] [ref=e258]
            - paragraph [ref=e259]: "باستخدام عقود الفروقات (CFDs)، يمكنك التداول دون امتلاك السلعة المادية الأساسية:"
            - list [ref=e260]:
              - listitem [ref=e261]: • ترتفع قيمة مركز الشراء (long) إذا ارتفع السعر
              - listitem [ref=e262]: • ترتفع قيمة مركز البيع (short) إذا انخفض السعر
            - paragraph [ref=e263]: تضخّم الرافعة المالية الأرباح والخسائر على حد سواء.
            - heading "مخاطر تداول عقود الفروقات على السلع" [level=3] [ref=e264]
            - paragraph [ref=e265]: "تشمل المخاطر الرئيسية:"
            - list [ref=e266]:
              - listitem [ref=e267]: • التقلبات العالية في السوق
              - listitem [ref=e268]: • الرافعة المالية التي تضخّم الخسائر والأرباح على حد سواء
              - listitem [ref=e269]: • تكاليف التمويل عند الاحتفاظ بالمراكز لليوم التالي (overnight)
              - listitem [ref=e270]: • عدم امتلاك السلعة الأساسية
          - generic [ref=e272]:
            - heading "أحدث مقالات السلع" [level=2] [ref=e275]
            - generic [ref=e276]:
              - link [ref=e277] [cursor=pointer]:
                - /url: /ar-int/analysis/gold-april62026-2
              - generic [ref=e279]:
                - link "تداول الذهب مع وصوله إلى مستوى 4,700 دولار" [ref=e280] [cursor=pointer]:
                  - /url: /ar-int/analysis/gold-april62026-2
                - generic [ref=e281]: لا تزال النظرة الفنية متقلبة في ظل التطورات الجيوسياسية، بينما تعكس معنويات السوق ميلاً قوياً إلى الشراء يصل إلى مستويات مرتفعة أو متطرفة لدى المتداولين بمختلف فئاتهم.
                - generic [ref=e282]: 08:45, 7 أبريل 2026
            - generic [ref=e283]:
              - link "التداول على الذهب بالتزامن مع اختراقه لمستوى 4,400 دولار" [ref=e284] [cursor=pointer]:
                - /url: /ar-int/analysis/gold-dec222025-2
                - img "التداول على الذهب بالتزامن مع اختراقه لمستوى 4,400 دولار" [ref=e286]
              - generic [ref=e287]:
                - link "التداول على الذهب بالتزامن مع اختراقه لمستوى 4,400 دولار" [ref=e288] [cursor=pointer]:
                  - /url: /ar-int/analysis/gold-dec222025-2
                - generic [ref=e289]: تظل النظرة الفنية متقلبة على صعيد المعادن النفيسة والذهب ليس استثناءً، حيث يتجه غالبية العملاء والمضاربين في تقرير CoT نحو الشراء.
                - generic [ref=e290]: 08:56, 22 ديسمبر 2025
            - generic [ref=e291]:
              - link "التداول على الذهب في ظل نظرة فنية متقلّبة" [ref=e292] [cursor=pointer]:
                - /url: /ar-int/analysis/gold-october232025-2
                - img "التداول على الذهب في ظل نظرة فنية متقلّبة" [ref=e294]
              - generic [ref=e295]:
                - link "التداول على الذهب في ظل نظرة فنية متقلّبة" [ref=e296] [cursor=pointer]:
                  - /url: /ar-int/analysis/gold-october232025-2
                - generic [ref=e297]: "النظرة الفنية: انتقال إلى وضع \"التقلب\" قبل الهبوط الأخير يوم الثلاثاء"
                - generic [ref=e298]: 10:58, 23 أكتوبر 2025
            - generic [ref=e299]:
              - 'link "توقعات الذهب: أهداف سعرية من مصادر مستقلة" [ref=e300] [cursor=pointer]':
                - /url: /ar-int/analysis/gold-price-forecast
                - 'img "توقعات الذهب: أهداف سعرية من مصادر مستقلة" [ref=e302]'
              - generic [ref=e303]:
                - 'link "توقعات الذهب: أهداف سعرية من مصادر مستقلة" [ref=e304] [cursor=pointer]':
                  - /url: /ar-int/analysis/gold-price-forecast
                - generic [ref=e305]: يتداول الذهب (XAU/USD) حاليًا عند 3,982.94 دولار أمريكي (اعتبارًا من الساعة 6:12 مساءً بتوقيت UTC، بتاريخ 7 أكتوبر 2025)، بعد أن تجاوز حاجز 4,000 دولار للأونصة للمرة الأولى خلال الجلسة.
                - generic [ref=e306]: 16:16, 10 أكتوبر 2025
          - generic [ref=e308]:
            - strong [ref=e310]: أخبار مشابهة
            - generic [ref=e312]:
              - generic [ref=e313]:
                - generic [ref=e316]: Reuters News
                - link "رابطة سوق السبائك في لندن تعيد إتاحة الوصول إلى بوابة بيانات المعادن النفيسة بعد تحقيق" [ref=e317] [cursor=pointer]:
                  - /url: /ar-int/news/rabtt-swq-alsbayk-fy-lndn-t-yd-ataht-alwswl-aly-bwabt
                  - strong [ref=e318]: رابطة سوق السبائك في لندن تعيد إتاحة الوصول إلى بوابة بيانات المعادن النفيسة بعد تحقيق
              - generic [ref=e319]:
                - generic [ref=e320]:
                  - generic [ref=e322]: Reuters News
                  - generic [ref=e323]: 07:24 (UTC), 24 ديسمبر 2026
                - link "مقدمة 1-الذهب يتحول للارتفاع مع توقف صعود الدولار" [ref=e324] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-aldhhb-ythwl-llartfa-m-twqf-s-wd-aldwlar
                  - strong [ref=e325]: مقدمة 1-الذهب يتحول للارتفاع مع توقف صعود الدولار
              - generic [ref=e326]:
                - generic [ref=e327]:
                  - generic [ref=e329]: Reuters News
                  - generic [ref=e330]: 01:30 (UTC), 24 ديسمبر 2026
                - link "الذهب ينخفض مع تزايد التوقعات برفع الفائدة الأمريكية" [ref=e331] [cursor=pointer]:
                  - /url: /ar-int/news/aldhhb-ynkhfd-m-tzayd-altwq-at-brf-alfaydt-alamrykyt
                  - strong [ref=e332]: الذهب ينخفض مع تزايد التوقعات برفع الفائدة الأمريكية
              - generic [ref=e333]:
                - generic [ref=e334]:
                  - generic [ref=e336]: Reuters News
                  - generic [ref=e337]: 20:25 (UTC), 23 ديسمبر 2026
                - link "قتلى ومفقودون وعمال محاصرون..أمطار \"النينيو\" تضرب أمريكا الجنوبية" [ref=e338] [cursor=pointer]:
                  - /url: /ar-int/news/qtly-wmfqwdwn-w-mal-mhasrwn-amtar-alnynyw-tdrb-amryka-aljnwbyt
                  - strong [ref=e339]: قتلى ومفقودون وعمال محاصرون..أمطار "النينيو" تضرب أمريكا الجنوبية
              - generic [ref=e340]:
                - generic [ref=e341]:
                  - generic [ref=e343]: Reuters News
                  - generic [ref=e344]: 17:20 (UTC), 23 ديسمبر 2026
                - link "الفيضانات تحاصر 34 عاملا بمنجم ذهب في بوليفيا" [ref=e345] [cursor=pointer]:
                  - /url: /ar-int/news/alfydanat-thasr-34-amla-bmnjm-dhhb-fy-bwlyfya
                  - strong [ref=e346]: الفيضانات تحاصر 34 عاملا بمنجم ذهب في بوليفيا
              - generic [ref=e347]:
                - generic [ref=e348]:
                  - generic [ref=e350]: Reuters News
                  - generic [ref=e351]: 06:44 (UTC), 23 ديسمبر 2026
                - link "مقدمة 1-الذهب يستقر مع ترقب الأسواق لبيانات التضخم الأمريكية" [ref=e352] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-aldhhb-ystqr-m-trqb-alaswaq-lbyanat-altdkhm-alamrykyt
                  - strong [ref=e353]: مقدمة 1-الذهب يستقر مع ترقب الأسواق لبيانات التضخم الأمريكية
              - generic [ref=e354]:
                - generic [ref=e355]:
                  - generic [ref=e357]: Reuters News
                  - generic [ref=e358]: 02:40 (UTC), 23 ديسمبر 2026
                - link "الذهب يستقر مع ترقب الأسواق لبيانات التضخم الأمريكية" [ref=e359] [cursor=pointer]:
                  - /url: /ar-int/news/aldhhb-ystqr-m-trqb-alaswaq-lbyanat-altdkhm-alamrykyt
                  - strong [ref=e360]: الذهب يستقر مع ترقب الأسواق لبيانات التضخم الأمريكية
              - generic [ref=e361]:
                - generic [ref=e362]:
                  - generic [ref=e364]: Reuters News
                  - generic [ref=e365]: 09:59 (UTC), 22 ديسمبر 2026
                - link "مقدمة 1-الذهب يواصل التراجع وسط رهانات رفع الفائدة الأمريكية" [ref=e366] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-aldhhb-ywasl-altraj-wst-rhanat-rf-alfaydt-alamrykyt
                  - strong [ref=e367]: مقدمة 1-الذهب يواصل التراجع وسط رهانات رفع الفائدة الأمريكية
              - generic [ref=e368]:
                - generic [ref=e369]:
                  - generic [ref=e371]: Reuters News
                  - generic [ref=e372]: 02:33 (UTC), 22 ديسمبر 2026
                - link "الذهب عند أدنى مستوى في 3 أسابيع مع ترقب لبيانات تضخم أمريكية" [ref=e373] [cursor=pointer]:
                  - /url: /ar-int/news/aldhhb-nd-adny-mstwy-fy-3-asaby-m-trqb-lbyanat-tdkhm
                  - strong [ref=e374]: الذهب عند أدنى مستوى في 3 أسابيع مع ترقب لبيانات تضخم أمريكية
              - generic [ref=e375]:
                - generic [ref=e376]:
                  - generic [ref=e377]:
                    - button [ref=e379] [cursor=pointer]
                    - generic [ref=e380]: Reuters News
                  - generic [ref=e381]: 23:45 (UTC), 21 ديسمبر 2026
                - link "مقدمة 1-حصري-شركة إماراتية تربطها صلات بعائلة ترامب سعت للاستحواذ على منجم ذهب بفنزويلا" [ref=e382] [cursor=pointer]:
                  - /url: /ar-int/news/mqdmt-1-hsry-shrkt-amaratyt-trbtha-slat-b-aylt-tramb-s-t-llasthwadh-ly
                  - strong [ref=e383]: مقدمة 1-حصري-شركة إماراتية تربطها صلات بعائلة ترامب سعت للاستحواذ على منجم ذهب بفنزويلا
        - complementary [ref=e384]:
          - generic [ref=e385]:
            - generic [ref=e387]:
              - strong [ref=e388]: الأسواق ذات الصلة
              - generic [ref=e392]:
                - button "الأكثر تداولًا" [ref=e393]: الأكثر تداولًا
                - button "الأسواق الصاروخية" [ref=e394] [cursor=pointer]: الأسواق الصاروخية
                - button "الأسواق المُنهارة" [ref=e395] [cursor=pointer]: الأسواق المُنهارة
                - button "الأكثر تقلبًا" [ref=e396] [cursor=pointer]: الأكثر تقلبًا
              - generic [ref=e397]:
                - generic [ref=e399]:
                  - generic [ref=e400]:
                    - generic [ref=e402]:
                      - link "Gold" [ref=e403] [cursor=pointer]:
                        - /url: /ar-int/markets/commodities/gold-spot-sl-t
                      - generic [ref=e404]: "3637.12"
                    - button "تداول" [ref=e405] [cursor=pointer]
                  - generic [ref=e408]: 0.32%
                - generic [ref=e413]:
                  - generic [ref=e415]:
                    - link "Crude Oil Spot" [ref=e416] [cursor=pointer]:
                      - /url: /ar-int/markets/commodities/us-crude-oil-spot-sl-t-1
                    - generic [ref=e417]: "80.430"
                  - button "تداول" [ref=e418] [cursor=pointer]
                - generic [ref=e421]:
                  - generic [ref=e423]:
                    - link "Natural Gas" [ref=e424] [cursor=pointer]:
                      - /url: /ar-int/markets/commodities/us-natural-gas-spot-sl-t-1
                    - generic [ref=e425]: "3.0736"
                  - button "تداول" [ref=e426] [cursor=pointer]
                - generic [ref=e429]:
                  - generic [ref=e431]:
                    - link "Silver" [ref=e432] [cursor=pointer]:
                      - /url: /ar-int/markets/commodities/silver-spot-sl-t
                    - generic [ref=e433]: "42.662"
                  - button "تداول" [ref=e434] [cursor=pointer]
                - generic [ref=e437]:
                  - generic [ref=e439]:
                    - link "Brent Oil Spot" [ref=e440] [cursor=pointer]:
                      - /url: /ar-int/markets/commodities/brent-crude-oil-spot-sl-t-1
                    - generic [ref=e441]: "88.268"
                  - button "تداول" [ref=e442] [cursor=pointer]
            - text: الأسعار الموضحة للأسهم هي أرقام استرشادية، وقد تختلف عن الأسعار اللحظية في السوق.
      - generic [ref=e443]:
        - generic [ref=e444]:
          - generic [ref=e446]:
            - heading "ملاحظات المستخدم وتقييماته" [level=2] [ref=e447]
            - generic [ref=e448]: تعرّف على آراء عملائنا من مختلف المستويات، من المبتدئين إلى الخبراء.
          - generic [ref=e449]:
            - generic [ref=e451]:
              - link "2025-06-30 K***** A******* سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة" [ref=e452] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e455]: 2025-06-30
                - strong [ref=e456]: K***** A*******
                - paragraph [ref=e458]: سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة
              - link "2025-06-21 k*** H***** من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع" [ref=e460] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e463]: 2025-06-21
                - strong [ref=e464]: k*** H*****
                - paragraph [ref=e466]: من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع
              - link "2025-06-13 ي **ن ***ل*** اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️" [ref=e468] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e471]: 2025-06-13
                - strong [ref=e472]: ي **ن ***ل***
                - paragraph [ref=e474]: اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️
              - link "2025-06-13 h*******_a****_l*** سريع في تنفيذ الاوامر مع الوسيط" [ref=e476] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e479]: 2025-06-13
                - strong [ref=e480]: h*******_a****_l***
                - paragraph [ref=e482]: سريع في تنفيذ الاوامر مع الوسيط
              - link "2025-05-24 A**** اولا لان الايداع و السحب سلس جدأ و الاهم يمكن ان تربط المنصة مع منصة tradingView ." [ref=e484] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e487]: 2025-05-24
                - strong [ref=e488]: A****
                - paragraph [ref=e490]: اولا لان الايداع و السحب سلس جدأ و الاهم يمكن ان تربط المنصة مع منصة tradingView .
              - link "2025-05-15 T**** M******* كانت المتابعه من طرفكم اخ زويا اكثر من رائعه اشكرك على عملك الدرؤب على حل المشاكل الكبيره والصغيره واتمنى لك التوفيق والنجاح" [ref=e492] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e495]: 2025-05-15
                - strong [ref=e496]: T**** M*******
                - paragraph [ref=e498]: كانت المتابعه من طرفكم اخ زويا اكثر من رائعه اشكرك على عملك الدرؤب على حل المشاكل الكبيره والصغيره واتمنى لك التوفيق والنجاح
              - link "2025-05-06 س ***س *****س*** مصداقية بالتعامل للامانه وأفضل عرض للشاشه والتطبيق بوضوح" [ref=e500] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e503]: 2025-05-06
                - strong [ref=e504]: س ***س *****س***
                - paragraph [ref=e506]: مصداقية بالتعامل للامانه وأفضل عرض للشاشه والتطبيق بوضوح
              - link "2025-04-20 J****M* سهوله التطبيق والسحب والايداع والمصداقيه" [ref=e508] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e511]: 2025-04-20
                - strong [ref=e512]: J****M*
                - paragraph [ref=e514]: سهوله التطبيق والسحب والايداع والمصداقيه
              - link "2025-04-28 M***** A***** من افضل التطبيقات الي مرت عليا جميل جدا سهل للمبتدئين والمعلمين تستطيع ايداع وسحب أموال بدون الرجوع الى اي تطبيقات اخرى تطبيق متكامل وتحت إشراف خدمة عملاء رائعه متفاهمه مع المستخدمين" [ref=e516] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e519]: 2025-04-28
                - strong [ref=e520]: M***** A*****
                - paragraph [ref=e522]: من افضل التطبيقات الي مرت عليا جميل جدا سهل للمبتدئين والمعلمين تستطيع ايداع وسحب أموال بدون الرجوع الى اي تطبيقات اخرى تطبيق متكامل وتحت إشراف خدمة عملاء رائعه متفاهمه مع المستخدمين
              - link "2025-04-01 A**** S**** A*** نشكر جهودكم الجبارة لجعل المواطنين تزداد ثقتهم في منصتكم الرائعة" [ref=e524] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e527]: 2025-04-01
                - strong [ref=e528]: A**** S**** A***
                - paragraph [ref=e530]: نشكر جهودكم الجبارة لجعل المواطنين تزداد ثقتهم في منصتكم الرائعة
              - link "2025-03-25 S******* افضل منصة تداول على الإطلاق سهولة التداول في المنصه وخدمة عملاء تتجاوب معك بسرعة وامان شكراً لكم جميعا فريق منصة كابيتل" [ref=e532] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e535]: 2025-03-25
                - strong [ref=e536]: S*******
                - paragraph [ref=e538]: افضل منصة تداول على الإطلاق سهولة التداول في المنصه وخدمة عملاء تتجاوب معك بسرعة وامان شكراً لكم جميعا فريق منصة كابيتل
              - link "2025-03-08 ل *لر***ي*** كابيتال كوم عنوان الفخامه وجوهر الأناقه سعيد بالانضمام لموسوعتكم الماليه . دمتم بود" [ref=e540] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e543]: 2025-03-08
                - strong [ref=e544]: ل *لر***ي***
                - paragraph [ref=e546]: كابيتال كوم عنوان الفخامه وجوهر الأناقه سعيد بالانضمام لموسوعتكم الماليه . دمتم بود
              - link "2025-02-17 m******* h**** تطبيق جيد جدا وسهل الاستخدام انصح المبتدئين بتجربته." [ref=e548] [cursor=pointer]:
                - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                - generic [ref=e551]: 2025-02-17
                - strong [ref=e552]: m******* h****
                - paragraph [ref=e554]: تطبيق جيد جدا وسهل الاستخدام انصح المبتدئين بتجربته.
              - link "2025-02-09 n********** صراحة برنامج رائع اشكر القائمين علية ومزيدا من التقدم" [ref=e556] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e559]: 2025-02-09
                - strong [ref=e560]: n**********
                - paragraph [ref=e562]: صراحة برنامج رائع اشكر القائمين علية ومزيدا من التقدم
            - paragraph [ref=e564]: نستعرض هنا التقييمات المميزة ذات 4 و5 نجوم. حرصًا على خصوصية عملائنا، تم إخفاء التفاصيل الشخصية للمستخدمين عن عمد تماشيًا مع متطلبات لائحة حماية البيانات العامة (GDPR)
          - generic [ref=e566]:
            - link "4.5" [ref=e567] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e570]: "4.5"
            - link "التقييمات والمراجعات 4.7" [ref=e573] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e575]: التقييمات والمراجعات
              - strong [ref=e577]: "4.7"
            - link "التقييمات والمراجعات 4.6" [ref=e580] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e582]: التقييمات والمراجعات
              - strong [ref=e584]: "4.6"
            - link "4.6" [ref=e587] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e590]: "4.6"
        - generic [ref=e594]:
          - heading "ثلاث خطوات للبدء" [level=2] [ref=e596]
          - generic [ref=e597]:
            - button "1. أنشئ حسابك (وفقًا لمعايير الأهلية)" [ref=e599] [cursor=pointer]
            - generic [ref=e602]: 1. أنشئ حسابك (وفقًا لمعايير الأهلية)
            - generic [ref=e603]: 2. أودع الأموال بالشروط التي تناسبك
            - generic [ref=e604]: 3. ابدأ عندما تكون مستعدًا
  - contentinfo [ref=e606]:
    - generic [ref=e607]:
      - link "Capital.com" [ref=e608] [cursor=pointer]:
        - /url: /ar-int
        - img [ref=e609]
      - generic [ref=e613]:
        - link [ref=e614] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e615] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e616] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e617] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e618] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e619] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e620]:
        - link "App Store" [ref=e621] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e622] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e623] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=7738316d-2bcf-4bf9-9f8b-eb1fae2f9fa1&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e624]:
      - generic [ref=e625]:
        - generic [ref=e626]:
          - generic [ref=e627]:
            - generic [ref=e628]: "البلد / المنطقة:"
            - button "Egypt" [ref=e629] [cursor=pointer]:
              - generic [ref=e631]: Egypt
          - generic [ref=e632]: •
          - generic [ref=e633]:
            - generic [ref=e634]: "اللغة:"
            - button "Arabic" [ref=e635] [cursor=pointer]:
              - generic [ref=e636]: Arabic
        - generic [ref=e637]:
          - generic [ref=e638]: "كما يمكنك الاتصال بنا على:"
          - link "+442080733333" [ref=e641] [cursor=pointer]:
            - /url: tel:+442080733333
            - strong [ref=e642]: "+442080733333"
            - strong
          - generic [ref=e643]: •
          - link "support@capital.com" [ref=e645] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e646]: support@capital.com
      - generic [ref=e647]:
        - generic [ref=e648]:
          - strong [ref=e650]: التداول
          - generic [ref=e651]:
            - generic [ref=e652]:
              - generic [ref=e653]: التداول
              - generic [ref=e654]:
                - generic [ref=e655]:
                  - link "تداول عقود الفروقات" [ref=e656] [cursor=pointer]:
                    - /url: /ar-int/ways-to-trade/cfd-trading
                  - link "حاسبة عقود الفروقات" [ref=e659] [cursor=pointer]:
                    - /url: /ar-int/ways-to-trade/cfd-trading/cfd-calculator
                - link "احصل على حساب تجريبي" [ref=e661] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/demo-account
                - link "احصل على حسابك الاحترافي" [ref=e663] [cursor=pointer]:
                  - /url: /ar-int/professional
                - link "الاسترداد النقدي" [ref=e665] [cursor=pointer]:
                  - /url: /ar-int/ways-to-trade/rebates
            - generic [ref=e666]:
              - generic [ref=e667]: المنصات
              - generic [ref=e668]:
                - link "منصة الويب" [ref=e670] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/web-platform
                - link "تطبيق الجوّال" [ref=e672] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mobile-apps
            - generic [ref=e673]:
              - generic [ref=e674]: التكاملات
              - generic [ref=e675]:
                - link "TradingView" [ref=e677] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/trading-view
                - link "MT4" [ref=e679] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mt4
                - link "MT5" [ref=e681] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mt5
                - link "الدمج مع الذكاء الاصطناعي" [ref=e683] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/ai-integration
            - generic [ref=e684]:
              - generic [ref=e685]: تعلّم التداول
              - generic [ref=e686]:
                - link "استراتيجيات التداول" [ref=e688] [cursor=pointer]:
                  - /url: /ar-int/learn/trading-strategies
                - link "التحليل الفني" [ref=e690] [cursor=pointer]:
                  - /url: /ar-int/learn/technical-analysis
                - link "سيكولوجية التداول" [ref=e692] [cursor=pointer]:
                  - /url: /ar-int/learn/trading-psychology
                - generic [ref=e693]:
                  - link "تعلّم التداول" [ref=e694] [cursor=pointer]:
                    - /url: /ar-int/learn
                  - link "التداول على الطروحات العامة الأولية (IPO)" [ref=e697] [cursor=pointer]:
                    - /url: /ar-int/learn/ipo
                - link "أدلة السوق" [ref=e699] [cursor=pointer]:
                  - /url: /ar-int/learn/market-guides
        - generic [ref=e700]:
          - strong [ref=e702]: الأسواق
          - generic [ref=e703]:
            - generic [ref=e704]:
              - generic [ref=e705]: أسواقنا
              - generic [ref=e706]:
                - link "الأسواق" [ref=e708] [cursor=pointer]:
                  - /url: /ar-int/markets
                - link "الأسهم" [ref=e710] [cursor=pointer]:
                  - /url: /ar-int/markets/shares
                - link "الفوركس" [ref=e712] [cursor=pointer]:
                  - /url: /ar-int/markets/forex
                - link "المؤشرات" [ref=e714] [cursor=pointer]:
                  - /url: /ar-int/markets/indices
                - link "السلع" [ref=e716] [cursor=pointer]:
                  - /url: /ar-int/markets/commodities
                - link "العملات المشفّرة" [ref=e718] [cursor=pointer]:
                  - /url: /ar-int/markets/cryptocurrencies
                - link "السندات" [ref=e720] [cursor=pointer]:
                  - /url: /ar-int/markets/bonds
                - link "أسعار الفائدة" [ref=e722] [cursor=pointer]:
                  - /url: /ar-int/markets/interest-rates
            - generic [ref=e723]:
              - generic [ref=e724]: معلومات السوق
              - link "تحليل السوق" [ref=e727] [cursor=pointer]:
                - /url: /ar-int/analysis
        - link "التسعير" [ref=e730] [cursor=pointer]:
          - /url: /ar-int/ways-to-trade/fees-and-charges
          - strong [ref=e731]: التسعير
        - generic [ref=e732]:
          - strong [ref=e734]: من نحن
          - generic [ref=e735]:
            - generic [ref=e736]:
              - generic [ref=e737]: من نحن
              - generic [ref=e738]:
                - link "من نحن" [ref=e740] [cursor=pointer]:
                  - /url: /ar-int/about-us
                - link "مكاتبنا" [ref=e742] [cursor=pointer]:
                  - /url: /ar-int/about-us/our-offices
                - link "هل capital.com آمن؟" [ref=e744] [cursor=pointer]:
                  - /url: /ar-int/security-measures
                - link "نموذج أعمالنا" [ref=e746] [cursor=pointer]:
                  - /url: /ar-int/about-us/how-capital-makes-money
            - generic [ref=e747]:
              - generic [ref=e748]: اعمل معنا
              - generic [ref=e749]:
                - link "برامج الشراكة" [ref=e751] [cursor=pointer]:
                  - /url: /ar-int/partnerships
                - link "دعوة الأصدقاء" [ref=e753] [cursor=pointer]:
                  - /url: /ar-int/refer-a-friend
            - generic [ref=e754]:
              - generic [ref=e755]: المساعدة
              - generic [ref=e756]:
                - link "مركز المساعدة" [ref=e758] [cursor=pointer]:
                  - /url: /ar-int/help
                - link "تعرّض العملاء للمخاطر" [ref=e760] [cursor=pointer]:
                  - /url: /ar-int/help/client-vulnerability
                - link "تواصل معنا" [ref=e762] [cursor=pointer]:
                  - /url: /ar-int/contact-us
            - generic [ref=e763]:
              - generic [ref=e764]: قانوني
              - generic [ref=e765]:
                - link "الشروط والسياسات" [ref=e767] [cursor=pointer]:
                  - /url: /ar-int/terms-and-policies
                - link "الشكاوى" [ref=e769] [cursor=pointer]:
                  - /url: /ar-int/help/complaints
    - generic [ref=e771]:
      - paragraph [ref=e772]:
        - text: عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاطر عالية قد تؤدي إلى خسارة سريعة للأموال بسبب الرافعة المالية..
        - generic [ref=e773]:
          - generic [ref=e774]:
            - strong [ref=e775]: وتجدر الإشارة إلى أن %80.96 من حسابات المستثمرين الأفراد تخسر الأموال عند تداول عقود الفروقات مع مقدم الخدمة هذا
            - text: .
          - text: يجب أن تفكر مليّا فيما إذا كنت قادرًا على تحمّل مخاطر عالية قد تؤدي إلى خسارة أموالك. يُرجى قراءة بيان الإفصاح عن المخاطر الخاص بنا بعناية
      - paragraph
      - paragraph [ref=e776]: شركة Capital Com Online Investments Ltd هي شركة ذات مسؤولية محدودة تحمل رقم 209236B، وهي مُسجلة في كومنولث جزر البهاما ومُرخصة من قبل هيئة الأوراق المالية في جزر البهاما تحت رقم ترخيص SIA-F245. يقع المكتب المُسجّل للشركة في 3 بايسايد إكزكيوتيف بارك، شارع بليك-ويست باي، ص. ب. 13012، ناسو، جزر البهاما.
    - generic [ref=e777]:
      - paragraph [ref=e778]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e779]:
        - link "خريطة الموقع" [ref=e780] [cursor=pointer]:
          - /url: /ar-int/sitemap
        - link "إعدادات ملفات تعريف الارتباط" [ref=e781] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /ar-int
        - link "الشروط والسياسات" [ref=e782] [cursor=pointer]:
          - /url: /ar-int/terms-and-policies
        - link "إجراءات تقديم الشكاوى (SCB)" [ref=e783] [cursor=pointer]:
          - /url: /ar-int/help/complaints
  - button [ref=e784] [cursor=pointer]
  - alert [ref=e786]: تداول Gold Spot عقد الفروقات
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