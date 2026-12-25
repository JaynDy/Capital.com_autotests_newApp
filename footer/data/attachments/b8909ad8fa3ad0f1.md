# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | getGooglePlayBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/com.capital.trading"
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFD — это сложные инструменты, которые связаны с высоким риском быстрой потери средств из-за левереджа.
      - generic [ref=e8]:
        - strong [ref=e9]: 80.96% аккаунтов розничных инвесторов теряют деньги при торговле CFD с этим брокером.
        - text: Убедитесь, что вы понимаете, как работают CFD, и можете позволить себе высокий риск потери средств.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /ru-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Трейдинг" [ref=e20]:
            - button "Трейдинг" [ref=e21]:
              - generic [ref=e22]: Трейдинг
          - button "Рынки" [ref=e23]:
            - button "Рынки" [ref=e24]:
              - generic [ref=e25]: Рынки
          - link "Ценообразование" [ref=e28] [cursor=pointer]:
            - /url: /ru-int/ways-to-trade/fees-and-charges
          - button "О нас" [ref=e29]:
            - button "О нас" [ref=e30]:
              - generic [ref=e31]: О нас
        - button "ru" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: ru
      - generic [ref=e36]:
        - button "Войти" [ref=e37] [cursor=pointer]: Войти
        - button "Открыть аккаунт" [ref=e38] [cursor=pointer]: Открыть аккаунт
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "На рынке, где царит шум, наша платформа помогает принимать лучшие решения" [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: Глобальная
              - text: Платформа для CFD-трейдинга
              - text: 6 500+ инструментов
            - button "Открыть аккаунт" [ref=e54] [cursor=pointer]: Открыть аккаунт
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /ru-int/trading-platforms/mobile-apps
            - link "IOS" [ref=e59] [cursor=pointer]:
              - /url: /ru-int/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /ru-int/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /ru-int/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /ru-int/trading-platforms/trading-view
            - link "Веб-терминал" [ref=e63] [cursor=pointer]:
              - /url: /ru-int/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "Поддержка на местном языке. Работаем по всему миру." [level=2] [ref=e67]:
            - generic [ref=e68]: Поддержка на местном языке.
            - text: Работаем по всему миру.
          - paragraph [ref=e70]: Уполномочена и регулируется Комиссией по ценным бумагам Багамских Островов (SCB)
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "6 500+ инструментов. Единая среда для принятия решений" [level=2] [ref=e77]:
              - text: 6 500+ инструментов.
              - text: Единая среда для принятия решений
            - link "Исследовать CFD-рынки" [ref=e78] [cursor=pointer]:
              - /url: /ru-int/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "Сырьевые товары" [ref=e84] [cursor=pointer]:
                - heading "Сырьевые товары" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "Криптовалюты" [ref=e89] [cursor=pointer]:
                - heading "Криптовалюты" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "Форекс" [ref=e94] [cursor=pointer]:
                - heading "Форекс" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "Акции" [ref=e99] [cursor=pointer]:
                - heading "Акции" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "Облигации" [ref=e104] [cursor=pointer]:
                - heading "Облигации" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "Индексы" [ref=e114] [cursor=pointer]:
                - heading "Индексы" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "Процентные ставки" [ref=e119] [cursor=pointer]:
                - heading "Процентные ставки" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "Сырьевые товары" [ref=e124] [cursor=pointer]:
                - heading "Сырьевые товары" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "Криптовалюты" [ref=e129] [cursor=pointer]:
                - heading "Криптовалюты" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "Форекс" [ref=e134] [cursor=pointer]:
                - heading "Форекс" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "Акции" [ref=e139] [cursor=pointer]:
                - heading "Акции" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "Облигации" [ref=e144] [cursor=pointer]:
                - heading "Облигации" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "Индексы" [ref=e154] [cursor=pointer]:
                - heading "Индексы" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "Процентные ставки" [ref=e159] [cursor=pointer]:
                - heading "Процентные ставки" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "Сырьевые товары" [ref=e164] [cursor=pointer]:
                - heading "Сырьевые товары" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "Криптовалюты" [ref=e169] [cursor=pointer]:
                - heading "Криптовалюты" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "Форекс" [ref=e174] [cursor=pointer]:
                - heading "Форекс" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "Акции" [ref=e179] [cursor=pointer]:
                - heading "Акции" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "Облигации" [ref=e184] [cursor=pointer]:
                - heading "Облигации" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "Индексы" [ref=e194] [cursor=pointer]:
                - heading "Индексы" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "Процентные ставки" [ref=e199] [cursor=pointer]:
                - heading "Процентные ставки" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "Любой экран. Одна система." [level=2] [ref=e206]:
          - text: Любой экран.
          - generic [ref=e207]: Одна система.
        - paragraph [ref=e209]: Множество платформ, все рынки, любое устройство. Ваша торговая инфраструктура.
        - generic [ref=e211]:
          - button "Скачать приложение" [ref=e212] [cursor=pointer]: Скачать приложение
          - link "Торговать через веб" [ref=e213] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e214]:
      - img "PricingScreen background" [ref=e216]
      - generic [ref=e218]:
        - heading "Четкая структура издержек до принятия решения" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "Наш доход — спреды по исполненным сделкам." [level=3] [ref=e223]
              - paragraph [ref=e225]: Полная прозрачность до открытия позиции.
            - listitem [ref=e226]:
              - heading "Без комиссии за пополнение и вывод средств" [level=3] [ref=e227]
              - paragraph [ref=e229]: Безопасные платежи. Банковские переводы, карты, цифровые кошельки.
          - generic [ref=e231]:
            - paragraph [ref=e232]: Полная структура наших комиссий доступна на нашей
            - paragraph [ref=e233]:
              - link "странице «Комиссии и сборы»." [ref=e234] [cursor=pointer]:
                - /url: /ru-int/ways-to-trade/fees-and-charges
    - generic [ref=e235]:
      - generic [ref=e237]:
        - img "risk graph 1" [ref=e239]
        - img "risk graph 2" [ref=e241]
      - generic [ref=e242]:
        - generic [ref=e244]:
          - heading "Большинство трейдеров теряют деньги" [level=2] [ref=e246]
          - heading "Рынки — лишь часть уравнения" [level=2] [ref=e248]
          - heading "Решения меняют всё" [level=2] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e253]:
            - heading "Действуйте осознанно." [level=2] [ref=e254]
            - heading "Даже под давлением." [level=2] [ref=e255]
          - generic [ref=e256]:
            - generic [ref=e257]:
              - heading "Установите стоп-лосс до размещения сделки" [level=3] [ref=e258]
              - img "trading" [ref=e260]
            - generic [ref=e261]:
              - heading "Выберите левередж" [level=3] [ref=e262]
              - img "cfd" [ref=e264]
              - img "leverage" [ref=e266]
            - generic [ref=e267]:
              - heading "Подтвердите ордер" [level=3] [ref=e268]
              - img "bottomSheet" [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - heading "Дисциплина всегда заметна. Доверие тоже." [level=2] [ref=e274]:
          - text: Дисциплина всегда заметна.
          - text: Доверие тоже.
        - generic [ref=e275]:
          - img "Award" [ref=e278]
          - generic [ref=e279]:
            - img "Secondary phone" [ref=e282]
            - img "Main phone" [ref=e285]
      - list [ref=e291]:
        - listitem [ref=e292]:
          - link "4.7 App Store 1 000+ отзывов" [ref=e293] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e294]:
              - generic [ref=e295]:
                - generic [ref=e296]: "4.7"
                - generic [ref=e297]: App Store
              - generic [ref=e298]: 1 000+ отзывов
        - listitem [ref=e299]:
          - link "4.6 Google Play 79 000+ отзывов" [ref=e300] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e301]:
              - generic [ref=e302]:
                - generic [ref=e303]: "4.6"
                - generic [ref=e304]: Google Play
              - generic [ref=e305]: 79 000+ отзывов
        - listitem [ref=e306]:
          - link "4.5 TradingView 29 000+ отзывов" [ref=e307] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e310]: "4.5"
                - generic [ref=e311]: TradingView
              - generic [ref=e312]: 29 000+ отзывов
        - listitem [ref=e313]:
          - link "4.6 Trustpilot 15 000+ отзывов" [ref=e314] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e315]:
              - generic [ref=e316]:
                - generic [ref=e317]: "4.6"
                - generic [ref=e318]: Trustpilot
              - generic [ref=e319]: 15 000+ отзывов
        - listitem [ref=e320]:
          - link "4.7 App Store 1 000+ отзывов" [ref=e321] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: "4.7"
                - generic [ref=e325]: App Store
              - generic [ref=e326]: 1 000+ отзывов
        - listitem [ref=e327]:
          - link "4.6 Google Play 79 000+ отзывов" [ref=e328] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]: "4.6"
                - generic [ref=e332]: Google Play
              - generic [ref=e333]: 79 000+ отзывов
        - listitem [ref=e334]:
          - link "4.5 TradingView 29 000+ отзывов" [ref=e335] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e336]:
              - generic [ref=e337]:
                - generic [ref=e338]: "4.5"
                - generic [ref=e339]: TradingView
              - generic [ref=e340]: 29 000+ отзывов
        - listitem [ref=e341]:
          - link "4.6 Trustpilot 15 000+ отзывов" [ref=e342] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: "4.6"
                - generic [ref=e346]: Trustpilot
              - generic [ref=e347]: 15 000+ отзывов
        - listitem [ref=e348]:
          - link "4.7 App Store 1 000+ отзывов" [ref=e349] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]: "4.7"
                - generic [ref=e353]: App Store
              - generic [ref=e354]: 1 000+ отзывов
        - listitem [ref=e355]:
          - link "4.6 Google Play 79 000+ отзывов" [ref=e356] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "4.6"
                - generic [ref=e360]: Google Play
              - generic [ref=e361]: 79 000+ отзывов
        - listitem [ref=e362]:
          - link "4.5 TradingView 29 000+ отзывов" [ref=e363] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e364]:
              - generic [ref=e365]:
                - generic [ref=e366]: "4.5"
                - generic [ref=e367]: TradingView
              - generic [ref=e368]: 29 000+ отзывов
        - listitem [ref=e369]:
          - link "4.6 Trustpilot 15 000+ отзывов" [ref=e370] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e371]:
              - generic [ref=e372]:
                - generic [ref=e373]: "4.6"
                - generic [ref=e374]: Trustpilot
              - generic [ref=e375]: 15 000+ отзывов
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - link "Capital.com" [ref=e379] [cursor=pointer]:
        - /url: /ru-int
        - img [ref=e380]
      - generic [ref=e384]:
        - link [ref=e385] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e389] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e390] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e391]:
        - link "App Store" [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=3972833f-e36b-4be3-9a7c-7594f863ce9c&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e395]:
      - generic [ref=e396]:
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]: "Страна / Область:"
            - button "Serbia" [ref=e400] [cursor=pointer]:
              - generic [ref=e402]: Serbia
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "Язык:"
            - button "Russian" [ref=e406] [cursor=pointer]:
              - generic [ref=e407]: Russian
        - generic [ref=e408]:
          - generic [ref=e409]: "Вы также можете связаться с нами:"
          - link "+44 20 8089 9989" [ref=e412] [cursor=pointer]:
            - /url: tel:+44 20 8089 9989
            - strong [ref=e413]: +44 20 8089 9989
            - strong
          - generic [ref=e414]: •
          - link "support@capital.com" [ref=e416] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e417]: support@capital.com
      - generic [ref=e418]:
        - generic [ref=e419]:
          - strong [ref=e421]: Трейдинг
          - generic [ref=e422]:
            - generic [ref=e423]:
              - generic [ref=e424]: Трейдинг
              - generic [ref=e425]:
                - link "Торговать CFD" [ref=e427] [cursor=pointer]:
                  - /url: /ru-int/ways-to-trade/cfd-trading
                - link "Зарегистрировать демо-аккаунт" [ref=e429] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/demo-account
                - link "Перейти на PRO-аккаунт" [ref=e431] [cursor=pointer]:
                  - /url: /ru-int/professional
            - generic [ref=e432]:
              - generic [ref=e433]: Платформы
              - generic [ref=e434]:
                - link "Веб-платформа" [ref=e436] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/web-platform
                - link "Мобильные приложение" [ref=e438] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/mobile-apps
            - generic [ref=e439]:
              - generic [ref=e440]: Интеграции
              - generic [ref=e441]:
                - link "TradingView" [ref=e443] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/trading-view
                - link "MT4" [ref=e445] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/mt4
                - link "MT5" [ref=e447] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/mt5
                - link "Интеграция ИИ" [ref=e449] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/ai-integration
            - generic [ref=e450]:
              - generic [ref=e451]: Обучение
              - generic [ref=e452]:
                - link "Торговые стратегии" [ref=e454] [cursor=pointer]:
                  - /url: /ru-int/learn/trading-strategies
                - link "Технический анализ" [ref=e456] [cursor=pointer]:
                  - /url: /ru-int/learn/technical-analysis
                - link "Психология трейдинга" [ref=e458] [cursor=pointer]:
                  - /url: /ru-int/learn/trading-psychology
                - link "Обучение" [ref=e460] [cursor=pointer]:
                  - /url: /ru-int/learn
                - link "Гиды о рынках" [ref=e462] [cursor=pointer]:
                  - /url: /ru-int/learn/market-guides
                - link "Торговля на IPO" [ref=e464] [cursor=pointer]:
                  - /url: /ru-int/learn/ipo
        - generic [ref=e465]:
          - strong [ref=e467]: Рынки
          - generic [ref=e468]:
            - generic [ref=e469]:
              - generic [ref=e470]: Наши рынки
              - generic [ref=e471]:
                - link "Рынки" [ref=e473] [cursor=pointer]:
                  - /url: /ru-int/markets
                - link "Акции" [ref=e475] [cursor=pointer]:
                  - /url: /ru-int/markets/shares
                - link "Форекс" [ref=e477] [cursor=pointer]:
                  - /url: /ru-int/markets/forex
                - link "Индексы" [ref=e479] [cursor=pointer]:
                  - /url: /ru-int/markets/indices
                - link "Сырьевые товары" [ref=e481] [cursor=pointer]:
                  - /url: /ru-int/markets/commodities
                - link "Криптовалюты" [ref=e483] [cursor=pointer]:
                  - /url: /ru-int/markets/cryptocurrencies
                - link "Облигации" [ref=e485] [cursor=pointer]:
                  - /url: /ru-int/markets/bonds
                - link "Процентные ставки" [ref=e487] [cursor=pointer]:
                  - /url: /ru-int/markets/interest-rates
            - generic [ref=e488]:
              - generic [ref=e489]: Информация о рынке
              - link "Анализ рынка" [ref=e492] [cursor=pointer]:
                - /url: /ru-int/analysis
        - link "Ценообразование" [ref=e495] [cursor=pointer]:
          - /url: /ru-int/ways-to-trade/fees-and-charges
          - strong [ref=e496]: Ценообразование
        - generic [ref=e497]:
          - strong [ref=e499]: О нас
          - generic [ref=e500]:
            - generic [ref=e501]:
              - generic [ref=e502]: О нас
              - generic [ref=e503]:
                - link "О нас" [ref=e505] [cursor=pointer]:
                  - /url: /ru-int/about-us
                - link "Наши офисы" [ref=e507] [cursor=pointer]:
                  - /url: /ru-int/about-us/our-offices
                - link "Безопасна ли платформа Capital.com?" [ref=e509] [cursor=pointer]:
                  - /url: /ru-int/security-measures
                - link "Наша бизнес-модель" [ref=e511] [cursor=pointer]:
                  - /url: /ru-int/about-us/how-capital-makes-money
            - generic [ref=e512]:
              - generic [ref=e513]: Карьера
              - generic [ref=e514]:
                - link "Партнерские программы" [ref=e516] [cursor=pointer]:
                  - /url: /ru-int/partnerships
                - link "Пригласи друга" [ref=e518] [cursor=pointer]:
                  - /url: /ru-int/refer-a-friend
            - generic [ref=e519]:
              - generic [ref=e520]: Помощь
              - generic [ref=e521]:
                - link "Центр помощи" [ref=e523] [cursor=pointer]:
                  - /url: /ru-int/help
                - link "Уязвимость клиента" [ref=e525] [cursor=pointer]:
                  - /url: /ru-int/help/client-vulnerability
                - link "Связаться с нами" [ref=e527] [cursor=pointer]:
                  - /url: /ru-int/contact-us
            - generic [ref=e528]:
              - generic [ref=e529]: Правовая информация
              - generic [ref=e530]:
                - link "Условия и правила" [ref=e532] [cursor=pointer]:
                  - /url: /ru-int/terms-and-policies
                - link "Жалобы" [ref=e534] [cursor=pointer]:
                  - /url: /ru-int/help/complaints
    - generic [ref=e536]:
      - paragraph [ref=e537]:
        - text: CFD — это сложные инструменты, которые связаны с высоким риском быстрой потери средств из-за левереджа.
        - generic [ref=e538]:
          - strong [ref=e539]: 80.96% аккаунтов розничных инвесторов теряют деньги при торговле CFD с этим брокером.
          - text: Убедитесь, что вы понимаете, как работают CFD, и можете позволить себе высокий риск потери средств.
      - paragraph
      - paragraph [ref=e540]: "Capital Com Online Investments Ltd — это компания с ограниченной ответственностью, зарегистрированная под номером 209236B. Capital Com Online Investments Ltd зарегистрирована в Содружестве Багамских Островов и имеет разрешение Комиссии по ценным бумагам Багамских Островов (номер лицензии SIA-F245). Юридический адрес компании: #3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Нассау, Багамские Острова."
    - generic [ref=e541]:
      - paragraph [ref=e542]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e543]:
        - link "Карта сайта" [ref=e544] [cursor=pointer]:
          - /url: /ru-int/sitemap
        - link "Настройки файлов cookie" [ref=e545] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /ru-int
        - link "Условия и положения" [ref=e546] [cursor=pointer]:
          - /url: /ru-int/terms-and-policies
        - link "Процедура рассмотрения жалоб (SCB)" [ref=e547] [cursor=pointer]:
          - /url: /ru-int/help/complaints
  - button [ref=e548] [cursor=pointer]
  - alert [ref=e550]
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