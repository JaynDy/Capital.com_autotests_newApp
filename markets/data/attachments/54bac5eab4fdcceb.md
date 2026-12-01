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
  - text: تخضع شركة Capital Com MENA لتداول الأوراق المالية ذ.م.م لرقابة وإشراف هيئة سوق المال.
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
  - link "الأسهم":
    - /url: /ar-ae/markets/shares
  - text: •NVIDIA Corp
- heading "تداول NVIDIA Corp - NVDA عقد الفروقات" [level=1]
- button "أضف إلى اللائحة المفضلة"
- strong: "152.61"
- text: +0.73%
- link:
  - /url: ""
- button "1 د"
- button "5 د"
- button "15 د"
- button "30 د"
- button "1 س"
- button "4 س"
- button "1 د"
- button "1 أ"
- img
- button "View detailed chart"
- link "البيع 152.61":
  - /url: /instrument?id=16150730595456196
  - text: البيع
  - paragraph: "152.61"
- link "الشراء 152.97":
  - /url: /instrument?id=16150730595456196
  - text: الشراء
  - paragraph: "152.97"
- text: "0.36 منخفض: 146.32 عالي: 154.33"
- table
- text: "البائعون: 5.04% المشترون: 94.96%"
- button "ساعات التداول في السوق":
  - paragraph: ساعات التداول في السوق
  - strong: مفتوحًا الآن
- strong: الأداء السابق لا يعتبر مؤشرًا يعُتمد عليه للنتائج المستقبلية. الأسعار الموضحة للأسهم هي أرقام استرشادية، وقد تختلف عن الأسعار اللحظية في السوق.
- button "الملخص"
- button "بيانات الفترات السابقة"
- strong: شروط التداول
- table:
  - rowgroup:
    - 'row "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
      - 'cell "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
        - text: "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن:"
        - link "عقود الفروقات":
          - /url: /ar-ae/ways-to-trade/cfd-trading
        - text: عقد الفروقات
    - row "الفارق 0.36":
      - cell "الفارق"
      - cell "0.36"
    - row "رسوم التبييت على مركز الشراء رسوم التبييت على مركز الشراء الهامش. استثمارك $1,000.00 رسم المبيت -0.02249 % (-$4.50) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة -0.02249%":
      - cell "رسوم التبييت على مركز الشراء رسوم التبييت على مركز الشراء الهامش. استثمارك $1,000.00 رسم المبيت -0.02249 % (-$4.50) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة":
        - text: رسوم التبييت على مركز الشراء
        - strong: رسوم التبييت على مركز الشراء
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسم المبيت -0.02249 % (-$4.50)":
              - cell "رسم المبيت"
              - cell "-0.02249 % (-$4.50)"
        - paragraph:
          - strong: حجم التداول مع الرافعة المالية ~ $$20,000.00
        - paragraph:
          - strong: المال من الرافعة المالية ~ $19,000.00
        - separator
        - link "الذهاب إلى المنصة":
          - /url: ""
      - cell "-0.02249%"
    - row "رسوم التبييت على مركز البيع رسوم التبييت على مركز البيع الهامش. استثمارك $1,000.00 رسم المبيت 0.00026 % ($0.05) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة 0.00026%":
      - cell "رسوم التبييت على مركز البيع رسوم التبييت على مركز البيع الهامش. استثمارك $1,000.00 رسم المبيت 0.00026 % ($0.05) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة":
        - text: رسوم التبييت على مركز البيع
        - strong: رسوم التبييت على مركز البيع
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسم المبيت 0.00026 % ($0.05)":
              - cell "رسم المبيت"
              - cell "0.00026 % ($0.05)"
        - paragraph:
          - strong: حجم التداول مع الرافعة المالية ~ $$20,000.00
        - paragraph:
          - strong: المال من الرافعة المالية ~ $19,000.00
        - separator
        - link "الذهاب إلى المنصة":
          - /url: ""
      - cell "0.00026%"
    - row "اوقات رسوم التبييت 22:00 (UTC)":
      - cell "اوقات رسوم التبييت"
      - cell "22:00 (UTC)"
    - row "العملة USD":
      - cell "العملة"
      - cell "USD"
    - row "الحد الأدنى للكمية المتداولة 0.1":
      - cell "الحد الأدنى للكمية المتداولة"
      - cell "0.1"
    - row "الهامش 5.00%":
      - cell "الهامش"
      - cell "5.00%"
    - row "التداول بالاسهم United States of America":
      - cell "التداول بالاسهم"
      - cell "United States of America"
    - row "عمولة الصفقة1 0%":
      - cell "عمولة الصفقة1":
        - text: عمولة الصفقة
        - superscript: "1"
      - cell "0%"
    - row "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل. 0.5%":
      - cell "علاوة أمر وقف الخسارة المضمون يتم فرض رسوم أمر وقف الخسارة المضمون (GSL) فقط في حالة تفعيل الأمر. يُرجى الاطلاع على قسم الرسوم والتكاليف على موقعنا لمزيد من التفاصيل."
      - cell "0.5%"
- paragraph:
  - superscript: "1"
  - text: إن الرسوم التي نتقاضاها مقابل تنفيذ صفقاتك هي السبريد، أي الفرق بين سعري الشراء والبيع. يُرجى مراجعة قسم
  - link "التكاليف والرسوم":
    - /url: https://capital.com/ar-ae/ways-to-trade/fees-and-charges
  - text: على موقعنا لمزيد من المعلومات
- strong: الإحصائيات الرئيسية
- table:
  - rowgroup:
    - row "إقفال سابق 151.5":
      - cell "إقفال سابق"
      - cell "151.5"
    - row "سعر الافتتاح 151.61":
      - cell "سعر الافتتاح"
      - cell "151.61"
    - row "تغيير سنة -14.31%":
      - cell "تغيير سنة"
      - cell "-14.31%"
    - row "نطاق اليوم 151.45 - 153.99":
      - cell "نطاق اليوم"
      - cell "151.45 - 153.99"
- main:
  - heading "تداول NVIDIA Corp - NVDA" [level=2]
  - heading "Latest shares articles" [level=2]
  - 'link "توقعات سهم Nvidia: الهدف السعري من جهة خارجية"':
    - /url: /ar-ae/analysis/nvidia-nvda-stock-forecast
    - 'img "توقعات سهم Nvidia: الهدف السعري من جهة خارجية"'
  - 'link "توقعات سهم NVIDIA: أرباح الربع الثالث وتغيير الرئيس التنفيذي"':
    - /url: /ar-ae/analysis/nvidia-nvda-stock-forecast
  - text: أعلنت شركة أشباه الموصلات الأمريكية العملاقة NVIDIA (NVDA) عن إيرادات بلغت 115.8 مليار دولار للربع الثالث من السنة المالية 2027 في 17 نوفمبر 2026، بزيادة قدرها 103% على أساس سنوي. استكشف الأهداف السعرية من جهات خارجية والتحليل الفني. الأداء السابق ليس مؤشراً موثوقاً على النتائج المستقبلية. 08:54, 19 نوفمبر 2026
  - 'link "توقعات سعر دوجكوين 2025-2030: هدف السعر من جهات خارجية"':
    - /url: /ar-ae/analysis/dogecoin-price-prediction-all-the-way-up-to-1-usd
    - 'img "توقعات سعر دوجكوين 2025-2030: هدف السعر من جهات خارجية"'
  - 'link "توقعات دوجكوين: تأكيد شراكة Dogecoin Labs"':
    - /url: /ar-ae/analysis/dogecoin-price-prediction-all-the-way-up-to-1-usd
  - text: في أكتوبر 2026، أكدت مؤسسة دوجكوين تعيين Dogecoin Labs شريكاً تجارياً رسمياً لها، لتجمع بذلك MyDoge وDogeOS وSuch App تحت مظلة تنظيمية واحدة. استكشف أهداف أسعار DOGE من جهات خارجية والتحليل الفني. الأداء السابق ليس مؤشراً موثوقاً على النتائج المستقبلية. 11:13, 9 نوفمبر 2026
  - link "ما هو وضع التحوّط وكيف يمكن توظيفه في تداولاتك؟":
    - /url: /ar-ae/analysis/what-is-hedging-mode-and-how-to-use-it-in-trading
    - img "ما هو وضع التحوّط وكيف يمكن توظيفه في تداولاتك؟"
  - link "ما هو وضع التحوّط وكيف يمكن توظيفه في تداولاتك؟":
    - /url: /ar-ae/analysis/what-is-hedging-mode-and-how-to-use-it-in-trading
  - text: هل راودتك من قبل رغبة في فتح صفقتين متعاكستين في السوق ذاتها وفي التوقيت عينه؟ 10:18, 18 سبتمبر 2026
  - link:
    - /url: /ar-ae/introducing-newsquawk
  - 'link "نقدّم لكم Newsquawk: بوابتكم الجديدة للأخبار من داخل المنصة"':
    - /url: /ar-ae/introducing-newsquawk
  - text: يسرنا أن نعلن عن إطلاق خدمة Newsquawk على منصة وتطبيق Capital.com. تم تصميم خدمة موجز الأخبار الجديدة لتزويدكم بأحدث العناوين في الوقت الفعلي، إلى جانب قصص إخبارية مخصصة وتقارير تحليلية متعمقة - وكل ذلك متاح مباشرة على المنصة والتطبيق، أينما تحتاجها بالضبط. 09:20, 29 أغسطس 2024
  - strong
  - text: Reuters News
  - link "المؤشر نيكي الياباني يرتفع مقتفيا أثر وول ستريت":
    - /url: /ar-ae/news/almwshr-nyky-alyabany-yrtf-mqtfya-athr-wwl-stryt
    - strong: المؤشر نيكي الياباني يرتفع مقتفيا أثر وول ستريت
  - text: Reuters News
  - link "المؤشر نيكي الياباني يرتفع عقب مكاسب التكنولوجيا في وول ستريت":
    - /url: /ar-ae/news/almwshr-nyky-alyabany-yrtf-qb-mkasb-altknwlwjya-fy-wwl-stryt
    - strong: المؤشر نيكي الياباني يرتفع عقب مكاسب التكنولوجيا في وول ستريت
  - text: Reuters News
  - link "الذهب يهبط بفعل قوة الدولار وتوقعات رفع الفائدة":
    - /url: /ar-ae/news/aldhhb-yhbt-bf-l-qwt-aldwlar-wtwq-at-rf-alfaydt
    - strong: الذهب يهبط بفعل قوة الدولار وتوقعات رفع الفائدة
  - button
  - text: Reuters News
  - link "وول ستريت تختتم تعاملاتها مرتفعة بفضل تعافي أسهم الذكاء الاصطناعي":
    - /url: /ar-ae/news/wwl-stryt-tkhttm-t-amlatha-mrtf-t-bfdl-t-afy-ashm-aldhka-alastna-y
    - strong: وول ستريت تختتم تعاملاتها مرتفعة بفضل تعافي أسهم الذكاء الاصطناعي
  - text: Reuters News
  - 'link "إنفيديا: نشر نحو 200 ألف وحدة معالجة رسومات في إسرائيل بحلول 2030"':
    - /url: /ar-ae/news/anfydya-nshr-nhw-200-alf-whdt-m-aljt-rswmat-fy-asrayyl
    - strong: "إنفيديا: نشر نحو 200 ألف وحدة معالجة رسومات في إسرائيل بحلول 2030"
  - text: Reuters News
  - link "أسهم أوروبا تتكبد خسائر طفيفة في نوفمبر بسبب مخاوف الذكاء الاصطناعي":
    - /url: /ar-ae/news/ashm-awrwba-ttkbd-khsayr-tfyft-fy-nwfmbr-bsbb-mkhawf-aldhka
    - strong: أسهم أوروبا تتكبد خسائر طفيفة في نوفمبر بسبب مخاوف الذكاء الاصطناعي
  - button
  - text: Reuters News 08:05 (UTC), 30 نوفمبر 2026
  - link "المؤشر نيكي عند أعلى مستوى في أسبوعين بدعم من أسهم الذكاء الاصطناعي":
    - /url: /ar-ae/news/almwshr-nyky-nd-a-ly-mstwy-fy-asbw-yn-bd-m-mn-ashm
    - strong: المؤشر نيكي عند أعلى مستوى في أسبوعين بدعم من أسهم الذكاء الاصطناعي
  - button
  - text: Reuters News 03:03 (UTC), 30 نوفمبر 2026
  - link "نيكي يصعد مع انتعاش أسهم الذكاء الاصطناعي والشركات المرتبطة بالطلب المحلي":
    - /url: /ar-ae/news/nyky-ys-d-m-ant-ash-ashm-aldhka-alastna-y-walshrkat-almrtbtt-baltlb
    - strong: نيكي يصعد مع انتعاش أسهم الذكاء الاصطناعي والشركات المرتبطة بالطلب المحلي
  - text: Reuters News 10:05 (UTC), 28 نوفمبر 2026
  - 'link "ماسك: جوجل مهتمة باستئجار سعة حوسبة إضافية من سبيس إكس"':
    - /url: /ar-ae/news/mask-jwjl-mhtmt-bastyjar-s-t-hwsbt-adafyt-mn-sbys-aks
    - strong: "ماسك: جوجل مهتمة باستئجار سعة حوسبة إضافية من سبيس إكس"
  - button
  - text: Reuters News 19:44 (UTC), 27 نوفمبر 2026
  - link "مقدمة 1-الأمريكيون يواصلون الإنفاق في \"الجمعة السوداء\" وسط مخاوف التضخم":
    - /url: /ar-ae/news/mqdmt-1-alamrykywn-ywaslwn-alanfaq-fy-aljm-t-alswda-wst-mkhawf-altdkhm
    - strong: مقدمة 1-الأمريكيون يواصلون الإنفاق في "الجمعة السوداء" وسط مخاوف التضخم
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
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9dc3453b-94e5-4854-875e-14f56d652e17&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=9dc3453b-94e5-4854-875e-14f56d652e17&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.7"
- link "التقييمات والمراجعات 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9dc3453b-94e5-4854-875e-14f56d652e17&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "ثلاث خطوات للبدء" [level=2]
- button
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=9dc3453b-94e5-4854-875e-14f56d652e17&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=9dc3453b-94e5-4854-875e-14f56d652e17&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=9dc3453b-94e5-4854-875e-14f56d652e17&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
    - strong: عقود المشتقات غير المنظمة، بما في ذلك عقود الفروقات ومنتجات والعملات في السوق الفوري.، هي أدوات مالية معقدة وتنطوي على درجة عالية من المخاطرة لخسارة الأموال بسرعة بسبب الرافعة المالية. قد لا يكون تداول عقود المشتقات غير المنظمة مناسبًا لجميع المستثمرين. قبل الانخراط في أي أنشطة تداول، يجب عليك التفكير بعناية في أهداف الاستثمار الخاصة بك ومدى تحمل المخاطر ووضعك المالي. يرجى البحث عن المشورة المالية المستقلة قبل التداول إذا كان ذلك ضروريًا.
  - paragraph: "شركة كابيتال كوم مينا سيكيوريتيز تريدينج ش.ذ.م.م (CAPITAL COM MENA SECURITIES TRADING L.L.C) هي شركة ذات مسؤولية محدودة مُسجّلة تحت رقم التسجيل 1994695. شركة كابيتال كوم مينا سيكيوريتيز تريدينج ش.ذ.م.م (CAPITAL COM MENA SECURITIES TRADING L.L.C) هي شركة ذات مسؤولية محدودة مُسجّلة في دبي بالإمارات العربية المتحدة، ومرخصة ومنظمة من قبل هيئة سوق المال (CMA) بموجب الرخصة رقم 20200000176. تزاول الشركة أنشطة مالية واستثمارية تندرج تحت تصنيف \"الفئة الأولى - التعامل في الأوراق المالية\"، والتي تشمل: (أ) نشاط تاجر منتجات مالية، (ب) نشاط وسيط تداول في الأسواق العالمية، و(ج) وسيط تداول للمشتقات المالية خارج المقصورة والعملات في السوق الفورية. يقع المقر المسجّل للشركة في أبراج الجميرة الإمارات، مكاتب أبراج الإمارات، الطابق الرابع عشر (L14)، الوحدة 14C، دبي، الإمارات العربية المتحدة. تُعد شركة كابيتال كوم مينا سيكيوريتيز تريدينج ش.ذ.م.م (CAPITAL COM MENA SECURITIES TRADING L.L.C) مزود خدمة يقتصر دوره على تنفيذ الأوامر فقط، ولا تقدم أي مشورة استثمارية. قد تقوم الشركة بنشر تعليقات عامة حول السوق من حين لآخر. وفي حال نشرها، فإن هذه المواد لا ترقى لمرتبة المشورة، ولا تُعد بأي حال حثًا أو دعوة أو توصية لإبرام أي معاملة في أي أداة مالية. تخلي شركة كابيتال كوم مينا سيكيوريتيز تريدينج ش.ذ.م.م (CAPITAL COM MENA SECURITIES TRADING L.L.C) مسؤوليتها القانونية تمامًا عن أي استخدام للمحتوى المعروض وعن أي تبعات قد تترتب على هذا الاستخدام. كما لا يتم تقديم أي إقرار أو ضمان، صريحًا أو ضمنيًا، بشأن اكتمال أو شمولية هذه المعلومات. ويتحمل أي شخص يتصرف بناءً على المعلومات المقدمة كامل المسؤولية والمخاطر المترتبة على قراره بصفة شخصية. المعلومات الواردة في هذه الوثيقة غير مُعدة للتوزيع على المقيمين في أي دولة يكون فيها مثل هذا التوزيع أو الاستخدام مخالفًا للقوانين المحلية أو المتطلبات التنظيمية السارية. ننوه بأن منتجاتنا وخدماتنا غير متاحة للدول الخاضعة للحظر أو العقوبات الدولية. كما أن هذه المعلومات ليست مخصصة للتوزيع أو الاستخدام من قبل أي شخص في أي دولة أو ولاية قضائية يكون فيها هذا التوزيع أو الاستخدام متعارضًا مع القوانين أو اللوائح المحلية."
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
- alert: تداول NVIDIA Corp - NVDA عقد الفروقات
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