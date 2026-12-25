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
  - link "الأسهم":
    - /url: /ar-int/markets/shares
  - text: •NVIDIA Corp
- heading "تداول NVIDIA Corp - NVDA عقد الفروقات" [level=1]
- button "أضف إلى اللائحة المفضلة"
- strong: السوق غير متاح في الوقت الحالي
- text: يتم عرض معلومات السوق
- strong: شروط التداول
- table:
  - rowgroup:
    - 'row "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
      - 'cell "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن: عقود الفروقات عقد الفروقات"':
        - text: "النوع هذا السوق المالي متاح للتداول من خلال عقود الفروقات. اعرف المزيد عن:"
        - link "عقود الفروقات":
          - /url: /ar-int/ways-to-trade/cfd-trading
        - text: عقد الفروقات
    - row "السبريد 0.31":
      - cell "السبريد"
      - cell "0.31"
    - row "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.02301 % (-$4.60) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة -0.02301%":
      - cell "رسوم تمويل التبييت لصفقات الشراء رسوم تمويل التبييت لصفقات الشراء الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.02301 % (-$4.60) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة":
        - text: رسوم تمويل التبييت لصفقات الشراء
        - strong: رسوم تمويل التبييت لصفقات الشراء
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة -0.02301 % (-$4.60)":
              - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة"
              - cell "-0.02301 % (-$4.60)"
        - paragraph:
          - strong: حجم الصفقة بالرافعة المالية ~$20,000.00
        - paragraph:
          - strong: الأموال من الرافعة المالية ~ دولار$19,000.00
        - separator
        - link "انتقل إلى المنصة":
          - /url: ""
      - cell "-0.02301%"
    - row "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة 0.00079 % ($0.16) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة 0.00079%":
      - cell "رسوم تمويل التبييت لصفقات البيع على المكشوف رسوم تمويل التبييت لصفقات البيع على المكشوف الهامش. استثمارك $1,000.00 رسوم التبييت الرسوم من قيمة الصفقة الكاملة 0.00079 % ($0.16) حجم الصفقة بالرافعة المالية ~$20,000.00 الأموال من الرافعة المالية ~ دولار$19,000.00 انتقل إلى المنصة":
        - text: رسوم تمويل التبييت لصفقات البيع على المكشوف
        - strong: رسوم تمويل التبييت لصفقات البيع على المكشوف
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسوم التبييت الرسوم من قيمة الصفقة الكاملة 0.00079 % ($0.16)":
              - cell "رسوم التبييت الرسوم من قيمة الصفقة الكاملة"
              - cell "0.00079 % ($0.16)"
        - paragraph:
          - strong: حجم الصفقة بالرافعة المالية ~$20,000.00
        - paragraph:
          - strong: الأموال من الرافعة المالية ~ دولار$19,000.00
        - separator
        - link "انتقل إلى المنصة":
          - /url: ""
      - cell "0.00079%"
    - row "وقت تعديل رسوم التبييت 22:00 (UTC)":
      - cell "وقت تعديل رسوم التبييت"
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
    - row "بورصة الأسهم United States of America":
      - cell "بورصة الأسهم"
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
    - /url: https://capital.com/ar-int/ways-to-trade/fees-and-charges
  - text: على موقعنا لمزيد من المعلومات
- strong: الإحصائيات الرئيسية
- table:
  - rowgroup:
    - row "الإغلاق السابق 140.56":
      - cell "الإغلاق السابق"
      - cell "140.56"
    - row "مفتوح 140.75":
      - cell "مفتوح"
      - cell "140.75"
    - row "التغير خلال عام -25.41%":
      - cell "التغير خلال عام"
      - cell "-25.41%"
    - row "نطاق اليوم 139.38 - 143.17":
      - cell "نطاق اليوم"
      - cell "139.38 - 143.17"
- main:
  - heading "تداول NVIDIA Corp - NVDA" [level=2]
  - heading "أحدث مقالات الأسهم" [level=2]
  - 'link "توقعات سهم Nvidia: الهدف السعري من جهة خارجية"':
    - /url: /ar-int/analysis/nvidia-nvda-stock-forecast
    - 'img "توقعات سهم Nvidia: الهدف السعري من جهة خارجية"'
  - 'link "توقعات سهم NVIDIA: أرباح الربع الثالث وتغيير الرئيس التنفيذي"':
    - /url: /ar-int/analysis/nvidia-nvda-stock-forecast
  - text: أعلنت شركة أشباه الموصلات الأمريكية العملاقة NVIDIA (NVDA) عن إيرادات بلغت 115.8 مليار دولار للربع الثالث من السنة المالية 2027 في 17 نوفمبر 2026، بزيادة قدرها 103% على أساس سنوي. استكشف الأهداف السعرية من جهات خارجية والتحليل الفني. الأداء السابق ليس مؤشراً موثوقاً على النتائج المستقبلية. 08:54, 19 نوفمبر 2026
  - link "التداول على سهم Nvidia بعد الاعلان عن نتائج الأرباح الفصلية":
    - /url: /ar-int/analysis/nvidia-august282025-2
    - img "التداول على سهم Nvidia بعد الاعلان عن نتائج الأرباح الفصلية"
  - link "التداول على سهم Nvidia بعد الاعلان عن نتائج الأرباح الفصلية":
    - /url: /ar-int/analysis/nvidia-august282025-2
  - text: تراجع السهم بأكثر من 3% في التداولات الممتدة بعد الحدث، دون أن يؤثر ذلك على معظم المؤشرات الفنية الرئيسية، حيث لا يزال انحياز عملاء المنصة في منطقة الشراء المفرط. 14:55, 28 أغسطس 2025
  - link "ما هو وضع التحوّط وكيف يمكن توظيفه في تداولاتك؟":
    - /url: /ar-int/analysis/what-is-hedging-mode-and-how-to-use-it-in-trading
    - img "ما هو وضع التحوّط وكيف يمكن توظيفه في تداولاتك؟"
  - link "ما هو وضع التحوّط وكيف يمكن توظيفه في تداولاتك؟":
    - /url: /ar-int/analysis/what-is-hedging-mode-and-how-to-use-it-in-trading
  - text: هل راودتك من قبل رغبة في فتح صفقتين متعاكستين في السوق ذاتها وفي التوقيت عينه؟ 10:18, 18 سبتمبر 2026
  - link "التداول على مؤشر ناسداك 100 فوق مستوى 24,000":
    - /url: /ar-int/analysis/nasdaq-september152025-2
    - img "التداول على مؤشر ناسداك 100 فوق مستوى 24,000"
  - link "التداول على مؤشر ناسداك 100 فوق مستوى 24,000":
    - /url: /ar-int/analysis/nasdaq-september152025-2
  - text: تجاوز المؤشر التقني الثقيل محطة جديدة تعزز النظرة الفنية الصاعدة، لكن من حيث المعنويات فهي قصة انقسام في التوجه بين مضاربي CoT وعملاء Capital.com. 15:45, 15 سبتمبر 2025
  - strong: أخبار مشابهة
  - text: Reuters News
  - link "ترامب يعتزم التوقيع على مشروع قانون تصدير الرقائق الإلكترونية":
    - /url: /ar-int/news/tramb-y-tzm-altwqy-ly-mshrw-qanwn-tsdyr-alrqayq-alalktrwnyt
    - strong: ترامب يعتزم التوقيع على مشروع قانون تصدير الرقائق الإلكترونية
  - button
  - text: Reuters News
  - 'link "مقدمة 1-ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"':
    - /url: /ar-int/news/mqdmt-1-tramb-sasadq-ly-tshry-yshdd-qywd-hswl-alsyn-ly
    - strong: "مقدمة 1-ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"
  - button
  - text: Reuters News
  - 'link "ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"':
    - /url: /ar-int/news/tramb-sasadq-ly-tshry-yshdd-qywd-hswl-alsyn-ly-rqayq
    - strong: "ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"
  - button
  - text: Reuters News
  - link "وول ستريت تغلق على ارتفاع عشية عيد الميلاد بفضل أسهم شركات كبرى":
    - /url: /ar-int/news/wwl-stryt-tghlq-ly-artfa-shyt-yd-almylad-bfdl-ashm-shrkat
    - strong: وول ستريت تغلق على ارتفاع عشية عيد الميلاد بفضل أسهم شركات كبرى
  - text: Reuters News 03:34 (UTC), 24 ديسمبر 2026
  - link "نيكي يرتفع بفضل أسهم التكنولوجيا":
    - /url: /ar-int/news/nyky-yrtf-bfdl-ashm-altknwlwjya
    - strong: نيكي يرتفع بفضل أسهم التكنولوجيا
  - button
  - text: Reuters News 21:31 (UTC), 23 ديسمبر 2026
  - link "وول ستريت تصعد مع انتعاش إنفيديا رغم تقلب التداول بعد بيانات التضخم":
    - /url: /ar-int/news/wwl-stryt-ts-d-m-ant-ash-anfydya-rghm-tqlb-altdawl-b-d
    - strong: وول ستريت تصعد مع انتعاش إنفيديا رغم تقلب التداول بعد بيانات التضخم
  - button
  - text: Reuters News 09:46 (UTC), 23 ديسمبر 2026
  - 'link "حصري-مصدران: الصين تدرس توسيع قيود تصدير المعادن الأرضية النادرة ردا على أمريكا"':
    - /url: /ar-int/news/hsry-msdran-alsyn-tdrs-twsy-qywd-tsdyr-alm-adn-alardyt-alnadrt-rda
    - strong: "حصري-مصدران: الصين تدرس توسيع قيود تصدير المعادن الأرضية النادرة ردا على أمريكا"
  - text: Reuters News 21:44 (UTC), 22 ديسمبر 2026
  - link "ستاندرد اند بورز وناسداك يهبطان بسبب قيود على تصدير الرقائق":
    - /url: /ar-int/news/standrd-and-bwrz-wnasdak-yhbtan-bsbb-qywd-ly-tsdyr-alrqayq
    - strong: ستاندرد اند بورز وناسداك يهبطان بسبب قيود على تصدير الرقائق
  - button
  - text: Reuters News 19:23 (UTC), 22 ديسمبر 2026
  - 'link "إنفيديا: سندخل تعديلات لإعادة بناء الثقة والحد من \"تسرب\" الصادرات"':
    - /url: /ar-int/news/anfydya-sndkhl-t-dylat-la-adt-bna-althqt-walhd-mn-tsrb-alsadrat
    - strong: "إنفيديا: سندخل تعديلات لإعادة بناء الثقة والحد من \"تسرب\" الصادرات"
  - text: Reuters News 19:01 (UTC), 22 ديسمبر 2026
  - link "إسرائيل تبرم صفقة بقيمة 780 مليون دولار مع (نيبيوس) لخدمات حوسبة الذكاء الاصطناعي":
    - /url: /ar-int/news/asrayyl-tbrm-sfqt-bqymt-780-mlywn-dwlar-m-nybyws-lkhdmat
    - strong: إسرائيل تبرم صفقة بقيمة 780 مليون دولار مع (نيبيوس) لخدمات حوسبة الذكاء الاصطناعي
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
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f14d15ff-f307-4004-a971-1f75859db059&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f14d15ff-f307-4004-a971-1f75859db059&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.7"
- link "التقييمات والمراجعات 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f14d15ff-f307-4004-a971-1f75859db059&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=f14d15ff-f307-4004-a971-1f75859db059&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=f14d15ff-f307-4004-a971-1f75859db059&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=f14d15ff-f307-4004-a971-1f75859db059&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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