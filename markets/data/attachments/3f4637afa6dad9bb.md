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
  - text: عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاطر عالية قد تؤدي إلى خسارة سريعة للأموال بسبب الرافعة المالية..
  - strong: وتجدر الإشارة إلى أن %80.96 من حسابات المستثمرين الأفراد تخسر الأموال عند تداول عقود الفروقات مع مقدم الخدمة هذا
  - text: . يجب أن تفكر مليّا فيما إذا كنت قادرًا على تحمّل مخاطر عالية قد تؤدي إلى خسارة أموالك. يُرجى قراءة بيان الإفصاح عن المخاطر الخاص بنا بعناية
  - link "Capital.com":
    - /url: /ar-int
    - img
  - navigation:
    - button "التداول":
      - button "التداول"
    - button "الأسواق":
      - button "الأسواق"
    - link "التسعير":
      - /url: /ar-int/ways-to-trade/fees-and-charges
    - button "من نحن":
      - button "من نحن"
  - button "ar"
  - button "تسجيل الدخول"
  - button "افتح حسابًا"
- paragraph:
  - link "الرئيسية":
    - /url: /ar-int
  - text: •
  - link "الأسواق":
    - /url: /ar-int/markets
  - text: •
  - link "الفوركس":
    - /url: /ar-int/markets/forex
  - text: •Euro / US Dollar
- heading "تداول Euro / US Dollar عقد الفروقات" [level=1]
- button "أضف إلى اللائحة المفضلة"
- strong: "1.06775"
- text: "-0.23%"
- link:
  - /url: ""
- button "1 شهر"
- button "5 دقائق"
- button "15 دقيقة"
- button "30 دقيقة"
- button "1 ساعة"
- button "4 ساعات"
- button "1 يوم"
- button "1 أسبوع"
- img "EUR/USD"
- button "عرض المخطط البياني التفصيلي"
- link "بيع 1.06775":
  - /url: /instrument?id=93810675766468
- link "شراء 1.06782":
  - /url: /instrument?id=93810675766468
- text: "0.00007 منخفضة: 1.06726 مرتفعة: 1.07165"
- table
- text: "البائعون: 32.53% المشترون: 67.47%"
- button "ساعات التداول في السوق (التوقيت العالمي المُنسّق)":
  - paragraph: ساعات التداول في السوق (التوقيت العالمي المُنسّق)
  - strong: مفتوح الآن
- strong: الأداء السابق لا يعتبر مؤشرًا يعُتمد عليه للنتائج المستقبلية. الأسعار الموضحة للأسهم هي أرقام استرشادية، وقد تختلف عن الأسعار اللحظية في السوق.
- button "الملخص"
- button "البيانات التاريخية"
- strong: شروط التداول
- table:
  - rowgroup:
    - 'row "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
      - 'cell "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
        - text: "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن:"
        - link "عقود الفروقات":
          - /url: /ar-int/ways-to-trade/cfd-trading
        - text: عقد الفروقات
    - row "السبريد 0.00007":
      - cell "السبريد"
      - cell "0.00007"
    - row "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00783 % (-$7.83) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة -0.00783%":
      - cell "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00783 % (-$7.83) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة":
        - text: رسوم تمويل التبييت لصفقات الشراء
        - strong: رسوم تمويل التبييت لصفقات الشراء
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00783 % (-$7.83)":
              - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة"
              - cell "-0.00783 % (-$7.83)"
        - paragraph:
          - strong: حجم الصفقة بالرافعة المالية ~$100,000.00
        - paragraph:
          - strong: الأموال من الرافعة المالية ~ دولار$99,000.00
        - separator
        - link "انتقل إلى المنصة":
          - /url: ""
      - cell "-0.00783%"
    - row "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00039 % (-$0.39) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة -0.00039%":
      - cell "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00039 % (-$0.39) حجم الصفقة بالرافعة المالية ~$100,000.00 الأموال من الرافعة المالية ~ دولار$99,000.00 انتقل إلى المنصة":
        - text: رسوم تمويل التبييت لصفقات البيع على المكشوف
        - strong: رسوم تمويل التبييت لصفقات البيع على المكشوف
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.00039 % (-$0.39)":
              - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة"
              - cell "-0.00039 % (-$0.39)"
        - paragraph:
          - strong: حجم الصفقة بالرافعة المالية ~$100,000.00
        - paragraph:
          - strong: الأموال من الرافعة المالية ~ دولار$99,000.00
        - separator
        - link "انتقل إلى المنصة":
          - /url: ""
      - cell "-0.00039%"
    - row "وقت تعديل رسوم التبييت 22:00 (UTC)":
      - cell "وقت تعديل رسوم التبييت"
      - cell "22:00 (UTC)"
    - row "العملة USD":
      - cell "العملة"
      - cell "USD"
    - row "الحد الأدنى للكمية المتداولة 100":
      - cell "الحد الأدنى للكمية المتداولة"
      - cell "100"
    - row "الهامش 1.00%":
      - cell "الهامش"
      - cell "1.00%"
    - row "بورصة الأسهم":
      - cell "بورصة الأسهم"
      - cell
    - row "عمولة الصفقة1 0%":
      - cell "عمولة الصفقة1":
        - text: عمولة الصفقة
        - superscript: "1"
      - cell "0%"
    - row "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل. 0.01%":
      - cell "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل."
      - cell "0.01%"
- paragraph:
  - superscript: "1"
  - text: إن الرسوم التي نتقاضاها مقابل تنفيذ صفقاتك هي السبريد، أي الفرق بين سعري الشراء والبيع. يُرجى مراجعة قسم
  - link "التكاليف والرسوم":
    - /url: https://capital.com/ar-int/ways-to-trade/fees-and-charges
  - text: على موقعنا لمزيد من المعلومات
- main:
  - heading "تداول Euro / US Dollar" [level=2]
  - heading "أحدث مقالات العملات" [level=2]
  - link "Trading EUR/USD Amidst ECB and US CPI Events":
    - /url: /ar-int/analysis/eurusd-september112025-2
    - img "Trading EUR/USD Amidst ECB and US CPI Events"
  - link "التداول على زوج اليورو/الدولار (EUR/USD) في ظل أحداث البنك المركزي الأوروبي وبيانات التضخم الأميركية":
    - /url: /ar-int/analysis/eurusd-september112025-2
  - text: شهد الزوج هدوءًا نسبيًا مع ميل فني إيجابي طفيف قبيل الأحداث الأساسية، حيث يحتفظ المضاربون وفق تقارير CoT بمراكز شراء صافية، في حين تحرك عملاء Capital.com نحو الحياد. 12:50, 11 سبتمبر 2025
  - strong: أخبار مشابهة
  - text: Reuters News
  - link "مقدمة 1-العملات المرتبطة بالمخاطر تهبط وسط مخاوف بشأن الرقائق":
    - /url: /ar-int/news/mqdmt-1-al-mlat-almrtbtt-balmkhatr-thbt-wst-mkhawf-bshan-alrqayq
    - strong: مقدمة 1-العملات المرتبطة بالمخاطر تهبط وسط مخاوف بشأن الرقائق
  - text: Reuters News
  - link "اليورو يتجه لأسوأ أداء سنوي منذ 2015":
    - /url: /ar-int/news/alywrw-ytjh-laswa-ada-snwy-mndh-2015
    - strong: اليورو يتجه لأسوأ أداء سنوي منذ 2015
  - text: Reuters News 15:27 (UTC), 24 ديسمبر 2026
  - link "الدولار يتجه لأفضل أداء سنوي منذ 2022 واليوان يصعد بفضل هدنة تجارية":
    - /url: /ar-int/news/aldwlar-ytjh-lafdl-ada-snwy-mndh-2022-walywan-ys-d-bfdl-hdnt-tjaryt
    - strong: الدولار يتجه لأفضل أداء سنوي منذ 2022 واليوان يصعد بفضل هدنة تجارية
  - text: Reuters News 10:19 (UTC), 23 ديسمبر 2026
  - link "مقدمة 1-الدولار يقترب من أعلى مستوى في 21 شهرا قبل بيانات التضخم الأمريكية":
    - /url: /ar-int/news/mqdmt-1-aldwlar-yqtrb-mn-a-ly-mstwy-fy-21-shhra-qbl
    - strong: مقدمة 1-الدولار يقترب من أعلى مستوى في 21 شهرا قبل بيانات التضخم الأمريكية
  - text: Reuters News 02:13 (UTC), 23 ديسمبر 2026
  - link "الدولار يستقر قرب أعلى مستوى في 21 شهرا قبيل بيانات التضخم الأمريكية":
    - /url: /ar-int/news/aldwlar-ystqr-qrb-a-ly-mstwy-fy-21-shhra-qbyl-byanat-altdkhm
    - strong: الدولار يستقر قرب أعلى مستوى في 21 شهرا قبيل بيانات التضخم الأمريكية
  - text: Reuters News 10:16 (UTC), 22 ديسمبر 2026
  - link "مقدمة 1-اليورو يرتفع قليلا قبل صدور بيانات التضخم الأمريكية غدا":
    - /url: /ar-int/news/mqdmt-1-alywrw-yrtf-qlyla-qbl-sdwr-byanat-altdkhm-alamrykyt-ghda
    - strong: مقدمة 1-اليورو يرتفع قليلا قبل صدور بيانات التضخم الأمريكية غدا
  - text: Reuters News 01:22 (UTC), 22 ديسمبر 2026
  - link "الدولار يحافظ على قوته قبيل قراءة رئيسية للتضخم الأمريكي":
    - /url: /ar-int/news/aldwlar-yhafz-ly-qwth-qbyl-qra-t-ryysyt-lltdkhm-alamryky
    - strong: الدولار يحافظ على قوته قبيل قراءة رئيسية للتضخم الأمريكي
  - text: Reuters News 20:38 (UTC), 21 ديسمبر 2026
  - link "مقدمة 1-الدولار يتراجع مع صعود الأسهم لتحسن الرغبة في المخاطرة":
    - /url: /ar-int/news/mqdmt-1-aldwlar-ytraj-m-s-wd-alashm-lthsn-alrghbt-fy-almkhatrt
    - strong: مقدمة 1-الدولار يتراجع مع صعود الأسهم لتحسن الرغبة في المخاطرة
  - text: Reuters News 03:07 (UTC), 21 ديسمبر 2026
  - link "الدولار يتراجع مع تأهب المتعاملين لعطلة عيد الميلاد":
    - /url: /ar-int/news/aldwlar-ytraj-m-tahb-almt-amlyn-l-tlt-yd-almylad
    - strong: الدولار يتراجع مع تأهب المتعاملين لعطلة عيد الميلاد
  - text: Reuters News 20:17 (UTC), 18 ديسمبر 2026
  - link "القمح الأوروبي يرتفع مع انخفاض اليورو وشكوك إزاء هدنة البحر الأسود":
    - /url: /ar-int/news/alqmh-alawrwby-yrtf-m-ankhfad-alywrw-wshkwk-aza-hdnt-albhr
    - strong: القمح الأوروبي يرتفع مع انخفاض اليورو وشكوك إزاء هدنة البحر الأسود
- complementary
- heading "ملاحظات المستخدم وتقييماته" [level=2]
- text: تعرّف على آراء عملائنا من مختلف المستويات، من المبتدئين إلى الخبراء.
- region:
  - group "1 of 14":
    - link "2025-06-30 K***** A******* سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-30
      - strong: K***** A*******
      - paragraph: سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة
  - group "2 of 14":
    - link "2025-06-21 k*** H***** من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-21
      - strong: k*** H*****
      - paragraph: من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع
  - group "3 of 14":
    - link "2025-06-13 ي **ن ***ل*** اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=96981899-a137-448f-a10d-8201c07a7e1b&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2025-06-13
      - strong: ي **ن ***ل***
      - paragraph: اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️
  - group "4 of 14":
    - link "2025-06-13 h*******_a****_l*** سريع في تنفيذ الاوامر مع الوسيط":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-13
      - strong: h*******_a****_l***
      - paragraph: سريع في تنفيذ الاوامر مع الوسيط
  - button "Go to last slide"
  - button "Next slide"
- paragraph: نستعرض هنا التقييمات المميزة ذات 4 و5 نجوم. حرصًا على خصوصية عملائنا، تم إخفاء التفاصيل الشخصية للمستخدمين عن عمد تماشيًا مع متطلبات لائحة حماية البيانات العامة (GDPR)
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "التقييمات والمراجعات 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=96981899-a137-448f-a10d-8201c07a7e1b&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.7"
- link "التقييمات والمراجعات 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=96981899-a137-448f-a10d-8201c07a7e1b&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "ثلاث خطوات للبدء" [level=2]
- button "1. أنشئ حسابك (وفقًا لمعايير الأهلية)"
- text: 1. أنشئ حسابك (وفقًا لمعايير الأهلية) 2. أودع الأموال بالشروط التي تناسبك 3. ابدأ عندما تكون مستعدًا
- contentinfo:
  - link "Capital.com":
    - /url: /ar-int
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=96981899-a137-448f-a10d-8201c07a7e1b&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=96981899-a137-448f-a10d-8201c07a7e1b&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=96981899-a137-448f-a10d-8201c07a7e1b&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "البلد / المنطقة:"
  - button "Egypt"
  - text: "• اللغة:"
  - button "Arabic"
  - text: "كما يمكنك الاتصال بنا على:"
  - link "+442080733333":
    - /url: tel:+442080733333
    - strong: "+442080733333"
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: التداول
  - text: التداول
  - link "تداول عقود الفروقات":
    - /url: /ar-int/ways-to-trade/cfd-trading
  - link "حاسبة عقود الفروقات":
    - /url: /ar-int/ways-to-trade/cfd-trading/cfd-calculator
  - link "احصل على حساب تجريبي":
    - /url: /ar-int/trading-platforms/demo-account
  - link "احصل على حسابك الاحترافي":
    - /url: /ar-int/professional
  - link "الاسترداد النقدي":
    - /url: /ar-int/ways-to-trade/rebates
  - text: المنصات
  - link "منصة الويب":
    - /url: /ar-int/trading-platforms/web-platform
  - link "تطبيق الجوّال":
    - /url: /ar-int/trading-platforms/mobile-apps
  - text: التكاملات
  - link "TradingView":
    - /url: /ar-int/trading-platforms/trading-view
  - link "MT4":
    - /url: /ar-int/trading-platforms/mt4
  - link "MT5":
    - /url: /ar-int/trading-platforms/mt5
  - link "الدمج مع الذكاء الاصطناعي":
    - /url: /ar-int/trading-platforms/ai-integration
  - text: تعلّم التداول
  - link "استراتيجيات التداول":
    - /url: /ar-int/learn/trading-strategies
  - link "التحليل الفني":
    - /url: /ar-int/learn/technical-analysis
  - link "سيكولوجية التداول":
    - /url: /ar-int/learn/trading-psychology
  - link "تعلّم التداول":
    - /url: /ar-int/learn
  - link "التداول على الطروحات العامة الأولية (IPO)":
    - /url: /ar-int/learn/ipo
  - link "أدلة السوق":
    - /url: /ar-int/learn/market-guides
  - strong: الأسواق
  - text: أسواقنا
  - link "الأسواق":
    - /url: /ar-int/markets
  - link "الأسهم":
    - /url: /ar-int/markets/shares
  - link "الفوركس":
    - /url: /ar-int/markets/forex
  - link "المؤشرات":
    - /url: /ar-int/markets/indices
  - link "السلع":
    - /url: /ar-int/markets/commodities
  - link "العملات المشفّرة":
    - /url: /ar-int/markets/cryptocurrencies
  - link "السندات":
    - /url: /ar-int/markets/bonds
  - link "أسعار الفائدة":
    - /url: /ar-int/markets/interest-rates
  - text: معلومات السوق
  - link "تحليل السوق":
    - /url: /ar-int/analysis
  - link "التسعير":
    - /url: /ar-int/ways-to-trade/fees-and-charges
    - strong: التسعير
  - strong: من نحن
  - text: من نحن
  - link "من نحن":
    - /url: /ar-int/about-us
  - link "مكاتبنا":
    - /url: /ar-int/about-us/our-offices
  - link "هل capital.com آمن؟":
    - /url: /ar-int/security-measures
  - link "نموذج أعمالنا":
    - /url: /ar-int/about-us/how-capital-makes-money
  - text: اعمل معنا
  - link "برامج الشراكة":
    - /url: /ar-int/partnerships
  - link "دعوة الأصدقاء":
    - /url: /ar-int/refer-a-friend
  - text: المساعدة
  - link "مركز المساعدة":
    - /url: /ar-int/help
  - link "تعرّض العملاء للمخاطر":
    - /url: /ar-int/help/client-vulnerability
  - link "تواصل معنا":
    - /url: /ar-int/contact-us
  - text: قانوني
  - link "الشروط والسياسات":
    - /url: /ar-int/terms-and-policies
  - link "الشكاوى":
    - /url: /ar-int/help/complaints
  - paragraph:
    - text: عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاطر عالية قد تؤدي إلى خسارة سريعة للأموال بسبب الرافعة المالية..
    - strong: وتجدر الإشارة إلى أن %80.96 من حسابات المستثمرين الأفراد تخسر الأموال عند تداول عقود الفروقات مع مقدم الخدمة هذا
    - text: . يجب أن تفكر مليّا فيما إذا كنت قادرًا على تحمّل مخاطر عالية قد تؤدي إلى خسارة أموالك. يُرجى قراءة بيان الإفصاح عن المخاطر الخاص بنا بعناية
  - paragraph
  - paragraph: شركة Capital Com Online Investments Ltd هي شركة ذات مسؤولية محدودة تحمل رقم 209236B، وهي مُسجلة في كومنولث جزر البهاما ومُرخصة من قبل هيئة الأوراق المالية في جزر البهاما تحت رقم ترخيص SIA-F245. يقع المكتب المُسجّل للشركة في 3 بايسايد إكزكيوتيف بارك، شارع بليك-ويست باي، ص. ب. 13012، ناسو، جزر البهاما.
  - paragraph: © 2026 Capital Com Online Investments Ltd
  - link "خريطة الموقع":
    - /url: /ar-int/sitemap
  - link "إعدادات ملفات تعريف الارتباط":
    - /url: ""
  - link:
    - /url: /ar-int
  - link "الشروط والسياسات":
    - /url: /ar-int/terms-and-policies
  - link "إجراءات تقديم الشكاوى (SCB)":
    - /url: /ar-int/help/complaints
- button
- alert: تداول Euro / US Dollar عقد الفروقات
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