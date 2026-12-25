# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | exploreAppGalleryBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/com.capital.trading.huawei-huawei"
Received string:    "https://capitalcom.onelink.me/dooT/?cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
  - generic [ref=e42]:
    - generic [ref=e43]:
      - generic [ref=e44]:
        - generic [ref=e49]:
          - generic [ref=e51]:
            - heading "في أسواقٍ تضج بالعشوائية والصخب، نمهد لك الطريق لاتخاذ قرارات استثمارية مدروسة" [level=1] [ref=e52]
            - generic [ref=e54]:
              - text: حضور عالمي
              - text: منصة لتداول عقود الفروقات
              - text: أكثر من 6500 أداة مالية
            - button "افتح حسابك" [ref=e55] [cursor=pointer]: افتح حسابك
          - generic [ref=e56]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e58]:
            - link "Android" [ref=e59] [cursor=pointer]:
              - /url: /ar-int/trading-platforms/mobile-apps
            - link "IOS" [ref=e60] [cursor=pointer]:
              - /url: /ar-int/trading-platforms/mobile-apps
            - link "MT4" [ref=e61] [cursor=pointer]:
              - /url: /ar-int/trading-platforms/mt4
            - link "MT5" [ref=e62] [cursor=pointer]:
              - /url: /ar-int/trading-platforms/mt5
            - link "TradingView" [ref=e63] [cursor=pointer]:
              - /url: /ar-int/trading-platforms/trading-view
            - link "بوابة الويب" [ref=e64] [cursor=pointer]:
              - /url: /ar-int/trading-platforms/web-platform
        - generic [ref=e67]:
          - heading "دعم محلي يواكب تطلعاتك. تواصل عالمي يضع الأسواق بين يديك." [level=2] [ref=e68]:
            - generic [ref=e69]: دعم محلي يواكب تطلعاتك.
            - text: تواصل عالمي يضع الأسواق بين يديك.
          - paragraph [ref=e71]: مرخّصة ومنظّمة من قبل هيئة الأوراق المالية في جزر البهاما (SCB)
      - generic [ref=e73]:
        - img "MarketsFeature background" [ref=e75]
        - generic [ref=e76]:
          - generic [ref=e77]:
            - heading "أكثر من 6500 أداة مالية بيئة واحدة لصنع القرار" [level=2] [ref=e78]:
              - text: أكثر من 6500 أداة مالية
              - text: بيئة واحدة لصنع القرار
            - link "استكشف أسواق عقود الفروقات" [ref=e79] [cursor=pointer]:
              - /url: /ar-int/markets
          - list [ref=e83]:
            - listitem [ref=e84]:
              - button "السلع" [ref=e85] [cursor=pointer]:
                - heading "السلع" [level=3] [ref=e88]
            - listitem [ref=e89]:
              - button "العملات المشفّرة" [ref=e90] [cursor=pointer]:
                - heading "العملات المشفّرة" [level=3] [ref=e93]
            - listitem [ref=e94]:
              - button "الفوركس" [ref=e95] [cursor=pointer]:
                - heading "الفوركس" [level=3] [ref=e98]
            - listitem [ref=e99]:
              - button "الأسهم" [ref=e100] [cursor=pointer]:
                - heading "الأسهم" [level=3] [ref=e103]
            - listitem [ref=e104]:
              - button "السندات" [ref=e105] [cursor=pointer]:
                - heading "السندات" [level=3] [ref=e108]
            - listitem [ref=e109]:
              - button "صناديق الاستثمار المتداولة" [ref=e110] [cursor=pointer]:
                - heading "صناديق الاستثمار المتداولة" [level=3] [ref=e113]
            - listitem [ref=e114]:
              - button "المؤشرات" [ref=e115] [cursor=pointer]:
                - heading "المؤشرات" [level=3] [ref=e118]
            - listitem [ref=e119]:
              - button "أسعار الفائدة" [ref=e120] [cursor=pointer]:
                - heading "أسعار الفائدة" [level=3] [ref=e123]
            - listitem [ref=e124]:
              - button "السلع" [ref=e125] [cursor=pointer]:
                - heading "السلع" [level=3] [ref=e128]
            - listitem [ref=e129]:
              - button "العملات المشفّرة" [ref=e130] [cursor=pointer]:
                - heading "العملات المشفّرة" [level=3] [ref=e133]
            - listitem [ref=e134]:
              - button "الفوركس" [ref=e135] [cursor=pointer]:
                - heading "الفوركس" [level=3] [ref=e138]
            - listitem [ref=e139]:
              - button "الأسهم" [ref=e140] [cursor=pointer]:
                - heading "الأسهم" [level=3] [ref=e143]
            - listitem [ref=e144]:
              - button "السندات" [ref=e145] [cursor=pointer]:
                - heading "السندات" [level=3] [ref=e148]
            - listitem [ref=e149]:
              - button "صناديق الاستثمار المتداولة" [ref=e150] [cursor=pointer]:
                - heading "صناديق الاستثمار المتداولة" [level=3] [ref=e153]
            - listitem [ref=e154]:
              - button "المؤشرات" [ref=e155] [cursor=pointer]:
                - heading "المؤشرات" [level=3] [ref=e158]
            - listitem [ref=e159]:
              - button "أسعار الفائدة" [ref=e160] [cursor=pointer]:
                - heading "أسعار الفائدة" [level=3] [ref=e163]
            - listitem [ref=e164]:
              - button "السلع" [ref=e165] [cursor=pointer]:
                - heading "السلع" [level=3] [ref=e168]
            - listitem [ref=e169]:
              - button "العملات المشفّرة" [ref=e170] [cursor=pointer]:
                - heading "العملات المشفّرة" [level=3] [ref=e173]
            - listitem [ref=e174]:
              - button "الفوركس" [ref=e175] [cursor=pointer]:
                - heading "الفوركس" [level=3] [ref=e178]
            - listitem [ref=e179]:
              - button "الأسهم" [ref=e180] [cursor=pointer]:
                - heading "الأسهم" [level=3] [ref=e183]
            - listitem [ref=e184]:
              - button "السندات" [ref=e185] [cursor=pointer]:
                - heading "السندات" [level=3] [ref=e188]
            - listitem [ref=e189]:
              - button "صناديق الاستثمار المتداولة" [ref=e190] [cursor=pointer]:
                - heading "صناديق الاستثمار المتداولة" [level=3] [ref=e193]
            - listitem [ref=e194]:
              - button "المؤشرات" [ref=e195] [cursor=pointer]:
                - heading "المؤشرات" [level=3] [ref=e198]
            - listitem [ref=e199]:
              - button "أسعار الفائدة" [ref=e200] [cursor=pointer]:
                - heading "أسعار الفائدة" [level=3] [ref=e203]
    - generic [ref=e204]:
      - generic [ref=e206]:
        - heading "على كل شاشة. نظام تداول واحد." [level=2] [ref=e207]:
          - text: على كل شاشة.
          - generic [ref=e208]: نظام تداول واحد.
        - paragraph [ref=e210]: منصات متعددة، أسواق شاملة، عبر أي جهاز. بنيتك التحتية المتكاملة للتداول.
        - generic [ref=e212]:
          - button "احصل على التطبيق" [ref=e213] [cursor=pointer]: احصل على التطبيق
          - link "تداول على حاسوبك" [ref=e214] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e215]:
      - img "PricingScreen background" [ref=e217]
      - generic [ref=e219]:
        - heading "رؤية جلية لتكاليف التداول قبل الشروع في أي صفقة" [level=2] [ref=e220]
        - generic [ref=e221]:
          - list [ref=e222]:
            - listitem [ref=e223]:
              - heading "نحقق عائداتنا فقط من السبريد للصفقات المنفذة" [level=3] [ref=e224]
              - paragraph [ref=e226]: شفافية مطلقة تسبق فتح أي صفقة.
            - listitem [ref=e227]:
              - heading "إيداع وسحب مجاني تمامًا" [level=3] [ref=e228]
              - paragraph [ref=e230]: وسائل دفع موثوقة. حوالات مصرفية، وبطاقات دفع، ومحافظ رقمية
          - generic [ref=e232]:
            - paragraph [ref=e233]: يمكن الاطلاع على هيكل الرسوم الكامل لدينا على صفحة
            - paragraph [ref=e234]:
              - link "الرسوم والأتعاب." [ref=e235] [cursor=pointer]:
                - /url: /ar-int/ways-to-trade/fees-and-charges
    - generic [ref=e236]:
      - generic [ref=e238]:
        - img "risk graph 1" [ref=e240]
        - img "risk graph 2" [ref=e242]
      - generic [ref=e243]:
        - generic [ref=e245]:
          - heading "معظم المتداولين يتكبدون خسائر مالية" [level=2] [ref=e247]
          - heading "قد يكون لتقلبات السوق دور في ذلك" [level=2] [ref=e249]
          - heading "لكن قراراتك هي الفاصل الحقيقي" [level=2] [ref=e251]
        - generic [ref=e252]:
          - generic [ref=e254]:
            - heading "خطط باستراتيجية في أوقات الهدوء." [level=2] [ref=e255]
            - heading "لتصمد بثبات تحت وطأة ضغوط السوق." [level=2] [ref=e256]
          - generic [ref=e257]:
            - generic [ref=e258]:
              - heading "حدد مستوى وقف الخسارة قبل بدء التداول" [level=3] [ref=e259]
              - img "trading" [ref=e261]
            - generic [ref=e262]:
              - heading "اختر الرافعة المالية" [level=3] [ref=e263]
              - img "cfd" [ref=e265]
              - img "leverage" [ref=e267]
            - generic [ref=e268]:
              - heading "أكد أمر التنفيذ" [level=3] [ref=e269]
              - img "bottomSheet" [ref=e271]
    - generic [ref=e272]:
      - generic [ref=e273]:
        - heading "الانضباط المالي يتجلى بوضوح وكذلك الثقة التي نحظى بها" [level=2] [ref=e275]:
          - text: الانضباط المالي يتجلى بوضوح
          - text: وكذلك الثقة التي نحظى بها
        - generic [ref=e276]:
          - img "Award" [ref=e279]
          - generic [ref=e280]:
            - img "Secondary phone" [ref=e283]
            - img "Main phone" [ref=e286]
      - list [ref=e292]:
        - listitem [ref=e293]:
          - link "4.7 App Store مراجعة +1000" [ref=e294] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e295]:
              - generic [ref=e296]:
                - generic [ref=e297]: "4.7"
                - generic [ref=e298]: App Store
              - generic [ref=e299]: مراجعة +1000
        - listitem [ref=e300]:
          - link "4.6 Google Play مراجعة +79000" [ref=e301] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e302]:
              - generic [ref=e303]:
                - generic [ref=e304]: "4.6"
                - generic [ref=e305]: Google Play
              - generic [ref=e306]: مراجعة +79000
        - listitem [ref=e307]:
          - link "4.5 TradingView مراجعة +29000" [ref=e308] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e309]:
              - generic [ref=e310]:
                - generic [ref=e311]: "4.5"
                - generic [ref=e312]: TradingView
              - generic [ref=e313]: مراجعة +29000
        - listitem [ref=e314]:
          - link "4.6 Trustpilot مراجعة +15000" [ref=e315] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e316]:
              - generic [ref=e317]:
                - generic [ref=e318]: "4.6"
                - generic [ref=e319]: Trustpilot
              - generic [ref=e320]: مراجعة +15000
        - listitem [ref=e321]:
          - link "4.7 App Store مراجعة +1000" [ref=e322] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e323]:
              - generic [ref=e324]:
                - generic [ref=e325]: "4.7"
                - generic [ref=e326]: App Store
              - generic [ref=e327]: مراجعة +1000
        - listitem [ref=e328]:
          - link "4.6 Google Play مراجعة +79000" [ref=e329] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e330]:
              - generic [ref=e331]:
                - generic [ref=e332]: "4.6"
                - generic [ref=e333]: Google Play
              - generic [ref=e334]: مراجعة +79000
        - listitem [ref=e335]:
          - link "4.5 TradingView مراجعة +29000" [ref=e336] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e337]:
              - generic [ref=e338]:
                - generic [ref=e339]: "4.5"
                - generic [ref=e340]: TradingView
              - generic [ref=e341]: مراجعة +29000
        - listitem [ref=e342]:
          - link "4.6 Trustpilot مراجعة +15000" [ref=e343] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e344]:
              - generic [ref=e345]:
                - generic [ref=e346]: "4.6"
                - generic [ref=e347]: Trustpilot
              - generic [ref=e348]: مراجعة +15000
        - listitem [ref=e349]:
          - link "4.7 App Store مراجعة +1000" [ref=e350] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e351]:
              - generic [ref=e352]:
                - generic [ref=e353]: "4.7"
                - generic [ref=e354]: App Store
              - generic [ref=e355]: مراجعة +1000
        - listitem [ref=e356]:
          - link "4.6 Google Play مراجعة +79000" [ref=e357] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e358]:
              - generic [ref=e359]:
                - generic [ref=e360]: "4.6"
                - generic [ref=e361]: Google Play
              - generic [ref=e362]: مراجعة +79000
        - listitem [ref=e363]:
          - link "4.5 TradingView مراجعة +29000" [ref=e364] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e365]:
              - generic [ref=e366]:
                - generic [ref=e367]: "4.5"
                - generic [ref=e368]: TradingView
              - generic [ref=e369]: مراجعة +29000
        - listitem [ref=e370]:
          - link "4.6 Trustpilot مراجعة +15000" [ref=e371] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e372]:
              - generic [ref=e373]:
                - generic [ref=e374]: "4.6"
                - generic [ref=e375]: Trustpilot
              - generic [ref=e376]: مراجعة +15000
  - contentinfo [ref=e378]:
    - generic [ref=e379]:
      - link "Capital.com" [ref=e380] [cursor=pointer]:
        - /url: /ar-int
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
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [active] [ref=e395] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=b43efd42-2735-4623-bab7-9b204d38df59&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e396]:
      - generic [ref=e397]:
        - generic [ref=e398]:
          - generic [ref=e399]:
            - generic [ref=e400]: "البلد / المنطقة:"
            - button "Egypt" [ref=e401] [cursor=pointer]:
              - generic [ref=e403]: Egypt
          - generic [ref=e404]: •
          - generic [ref=e405]:
            - generic [ref=e406]: "اللغة:"
            - button "Arabic" [ref=e407] [cursor=pointer]:
              - generic [ref=e408]: Arabic
        - generic [ref=e409]:
          - generic [ref=e410]: "كما يمكنك الاتصال بنا على:"
          - link "+442080733333" [ref=e413] [cursor=pointer]:
            - /url: tel:+442080733333
            - strong [ref=e414]: "+442080733333"
            - strong
          - generic [ref=e415]: •
          - link "support@capital.com" [ref=e417] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e418]: support@capital.com
      - generic [ref=e419]:
        - generic [ref=e420]:
          - strong [ref=e422]: التداول
          - generic [ref=e423]:
            - generic [ref=e424]:
              - generic [ref=e425]: التداول
              - generic [ref=e426]:
                - generic [ref=e427]:
                  - link "تداول عقود الفروقات" [ref=e428] [cursor=pointer]:
                    - /url: /ar-int/ways-to-trade/cfd-trading
                  - link "حاسبة عقود الفروقات" [ref=e431] [cursor=pointer]:
                    - /url: /ar-int/ways-to-trade/cfd-trading/cfd-calculator
                - link "احصل على حساب تجريبي" [ref=e433] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/demo-account
                - link "احصل على حسابك الاحترافي" [ref=e435] [cursor=pointer]:
                  - /url: /ar-int/professional
                - link "الاسترداد النقدي" [ref=e437] [cursor=pointer]:
                  - /url: /ar-int/ways-to-trade/rebates
            - generic [ref=e438]:
              - generic [ref=e439]: المنصات
              - generic [ref=e440]:
                - link "منصة الويب" [ref=e442] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/web-platform
                - link "تطبيق الجوّال" [ref=e444] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mobile-apps
            - generic [ref=e445]:
              - generic [ref=e446]: التكاملات
              - generic [ref=e447]:
                - link "TradingView" [ref=e449] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/trading-view
                - link "MT4" [ref=e451] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mt4
                - link "MT5" [ref=e453] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/mt5
                - link "الدمج مع الذكاء الاصطناعي" [ref=e455] [cursor=pointer]:
                  - /url: /ar-int/trading-platforms/ai-integration
            - generic [ref=e456]:
              - generic [ref=e457]: تعلّم التداول
              - generic [ref=e458]:
                - link "استراتيجيات التداول" [ref=e460] [cursor=pointer]:
                  - /url: /ar-int/learn/trading-strategies
                - link "التحليل الفني" [ref=e462] [cursor=pointer]:
                  - /url: /ar-int/learn/technical-analysis
                - link "سيكولوجية التداول" [ref=e464] [cursor=pointer]:
                  - /url: /ar-int/learn/trading-psychology
                - generic [ref=e465]:
                  - link "تعلّم التداول" [ref=e466] [cursor=pointer]:
                    - /url: /ar-int/learn
                  - link "التداول على الطروحات العامة الأولية (IPO)" [ref=e469] [cursor=pointer]:
                    - /url: /ar-int/learn/ipo
                - link "أدلة السوق" [ref=e471] [cursor=pointer]:
                  - /url: /ar-int/learn/market-guides
        - generic [ref=e472]:
          - strong [ref=e474]: الأسواق
          - generic [ref=e475]:
            - generic [ref=e476]:
              - generic [ref=e477]: أسواقنا
              - generic [ref=e478]:
                - link "الأسواق" [ref=e480] [cursor=pointer]:
                  - /url: /ar-int/markets
                - link "الأسهم" [ref=e482] [cursor=pointer]:
                  - /url: /ar-int/markets/shares
                - link "الفوركس" [ref=e484] [cursor=pointer]:
                  - /url: /ar-int/markets/forex
                - link "المؤشرات" [ref=e486] [cursor=pointer]:
                  - /url: /ar-int/markets/indices
                - link "السلع" [ref=e488] [cursor=pointer]:
                  - /url: /ar-int/markets/commodities
                - link "العملات المشفّرة" [ref=e490] [cursor=pointer]:
                  - /url: /ar-int/markets/cryptocurrencies
                - link "السندات" [ref=e492] [cursor=pointer]:
                  - /url: /ar-int/markets/bonds
                - link "أسعار الفائدة" [ref=e494] [cursor=pointer]:
                  - /url: /ar-int/markets/interest-rates
            - generic [ref=e495]:
              - generic [ref=e496]: معلومات السوق
              - link "تحليل السوق" [ref=e499] [cursor=pointer]:
                - /url: /ar-int/analysis
        - link "التسعير" [ref=e502] [cursor=pointer]:
          - /url: /ar-int/ways-to-trade/fees-and-charges
          - strong [ref=e503]: التسعير
        - generic [ref=e504]:
          - strong [ref=e506]: من نحن
          - generic [ref=e507]:
            - generic [ref=e508]:
              - generic [ref=e509]: من نحن
              - generic [ref=e510]:
                - link "من نحن" [ref=e512] [cursor=pointer]:
                  - /url: /ar-int/about-us
                - link "مكاتبنا" [ref=e514] [cursor=pointer]:
                  - /url: /ar-int/about-us/our-offices
                - link "هل capital.com آمن؟" [ref=e516] [cursor=pointer]:
                  - /url: /ar-int/security-measures
                - link "نموذج أعمالنا" [ref=e518] [cursor=pointer]:
                  - /url: /ar-int/about-us/how-capital-makes-money
            - generic [ref=e519]:
              - generic [ref=e520]: اعمل معنا
              - generic [ref=e521]:
                - link "برامج الشراكة" [ref=e523] [cursor=pointer]:
                  - /url: /ar-int/partnerships
                - link "دعوة الأصدقاء" [ref=e525] [cursor=pointer]:
                  - /url: /ar-int/refer-a-friend
            - generic [ref=e526]:
              - generic [ref=e527]: المساعدة
              - generic [ref=e528]:
                - link "مركز المساعدة" [ref=e530] [cursor=pointer]:
                  - /url: /ar-int/help
                - link "تعرّض العملاء للمخاطر" [ref=e532] [cursor=pointer]:
                  - /url: /ar-int/help/client-vulnerability
                - link "تواصل معنا" [ref=e534] [cursor=pointer]:
                  - /url: /ar-int/contact-us
            - generic [ref=e535]:
              - generic [ref=e536]: قانوني
              - generic [ref=e537]:
                - link "الشروط والسياسات" [ref=e539] [cursor=pointer]:
                  - /url: /ar-int/terms-and-policies
                - link "الشكاوى" [ref=e541] [cursor=pointer]:
                  - /url: /ar-int/help/complaints
    - generic [ref=e543]:
      - paragraph [ref=e544]:
        - text: عقود الفروقات هي أدوات مالية معقدة تنطوي على مخاطر عالية قد تؤدي إلى خسارة سريعة للأموال بسبب الرافعة المالية..
        - generic [ref=e545]:
          - generic [ref=e546]:
            - strong [ref=e547]: وتجدر الإشارة إلى أن %80.96 من حسابات المستثمرين الأفراد تخسر الأموال عند تداول عقود الفروقات مع مقدم الخدمة هذا
            - text: .
          - text: يجب أن تفكر مليّا فيما إذا كنت قادرًا على تحمّل مخاطر عالية قد تؤدي إلى خسارة أموالك. يُرجى قراءة بيان الإفصاح عن المخاطر الخاص بنا بعناية
      - paragraph
      - paragraph [ref=e548]: شركة Capital Com Online Investments Ltd هي شركة ذات مسؤولية محدودة تحمل رقم 209236B، وهي مُسجلة في كومنولث جزر البهاما ومُرخصة من قبل هيئة الأوراق المالية في جزر البهاما تحت رقم ترخيص SIA-F245. يقع المكتب المُسجّل للشركة في 3 بايسايد إكزكيوتيف بارك، شارع بليك-ويست باي، ص. ب. 13012، ناسو، جزر البهاما.
    - generic [ref=e549]:
      - paragraph [ref=e550]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e551]:
        - link "خريطة الموقع" [ref=e552] [cursor=pointer]:
          - /url: /ar-int/sitemap
        - link "إعدادات ملفات تعريف الارتباط" [ref=e553] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /ar-int
        - link "الشروط والسياسات" [ref=e554] [cursor=pointer]:
          - /url: /ar-int/terms-and-policies
        - link "إجراءات تقديم الشكاوى (SCB)" [ref=e555] [cursor=pointer]:
          - /url: /ar-int/help/complaints
  - button [ref=e556] [cursor=pointer]
  - alert [ref=e558]
```

# Test source

```ts
  1   | import { expect } from "@playwright/test";
  2   | import { ctaRegistry } from "../test_data/CTA/pages.cta.registry";
  3   | import { expectNoPageError } from "../helpers/expectNoPageError";
  4   | 
  5   | export async function expectPageState(
  6   |   page,
  7   |   action,
  8   |   expectation,
  9   |   testInfo,
  10  |   locator,
  11  |   newPage,
  12  | ) {
  13  |   console.log("EXPECTATION ASSERTIONS", expectation);
  14  |   const currentUrl = testInfo.project.use.baseURL;
  15  |   const currentLicense = testInfo.project.use.licenseName;
  16  |   const currentLang = testInfo.project.use.langName;
  17  |   // console.log("Current URL: ", currentUrl);
  18  | 
  19  |   const expectationType =
  20  |     typeof expectation === "string" ? expectation : expectation.type;
  21  | 
  22  |   switch (expectationType) {
  23  |     case "redirects to platform":
  24  |       await expect(page).toHaveURL(/trading\/platform/);
  25  |       await expectNoPageError(page);
  26  |       break;
  27  | 
  28  |     case "shows signup form":
  29  |       await expect(
  30  |         // page.locator('form[data-sentry-component="SignUp"]'),
  31  |         page.locator('[data-type="SIGN_UP_close"]'),
  32  |       ).toBeVisible();
  33  |       break;
  34  | 
  35  |     case "shows login form":
  36  |       await expect(page.locator('[data-testid="modal-title"]'));
  37  |       break;
  38  | 
  39  |     case "redirect": {
  40  |       const pageConfig = ctaRegistry[expectation.page].path;
  41  | 
  42  |       // const pagePath = ctaRegistry[expectation.page].path;
  43  |       const pagePath =
  44  |         typeof pageConfig === "function"
  45  |           ? pageConfig(currentLicense)
  46  |           : pageConfig;
  47  | 
  48  |       const expectedURL = pagePath ? `${currentUrl}/${pagePath}` : currentUrl;
  49  |       await expect(page).toHaveURL(new RegExp(`${expectedURL}/?$`));
  50  |       await expectNoPageError(page);
  51  |       break;
  52  |     }
  53  | 
  54  |     case "opens external link": {
  55  |       const href = await locator.getAttribute("href");
> 56  |       expect(href).toContain(action.expectedHrefContains);
      |                    ^ Error: expect(received).toContain(expected) // indexOf
  57  |       await expect(locator).toHaveAttribute("target", "_blank");
  58  | 
  59  |       expect(newPage, "External link did not open a new page").toBeTruthy();
  60  | 
  61  |       await newPage
  62  |         .waitForLoadState("domcontentloaded", {
  63  |           timeout: 5000,
  64  |         })
  65  |         .catch(() => {});
  66  |       // expect(newPage.url()).toContain(action.expectedHrefContains);
  67  |       await expectNoPageError(newPage);
  68  |       break;
  69  |     }
  70  | 
  71  |     case "opens regional settings window": {
  72  |       await expect(page.locator('[data-sentry-component="CountryLangSelect"]'));
  73  |       await expectNoPageError(page);
  74  |       break;
  75  |     }
  76  | 
  77  |     case "exist corresponding license": {
  78  |       const expectedLicenses = action.licenseText?.[currentLicense];
  79  | 
  80  |       if (expectedLicenses?.length) {
  81  |         for (const text of expectedLicenses) {
  82  |           await expect(locator).toContainText(text);
  83  |         }
  84  |       } else {
  85  |         await expect(locator).toContainText(currentLicense);
  86  |       }
  87  | 
  88  |       break;
  89  |     }
  90  | 
  91  |     case "opens cookie menu": {
  92  |       await expect(page.locator(".consent-pc-modal__content"));
  93  |       await expectNoPageError(page);
  94  |       break;
  95  |     }
  96  | 
  97  |     case "opens pdf document": {
  98  |       const href = await locator.getAttribute("href");
  99  | 
  100 |       expect(href).toContain(action.expectedHrefContains);
  101 |       await expect(locator).toHaveAttribute("target", "_blank");
  102 | 
  103 |       const browserName = testInfo.project.use.browserName;
  104 | 
  105 |       if (browserName.includes("webkit")) {
  106 |         const [download] = await Promise.all([
  107 |           page.waitForEvent("download"),
  108 |           locator.click(),
  109 |         ]);
  110 | 
  111 |         const path = await download.path();
  112 |         expect(path).not.toBeNull();
  113 | 
  114 |         const fs = await import("node:fs/promises");
  115 |         const stat = await fs.stat(path);
  116 | 
  117 |         expect(
  118 |           stat.size,
  119 |           `Downloaded file "${download.suggestedFilename()}" is empty`,
  120 |         ).toBeGreaterThan(0);
  121 |       } else {
  122 |         const [pdfPage] = await Promise.all([
  123 |           page.context().waitForEvent("page"),
  124 |           locator.click(),
  125 |         ]);
  126 | 
  127 |         await pdfPage.waitForLoadState("domcontentloaded");
  128 | 
  129 |         expect(pdfPage.url()).toContain(action.expectedHrefContains);
  130 |         await expect(pdfPage.locator("body")).not.toContainText(
  131 |           "HTTP ERROR 404",
  132 |         );
  133 |         await expectNoPageError(pdfPage);
  134 |       }
  135 |       break;
  136 |     }
  137 | 
  138 |     case "opens link on currentURL": {
  139 |       const currentUrl = page.url();
  140 | 
  141 |       console.log("EXPECTED:", await locator.getAttribute("href"));
  142 |       console.log("ACTUAL:", currentUrl);
  143 | 
  144 |       expect(currentUrl).toContain(action.expectedHrefContains);
  145 |       await expectNoPageError(page);
  146 | 
  147 |       break;
  148 |     }
  149 | 
  150 |     default:
  151 |       throw new Error(`Unknown expectation: ${expectation}`);
  152 |   }
  153 | }
  154 | 
```