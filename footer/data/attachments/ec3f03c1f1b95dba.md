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
Received string:    "https://capitalcom.onelink.me/dooT/?cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e8]: كابيتال كوم مينا سيكيوريتيز تريدينج ذ.م.م خاضعة لرقابة هيئة سوق المال.
    - generic [ref=e10]:
      - link "Capital.com" [ref=e11] [cursor=pointer]:
        - /url: /ar-ae
        - img [ref=e12]
      - generic [ref=e17]:
        - navigation [ref=e18]:
          - button "التداول" [ref=e19]:
            - button "التداول" [ref=e20]:
              - generic [ref=e21]: التداول
          - button "الأسواق" [ref=e22]:
            - button "الأسواق" [ref=e23]:
              - generic [ref=e24]: الأسواق
          - link "التسعير" [ref=e27] [cursor=pointer]:
            - /url: /ar-ae/ways-to-trade/fees-and-charges
          - button "من نحن" [ref=e28]:
            - button "من نحن" [ref=e29]:
              - generic [ref=e30]: من نحن
        - button "ar" [ref=e31] [cursor=pointer]:
          - generic [ref=e33]: ar
      - generic [ref=e35]:
        - button "تسجيل الدخول" [ref=e36] [cursor=pointer]: تسجيل الدخول
        - button "افتح حسابًا" [ref=e37] [cursor=pointer]: افتح حسابًا
  - generic [ref=e40]:
    - generic [ref=e41]:
      - generic [ref=e42]:
        - generic [ref=e47]:
          - generic [ref=e49]:
            - heading "في سوق لا يهدأ، صُمّمت منصتنا لتمنح قراراتك وضوحًا أكبر" [level=1] [ref=e50]
            - generic [ref=e52]:
              - text: حضور عالمي
              - text: منصة لتداول عقود الفروقات
              - text: أكثر من 6500 أداة مالية
            - button "افتح حسابك" [ref=e53] [cursor=pointer]: افتح حسابك
          - generic [ref=e54]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e56]:
            - link "Android" [ref=e57] [cursor=pointer]:
              - /url: /ar-ae/trading-platforms/mobile-apps
            - link "iOS" [ref=e58] [cursor=pointer]:
              - /url: /ar-ae/trading-platforms/mobile-apps
            - link "MT4" [ref=e59] [cursor=pointer]:
              - /url: /ar-ae/trading-platforms/mt4
            - link "MT5" [ref=e60] [cursor=pointer]:
              - /url: /ar-ae/trading-platforms/mt5
            - link "TradingView" [ref=e61] [cursor=pointer]:
              - /url: /ar-ae/trading-platforms/trading-view
            - link "بوابة الويب" [ref=e62] [cursor=pointer]:
              - /url: /ar-ae/trading-platforms/web-platform
        - generic [ref=e65]:
          - heading "دعم محلي يواكب تطلعاتك. تواصل عالمي يضع الأسواق بين يديك." [level=2] [ref=e66]:
            - generic [ref=e67]: دعم محلي يواكب تطلعاتك.
            - text: تواصل عالمي يضع الأسواق بين يديك.
          - paragraph [ref=e69]: مرخصة ومنظمة من قبل هيئة سوق المال (CMA)
      - generic [ref=e71]:
        - img "MarketsFeature background" [ref=e73]
        - generic [ref=e74]:
          - generic [ref=e75]:
            - heading "أكثر من 6500 أداة مالية. بيئة واحدة لصنع القرار" [level=2] [ref=e76]:
              - text: أكثر من 6500 أداة مالية.
              - text: بيئة واحدة لصنع القرار
            - link "استكشف أسواق عقود الفروقات" [ref=e77] [cursor=pointer]:
              - /url: /ar-ae/markets
          - list [ref=e81]:
            - listitem [ref=e82]:
              - button "السلع" [ref=e83] [cursor=pointer]:
                - heading "السلع" [level=3] [ref=e86]
            - listitem [ref=e87]:
              - button "العملات المشفّرة" [ref=e88] [cursor=pointer]:
                - heading "العملات المشفّرة" [level=3] [ref=e91]
            - listitem [ref=e92]:
              - button "الفوركس" [ref=e93] [cursor=pointer]:
                - heading "الفوركس" [level=3] [ref=e96]
            - listitem [ref=e97]:
              - button "الأسهم" [ref=e98] [cursor=pointer]:
                - heading "الأسهم" [level=3] [ref=e101]
            - listitem [ref=e102]:
              - button "السندات" [ref=e103] [cursor=pointer]:
                - heading "السندات" [level=3] [ref=e106]
            - listitem [ref=e107]:
              - button "صناديق الاستثمار المتداولة" [ref=e108] [cursor=pointer]:
                - heading "صناديق الاستثمار المتداولة" [level=3] [ref=e111]
            - listitem [ref=e112]:
              - button "المؤشرات" [ref=e113] [cursor=pointer]:
                - heading "المؤشرات" [level=3] [ref=e116]
            - listitem [ref=e117]:
              - button "أسعار الفائدة" [ref=e118] [cursor=pointer]:
                - heading "أسعار الفائدة" [level=3] [ref=e121]
            - listitem [ref=e122]:
              - button "السلع" [ref=e123] [cursor=pointer]:
                - heading "السلع" [level=3] [ref=e126]
            - listitem [ref=e127]:
              - button "العملات المشفّرة" [ref=e128] [cursor=pointer]:
                - heading "العملات المشفّرة" [level=3] [ref=e131]
            - listitem [ref=e132]:
              - button "الفوركس" [ref=e133] [cursor=pointer]:
                - heading "الفوركس" [level=3] [ref=e136]
            - listitem [ref=e137]:
              - button "الأسهم" [ref=e138] [cursor=pointer]:
                - heading "الأسهم" [level=3] [ref=e141]
            - listitem [ref=e142]:
              - button "السندات" [ref=e143] [cursor=pointer]:
                - heading "السندات" [level=3] [ref=e146]
            - listitem [ref=e147]:
              - button "صناديق الاستثمار المتداولة" [ref=e148] [cursor=pointer]:
                - heading "صناديق الاستثمار المتداولة" [level=3] [ref=e151]
            - listitem [ref=e152]:
              - button "المؤشرات" [ref=e153] [cursor=pointer]:
                - heading "المؤشرات" [level=3] [ref=e156]
            - listitem [ref=e157]:
              - button "أسعار الفائدة" [ref=e158] [cursor=pointer]:
                - heading "أسعار الفائدة" [level=3] [ref=e161]
            - listitem [ref=e162]:
              - button "السلع" [ref=e163] [cursor=pointer]:
                - heading "السلع" [level=3] [ref=e166]
            - listitem [ref=e167]:
              - button "العملات المشفّرة" [ref=e168] [cursor=pointer]:
                - heading "العملات المشفّرة" [level=3] [ref=e171]
            - listitem [ref=e172]:
              - button "الفوركس" [ref=e173] [cursor=pointer]:
                - heading "الفوركس" [level=3] [ref=e176]
            - listitem [ref=e177]:
              - button "الأسهم" [ref=e178] [cursor=pointer]:
                - heading "الأسهم" [level=3] [ref=e181]
            - listitem [ref=e182]:
              - button "السندات" [ref=e183] [cursor=pointer]:
                - heading "السندات" [level=3] [ref=e186]
            - listitem [ref=e187]:
              - button "صناديق الاستثمار المتداولة" [ref=e188] [cursor=pointer]:
                - heading "صناديق الاستثمار المتداولة" [level=3] [ref=e191]
            - listitem [ref=e192]:
              - button "المؤشرات" [ref=e193] [cursor=pointer]:
                - heading "المؤشرات" [level=3] [ref=e196]
            - listitem [ref=e197]:
              - button "أسعار الفائدة" [ref=e198] [cursor=pointer]:
                - heading "أسعار الفائدة" [level=3] [ref=e201]
    - generic [ref=e202]:
      - generic [ref=e204]:
        - heading "على كل شاشة. نظام تداول واحد." [level=2] [ref=e205]:
          - text: على كل شاشة.
          - generic [ref=e206]: نظام تداول واحد.
        - paragraph [ref=e208]: منصات متعددة، أسواق شاملة، عبر أي جهاز. بنيتك التحتية المتكاملة للتداول.
        - generic [ref=e210]:
          - button "احصل على التطبيق" [ref=e211] [cursor=pointer]: احصل على التطبيق
          - link "تداول على حاسوبك" [ref=e212] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e213]:
      - img "PricingScreen background" [ref=e215]
      - generic [ref=e217]:
        - heading "رؤية جلية لتكاليف التداول قبل الشروع في أي صفقة" [level=2] [ref=e218]
        - generic [ref=e219]:
          - list [ref=e220]:
            - listitem [ref=e221]:
              - heading "نحقق عائداتنا فقط من السبريد للصفقات المنفذة" [level=3] [ref=e222]
              - paragraph [ref=e224]: شفافية مطلقة تسبق فتح أي صفقة.
            - listitem [ref=e225]:
              - heading "إيداع وسحب مجاني تمامًا" [level=3] [ref=e226]
              - paragraph [ref=e228]: وسائل دفع موثوقة. حوالات مصرفية، وبطاقات دفع، ومحافظ رقمية
          - generic [ref=e230]:
            - paragraph [ref=e231]: يمكن الاطلاع على هيكل الرسوم الكامل لدينا على صفحة
            - paragraph [ref=e232]:
              - link "الرسوم والأتعاب." [ref=e233] [cursor=pointer]:
                - /url: /ar-ae/ways-to-trade/fees-and-charges
    - generic [ref=e234]:
      - generic [ref=e236]:
        - img "risk graph 1" [ref=e238]
        - img "risk graph 2" [ref=e240]
      - generic [ref=e241]:
        - generic [ref=e243]:
          - heading "معظم المتداولين يتكبدون خسائر مالية" [level=2] [ref=e245]
          - heading "قد يكون لتقلبات السوق دور في ذلك" [level=2] [ref=e247]
          - heading "لكن قراراتك هي الفاصل الحقيقي" [level=2] [ref=e249]
        - generic [ref=e250]:
          - generic [ref=e252]:
            - heading "خطط باستراتيجية في أوقات الهدوء." [level=2] [ref=e253]
            - heading "لتصمد بثبات تحت وطأة ضغوط السوق." [level=2] [ref=e254]
          - generic [ref=e255]:
            - generic [ref=e256]:
              - heading "حدد مستوى وقف الخسارة قبل بدء التداول" [level=3] [ref=e257]
              - img "trading" [ref=e259]
            - generic [ref=e260]:
              - heading "اختر الرافعة المالية" [level=3] [ref=e261]
              - img "cfd" [ref=e263]
              - img "leverage" [ref=e265]
            - generic [ref=e266]:
              - heading "أكد أمر التنفيذ" [level=3] [ref=e267]
              - img "bottomSheet" [ref=e269]
    - generic [ref=e270]:
      - generic [ref=e271]:
        - heading "الانضباط المالي يتجلى بوضوح وكذلك الثقة التي نحظى بها" [level=2] [ref=e273]:
          - text: الانضباط المالي يتجلى بوضوح
          - text: وكذلك الثقة التي نحظى بها
        - generic [ref=e274]:
          - img "Award" [ref=e277]
          - generic [ref=e278]:
            - img "Secondary phone" [ref=e281]
            - img "Main phone" [ref=e284]
      - list [ref=e290]:
        - listitem [ref=e291]:
          - link "4.7 App Store مراجعة +1000" [ref=e292] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e293]:
              - generic [ref=e294]:
                - generic [ref=e295]: "4.7"
                - generic [ref=e296]: App Store
              - generic [ref=e297]: مراجعة +1000
        - listitem [ref=e298]:
          - link "4.6 Google Play مراجعة +79000" [ref=e299] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e300]:
              - generic [ref=e301]:
                - generic [ref=e302]: "4.6"
                - generic [ref=e303]: Google Play
              - generic [ref=e304]: مراجعة +79000
        - listitem [ref=e305]:
          - link "4.5 TradingView مراجعة +29000" [ref=e306] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e307]:
              - generic [ref=e308]:
                - generic [ref=e309]: "4.5"
                - generic [ref=e310]: TradingView
              - generic [ref=e311]: مراجعة +29000
        - listitem [ref=e312]:
          - link "4.6 Trustpilot مراجعة +15000" [ref=e313] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e314]:
              - generic [ref=e315]:
                - generic [ref=e316]: "4.6"
                - generic [ref=e317]: Trustpilot
              - generic [ref=e318]: مراجعة +15000
        - listitem [ref=e319]:
          - link "4.7 App Store مراجعة +1000" [ref=e320] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e321]:
              - generic [ref=e322]:
                - generic [ref=e323]: "4.7"
                - generic [ref=e324]: App Store
              - generic [ref=e325]: مراجعة +1000
        - listitem [ref=e326]:
          - link "4.6 Google Play مراجعة +79000" [ref=e327] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e328]:
              - generic [ref=e329]:
                - generic [ref=e330]: "4.6"
                - generic [ref=e331]: Google Play
              - generic [ref=e332]: مراجعة +79000
        - listitem [ref=e333]:
          - link "4.5 TradingView مراجعة +29000" [ref=e334] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e335]:
              - generic [ref=e336]:
                - generic [ref=e337]: "4.5"
                - generic [ref=e338]: TradingView
              - generic [ref=e339]: مراجعة +29000
        - listitem [ref=e340]:
          - link "4.6 Trustpilot مراجعة +15000" [ref=e341] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e342]:
              - generic [ref=e343]:
                - generic [ref=e344]: "4.6"
                - generic [ref=e345]: Trustpilot
              - generic [ref=e346]: مراجعة +15000
        - listitem [ref=e347]:
          - link "4.7 App Store مراجعة +1000" [ref=e348] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e349]:
              - generic [ref=e350]:
                - generic [ref=e351]: "4.7"
                - generic [ref=e352]: App Store
              - generic [ref=e353]: مراجعة +1000
        - listitem [ref=e354]:
          - link "4.6 Google Play مراجعة +79000" [ref=e355] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e356]:
              - generic [ref=e357]:
                - generic [ref=e358]: "4.6"
                - generic [ref=e359]: Google Play
              - generic [ref=e360]: مراجعة +79000
        - listitem [ref=e361]:
          - link "4.5 TradingView مراجعة +29000" [ref=e362] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e363]:
              - generic [ref=e364]:
                - generic [ref=e365]: "4.5"
                - generic [ref=e366]: TradingView
              - generic [ref=e367]: مراجعة +29000
        - listitem [ref=e368]:
          - link "4.6 Trustpilot مراجعة +15000" [ref=e369] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e370]:
              - generic [ref=e371]:
                - generic [ref=e372]: "4.6"
                - generic [ref=e373]: Trustpilot
              - generic [ref=e374]: مراجعة +15000
  - contentinfo [ref=e376]:
    - generic [ref=e377]:
      - link "Capital.com" [ref=e378] [cursor=pointer]:
        - /url: /ar-ae
        - img [ref=e379]
      - generic [ref=e383]:
        - link [ref=e384] [cursor=pointer]:
          - /url: https://twitter.com/capital_arabia
        - link [ref=e385] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcomarabia
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.youtube.com/@capital.com.287
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcomarabia?lang=en
      - generic [ref=e389]:
        - link "App Store" [ref=e390] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e391] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [active] [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=e7c92b3c-2751-47fa-b884-f5ea7a28a285&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e393]:
      - generic [ref=e394]:
        - generic [ref=e395]:
          - generic [ref=e396]:
            - generic [ref=e397]: "البلد / المنطقة:"
            - button "United Arab Emirates" [ref=e398] [cursor=pointer]:
              - generic [ref=e400]: United Arab Emirates
          - generic [ref=e401]: •
          - generic [ref=e402]:
            - generic [ref=e403]: "اللغة:"
            - button "Arabic" [ref=e404] [cursor=pointer]:
              - generic [ref=e405]: Arabic
        - generic [ref=e406]:
          - generic [ref=e407]: "كما يمكنك الاتصال بنا:"
          - link "+971 4 496 8000" [ref=e410] [cursor=pointer]:
            - /url: tel:+971 4 496 8000
            - strong [ref=e411]: +971 4 496 8000
            - strong
          - generic [ref=e412]: •
          - link "support@capital.com" [ref=e414] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e415]: support@capital.com
      - generic [ref=e416]:
        - generic [ref=e417]:
          - strong [ref=e419]: التداول
          - generic [ref=e420]:
            - generic [ref=e421]:
              - generic [ref=e422]: التداول
              - generic [ref=e423]:
                - link "تداول عقود الفروقات" [ref=e425] [cursor=pointer]:
                  - /url: /ar-ae/ways-to-trade/cfd-trading
                - link "احصل على حساب تجريبي" [ref=e427] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/demo-account
            - generic [ref=e428]:
              - generic [ref=e429]: منصات التداول
              - generic [ref=e430]:
                - link "منصة الويب" [ref=e432] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/web-platform
                - link "تطبيق الجوّال" [ref=e434] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/mobile-apps
            - generic [ref=e435]:
              - generic [ref=e436]: تعلّم التداول
              - generic [ref=e437]:
                - link "استراتيجيات التداول" [ref=e439] [cursor=pointer]:
                  - /url: /ar-ae/learn/trading-strategies
                - link "التحليل الفني" [ref=e441] [cursor=pointer]:
                  - /url: /ar-ae/learn/technical-analysis
                - link "سيكولوجية التداول" [ref=e443] [cursor=pointer]:
                  - /url: /ar-ae/learn/trading-psychology
                - link "تعلّم التداول" [ref=e445] [cursor=pointer]:
                  - /url: /ar-ae/learn
                - link "دليل الأسواق المالية" [ref=e447] [cursor=pointer]:
                  - /url: /ar-ae/learn/market-guides
                - link "التداول على الطروحات العامة الأولية (IPO)" [ref=e449] [cursor=pointer]:
                  - /url: /ar-ae/learn/ipo
            - generic [ref=e450]:
              - generic [ref=e451]: التكاملات
              - generic [ref=e452]:
                - link "TradingView" [ref=e454] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/trading-view
                - link "MT4" [ref=e456] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/mt4
                - link "MT5" [ref=e458] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/mt5
                - link "الدمج مع الذكاء الاصطناعي" [ref=e460] [cursor=pointer]:
                  - /url: /ar-ae/trading-platforms/ai-integration
        - generic [ref=e461]:
          - strong [ref=e463]: الأسواق
          - generic [ref=e464]:
            - generic [ref=e465]:
              - generic [ref=e466]: الأسواق المتاحة
              - generic [ref=e467]:
                - link "الأسواق" [ref=e469] [cursor=pointer]:
                  - /url: /ar-ae/markets
                - link "الفوركس" [ref=e471] [cursor=pointer]:
                  - /url: /ar-ae/markets/forex
                - link "الأسهم" [ref=e473] [cursor=pointer]:
                  - /url: /ar-ae/markets/shares
                - link "المؤشرات" [ref=e475] [cursor=pointer]:
                  - /url: /ar-ae/markets/indices
                - link "السلع" [ref=e477] [cursor=pointer]:
                  - /url: /ar-ae/markets/commodities
                - link "العملات المشفّرة" [ref=e479] [cursor=pointer]:
                  - /url: /ar-ae/markets/cryptocurrencies
                - link "السندات" [ref=e481] [cursor=pointer]:
                  - /url: /ar-ae/markets/bonds
                - link "أسعار الفائدة" [ref=e483] [cursor=pointer]:
                  - /url: /ar-ae/markets/interest-rates
            - generic [ref=e484]:
              - generic [ref=e485]: معلومات السوق
              - link "تحليل السوق" [ref=e488] [cursor=pointer]:
                - /url: /ar-ae/analysis
        - link "التسعير" [ref=e491] [cursor=pointer]:
          - /url: /ar-ae/ways-to-trade/fees-and-charges
          - strong [ref=e492]: التسعير
        - generic [ref=e493]:
          - strong [ref=e495]: من نحن
          - generic [ref=e496]:
            - generic [ref=e497]:
              - generic [ref=e498]: عنّا
              - generic [ref=e499]:
                - link "من نحن" [ref=e501] [cursor=pointer]:
                  - /url: /ar-ae/about-us
                - link "مكاتبنا" [ref=e503] [cursor=pointer]:
                  - /url: /ar-ae/about-us/our-offices
                - link "هل capital.com آمن؟" [ref=e505] [cursor=pointer]:
                  - /url: /ar-ae/security-measures
                - link "نموذج أعمالنا" [ref=e507] [cursor=pointer]:
                  - /url: /ar-ae/about-us/how-capital-makes-money
            - generic [ref=e508]:
              - generic [ref=e509]: اعمل معنا
              - link "برامج الشراكة" [ref=e512] [cursor=pointer]:
                - /url: /ar-ae/partnerships
            - generic [ref=e513]:
              - generic [ref=e514]: احصل على المساعدة
              - generic [ref=e515]:
                - link "مركز المساعدة" [ref=e517] [cursor=pointer]:
                  - /url: /ar-ae/help
                - link "تعرّض العملاء للمخاطر" [ref=e519] [cursor=pointer]:
                  - /url: /ar-ae/help/client-vulnerability
                - link "تواصل معنا" [ref=e521] [cursor=pointer]:
                  - /url: /ar-ae/contact-us
            - generic [ref=e522]:
              - generic [ref=e523]: قانوني
              - generic [ref=e524]:
                - link "الشروط والسياسات" [ref=e526] [cursor=pointer]:
                  - /url: /ar-ae/terms-and-policies
                - link "الشكاوى" [ref=e528] [cursor=pointer]:
                  - /url: /ar-ae/help/complaints
    - generic [ref=e530]:
      - paragraph [ref=e531]:
        - strong [ref=e532]: تُعدّ المشتقات المالية ذات الرافعة المالية المتداولة الغير المنظمة ، بما في ذلك عقود الفروقات ومنتجات تداول العملات الأجنبية الفورية، أدوات مالية معقدة وتنطوي على مستوى عالٍ من المخاطر، حيث يمكن أن تؤدي الرافعة المالية إلى خسائر سريعة. قد لا تكون هذه المنتجات مناسبة لجميع المستثمرين. قبل الانخراط في أي أنشطة تداول، يجب عليك تقييم أهدافك الاستثمارية بعناية، مدى تقبّلك للمخاطر، ووضعك المالي. من الضروري طلب استشارة مالية مستقلة قبل البدء في التداول إذا لزم الأمر.
      - paragraph [ref=e533]:
        - text: "كابيتال كوم مينا سيكيوريتيز تريدينج ذ.م.م هي شركة ذات مسؤولية محدودة تحمل رقم التسجيل 1994695، مسجلة في دبي، الإمارات العربية المتحدة، ومرخّصة من قبل هيئة سوق المال برقم الترخيص 20200000176. تمارس الشركة الأنشطة المالية والاستثمارية ضمن الفئة الأولى للتعامل في الأوراق المالية، والتي تتضمن:"
        - text: (أ) تاجر أوراق مالية،
        - text: (ب) وسيط تداول عقود المشتقات غير المنظمة والعملات في السوق الفوري،
        - text: (ج) وسيط تداول في الأسواق العالمية.
        - text: المكتب المسجّل للشركة يقع في جميرا أبراج الإمارات ، مكاتب أبراج الإمارات، الطابق L24، دبي، الإمارات العربية المتحدة. كابيتال كوم مينا سيكيوريتيز تريدينج ش.ذ.م.م تقدم خدمات التنفيذ فقط ولا تقدّم نصائح استثمارية. وقد تنشر الشركة من حين لآخر تعليقات عامة عن الأسواق المالية، لكن أي مواد منشورة لا تُعتبر نصيحة أو توصية بالقيام بأي صفقة في أي أداة مالية. لا تتحمل الشركة أي مسؤولية عن استخدام المحتوى المنشور أو أي نتائج تنشأ عن ذلك. ولا تُقدَّم أي إفادة أو ضمان بشأن شمولية هذه المعلومات. وأي شخص يتصرف بناءً على المعلومات المقدمة يفعل ذلك على مسؤوليته الخاصة. لا يُقصد بالمعلومات الواردة هنا توزيعها على المقيمين في أي دولة يكون فيها هذا التوزيع أو الاستخدام مخالفاً لأي قانون محلي أو متطلبات تنظيمية. منتجاتنا وخدماتنا غير متاحة في الدول الخاضعة للحظر أو العقوبات. لا يُقصد بالمعلومات الواردة هنا توزيعها على أو استخدامها من قبل أي شخص في أي دولة أو ولاية قضائية يكون فيها هذا التوزيع أو الاستخدام مخالفاً للقانون أو التنظيمات المحلية.
    - generic [ref=e534]:
      - paragraph [ref=e535]: © 2026 كابيتال كوم مينا سيكيوريتيز تريدينج ش. ذ. م. م*
      - generic [ref=e536]:
        - link "خريطة الموقع" [ref=e537] [cursor=pointer]:
          - /url: /ar-ae/sitemap
        - link "إعدادات ملفات تعريف الارتباط" [ref=e538] [cursor=pointer]:
          - /url: ""
        - link "أموال العملاء" [ref=e539] [cursor=pointer]:
          - /url: /ar-ae/about-us/what-capital-does-with-your-money
        - link "الشروط والسياسات" [ref=e540] [cursor=pointer]:
          - /url: /ar-ae/terms-and-policies
        - link "إجراءات الشكاوى CCMENA" [ref=e541] [cursor=pointer]:
          - /url: /ar-ae/help/complaints
  - button [ref=e542] [cursor=pointer]
  - alert [ref=e544]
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