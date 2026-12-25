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
  - text: كابيتال كوم مينا سيكيوريتيز تريدينج ذ.م.م خاضعة لرقابة هيئة سوق المال.
  - link "Capital.com":
    - /url: /ar-ae
    - img
  - navigation:
    - button "التداول":
      - button "التداول"
    - button "الأسواق":
      - button "الأسواق"
    - link "التسعير":
      - /url: /ar-ae/ways-to-trade/fees-and-charges
    - button "من نحن":
      - button "من نحن"
  - button "ar"
  - button "تسجيل الدخول"
  - button "افتح حسابًا"
- paragraph:
  - link "الرئيسية":
    - /url: /ar-ae
  - text: •
  - link "الأسواق":
    - /url: /ar-ae/markets
  - text: •
  - link "الفوركس":
    - /url: /ar-ae/markets/forex
  - text: •Euro / US Dollar
- heading "تداول Euro / US Dollar عقد الفروقات" [level=1]
- button "أضف إلى اللائحة المفضلة"
- strong
- strong: شروط التداول
- table:
  - rowgroup:
    - 'row "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
      - 'cell "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
        - text: "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن:"
        - link "عقود الفروقات":
          - /url: /ar-ae/ways-to-trade/cfd-trading
        - text: عقد الفروقات
    - row "الفارق 0.00007":
      - cell "الفارق"
      - cell "0.00007"
    - row "رسوم التبييت على مركز الشراء رسوم التبييت على مركز الشراء الهامش. استثمارك $1,000.00 رسم المبيت -0.00411 % (-$8.22) حجم التداول مع الرافعة المالية ~ $$200,000.00 المال من الرافعة المالية ~ $199,000.00 الذهاب إلى المنصة -0.00411%":
      - cell "رسوم التبييت على مركز الشراء رسوم التبييت على مركز الشراء الهامش. استثمارك $1,000.00 رسم المبيت -0.00411 % (-$8.22) حجم التداول مع الرافعة المالية ~ $$200,000.00 المال من الرافعة المالية ~ $199,000.00 الذهاب إلى المنصة":
        - text: رسوم التبييت على مركز الشراء
        - strong: رسوم التبييت على مركز الشراء
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسم المبيت -0.00411 % (-$8.22)":
              - cell "رسم المبيت"
              - cell "-0.00411 % (-$8.22)"
        - paragraph:
          - strong: حجم التداول مع الرافعة المالية ~ $$200,000.00
        - paragraph:
          - strong: المال من الرافعة المالية ~ $199,000.00
        - separator
        - link "الذهاب إلى المنصة":
          - /url: ""
      - cell "-0.00411%"
    - row "رسوم التبييت على مركز البيع رسوم التبييت على مركز البيع الهامش. استثمارك $1,000.00 رسم المبيت -0.00411 % (-$8.22) حجم التداول مع الرافعة المالية ~ $$200,000.00 المال من الرافعة المالية ~ $199,000.00 الذهاب إلى المنصة -0.00411%":
      - cell "رسوم التبييت على مركز البيع رسوم التبييت على مركز البيع الهامش. استثمارك $1,000.00 رسم المبيت -0.00411 % (-$8.22) حجم التداول مع الرافعة المالية ~ $$200,000.00 المال من الرافعة المالية ~ $199,000.00 الذهاب إلى المنصة":
        - text: رسوم التبييت على مركز البيع
        - strong: رسوم التبييت على مركز البيع
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسم المبيت -0.00411 % (-$8.22)":
              - cell "رسم المبيت"
              - cell "-0.00411 % (-$8.22)"
        - paragraph:
          - strong: حجم التداول مع الرافعة المالية ~ $$200,000.00
        - paragraph:
          - strong: المال من الرافعة المالية ~ $199,000.00
        - separator
        - link "الذهاب إلى المنصة":
          - /url: ""
      - cell "-0.00411%"
    - row "اوقات رسوم التبييت 22:00 (UTC)":
      - cell "اوقات رسوم التبييت"
      - cell "22:00 (UTC)"
    - row "العملة USD":
      - cell "العملة"
      - cell "USD"
    - row "الحد الأدنى للكمية المتداولة 100":
      - cell "الحد الأدنى للكمية المتداولة"
      - cell "100"
    - row "الهامش 0.50%":
      - cell "الهامش"
      - cell "0.50%"
    - row "التداول بالاسهم":
      - cell "التداول بالاسهم"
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
    - /url: https://capital.com/ar-ae/ways-to-trade/fees-and-charges
  - text: على موقعنا لمزيد من المعلومات
- main:
  - heading "تداول Euro / US Dollar" [level=2]
  - heading "Latest currencies articles" [level=2]
  - link:
    - /url: /ar-ae/analysis/euro-forecast
  - 'link "توقعات EUR/USD: الفيدرالي والبنك المركزي الأوروبي يرفعان الفوائد"':
    - /url: /ar-ae/analysis/euro-forecast
  - text: تداول زوج EUR/USD قرب 1.15 دولار في 21 سبتمبر 2026 بعد أن رفع كل من الاحتياطي الفيدرالي والبنك المركزي الأوروبي أسعار الفائدة بمقدار 25 نقطة أساس في وقت سابق من الشهر. تعرّف على المستهدفات السعرية لزوج EUR/USD من أطراف ثالثة. الأداء السابق ليس مؤشرًا موثوقًا للنتائج المستقبلية. 11:26, 28 سبتمبر 2026
  - link:
    - /url: /ar-ae/analysis/usd-forecast
  - 'link "التوقعات للدولار الأمريكي: مؤشر الدولار الامريكي (DXY) ينخفض في ظل مشاعر السوق الحذرة"':
    - /url: /ar-ae/analysis/usd-forecast
  - text: وصل مؤشر الدولار الامريكي DXY إلى أدنى مستوى له في سبعة أشهر في يناير، بعد بضعة أشهر فقط من بلوغ ذروة استمرت لعقود في أواخر سبتمبر. 15:28, 8 مايو 2024
  - link "رموز العملات للولايات المتحدة الأمريكية (USD) وسريلانكا (LKR) على أعلامهما الوطنية":
    - /url: /ar-ae/analysis/usd-lkr-forecast-will-the-sri-lankan-rupee-keep-falling
    - img "رموز العملات للولايات المتحدة الأمريكية (USD) وسريلانكا (LKR) على أعلامهما الوطنية"
  - 'link "توقعات USD/LKR: هل ستستمر الروبية السريلانكية في الانخفاض؟"':
    - /url: /ar-ae/analysis/usd-lkr-forecast-will-the-sri-lankan-rupee-keep-falling
  - text: مع تعمق الأزمة الاقتصادية والسياسية، هل يمكن أن يرتفع USD/LKR إلى مستوى قياسي جديد في عام 2023 وما بعده؟ 10:09, 21 مايو 2024
  - link:
    - /url: /ar-ae/analysis/usd-to-pkr-forecast
  - 'link "توقعات USD/PKR: هل ستستمر الروبية الباكستانية في الانخفاض؟"':
    - /url: /ar-ae/analysis/usd-to-pkr-forecast
  - text: لقد ارتدت عملة الروبية الباكستانية مقابل الدولار في الأشهر الأخيرة، فهل يستمر هذا الاتجاه؟ 12:31, 8 مايو 2024
  - strong
  - text: Reuters News
  - link "الدولار يتجه لأفضل أداء سنوي منذ 2022 واليوان يصعد بفضل هدنة تجارية":
    - /url: /ar-ae/news/aldwlar-ytjh-lafdl-ada-snwy-mndh-2022-walywan-ys-d-bfdl-hdnt-tjaryt
    - strong: الدولار يتجه لأفضل أداء سنوي منذ 2022 واليوان يصعد بفضل هدنة تجارية
  - text: Reuters News 10:19 (UTC), 23 ديسمبر 2026
  - link "مقدمة 1-الدولار يقترب من أعلى مستوى في 21 شهرا قبل بيانات التضخم الأمريكية":
    - /url: /ar-ae/news/mqdmt-1-aldwlar-yqtrb-mn-a-ly-mstwy-fy-21-shhra-qbl
    - strong: مقدمة 1-الدولار يقترب من أعلى مستوى في 21 شهرا قبل بيانات التضخم الأمريكية
  - text: Reuters News 02:13 (UTC), 23 ديسمبر 2026
  - link "الدولار يستقر قرب أعلى مستوى في 21 شهرا قبيل بيانات التضخم الأمريكية":
    - /url: /ar-ae/news/aldwlar-ystqr-qrb-a-ly-mstwy-fy-21-shhra-qbyl-byanat-altdkhm
    - strong: الدولار يستقر قرب أعلى مستوى في 21 شهرا قبيل بيانات التضخم الأمريكية
  - text: Reuters News 10:16 (UTC), 22 ديسمبر 2026
  - link "مقدمة 1-اليورو يرتفع قليلا قبل صدور بيانات التضخم الأمريكية غدا":
    - /url: /ar-ae/news/mqdmt-1-alywrw-yrtf-qlyla-qbl-sdwr-byanat-altdkhm-alamrykyt-ghda
    - strong: مقدمة 1-اليورو يرتفع قليلا قبل صدور بيانات التضخم الأمريكية غدا
  - text: Reuters News 01:22 (UTC), 22 ديسمبر 2026
  - link "الدولار يحافظ على قوته قبيل قراءة رئيسية للتضخم الأمريكي":
    - /url: /ar-ae/news/aldwlar-yhafz-ly-qwth-qbyl-qra-t-ryysyt-lltdkhm-alamryky
    - strong: الدولار يحافظ على قوته قبيل قراءة رئيسية للتضخم الأمريكي
  - text: Reuters News 20:38 (UTC), 21 ديسمبر 2026
  - link "مقدمة 1-الدولار يتراجع مع صعود الأسهم لتحسن الرغبة في المخاطرة":
    - /url: /ar-ae/news/mqdmt-1-aldwlar-ytraj-m-s-wd-alashm-lthsn-alrghbt-fy-almkhatrt
    - strong: مقدمة 1-الدولار يتراجع مع صعود الأسهم لتحسن الرغبة في المخاطرة
  - text: Reuters News 03:07 (UTC), 21 ديسمبر 2026
  - link "الدولار يتراجع مع تأهب المتعاملين لعطلة عيد الميلاد":
    - /url: /ar-ae/news/aldwlar-ytraj-m-tahb-almt-amlyn-l-tlt-yd-almylad
    - strong: الدولار يتراجع مع تأهب المتعاملين لعطلة عيد الميلاد
  - text: Reuters News 20:17 (UTC), 18 ديسمبر 2026
  - link "القمح الأوروبي يرتفع مع انخفاض اليورو وشكوك إزاء هدنة البحر الأسود":
    - /url: /ar-ae/news/alqmh-alawrwby-yrtf-m-ankhfad-alywrw-wshkwk-aza-hdnt-albhr
    - strong: القمح الأوروبي يرتفع مع انخفاض اليورو وشكوك إزاء هدنة البحر الأسود
  - text: Reuters News 08:07 (UTC), 18 ديسمبر 2026
  - link "مقدمة 1-الدولار يتجه لأفضل أداء منذ 2023 ورفع الفائدة يدعم الين":
    - /url: /ar-ae/news/mqdmt-1-aldwlar-ytjh-lafdl-ada-mndh-2023-wrf-alfaydt-yd-m
    - strong: مقدمة 1-الدولار يتجه لأفضل أداء منذ 2023 ورفع الفائدة يدعم الين
  - text: Reuters News 01:30 (UTC), 18 ديسمبر 2026
  - link "الين يتراجع والدولار يتجه لتسجيل أطول سلسلة مكاسب منذ 2023":
    - /url: /ar-ae/news/alyn-ytraj-waldwlar-ytjh-ltsjyl-atwl-slslt-mkasb-mndh-2023
    - strong: الين يتراجع والدولار يتجه لتسجيل أطول سلسلة مكاسب منذ 2023
- complementary
- heading "ملاحظات المستخدم وتقييماته" [level=2]
- text: اقرأ تعليقات عملائنا، مهما كان مستوى خبرتهم
- region:
  - group "1 of 13":
    - link "2025-06-30 Khaled Almadani سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-30
      - strong: Khaled Almadani
      - paragraph: سهولة السحب والإيداع متابعة ممتازة من قبل موظفين خدمة العملاء خلال الأربعة والعشرون ساعة
  - group "2 of 13":
    - link "2025-06-21 kawa Hassan من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-21
      - strong: kawa Hassan
      - paragraph: من افضل البرامج اللتي رأيتها ، تعامل جيد ، منصة موثوقة ، فريق عمل اكثر من رائع
  - group "3 of 13":
    - link "2025-06-13 مجودي ابن سيال اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=da526092-3545-4a35-9156-f06a21b702ab&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2025-06-13
      - strong: مجودي ابن سيال
      - paragraph: اشكركم ع اجتهداتكم والله برنامج سهل في كل شيء وبالأخص في يحب الارباح اشكركم من أعماق قلبي ❤️❤️❤️
  - group "4 of 13":
    - link "2025-06-13 houssein_allaw_love سريع في تنفيذ الاوامر مع الوسيط":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-13
      - strong: houssein_allaw_love
      - paragraph: سريع في تنفيذ الاوامر مع الوسيط
  - button "Go to last slide"
  - button "Next slide"
- paragraph: عرض تقييمات 4 و 5 نجوم
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "التقييمات والمراجعات 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=da526092-3545-4a35-9156-f06a21b702ab&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.7"
- link "التقييمات والمراجعات 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=da526092-3545-4a35-9156-f06a21b702ab&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
    - /url: /ar-ae
    - img
  - link:
    - /url: https://twitter.com/capital_arabia
  - link:
    - /url: https://www.linkedin.com/company/capital.com
  - link:
    - /url: https://www.instagram.com/capitalcomarabia
  - link:
    - /url: https://www.youtube.com/@capital.com.287
  - link:
    - /url: https://www.tiktok.com/@capitalcomarabia?lang=en
  - link "App Store":
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=da526092-3545-4a35-9156-f06a21b702ab&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=da526092-3545-4a35-9156-f06a21b702ab&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=da526092-3545-4a35-9156-f06a21b702ab&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "البلد / المنطقة:"
  - button "United Arab Emirates"
  - text: "• اللغة:"
  - button "Arabic"
  - text: "كما يمكنك الاتصال بنا:"
  - link "+971 4 496 8000":
    - /url: tel:+971 4 496 8000
    - strong: +971 4 496 8000
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: التداول
  - text: التداول
  - link "تداول عقود الفروقات":
    - /url: /ar-ae/ways-to-trade/cfd-trading
  - link "احصل على حساب تجريبي":
    - /url: /ar-ae/trading-platforms/demo-account
  - text: منصات التداول
  - link "منصة الويب":
    - /url: /ar-ae/trading-platforms/web-platform
  - link "تطبيق الجوّال":
    - /url: /ar-ae/trading-platforms/mobile-apps
  - text: تعلّم التداول
  - link "استراتيجيات التداول":
    - /url: /ar-ae/learn/trading-strategies
  - link "التحليل الفني":
    - /url: /ar-ae/learn/technical-analysis
  - link "سيكولوجية التداول":
    - /url: /ar-ae/learn/trading-psychology
  - link "تعلّم التداول":
    - /url: /ar-ae/learn
  - link "دليل الأسواق المالية":
    - /url: /ar-ae/learn/market-guides
  - link "التداول على الطروحات العامة الأولية (IPO)":
    - /url: /ar-ae/learn/ipo
  - text: التكاملات
  - link "TradingView":
    - /url: /ar-ae/trading-platforms/trading-view
  - link "MT4":
    - /url: /ar-ae/trading-platforms/mt4
  - link "MT5":
    - /url: /ar-ae/trading-platforms/mt5
  - link "الدمج مع الذكاء الاصطناعي":
    - /url: /ar-ae/trading-platforms/ai-integration
  - strong: الأسواق
  - text: الأسواق المتاحة
  - link "الأسواق":
    - /url: /ar-ae/markets
  - link "الفوركس":
    - /url: /ar-ae/markets/forex
  - link "الأسهم":
    - /url: /ar-ae/markets/shares
  - link "المؤشرات":
    - /url: /ar-ae/markets/indices
  - link "السلع":
    - /url: /ar-ae/markets/commodities
  - link "العملات المشفّرة":
    - /url: /ar-ae/markets/cryptocurrencies
  - link "السندات":
    - /url: /ar-ae/markets/bonds
  - link "أسعار الفائدة":
    - /url: /ar-ae/markets/interest-rates
  - text: معلومات السوق
  - link "تحليل السوق":
    - /url: /ar-ae/analysis
  - link "التسعير":
    - /url: /ar-ae/ways-to-trade/fees-and-charges
    - strong: التسعير
  - strong: من نحن
  - text: عنّا
  - link "من نحن":
    - /url: /ar-ae/about-us
  - link "مكاتبنا":
    - /url: /ar-ae/about-us/our-offices
  - link "هل capital.com آمن؟":
    - /url: /ar-ae/security-measures
  - link "نموذج أعمالنا":
    - /url: /ar-ae/about-us/how-capital-makes-money
  - text: اعمل معنا
  - link "برامج الشراكة":
    - /url: /ar-ae/partnerships
  - text: احصل على المساعدة
  - link "مركز المساعدة":
    - /url: /ar-ae/help
  - link "تعرّض العملاء للمخاطر":
    - /url: /ar-ae/help/client-vulnerability
  - link "تواصل معنا":
    - /url: /ar-ae/contact-us
  - text: قانوني
  - link "الشروط والسياسات":
    - /url: /ar-ae/terms-and-policies
  - link "الشكاوى":
    - /url: /ar-ae/help/complaints
  - paragraph:
    - strong: تُعدّ المشتقات المالية ذات الرافعة المالية المتداولة الغير المنظمة ، بما في ذلك عقود الفروقات ومنتجات تداول العملات الأجنبية الفورية، أدوات مالية معقدة وتنطوي على مستوى عالٍ من المخاطر، حيث يمكن أن تؤدي الرافعة المالية إلى خسائر سريعة. قد لا تكون هذه المنتجات مناسبة لجميع المستثمرين. قبل الانخراط في أي أنشطة تداول، يجب عليك تقييم أهدافك الاستثمارية بعناية، مدى تقبّلك للمخاطر، ووضعك المالي. من الضروري طلب استشارة مالية مستقلة قبل البدء في التداول إذا لزم الأمر.
  - paragraph: "كابيتال كوم مينا سيكيوريتيز تريدينج ذ.م.م هي شركة ذات مسؤولية محدودة تحمل رقم التسجيل 1994695، مسجلة في دبي، الإمارات العربية المتحدة، ومرخّصة من قبل هيئة سوق المال برقم الترخيص 20200000176. تمارس الشركة الأنشطة المالية والاستثمارية ضمن الفئة الأولى للتعامل في الأوراق المالية، والتي تتضمن: (أ) تاجر أوراق مالية، (ب) وسيط تداول عقود المشتقات غير المنظمة والعملات في السوق الفوري، (ج) وسيط تداول في الأسواق العالمية. المكتب المسجّل للشركة يقع في جميرا أبراج الإمارات ، مكاتب أبراج الإمارات، الطابق L24، دبي، الإمارات العربية المتحدة. كابيتال كوم مينا سيكيوريتيز تريدينج ش.ذ.م.م تقدم خدمات التنفيذ فقط ولا تقدّم نصائح استثمارية. وقد تنشر الشركة من حين لآخر تعليقات عامة عن الأسواق المالية، لكن أي مواد منشورة لا تُعتبر نصيحة أو توصية بالقيام بأي صفقة في أي أداة مالية. لا تتحمل الشركة أي مسؤولية عن استخدام المحتوى المنشور أو أي نتائج تنشأ عن ذلك. ولا تُقدَّم أي إفادة أو ضمان بشأن شمولية هذه المعلومات. وأي شخص يتصرف بناءً على المعلومات المقدمة يفعل ذلك على مسؤوليته الخاصة. لا يُقصد بالمعلومات الواردة هنا توزيعها على المقيمين في أي دولة يكون فيها هذا التوزيع أو الاستخدام مخالفاً لأي قانون محلي أو متطلبات تنظيمية. منتجاتنا وخدماتنا غير متاحة في الدول الخاضعة للحظر أو العقوبات. لا يُقصد بالمعلومات الواردة هنا توزيعها على أو استخدامها من قبل أي شخص في أي دولة أو ولاية قضائية يكون فيها هذا التوزيع أو الاستخدام مخالفاً للقانون أو التنظيمات المحلية."
  - paragraph: © 2026 كابيتال كوم مينا سيكيوريتيز تريدينج ش. ذ. م. م*
  - link "خريطة الموقع":
    - /url: /ar-ae/sitemap
  - link "إعدادات ملفات تعريف الارتباط":
    - /url: ""
  - link "أموال العملاء":
    - /url: /ar-ae/about-us/what-capital-does-with-your-money
  - link "الشروط والسياسات":
    - /url: /ar-ae/terms-and-policies
  - link "إجراءات الشكاوى CCMENA":
    - /url: /ar-ae/help/complaints
- button
- alert: مخطط تداول EUR/USD | سعر الصرف لـ Euro / US Dollar | Capital.com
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