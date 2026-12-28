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
  - text: CFD — это сложные инструменты, которые связаны с высоким риском быстрой потери средств из-за левереджа.
  - strong: 80.96% аккаунтов розничных инвесторов теряют деньги при торговле CFD с этим брокером.
  - text: Убедитесь, что вы понимаете, как работают CFD, и можете позволить себе высокий риск потери средств.
  - link "Capital.com":
    - /url: /ru-int
    - img
  - navigation:
    - button "Трейдинг":
      - button "Трейдинг"
    - button "Рынки":
      - button "Рынки"
    - link "Ценообразование":
      - /url: /ru-int/ways-to-trade/fees-and-charges
    - button "О нас":
      - button "О нас"
  - button "ru"
  - button "Войти"
  - button "Открыть аккаунт"
- paragraph:
  - link "Главная страница":
    - /url: /ru-int
  - text: •
  - link "Рынки":
    - /url: /ru-int/markets
  - text: •
  - link "Форекс":
    - /url: /ru-int/markets/forex
  - text: •Euro / US Dollar
- heading "Торговать Euro / US Dollar CFD" [level=1]
- button "Добавить в избранное"
- strong: "1.06765"
- text: "-0.24%"
- link:
  - /url: ""
- button "1мин"
- button "5мин"
- button "15мин"
- button "30мин"
- button "1ч"
- button "4ч"
- button "1д"
- button "1н"
- img "EUR/USD"
- button "Посмотреть подробный график"
- link "Продать 1.06765":
  - /url: /instrument?id=93810675766468
- link "Купить 1.06772":
  - /url: /instrument?id=93810675766468
- text: "0.00007 Низкий: 1.06703 Высокий: 1.07165"
- table
- text: "Продавцы: 32.5% Покупатели: 67.5%"
- button "Время торговли на рынке":
  - paragraph: Время торговли на рынке
  - strong: Открыть сейчас
- strong: Результаты прошлых периодов не являются надежным показателем будущих результатов. Цены акций ориентировочные и могут отличаться от текущих рыночных.
- button "Краткое содержание"
- button "Исторические данные"
- strong: Условия торговли
- table:
  - rowgroup:
    - 'row "Тип Этот финансовый рынок доступен для торговли CFD. Подробнее о: CFD CFD"':
      - 'cell "Тип Этот финансовый рынок доступен для торговли CFD. Подробнее о: CFD CFD"':
        - text: "Тип Этот финансовый рынок доступен для торговли CFD. Подробнее о:"
        - link "CFD":
          - /url: /ru-int/ways-to-trade/cfd-trading
        - text: CFD
    - row "Спред 0.00007":
      - cell "Спред"
      - cell "0.00007"
    - row "Корректировка финансирования овернайт по длинным позициям Корректировка финансирования овернайт по длинным позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.00783 % (-$7.83) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу -0.00783%":
      - cell "Корректировка финансирования овернайт по длинным позициям Корректировка финансирования овернайт по длинным позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.00783 % (-$7.83) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу":
        - text: Корректировка финансирования овернайт по длинным позициям
        - strong: Корректировка финансирования овернайт по длинным позициям
        - table
        - separator
        - table:
          - rowgroup:
            - row "Маржа. Ваши инвестиции $1,000.00":
              - cell "Маржа. Ваши инвестиции"
              - cell "$1,000.00"
            - row "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.00783 % (-$7.83)":
              - cell "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции"
              - cell "-0.00783 % (-$7.83)"
        - paragraph:
          - strong: Размер сделки с левереджем ~$100,000.00
        - paragraph:
          - strong: Средства от левереджа ~ $$99,000.00
        - separator
        - link "Перейти на платформу":
          - /url: ""
      - cell "-0.00783%"
    - row "Корректировка финансирования овернайт по коротким позициям Корректировка финансирования овернайт по коротким позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.00039 % (-$0.39) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу -0.00039%":
      - cell "Корректировка финансирования овернайт по коротким позициям Корректировка финансирования овернайт по коротким позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.00039 % (-$0.39) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу":
        - text: Корректировка финансирования овернайт по коротким позициям
        - strong: Корректировка финансирования овернайт по коротким позициям
        - table
        - separator
        - table:
          - rowgroup:
            - row "Маржа. Ваши инвестиции $1,000.00":
              - cell "Маржа. Ваши инвестиции"
              - cell "$1,000.00"
            - row "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.00039 % (-$0.39)":
              - cell "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции"
              - cell "-0.00039 % (-$0.39)"
        - paragraph:
          - strong: Размер сделки с левереджем ~$100,000.00
        - paragraph:
          - strong: Средства от левереджа ~ $$99,000.00
        - separator
        - link "Перейти на платформу":
          - /url: ""
      - cell "-0.00039%"
    - row "Время корректировки финансирования овернайт 22:00 (UTC)":
      - cell "Время корректировки финансирования овернайт"
      - cell "22:00 (UTC)"
    - row "Валюта USD":
      - cell "Валюта"
      - cell "USD"
    - row "Минимальный объем торгов 100":
      - cell "Минимальный объем торгов"
      - cell "100"
    - row "Маржа 1.00%":
      - cell "Маржа"
      - cell "1.00%"
    - row "Фондовая биржа":
      - cell "Фондовая биржа"
      - cell
    - row "Торговая комиссия1 0%":
      - cell "Торговая комиссия1":
        - text: Торговая комиссия
        - superscript: "1"
      - cell "0%"
    - row "Плата за гарантированный стоп Плата за гарантированный стоп-лосс (GSL) взимается только в случае его срабатывания. Пожалуйста, смотрите раздел «Комиссии и сборы» на нашем сайте, если вам нужно больше подробной информации. 0.01%":
      - cell "Плата за гарантированный стоп Плата за гарантированный стоп-лосс (GSL) взимается только в случае его срабатывания. Пожалуйста, смотрите раздел «Комиссии и сборы» на нашем сайте, если вам нужно больше подробной информации.":
        - text: Плата за гарантированный стоп Плата за гарантированный стоп-лосс (GSL) взимается только в случае его срабатывания. Пожалуйста, смотрите раздел
        - link "«Комиссии и сборы»":
          - /url: /ru-int/ways-to-trade/fees-and-charges
        - text: на нашем сайте, если вам нужно больше подробной информации.
      - cell "0.01%"
- paragraph:
  - superscript: "1"
  - text: Наша плата за исполнение вашей сделки - это спред, разница между ценой покупки и продажи. Пожалуйста, ознакомьтесь с разделом
  - link "Комиссии и сборы":
    - /url: https://capital.com/ru-int/ways-to-trade/fees-and-charges
  - text: на нашем сайте для получения дополнительной информации
- main:
  - heading "Торговать Euro / US Dollar" [level=2]
  - heading "Последние статьи по валютам" [level=2]
  - link "Trading EUR/USD Amidst ECB and US CPI Events":
    - /url: /ru-int/analysis/eurusd-september112025-2
    - img "Trading EUR/USD Amidst ECB and US CPI Events"
  - link "Торговля EUR/USD на фоне событий ЕЦБ и публикации данных по инфляции в США":
    - /url: /ru-int/analysis/eurusd-september112025-2
  - text: "Рынок оставался относительно спокойным с лёгким техническим уклоном в позитивную сторону накануне фундаментальных событий: согласно отчётам CoT, спекулянты продолжают удерживать чистые длинные позиции, в то время как клиенты Capital.com сместились к нейтральной позиции. 12:40, 11 сентябрь 2025"
  - link:
    - /url: /ru-int/analysis/projected-ecb-rate-rise-in-5-years
  - 'link "Прогнозы процентных ставок ECB: чего ждать в ближайшие пять лет"':
    - /url: /ru-int/analysis/projected-ecb-rate-rise-in-5-years
  - text: Европейский центральный банк (ECB) играет ключевую роль в обеспечении экономической стабильности еврозоны. Это значит, что прогнозы по процентным ставкам ECB могут пролить свет на то, как будут развиваться финансовые и экономические сценарии региона. 17:03, 5 июнь 2025
  - link:
    - /url: /ru-int/analysis/mortgage-rate-forecast
  - link "Прогноз ставок по ипотечным кредитам на 2025 год и дальнейший период":
    - /url: /ru-int/analysis/mortgage-rate-forecast
  - text: Подробнее об актуальных прогнозах ставок по ипотечным кредитам, а также о прогнозах сторонних аналитиков и о том, как торговать CFD на фоне изменения ставок. 12:12, 5 июнь 2025
  - strong
  - text: Reuters News
  - link "Доллар растет на фоне нервозности на рынке":
    - /url: /ru-int/news/dollar-rastet-na-fone-nervoznosti-na-rynke
    - strong: Доллар растет на фоне нервозности на рынке
  - text: Reuters News
  - link "Британский фунт, валюты-антиподы падают из-за тревог вокруг микрочипов":
    - /url: /ru-int/news/britanskij-funt-valuty-antipody-padaut-iz-za-trevog-vokrug-mikrocipov
    - strong: Британский фунт, валюты-антиподы падают из-за тревог вокруг микрочипов
  - text: Reuters News 12:35 (UTC), 25 Декабрь 2026
  - link "Рубль на рождественских торгах достиг одномесячных максимумов к доллару и юаню":
    - /url: /ru-int/news/rubl-na-rozdestvenskih-torgah-dostig-odnomesacnyh-maksimumov-k-dollaru-i
    - strong: Рубль на рождественских торгах достиг одномесячных максимумов к доллару и юаню
  - text: Reuters News 10:39 (UTC), 25 Декабрь 2026
  - link "Пара евро/доллар встретила праздники без резких движений":
    - /url: /ru-int/news/para-evro/dollar-vstretila-prazdniki-bez-rezkih-dvizenij
    - strong: Пара евро/доллар встретила праздники без резких движений
  - text: Reuters News 07:26 (UTC), 25 Декабрь 2026
  - link "Рубль малоподвижен на торгах в западное Рождество":
    - /url: /ru-int/news/rubl-malopodvizen-na-torgah-v-zapadnoe-rozdestvo
    - strong: Рубль малоподвижен на торгах в западное Рождество
  - text: Reuters News 15:09 (UTC), 24 Декабрь 2026
  - link "Доллар идет к лучшему годовому результату с 2022г, юань в плюсе за счет продления торгового перемирия":
    - /url: /ru-int/news/dollar-idet-k-lucsemu-godovomu-rezul-tatu-s-2022g-uan-v
    - strong: Доллар идет к лучшему годовому результату с 2022г, юань в плюсе за счет продления торгового перемирия
  - text: Reuters News 14:51 (UTC), 24 Декабрь 2026
  - link "Рубль достиг к доллару 2-недельного пика, к евро - полугодового":
    - /url: /ru-int/news/rubl-dostig-k-dollaru-2-nedel-nogo-pika-k-evro-polugodovogo
    - strong: Рубль достиг к доллару 2-недельного пика, к евро - полугодового
  - text: Reuters News 14:48 (UTC), 24 Декабрь 2026
  - link "Интервенция в поддержку иены принесли больше результатов, чем показывает пара USD/JPY":
    - /url: /ru-int/news/intervencia-v-podderzku-ieny-prinesli-bol-se-rezul-tatov-cem-pokazyvaet-para
    - strong: Интервенция в поддержку иены принесли больше результатов, чем показывает пара USD/JPY
  - text: Reuters News 14:19 (UTC), 24 Декабрь 2026
  - link "Доллар может вновь застать медведей врасплох в 2027г, считают инвесторы":
    - /url: /ru-int/news/dollar-mozet-vnov-zastat-medvedej-vrasploh-v-2027g-scitaut-investory
    - strong: Доллар может вновь застать медведей врасплох в 2027г, считают инвесторы
  - text: Reuters News 13:45 (UTC), 24 Декабрь 2026
  - link "ДОСКА ОПЦИОНОВ-Многочисленная экспирация JPY/USD и USD/CAD в западный сочельник":
    - /url: /ru-int/news/doska-opcionov-mnogocislennaa-ekspiracia-jpy/usd-i-usd/cad-v-zapadnyj-socel-nik
    - strong: ДОСКА ОПЦИОНОВ-Многочисленная экспирация JPY/USD и USD/CAD в западный сочельник
- complementary
- heading "Мнения пользователей и рейтинги" [level=2]
- text: Читайте отзывы наших клиентов с разным уровнем опыта.
- region:
  - group "1 of 12":
    - link "2025-07-03 П**** Б**** супер удобное приложение. все интуитивно понятно. большой выбор языков, инструментов, удобная панель":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2025-07-03
      - strong: П**** Б****
      - paragraph: супер удобное приложение. все интуитивно понятно. большой выбор языков, инструментов, удобная панель
  - group "2 of 12":
    - link "2025-06-27 D**** Супер компания легко работать Деньги можно вывести быстро и различными способами служба поддержки клиентов работает":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-27
      - strong: D****
      - paragraph: Супер компания легко работать Деньги можно вывести быстро и различными способами служба поддержки клиентов работает
  - group "3 of 12":
    - link "2025-06-09 Н** все понятно, без заморочек.Для новичков самое то!!!":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2025-06-09
      - strong: Н**
      - paragraph: все понятно, без заморочек.Для новичков самое то!!!
  - group "4 of 12":
    - link "2025-06-05 m******** Есть русский язык, отличное приложение, быстрые исполнения":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-05
      - strong: m********
      - paragraph: Есть русский язык, отличное приложение, быстрые исполнения
  - button "Go to last slide"
  - button "Next slide"
- paragraph: Показаны наши отзывы с оценкой 4 и 5 звезд. Конкретные данные пользователей были намеренно анонимизированы для защиты их конфиденциальности в соответствии с требованиями GDPR
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "Рейтинги и отзывы 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Рейтинги и отзывы
  - strong: "4.7"
- link "Рейтинги и отзывы 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Рейтинги и отзывы
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "Три шага для начала торговли" [level=2]
- button "1. Создайте аккаунт (применяется проверка)"
- text: 1. Создайте аккаунт (применяется проверка) 2. Внесите депозит удобным способом 3. Начните, когда будете готовы
- contentinfo:
  - link "Capital.com":
    - /url: /ru-int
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=48b4462f-e346-4e57-a738-1519fe606a5e&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "Страна / Область:"
  - button "Kazakhstan"
  - text: "• Язык:"
  - button "Russian"
  - text: "Вы также можете связаться с нами:"
  - link "+44 20 8089 9989":
    - /url: tel:+44 20 8089 9989
    - strong: +44 20 8089 9989
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: Трейдинг
  - text: Трейдинг
  - link "Торговать CFD":
    - /url: /ru-int/ways-to-trade/cfd-trading
  - link "Зарегистрировать демо-аккаунт":
    - /url: /ru-int/trading-platforms/demo-account
  - link "Перейти на PRO-аккаунт":
    - /url: /ru-int/professional
  - text: Платформы
  - link "Веб-платформа":
    - /url: /ru-int/trading-platforms/web-platform
  - link "Мобильные приложение":
    - /url: /ru-int/trading-platforms/mobile-apps
  - text: Интеграции
  - link "TradingView":
    - /url: /ru-int/trading-platforms/trading-view
  - link "MT4":
    - /url: /ru-int/trading-platforms/mt4
  - link "MT5":
    - /url: /ru-int/trading-platforms/mt5
  - link "Интеграция ИИ":
    - /url: /ru-int/trading-platforms/ai-integration
  - text: Обучение
  - link "Торговые стратегии":
    - /url: /ru-int/learn/trading-strategies
  - link "Технический анализ":
    - /url: /ru-int/learn/technical-analysis
  - link "Психология трейдинга":
    - /url: /ru-int/learn/trading-psychology
  - link "Обучение":
    - /url: /ru-int/learn
  - link "Гиды о рынках":
    - /url: /ru-int/learn/market-guides
  - link "Торговля на IPO":
    - /url: /ru-int/learn/ipo
  - strong: Рынки
  - text: Наши рынки
  - link "Рынки":
    - /url: /ru-int/markets
  - link "Акции":
    - /url: /ru-int/markets/shares
  - link "Форекс":
    - /url: /ru-int/markets/forex
  - link "Индексы":
    - /url: /ru-int/markets/indices
  - link "Сырьевые товары":
    - /url: /ru-int/markets/commodities
  - link "Криптовалюты":
    - /url: /ru-int/markets/cryptocurrencies
  - link "Облигации":
    - /url: /ru-int/markets/bonds
  - link "Процентные ставки":
    - /url: /ru-int/markets/interest-rates
  - text: Информация о рынке
  - link "Анализ рынка":
    - /url: /ru-int/analysis
  - link "Ценообразование":
    - /url: /ru-int/ways-to-trade/fees-and-charges
    - strong: Ценообразование
  - strong: О нас
  - text: О нас
  - link "О нас":
    - /url: /ru-int/about-us
  - link "Наши офисы":
    - /url: /ru-int/about-us/our-offices
  - link "Безопасна ли платформа Capital.com?":
    - /url: /ru-int/security-measures
  - link "Наша бизнес-модель":
    - /url: /ru-int/about-us/how-capital-makes-money
  - text: Карьера
  - link "Партнерские программы":
    - /url: /ru-int/partnerships
  - link "Пригласи друга":
    - /url: /ru-int/refer-a-friend
  - text: Помощь
  - link "Центр помощи":
    - /url: /ru-int/help
  - link "Уязвимость клиента":
    - /url: /ru-int/help/client-vulnerability
  - link "Связаться с нами":
    - /url: /ru-int/contact-us
  - text: Правовая информация
  - link "Условия и правила":
    - /url: /ru-int/terms-and-policies
  - link "Жалобы":
    - /url: /ru-int/help/complaints
  - paragraph:
    - text: CFD — это сложные инструменты, которые связаны с высоким риском быстрой потери средств из-за левереджа.
    - strong: 80.96% аккаунтов розничных инвесторов теряют деньги при торговле CFD с этим брокером.
    - text: Убедитесь, что вы понимаете, как работают CFD, и можете позволить себе высокий риск потери средств.
  - paragraph
  - paragraph: "Capital Com Online Investments Ltd — это компания с ограниченной ответственностью, зарегистрированная под номером 209236B. Capital Com Online Investments Ltd зарегистрирована в Содружестве Багамских Островов и имеет разрешение Комиссии по ценным бумагам Багамских Островов (номер лицензии SIA-F245). Юридический адрес компании: #3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Нассау, Багамские Острова."
  - paragraph: © 2026 Capital Com Online Investments Ltd
  - link "Карта сайта":
    - /url: /ru-int/sitemap
  - link "Настройки файлов cookie":
    - /url: ""
  - link:
    - /url: /ru-int
  - link "Условия и положения":
    - /url: /ru-int/terms-and-policies
  - link "Процедура рассмотрения жалоб (SCB)":
    - /url: /ru-int/help/complaints
- button
- alert: Торговать Euro / US Dollar CFD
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