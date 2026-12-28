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
  - link "الأسهم":
    - /url: /ar-ae/markets/shares
  - text: •NVIDIA Corp
- heading "تداول NVIDIA Corp - NVDA عقد الفروقات" [level=1]
- button "أضف إلى اللائحة المفضلة"
- strong: "137.91"
- text: "-2.68%"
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
- img "NVDA"
- button "View detailed chart"
- link "البيع 137.91":
  - /url: /instrument?id=16150730595456196
- link "الشراء 138.26":
  - /url: /instrument?id=16150730595456196
- text: "0.35 منخفض: 137.05 عالي: 143.03"
- table
- text: "البائعون: 5.41% المشترون: 94.59%"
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
    - row "الفارق 0.41":
      - cell "الفارق"
      - cell "0.41"
    - row "رسوم التبييت على مركز الشراء رسوم التبييت على مركز الشراء الهامش. استثمارك $1,000.00 رسم المبيت -0.02307 % (-$4.61) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة -0.02307%":
      - cell "رسوم التبييت على مركز الشراء رسوم التبييت على مركز الشراء الهامش. استثمارك $1,000.00 رسم المبيت -0.02307 % (-$4.61) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة":
        - text: رسوم التبييت على مركز الشراء
        - strong: رسوم التبييت على مركز الشراء
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسم المبيت -0.02307 % (-$4.61)":
              - cell "رسم المبيت"
              - cell "-0.02307 % (-$4.61)"
        - paragraph:
          - strong: حجم التداول مع الرافعة المالية ~ $$20,000.00
        - paragraph:
          - strong: المال من الرافعة المالية ~ $19,000.00
        - separator
        - link "الذهاب إلى المنصة":
          - /url: ""
      - cell "-0.02307%"
    - row "رسوم التبييت على مركز البيع رسوم التبييت على مركز البيع الهامش. استثمارك $1,000.00 رسم المبيت 0.00085 % ($0.17) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة 0.00085%":
      - cell "رسوم التبييت على مركز البيع رسوم التبييت على مركز البيع الهامش. استثمارك $1,000.00 رسم المبيت 0.00085 % ($0.17) حجم التداول مع الرافعة المالية ~ $$20,000.00 المال من الرافعة المالية ~ $19,000.00 الذهاب إلى المنصة":
        - text: رسوم التبييت على مركز البيع
        - strong: رسوم التبييت على مركز البيع
        - table
        - separator
        - table:
          - rowgroup:
            - row "الهامش. استثمارك $1,000.00":
              - cell "الهامش. استثمارك"
              - cell "$1,000.00"
            - row "رسم المبيت 0.00085 % ($0.17)":
              - cell "رسم المبيت"
              - cell "0.00085 % ($0.17)"
        - paragraph:
          - strong: حجم التداول مع الرافعة المالية ~ $$20,000.00
        - paragraph:
          - strong: المال من الرافعة المالية ~ $19,000.00
        - separator
        - link "الذهاب إلى المنصة":
          - /url: ""
      - cell "0.00085%"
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
    - row "إقفال سابق 141.71":
      - cell "إقفال سابق"
      - cell "141.71"
    - row "سعر الافتتاح 141.89":
      - cell "سعر الافتتاح"
      - cell "141.89"
    - row "تغيير سنة -25.4%":
      - cell "تغيير سنة"
      - cell "-25.4%"
    - row "نطاق اليوم 137.05 - 141.89":
      - cell "نطاق اليوم"
      - cell "137.05 - 141.89"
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
  - button
  - text: Reuters News
  - link "مقدمة 1-مدعون في سنغافورة يوجهون اتهامين لميجاسبيد في قضية رقائق إنفيديا":
    - /url: /ar-ae/news/mqdmt-1-md-wn-fy-snghafwrt-ywjhwn-athamyn-lmyjasbyd-fy-qdyt-rqayq
    - strong: مقدمة 1-مدعون في سنغافورة يوجهون اتهامين لميجاسبيد في قضية رقائق إنفيديا
  - button
  - text: Reuters News
  - link "مدعون في سنغافورة يقولون إنهم أبلغوا ميجاسبيد بعزمهم توجيه تهم إليها":
    - /url: /ar-ae/news/md-wn-fy-snghafwrt-yqwlwn-anhm-ablghwa-myjasbyd-b-zmhm-twjyh-thm
    - strong: مدعون في سنغافورة يقولون إنهم أبلغوا ميجاسبيد بعزمهم توجيه تهم إليها
  - button
  - text: Reuters News
  - link "سنغافورة توجه اتهامات إلى 5 أشخاص و7 شركات بشأن نقل شرائح إنفيديا":
    - /url: /ar-ae/news/snghafwrt-twjh-athamat-aly-5-ashkhas-w7-shrkat-bshan-nql
    - strong: سنغافورة توجه اتهامات إلى 5 أشخاص و7 شركات بشأن نقل شرائح إنفيديا
  - text: Reuters News 23:06 (UTC), 24 ديسمبر 2026
  - link "ترامب يعتزم التوقيع على مشروع قانون تصدير الرقائق الإلكترونية":
    - /url: /ar-ae/news/tramb-y-tzm-altwqy-ly-mshrw-qanwn-tsdyr-alrqayq-alalktrwnyt
    - strong: ترامب يعتزم التوقيع على مشروع قانون تصدير الرقائق الإلكترونية
  - button
  - text: Reuters News 21:39 (UTC), 24 ديسمبر 2026
  - 'link "مقدمة 1-ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"':
    - /url: /ar-ae/news/mqdmt-1-tramb-sasadq-ly-tshry-yshdd-qywd-hswl-alsyn-ly
    - strong: "مقدمة 1-ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"
  - button
  - text: Reuters News 19:01 (UTC), 24 ديسمبر 2026
  - 'link "ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"':
    - /url: /ar-ae/news/tramb-sasadq-ly-tshry-yshdd-qywd-hswl-alsyn-ly-rqayq
    - strong: "ترامب: سأصادق على تشريع يشدد قيود حصول الصين على رقائق الذكاء الاصطناعي"
  - button
  - text: Reuters News 18:55 (UTC), 24 ديسمبر 2026
  - link "وول ستريت تغلق على ارتفاع عشية عيد الميلاد بفضل أسهم شركات كبرى":
    - /url: /ar-ae/news/wwl-stryt-tghlq-ly-artfa-shyt-yd-almylad-bfdl-ashm-shrkat
    - strong: وول ستريت تغلق على ارتفاع عشية عيد الميلاد بفضل أسهم شركات كبرى
  - text: Reuters News 03:34 (UTC), 24 ديسمبر 2026
  - link "نيكي يرتفع بفضل أسهم التكنولوجيا":
    - /url: /ar-ae/news/nyky-yrtf-bfdl-ashm-altknwlwjya
    - strong: نيكي يرتفع بفضل أسهم التكنولوجيا
  - button
  - text: Reuters News 21:31 (UTC), 23 ديسمبر 2026
  - link "وول ستريت تصعد مع انتعاش إنفيديا رغم تقلب التداول بعد بيانات التضخم":
    - /url: /ar-ae/news/wwl-stryt-ts-d-m-ant-ash-anfydya-rghm-tqlb-altdawl-b-d
    - strong: وول ستريت تصعد مع انتعاش إنفيديا رغم تقلب التداول بعد بيانات التضخم
  - button
  - text: Reuters News 09:46 (UTC), 23 ديسمبر 2026
  - 'link "حصري-مصدران: الصين تدرس توسيع قيود تصدير المعادن الأرضية النادرة ردا على أمريكا"':
    - /url: /ar-ae/news/hsry-msdran-alsyn-tdrs-twsy-qywd-tsdyr-alm-adn-alardyt-alnadrt-rda
    - strong: "حصري-مصدران: الصين تدرس توسيع قيود تصدير المعادن الأرضية النادرة ردا على أمريكا"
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
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1d0255b-3602-4f41-820e-e2af5d046af0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c1d0255b-3602-4f41-820e-e2af5d046af0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: التقييمات والمراجعات
  - strong: "4.7"
- link "التقييمات والمراجعات 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1d0255b-3602-4f41-820e-e2af5d046af0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c1d0255b-3602-4f41-820e-e2af5d046af0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c1d0255b-3602-4f41-820e-e2af5d046af0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=c1d0255b-3602-4f41-820e-e2af5d046af0&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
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
- alert: تداول NVIDIA Corp - NVDA عقد الفروقات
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