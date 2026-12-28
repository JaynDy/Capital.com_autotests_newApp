# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> markets page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFD — это сложные инструменты, которые связаны с …</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFD — это сложные инструменты, которые связаны с …</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFD — это сложные инструменты, которые связаны с …</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
  - generic [ref=e39]:
    - paragraph [ref=e42]:
      - generic [ref=e43]:
        - link "Главная страница" [ref=e44] [cursor=pointer]:
          - /url: /ru-int
        - text: •
      - generic [ref=e45]:
        - link "Рынки" [ref=e46] [cursor=pointer]:
          - /url: /ru-int/markets
        - text: •
      - generic [ref=e47]:
        - link "Сырьевые товары" [ref=e48] [cursor=pointer]:
          - /url: /ru-int/markets/commodities
        - text: •
      - text: Gold Spot
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "Торговать Gold Spot CFD" [level=1] [ref=e56]
          - button "Добавить в избранное" [ref=e57] [cursor=pointer]: Добавить в избранное
        - generic [ref=e58]:
          - generic [ref=e59]:
            - generic [ref=e60]:
              - generic [ref=e61]:
                - strong [ref=e62]: "3598.86"
                - generic [ref=e63]: "-1.04%"
              - link [ref=e64] [cursor=pointer]:
                - /url: ""
            - generic [ref=e65]:
              - generic [ref=e66]:
                - generic [ref=e67]:
                  - button "1мин" [ref=e68]
                  - button "5мин" [ref=e69] [cursor=pointer]
                  - button "15мин" [ref=e70] [cursor=pointer]
                  - button "30мин" [ref=e71] [cursor=pointer]
                  - button "1ч" [ref=e72] [cursor=pointer]
                  - button "4ч" [ref=e73] [cursor=pointer]
                  - button "1д" [ref=e74] [cursor=pointer]
                  - button "1н" [ref=e75] [cursor=pointer]
                - img "Gold" [ref=e77]
              - button "Посмотреть подробный график" [ref=e78] [cursor=pointer]
            - generic [ref=e79]:
              - generic [ref=e80]:
                - link "Продать 3598.86" [ref=e81] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Продать
                  - generic [ref=e82]: "3598.86"
                - link "Купить 3599.36" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=27045129890124996
                  - text: Купить
                  - generic [ref=e84]: "3599.36"
                - generic [ref=e85]: "0.50"
              - generic [ref=e86]:
                - generic [ref=e87]: "Низкий: 3586.75"
                - generic [ref=e88]: "Высокий: 3660.08"
              - table [ref=e90]
              - generic [ref=e91]:
                - generic [ref=e92]:
                  - generic [ref=e93]: "Продавцы:"
                  - generic [ref=e94]: 28.82%
                - generic [ref=e95]:
                  - generic [ref=e96]: "Покупатели:"
                  - generic [ref=e97]: 71.18%
            - generic [ref=e98]:
              - button "Время торговли на рынке" [ref=e101]:
                - generic [ref=e103] [cursor=pointer]:
                  - paragraph [ref=e104]: Время торговли на рынке
                  - strong [ref=e105]: Открыть сейчас
              - strong [ref=e107]: Результаты прошлых периодов не являются надежным показателем будущих результатов. Цены акций ориентировочные и могут отличаться от текущих рыночных.
          - generic [ref=e108]:
            - generic [ref=e110]:
              - button "Краткое содержание" [ref=e111]: Краткое содержание
              - button "Исторические данные" [ref=e112] [cursor=pointer]: Исторические данные
            - generic [ref=e116]:
              - strong [ref=e117]: Условия торговли
              - table [ref=e118]:
                - rowgroup [ref=e119]:
                  - 'row "Тип Этот финансовый рынок доступен для торговли CFD. Подробнее о: CFD CFD" [ref=e120]':
                    - 'cell "Тип Этот финансовый рынок доступен для торговли CFD. Подробнее о: CFD CFD" [ref=e121]':
                      - generic [ref=e122]:
                        - generic [ref=e123] [cursor=pointer]:
                          - generic [ref=e125]: Тип
                          - generic [ref=e128]:
                            - generic [ref=e129]: Этот финансовый рынок доступен для торговли CFD.
                            - generic [ref=e130]:
                              - generic [ref=e131]: "Подробнее о:"
                              - link "CFD" [ref=e132]:
                                - /url: /ru-int/ways-to-trade/cfd-trading
                                - generic [ref=e133]: CFD
                        - generic [ref=e134]: CFD
                  - row "Спред 0.5" [ref=e135]:
                    - cell "Спред" [ref=e136]
                    - cell "0.5" [ref=e137]
                  - row "Корректировка финансирования овернайт по длинным позициям Корректировка финансирования овернайт по длинным позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.01613 % (-$16.13) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу -0.01613%" [ref=e138]:
                    - cell "Корректировка финансирования овернайт по длинным позициям Корректировка финансирования овернайт по длинным позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.01613 % (-$16.13) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу" [ref=e139]:
                      - generic [ref=e140] [cursor=pointer]:
                        - generic [ref=e142]: Корректировка финансирования овернайт по длинным позициям
                        - generic [ref=e144]:
                          - strong [ref=e145]: Корректировка финансирования овернайт по длинным позициям
                          - table [ref=e147]
                          - separator [ref=e148]
                          - generic [ref=e149]:
                            - table [ref=e150]:
                              - rowgroup [ref=e151]:
                                - row "Маржа. Ваши инвестиции $1,000.00" [ref=e152]:
                                  - cell "Маржа. Ваши инвестиции" [ref=e153]:
                                    - generic [ref=e154]: Маржа. Ваши инвестиции
                                  - cell "$1,000.00" [ref=e156]
                                - row "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции -0.01613 % (-$16.13)" [ref=e157]:
                                  - cell "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции" [ref=e158]:
                                    - generic [ref=e159]:
                                      - text: Корректировка за овернайт
                                      - generic [ref=e161]: Сборы рассчитываются от полной стоимости позиции
                                  - cell "-0.01613 % (-$16.13)" [ref=e162]:
                                    - generic [ref=e163]: "-0.01613 %"
                                    - generic [ref=e164]: (-$16.13)
                            - paragraph [ref=e165]:
                              - strong [ref=e166]: Размер сделки с левереджем ~$100,000.00
                            - paragraph [ref=e167]:
                              - strong [ref=e168]: Средства от левереджа ~ $$99,000.00
                          - separator [ref=e169]
                          - link "Перейти на платформу" [ref=e171]:
                            - /url: ""
                            - generic [ref=e172]: Перейти на платформу
                    - cell "-0.01613%" [ref=e173]:
                      - generic [ref=e174]: "-0.01613%"
                  - row "Корректировка финансирования овернайт по коротким позициям Корректировка финансирования овернайт по коротким позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции 0.00791 % ($7.91) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу 0.00791%" [ref=e175]:
                    - cell "Корректировка финансирования овернайт по коротким позициям Корректировка финансирования овернайт по коротким позициям Маржа. Ваши инвестиции $1,000.00 Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции 0.00791 % ($7.91) Размер сделки с левереджем ~$100,000.00 Средства от левереджа ~ $$99,000.00 Перейти на платформу" [ref=e176]:
                      - generic [ref=e177] [cursor=pointer]:
                        - generic [ref=e179]: Корректировка финансирования овернайт по коротким позициям
                        - generic [ref=e181]:
                          - strong [ref=e182]: Корректировка финансирования овернайт по коротким позициям
                          - table [ref=e184]
                          - separator [ref=e185]
                          - generic [ref=e186]:
                            - table [ref=e187]:
                              - rowgroup [ref=e188]:
                                - row "Маржа. Ваши инвестиции $1,000.00" [ref=e189]:
                                  - cell "Маржа. Ваши инвестиции" [ref=e190]:
                                    - generic [ref=e191]: Маржа. Ваши инвестиции
                                  - cell "$1,000.00" [ref=e193]
                                - row "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции 0.00791 % ($7.91)" [ref=e194]:
                                  - cell "Корректировка за овернайт Сборы рассчитываются от полной стоимости позиции" [ref=e195]:
                                    - generic [ref=e196]:
                                      - text: Корректировка за овернайт
                                      - generic [ref=e198]: Сборы рассчитываются от полной стоимости позиции
                                  - cell "0.00791 % ($7.91)" [ref=e199]:
                                    - generic [ref=e200]: 0.00791 %
                                    - generic [ref=e201]: ($7.91)
                            - paragraph [ref=e202]:
                              - strong [ref=e203]: Размер сделки с левереджем ~$100,000.00
                            - paragraph [ref=e204]:
                              - strong [ref=e205]: Средства от левереджа ~ $$99,000.00
                          - separator [ref=e206]
                          - link "Перейти на платформу" [ref=e208]:
                            - /url: ""
                            - generic [ref=e209]: Перейти на платформу
                    - cell "0.00791%" [ref=e210]:
                      - generic [ref=e211]: 0.00791%
                  - row "Время корректировки финансирования овернайт 22:00 (UTC)" [ref=e212]:
                    - cell "Время корректировки финансирования овернайт" [ref=e213]
                    - cell "22:00 (UTC)" [ref=e214]
                  - row "Валюта USD" [ref=e215]:
                    - cell "Валюта" [ref=e216]
                    - cell "USD" [ref=e217]
                  - row "Минимальный объем торгов 0.01" [ref=e218]:
                    - cell "Минимальный объем торгов" [ref=e219]
                    - cell "0.01" [ref=e220]
                  - row "Маржа 1.00%" [ref=e221]:
                    - cell "Маржа" [ref=e222]
                    - cell "1.00%" [ref=e223]:
                      - generic [ref=e224]: 1.00%
                  - row "Фондовая биржа" [ref=e225]:
                    - cell "Фондовая биржа" [ref=e226]
                    - cell [ref=e227]
                  - row "Торговая комиссия1 0%" [ref=e228]:
                    - cell "Торговая комиссия1" [ref=e229]:
                      - text: Торговая комиссия
                      - superscript [ref=e230]: "1"
                    - cell "0%" [ref=e231]
                  - row "Плата за гарантированный стоп Плата за гарантированный стоп-лосс (GSL) взимается только в случае его срабатывания. Пожалуйста, смотрите раздел «Комиссии и сборы» на нашем сайте, если вам нужно больше подробной информации. 0.03%" [ref=e232]:
                    - cell "Плата за гарантированный стоп Плата за гарантированный стоп-лосс (GSL) взимается только в случае его срабатывания. Пожалуйста, смотрите раздел «Комиссии и сборы» на нашем сайте, если вам нужно больше подробной информации." [ref=e233]:
                      - generic [ref=e234] [cursor=pointer]:
                        - generic [ref=e236]: Плата за гарантированный стоп
                        - generic [ref=e239]:
                          - text: Плата за гарантированный стоп-лосс (GSL) взимается только в случае его срабатывания. Пожалуйста, смотрите раздел
                          - link "«Комиссии и сборы»" [ref=e240]:
                            - /url: /ru-int/ways-to-trade/fees-and-charges
                          - text: на нашем сайте, если вам нужно больше подробной информации.
                    - cell "0.03%" [ref=e241]:
                      - generic [ref=e242]: 0.03%
              - paragraph [ref=e243]:
                - generic [ref=e244]:
                  - superscript [ref=e245]: "1"
                  - text: Наша плата за исполнение вашей сделки - это спред, разница между ценой покупки и продажи. Пожалуйста, ознакомьтесь с разделом
                  - link "Комиссии и сборы" [ref=e246] [cursor=pointer]:
                    - /url: https://capital.com/ru-int/ways-to-trade/fees-and-charges
                  - text: на нашем сайте для получения дополнительной информации
      - generic [ref=e248]:
        - main [ref=e249]:
          - generic [ref=e251]:
            - heading "Торговля Gold Spot" [level=2] [ref=e252]
            - paragraph [ref=e253]: Золото — это блестящий драгоценный металл с множеством уникальных свойств. Оно привлекательно по цвету и блеску, легко поддаётся обработке, устойчиво к износу и, как правило, встречается в природе в относительно чистой форме. Ценность золота выходит далеко за рамки промышленного применения — это один из наиболее активно торгуемых металлических товаров.
            - paragraph [ref=e254]: Золото имеет более низкую корреляцию с многими классами активов, что делает его активом, который иногда используют в рамках стратегий диверсификации. На протяжении десятилетий этот металл привлекал международных инвесторов, стремящихся сбалансировать портфель и хеджироваться в разных рыночных условиях — в частности, в периоды финансовой неопределённости, инфляции, дефляции или девальвации валюты. По сравнению с другими драгоценными металлами, используемыми для инвестиций, золото часто рассматривают как защитный («safe haven») актив, однако его цена также может снижаться, и это не гарантирует защиту от потерь.
            - paragraph [ref=e255]: Как и на большинство товарных активов, на спот-цену золота (Gold Spot) влияют законы спроса и предложения.
            - paragraph [ref=e256]: Месторождения золота редки и труднодоступны, что делает его добычу на рудниках длительным и дорогостоящим процессом. Китай, Австралия, Россия, США, Канада, Индонезия, Перу и Южная Африка являются крупнейшими производителями этого металла в мире.
            - paragraph [ref=e257]: Однако большая часть добытого за всю историю золота до сих пор существует в доступной форме — в виде ювелирных изделий или слитков — и может быть возвращена на рынок. Учитывая значительный объём металла, хранящегося на поверхности, по сравнению с его годовой добычей, цена на золото, в частности, зависит от изменений в настроениях участников рынка, а также от спроса, предложения и других рыночных факторов.
            - paragraph [ref=e258]: Рынок золота, как и любой другой рынок, подвержен спекуляциям и волатильности. Спрос на ювелирные изделия относительно стабилен. Однако экономические спады могут приводить к временному снижению спроса со стороны этой отрасли.
            - heading "Торговля CFD на Gold Spot (Gold)" [level=3] [ref=e259]
            - paragraph [ref=e260]: "Gold Spot (тикер: Gold) — это товарный рыночный инструмент, отражающий цену конкретного сырья или природного ресурса. На Capital.com его можно торговать в виде контракта на разницу цен (CFD), который позволяет спекулировать на изменении цены без приобретения права собственности на физический актив. Это означает, что вы можете открывать длинные или короткие позиции в зависимости от того, как, по вашему мнению, будет двигаться рынок.*"
            - paragraph [ref=e261]: Многие трейдеры следят за текущей ценой Gold Spot, чтобы вовремя реагировать на краткосрочные изменения настроений на рынке.
            - paragraph [ref=e262]: "*CFD торгуются с использованием маржи. Кредитное плечо увеличивает как прибыль, так и убытки."
            - heading "Цена Gold Spot сегодня" [level=3] [ref=e263]
            - paragraph [ref=e264]: Инструмент котируется в $ и в настоящее время торгуется на уровне около 4137.48.
            - heading "Обзор цены в реальном времени" [level=4] [ref=e265]
            - paragraph [ref=e266]: Ниже представлен обзор текущей цены Gold Spot и недавних диапазонов торгов.
            - list [ref=e267]:
              - listitem [ref=e268]: "• Дневной диапазон: 4131.08 – 4169.76"
              - listitem [ref=e269]: "• Дневное изменение: -30.13 (-0.7236%)"
              - listitem [ref=e270]: "• Недельный диапазон: 4103.38 – 4226.14"
              - listitem [ref=e271]: "• Месячный диапазон: 4103.38 – 4442.8"
              - listitem [ref=e272]: "• Годовой диапазон: 3886.57 – 5595.25"
            - heading "Почему торговать товарными CFD на цену Gold Spot с Capital.com?" [level=3] [ref=e273]
            - paragraph [ref=e274]: Capital.com предоставляет инструменты и функции для анализа актуальных рыночных цен.
            - heading "Продвинутые графики и анализ" [level=4] [ref=e275]
            - paragraph [ref=e276]: Используйте интерактивные инструменты для детального изучения графика цены Gold Spot.
            - list [ref=e277]:
              - listitem [ref=e278]: • Доступ к 100 техническим индикаторам
              - listitem [ref=e279]: • Выбор из 12 типов графиков
              - listitem [ref=e280]: • Быстрые интерактивные инструменты для построения графиков
            - heading "Широкий выбор рынков" [level=4] [ref=e281]
            - paragraph [ref=e282]: "Присоединяйтесь к более чем 880,000 трейдеров по всему миру и получите доступ к более чем:"
            - list [ref=e283]:
              - listitem [ref=e284]: • 4,500 CFD на акции
              - listitem [ref=e285]: • 65 CFD на товары
              - listitem [ref=e286]: • 35 CFD на индексы
              - listitem [ref=e287]: • 120 валютных пар
            - heading "Платформы с пользовательскими оценками" [level=4] [ref=e288]
            - list [ref=e289]:
              - listitem [ref=e290]: "• Рейтинг на TradingView: 4.6"
              - listitem [ref=e291]: "• Рейтинг в App Store: 4.7"
              - listitem [ref=e292]: "• Рейтинг в Google Play: 4.6"
              - listitem [ref=e293]: "• Оценка на Trustpilot: 4.6"
            - heading "Что влияет на цену Gold Spot?" [level=3] [ref=e294]
            - paragraph [ref=e295]: "На цену Gold Spot (Gold) может влиять ряд рыночных факторов, включая:"
            - list [ref=e296]:
              - listitem [ref=e297]: • Динамику спроса и предложения
              - listitem [ref=e298]: • Глобальные экономические условия
              - listitem [ref=e299]: • Геополитические события, влияющие на добычу или транспортировку
              - listitem [ref=e300]: • Сезонные тенденции
              - listitem [ref=e301]: • Настроения рынка и склонность к риску
              - listitem [ref=e302]: • Колебания валютных курсов
            - paragraph [ref=e303]: Эти факторы могут взаимодействовать друг с другом сложным образом, формируя как краткосрочные движения, так и более долгосрочные тенденции.
            - heading "Прогнозы цены Gold Spot" [level=3] [ref=e304]
            - paragraph [ref=e305]: Прогнозы цены Gold Spot, как правило, основываются на последних новостях, корпоративных обновлениях и более широких экономических факторах, а не на фиксированных целевых уровнях цены. Некоторые трейдеры используют комбинацию технического анализа и фундаментальных данных, чтобы оценить возможные будущие движения цены. Однако прогнозы аналитиков часто оказываются неточными, а прошлые результаты не являются надёжным показателем будущих результатов.
            - paragraph [ref=e306]: Вместо того чтобы полагаться на единственный прогноз, некоторые трейдеры следят за текущим анализом и данными в режиме реального времени. Рыночный анализ и данные могут со временем меняться и не являются надёжным показателем будущих результатов.
            - heading "Как торговать товарными CFD на Gold Spot" [level=3] [ref=e307]
            - paragraph [ref=e308]: "С помощью CFD вы можете торговать без владения базовым физическим товаром:"
            - list [ref=e309]:
              - listitem [ref=e310]: • Длинная позиция (покупка) увеличивается в стоимости, если цена растёт
              - listitem [ref=e311]: • Короткая позиция (продажа) увеличивается в стоимости, если цена падает
            - paragraph [ref=e312]: Кредитное плечо увеличивает как потенциальную прибыль, так и убытки.
            - heading "Риски торговли товарными CFD" [level=3] [ref=e313]
            - paragraph [ref=e314]: "Основные риски включают:"
            - list [ref=e315]:
              - listitem [ref=e316]: • Высокую волатильность рынка
              - listitem [ref=e317]: • Кредитное плечо, усиливающее как убытки, так и прибыль
              - listitem [ref=e318]: • Расходы на финансирование при удержании позиций на ночь
              - listitem [ref=e319]: • Отсутствие права собственности на базовый товар
          - generic [ref=e321]:
            - heading "Последние статьи по сырьевым товарам" [level=2] [ref=e324]
            - generic [ref=e325]:
              - link [ref=e326] [cursor=pointer]:
                - /url: /ru-int/analysis/gold-april62026-2
              - generic [ref=e328]:
                - link "Торговля золотом на фоне достижения уровня $4,700" [ref=e329] [cursor=pointer]:
                  - /url: /ru-int/analysis/gold-april62026-2
                - generic [ref=e330]: Техническая картина остаётся волатильной на фоне геополитических факторов, при этом рыночные настроения демонстрируют сильный перекос в сторону покупок среди всех категорий трейдеров.
                - generic [ref=e331]: 08:55, 7 апрель 2026
            - generic [ref=e332]:
              - link "Торговля золотом при преодолении отметки $4 400" [ref=e333] [cursor=pointer]:
                - /url: /ru-int/analysis/gold-dec222025-2
                - img "Торговля золотом при преодолении отметки $4 400" [ref=e335]
              - generic [ref=e336]:
                - link "Торговля золотом при преодолении отметки $4 400" [ref=e337] [cursor=pointer]:
                  - /url: /ru-int/analysis/gold-dec222025-2
                - generic [ref=e338]: Техническая картина на рынке драгоценных металлов остается волатильной, и золото не исключение — как клиенты, так и спекулянты CoT преимущественно покупают.
                - generic [ref=e339]: 09:01, 22 декабрь 2025
            - generic [ref=e340]:
              - link "Торговля золотом на фоне повышенной волатильности" [ref=e341] [cursor=pointer]:
                - /url: /ru-int/analysis/gold-october232025-2
                - img "Торговля золотом на фоне повышенной волатильности" [ref=e343]
              - generic [ref=e344]:
                - link "Торговля золотом на фоне повышенной волатильности" [ref=e345] [cursor=pointer]:
                  - /url: /ru-int/analysis/gold-october232025-2
                - generic [ref=e346]: "Технический обзор: переход в фазу волатильности перед падением во вторник"
                - generic [ref=e347]: 12:35, 23 октябрь 2025
            - generic [ref=e348]:
              - 'link "Trading Gold Above $4K: Fear, Foresight or Simply FOMO?" [ref=e349] [cursor=pointer]':
                - /url: /ru-int/analysis/gold-oct82025-2
                - 'img "Trading Gold Above $4K: Fear, Foresight or Simply FOMO?" [ref=e351]'
              - generic [ref=e352]:
                - 'link "Торговля золотом выше $4000: страх, дальновидность или просто FOMO?" [ref=e353] [cursor=pointer]':
                  - /url: /ru-int/analysis/gold-oct82025-2
                - generic [ref=e354]: Технические индикаторы по-прежнему указывают на бычий тренд, а фундаментальные факторы лишь усиливают эту картину.
                - generic [ref=e355]: 14:03, 8 октябрь 2025
          - generic [ref=e357]:
            - generic [ref=e358]:
              - strong
            - generic [ref=e360]:
              - generic [ref=e361]:
                - generic [ref=e362]:
                  - generic [ref=e364]: Reuters News
                  - generic [ref=e365]: 09:47 (UTC), 24 Декабрь 2026
                - link "Золото дорожает на фоне ослабления доллара, тревоги о ставках ФРС ограничивают подъем" [ref=e366] [cursor=pointer]:
                  - /url: /ru-int/news/zoloto-dorozaet-na-fone-oslablenia-dollara-trevogi-o-stavkah-frs
                  - strong [ref=e367]: Золото дорожает на фоне ослабления доллара, тревоги о ставках ФРС ограничивают подъем
              - generic [ref=e368]:
                - generic [ref=e369]:
                  - generic [ref=e371]: Reuters News
                  - generic [ref=e372]: 11:17 (UTC), 23 Декабрь 2026
                - 'link "Золото стабильно: нефть отступает, в центре внимания - инфляция США" [ref=e373] [cursor=pointer]':
                  - /url: /ru-int/news/zoloto-stabil-no-neft-otstupaet-v-centre-vnimania-inflacia-ssa
                  - strong [ref=e374]: "Золото стабильно: нефть отступает, в центре внимания - инфляция США"
              - generic [ref=e375]:
                - generic [ref=e376]:
                  - generic [ref=e378]: Reuters News
                  - generic [ref=e379]: 11:20 (UTC), 22 Декабрь 2026
                - link "Золото продолжает спад из-за ожиданий повышения ставки, в фокусе - данные об инфляции США" [ref=e380] [cursor=pointer]:
                  - /url: /ru-int/news/zoloto-prodolzaet-spad-iz-za-ozidanij-povysenia-stavki-v-fokuse
                  - strong [ref=e381]: Золото продолжает спад из-за ожиданий повышения ставки, в фокусе - данные об инфляции США
              - generic [ref=e382]:
                - generic [ref=e383]:
                  - generic [ref=e385]: Reuters News
                  - generic [ref=e386]: 09:49 (UTC), 22 Декабрь 2026
                - link "Золото, возможно, протестирует уровень поддержки $3.435 в 1кв 2027г" [ref=e387] [cursor=pointer]:
                  - /url: /ru-int/news/zoloto-vozmozno-protestiruet-uroven-podderzki-3-435-v-1kv-2027g
                  - strong [ref=e388]: Золото, возможно, протестирует уровень поддержки $3.435 в 1кв 2027г
              - generic [ref=e389]:
                - generic [ref=e390]:
                  - generic [ref=e392]: Reuters News
                  - generic [ref=e393]: 15:09 (UTC), 21 Декабрь 2026
                - link "Направление доллара в 2027г зависит от того, завершились ли коррекции" [ref=e394] [cursor=pointer]:
                  - /url: /ru-int/news/napravlenie-dollara-v-2027g-zavisit-ot-togo-zaversilis-li-korrekcii
                  - strong [ref=e395]: Направление доллара в 2027г зависит от того, завершились ли коррекции
              - generic [ref=e396]:
                - generic [ref=e397]:
                  - generic [ref=e399]: Reuters News
                  - generic [ref=e400]: 10:45 (UTC), 21 Декабрь 2026
                - link "Золото дешевеет на фоне ястребиной ФРС, рынок ждет данных об инфляции США" [ref=e401] [cursor=pointer]:
                  - /url: /ru-int/news/zoloto-deseveet-na-fone-astrebinoj-frs-rynok-zdet-dannyh-ob
                  - strong [ref=e402]: Золото дешевеет на фоне ястребиной ФРС, рынок ждет данных об инфляции США
              - generic [ref=e403]:
                - generic [ref=e404]:
                  - generic [ref=e406]: Reuters News
                  - generic [ref=e407]: 14:57 (UTC), 18 Декабрь 2026
                - link "Запасы золота ЦБР к 1 дек снизились до 72,4 млн унций" [ref=e408] [cursor=pointer]:
                  - /url: /ru-int/news/zapasy-zolota-cbr-k-1-dek-snizilis-do-72-4-mln
                  - strong [ref=e409]: Запасы золота ЦБР к 1 дек снизились до 72,4 млн унций
              - generic [ref=e410]:
                - generic [ref=e411]:
                  - generic [ref=e413]: Reuters News
                  - generic [ref=e414]: 11:41 (UTC), 18 Декабрь 2026
                - link "Золото может завершить неделю в минусе на фоне ястребиной ФРС" [ref=e415] [cursor=pointer]:
                  - /url: /ru-int/news/zoloto-mozet-zaversit-nedelu-v-minuse-na-fone-astrebinoj-frs
                  - strong [ref=e416]: Золото может завершить неделю в минусе на фоне ястребиной ФРС
              - generic [ref=e417]:
                - generic [ref=e418]:
                  - generic [ref=e420]: Reuters News
                  - generic [ref=e421]: 11:51 (UTC), 17 Декабрь 2026
                - link "Золото дорожает на фоне ослабления доллара, но ожидания повышения ставки ФРС сдерживают рост" [ref=e422] [cursor=pointer]:
                  - /url: /ru-int/news/zoloto-dorozaet-na-fone-oslablenia-dollara-no-ozidania-povysenia-stavki
                  - strong [ref=e423]: Золото дорожает на фоне ослабления доллара, но ожидания повышения ставки ФРС сдерживают рост
              - generic [ref=e424]:
                - generic [ref=e425]:
                  - generic [ref=e427]: Reuters News
                  - generic [ref=e428]: 12:57 (UTC), 16 Декабрь 2026
                - link "Азербайджан в январе-ноябре увеличил добычу золота на 5,1% г/г" [ref=e429] [cursor=pointer]:
                  - /url: /ru-int/news/azerbajdzan-v-anvare-noabre-uvelicil-dobycu-zolota-na-5-1-g/g
                  - strong [ref=e430]: Азербайджан в январе-ноябре увеличил добычу золота на 5,1% г/г
        - complementary [ref=e431]:
          - generic [ref=e432]:
            - generic [ref=e434]:
              - strong [ref=e435]: Связанные рынки
              - generic [ref=e439]:
                - button "Самые торгуемые" [ref=e440]: Самые торгуемые
                - button "Топ растущих рынков" [ref=e441] [cursor=pointer]: Топ растущих рынков
                - button "Топ падающих рынков" [ref=e442] [cursor=pointer]: Топ падающих рынков
                - button "Самые волатильные" [ref=e443] [cursor=pointer]: Самые волатильные
              - generic [ref=e444]:
                - generic [ref=e447]:
                  - generic [ref=e449]:
                    - link "Gold" [ref=e450] [cursor=pointer]:
                      - /url: /ru-int/markets/commodities/gold-spot
                    - generic [ref=e451]: "3599.36"
                  - button "Торговать" [ref=e452] [cursor=pointer]
                - generic [ref=e454]:
                  - generic [ref=e455]:
                    - generic [ref=e457]:
                      - link "Crude Oil Spot" [ref=e458] [cursor=pointer]:
                        - /url: /ru-int/markets/commodities/us-crude-oil-spot
                      - generic [ref=e459]: "80.925"
                    - button "Торговать" [ref=e460] [cursor=pointer]
                  - generic [ref=e461]:
                    - generic [ref=e463]: 0.700%
                    - img "US Crude Oil Spot" [ref=e467]
                - generic [ref=e470]:
                  - generic [ref=e472]:
                    - link "Silver" [ref=e473] [cursor=pointer]:
                      - /url: /ru-int/markets/commodities/silver-spot
                    - generic [ref=e474]: "41.858"
                  - button "Торговать" [ref=e475] [cursor=pointer]
                - generic [ref=e478]:
                  - generic [ref=e480]:
                    - link "Natural Gas" [ref=e481] [cursor=pointer]:
                      - /url: /ru-int/markets/commodities/us-natural-gas-spot
                    - generic [ref=e482]: "2.7770"
                  - button "Торговать" [ref=e483] [cursor=pointer]
                - generic [ref=e486]:
                  - generic [ref=e488]:
                    - link "Brent Oil Spot" [ref=e489] [cursor=pointer]:
                      - /url: /ru-int/markets/commodities/brent-crude-oil-spot
                    - generic [ref=e490]: "88.358"
                  - button "Торговать" [ref=e491] [cursor=pointer]
            - text: Цены акций ориентировочные и могут отличаться от текущих рыночных.
      - generic [ref=e492]:
        - generic [ref=e493]:
          - generic [ref=e495]:
            - heading "Мнения пользователей и рейтинги" [level=2] [ref=e496]
            - generic [ref=e497]: Читайте отзывы наших клиентов с разным уровнем опыта.
          - generic [ref=e498]:
            - region [ref=e499]:
              - generic [ref=e501]:
                - group [ref=e502]:
                  - link [ref=e503] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e506]: 2025-07-03
                    - strong [ref=e507]: П**** Б****
                    - paragraph [ref=e509]: супер удобное приложение. все интуитивно понятно. большой выбор языков, инструментов, удобная панель
                - group [ref=e511]:
                  - link [ref=e512] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e515]: 2025-06-27
                    - strong [ref=e516]: D****
                    - paragraph [ref=e518]: Супер компания легко работать Деньги можно вывести быстро и различными способами служба поддержки клиентов работает
                - group [ref=e520]:
                  - link [ref=e521] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e524]: 2025-06-09
                    - strong [ref=e525]: Н**
                    - paragraph [ref=e527]: все понятно, без заморочек.Для новичков самое то!!!
                - group [ref=e529]:
                  - link [ref=e530] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e533]: 2025-06-05
                    - strong [ref=e534]: m********
                    - paragraph [ref=e536]: Есть русский язык, отличное приложение, быстрые исполнения
                - group [ref=e538]:
                  - link [ref=e539] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e542]: 2025-05-09
                    - strong [ref=e543]: a*********
                    - paragraph [ref=e545]: Очень удобно, и транзакции быстрые
                - group [ref=e547]:
                  - link [ref=e548] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e551]: 2025-05-28
                    - strong [ref=e552]: Д******
                    - paragraph [ref=e554]: Сначала запутался на андроиде, а потом разобрался. Спасибо что сделки идут нормально и не виснет. Сначала был на демо, потом закинул 50$. Пока норм.
                - group [ref=e556]:
                  - link [ref=e557] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e560]: 2025-05-27
                    - strong [ref=e561]: A******
                    - paragraph [ref=e563]: быстрое пополнение , мгновенный вывод средств
                - group [ref=e565]:
                  - link [ref=e566] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e569]: 2025-05-14
                    - strong [ref=e570]: M*** K******
                    - paragraph [ref=e572]: Большой выбор акций (CFD) крупных компаний, плюс несколько акций Казахских компаний. Хорошо, что много инструментов для анализа и рисования. Спреды достойные относительно конкурентов, скорость исполнения ордеров нормальное, не думаю что сильно быстрее или хуже чем у других брокеров.
                - group [ref=e574]:
                  - link [ref=e575] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e578]: 2025-05-03
                    - strong [ref=e579]: m**************
                    - paragraph [ref=e581]: Отличное приложение.Ввод и вывод моментально без проблем .Всем трейдерам советую
                - group [ref=e583]:
                  - link [ref=e584] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e587]: 2025-03-26
                    - strong [ref=e588]: h***************
                    - paragraph [ref=e590]: Очень хороший брокер новички быстро понимает
                - group [ref=e592]:
                  - link [ref=e593] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e596]: 2025-03-07
                    - strong [ref=e597]: B*****
                    - paragraph [ref=e599]: Удобный интерфейс, доступные минимальные позиции по металлам и крипте. Быстрое исполнение ордеров, неплохая аналитика и очень удобное мобильное приложение.
                - group [ref=e601]:
                  - link [ref=e602] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e605]: 2024-12-04
                    - strong [ref=e606]: m**************
                    - paragraph [ref=e608]: самый лучший, самый надежный, благодарю вас
                - group "1 of 12" [ref=e610]:
                  - link "2025-07-03 П**** Б**** супер удобное приложение. все интуитивно понятно. большой выбор языков, инструментов, удобная панель" [ref=e611] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e614]: 2025-07-03
                    - strong [ref=e615]: П**** Б****
                    - paragraph [ref=e617]: супер удобное приложение. все интуитивно понятно. большой выбор языков, инструментов, удобная панель
                - group "2 of 12" [ref=e619]:
                  - link "2025-06-27 D**** Супер компания легко работать Деньги можно вывести быстро и различными способами служба поддержки клиентов работает" [ref=e620] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e623]: 2025-06-27
                    - strong [ref=e624]: D****
                    - paragraph [ref=e626]: Супер компания легко работать Деньги можно вывести быстро и различными способами служба поддержки клиентов работает
                - group "3 of 12" [ref=e628]:
                  - link "2025-06-09 Н** все понятно, без заморочек.Для новичков самое то!!!" [ref=e629] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e632]: 2025-06-09
                    - strong [ref=e633]: Н**
                    - paragraph [ref=e635]: все понятно, без заморочек.Для новичков самое то!!!
                - group "4 of 12" [ref=e637]:
                  - link "2025-06-05 m******** Есть русский язык, отличное приложение, быстрые исполнения" [ref=e638] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e641]: 2025-06-05
                    - strong [ref=e642]: m********
                    - paragraph [ref=e644]: Есть русский язык, отличное приложение, быстрые исполнения
                - group [ref=e646]:
                  - link [ref=e647] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e650]: 2025-05-09
                    - strong [ref=e651]: a*********
                    - paragraph [ref=e653]: Очень удобно, и транзакции быстрые
                - group [ref=e655]:
                  - link [ref=e656] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e659]: 2025-05-28
                    - strong [ref=e660]: Д******
                    - paragraph [ref=e662]: Сначала запутался на андроиде, а потом разобрался. Спасибо что сделки идут нормально и не виснет. Сначала был на демо, потом закинул 50$. Пока норм.
                - group [ref=e664]:
                  - link [ref=e665] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e668]: 2025-05-27
                    - strong [ref=e669]: A******
                    - paragraph [ref=e671]: быстрое пополнение , мгновенный вывод средств
                - group [ref=e673]:
                  - link [ref=e674] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e677]: 2025-05-14
                    - strong [ref=e678]: M*** K******
                    - paragraph [ref=e680]: Большой выбор акций (CFD) крупных компаний, плюс несколько акций Казахских компаний. Хорошо, что много инструментов для анализа и рисования. Спреды достойные относительно конкурентов, скорость исполнения ордеров нормальное, не думаю что сильно быстрее или хуже чем у других брокеров.
                - group [ref=e682]:
                  - link [ref=e683] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e686]: 2025-05-03
                    - strong [ref=e687]: m**************
                    - paragraph [ref=e689]: Отличное приложение.Ввод и вывод моментально без проблем .Всем трейдерам советую
                - group [ref=e691]:
                  - link [ref=e692] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e695]: 2025-03-26
                    - strong [ref=e696]: h***************
                    - paragraph [ref=e698]: Очень хороший брокер новички быстро понимает
                - group [ref=e700]:
                  - link [ref=e701] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e704]: 2025-03-07
                    - strong [ref=e705]: B*****
                    - paragraph [ref=e707]: Удобный интерфейс, доступные минимальные позиции по металлам и крипте. Быстрое исполнение ордеров, неплохая аналитика и очень удобное мобильное приложение.
                - group [ref=e709]:
                  - link [ref=e710] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e713]: 2024-12-04
                    - strong [ref=e714]: m**************
                    - paragraph [ref=e716]: самый лучший, самый надежный, благодарю вас
                - group [ref=e718]:
                  - link [ref=e719] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e722]: 2025-07-03
                    - strong [ref=e723]: П**** Б****
                    - paragraph [ref=e725]: супер удобное приложение. все интуитивно понятно. большой выбор языков, инструментов, удобная панель
                - group [ref=e727]:
                  - link [ref=e728] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e731]: 2025-06-27
                    - strong [ref=e732]: D****
                    - paragraph [ref=e734]: Супер компания легко работать Деньги можно вывести быстро и различными способами служба поддержки клиентов работает
                - group [ref=e736]:
                  - link [ref=e737] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e740]: 2025-06-09
                    - strong [ref=e741]: Н**
                    - paragraph [ref=e743]: все понятно, без заморочек.Для новичков самое то!!!
                - group [ref=e745]:
                  - link [ref=e746] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e749]: 2025-06-05
                    - strong [ref=e750]: m********
                    - paragraph [ref=e752]: Есть русский язык, отличное приложение, быстрые исполнения
                - group [ref=e754]:
                  - link [ref=e755] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e758]: 2025-05-09
                    - strong [ref=e759]: a*********
                    - paragraph [ref=e761]: Очень удобно, и транзакции быстрые
                - group [ref=e763]:
                  - link [ref=e764] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e767]: 2025-05-28
                    - strong [ref=e768]: Д******
                    - paragraph [ref=e770]: Сначала запутался на андроиде, а потом разобрался. Спасибо что сделки идут нормально и не виснет. Сначала был на демо, потом закинул 50$. Пока норм.
                - group [ref=e772]:
                  - link [ref=e773] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e776]: 2025-05-27
                    - strong [ref=e777]: A******
                    - paragraph [ref=e779]: быстрое пополнение , мгновенный вывод средств
                - group [ref=e781]:
                  - link [ref=e782] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e785]: 2025-05-14
                    - strong [ref=e786]: M*** K******
                    - paragraph [ref=e788]: Большой выбор акций (CFD) крупных компаний, плюс несколько акций Казахских компаний. Хорошо, что много инструментов для анализа и рисования. Спреды достойные относительно конкурентов, скорость исполнения ордеров нормальное, не думаю что сильно быстрее или хуже чем у других брокеров.
                - group [ref=e790]:
                  - link [ref=e791] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e794]: 2025-05-03
                    - strong [ref=e795]: m**************
                    - paragraph [ref=e797]: Отличное приложение.Ввод и вывод моментально без проблем .Всем трейдерам советую
                - group [ref=e799]:
                  - link [ref=e800] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e803]: 2025-03-26
                    - strong [ref=e804]: h***************
                    - paragraph [ref=e806]: Очень хороший брокер новички быстро понимает
                - group [ref=e808]:
                  - link [ref=e809] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e812]: 2025-03-07
                    - strong [ref=e813]: B*****
                    - paragraph [ref=e815]: Удобный интерфейс, доступные минимальные позиции по металлам и крипте. Быстрое исполнение ордеров, неплохая аналитика и очень удобное мобильное приложение.
                - group [ref=e817]:
                  - link [ref=e818] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e821]: 2024-12-04
                    - strong [ref=e822]: m**************
                    - paragraph [ref=e824]: самый лучший, самый надежный, благодарю вас
              - generic:
                - button "Go to last slide" [ref=e826] [cursor=pointer]
                - button "Next slide" [ref=e827] [cursor=pointer]
            - paragraph [ref=e828]: Показаны наши отзывы с оценкой 4 и 5 звезд. Конкретные данные пользователей были намеренно анонимизированы для защиты их конфиденциальности в соответствии с требованиями GDPR
          - generic [ref=e830]:
            - link "4.5" [ref=e831] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e834]: "4.5"
            - link "Рейтинги и отзывы 4.7" [ref=e837] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e839]: Рейтинги и отзывы
              - strong [ref=e841]: "4.7"
            - link "Рейтинги и отзывы 4.6" [ref=e844] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e846]: Рейтинги и отзывы
              - strong [ref=e848]: "4.6"
            - link "4.6" [ref=e851] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e854]: "4.6"
        - generic [ref=e858]:
          - heading "Три шага для начала торговли" [level=2] [ref=e860]
          - generic [ref=e861]:
            - button "1. Создайте аккаунт (применяется проверка)" [ref=e863] [cursor=pointer]
            - generic [ref=e866]: 1. Создайте аккаунт (применяется проверка)
            - generic [ref=e867]: 2. Внесите депозит удобным способом
            - generic [ref=e868]: 3. Начните, когда будете готовы
  - contentinfo [ref=e870]:
    - generic [ref=e871]:
      - link "Capital.com" [ref=e872] [cursor=pointer]:
        - /url: /ru-int
        - img [ref=e873]
      - generic [ref=e877]:
        - link [ref=e878] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e879] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e880] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e881] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e882] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e883] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e884]:
        - link "App Store" [ref=e885] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e886] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e887] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=322157e2-6d21-40b6-a164-9fb7e42f7372&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e888]:
      - generic [ref=e889]:
        - generic [ref=e890]:
          - generic [ref=e891]:
            - generic [ref=e892]: "Страна / Область:"
            - button "Kazakhstan" [ref=e893] [cursor=pointer]:
              - generic [ref=e895]: Kazakhstan
          - generic [ref=e896]: •
          - generic [ref=e897]:
            - generic [ref=e898]: "Язык:"
            - button "Russian" [ref=e899] [cursor=pointer]:
              - generic [ref=e900]: Russian
        - generic [ref=e901]:
          - generic [ref=e902]: "Вы также можете связаться с нами:"
          - link "+44 20 8089 9989" [ref=e905] [cursor=pointer]:
            - /url: tel:+44 20 8089 9989
            - strong [ref=e906]: +44 20 8089 9989
            - strong
          - generic [ref=e907]: •
          - link "support@capital.com" [ref=e909] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e910]: support@capital.com
      - generic [ref=e911]:
        - generic [ref=e912]:
          - strong [ref=e914]: Трейдинг
          - generic [ref=e915]:
            - generic [ref=e916]:
              - generic [ref=e917]: Трейдинг
              - generic [ref=e918]:
                - link "Торговать CFD" [ref=e920] [cursor=pointer]:
                  - /url: /ru-int/ways-to-trade/cfd-trading
                - link "Зарегистрировать демо-аккаунт" [ref=e922] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/demo-account
                - link "Перейти на PRO-аккаунт" [ref=e924] [cursor=pointer]:
                  - /url: /ru-int/professional
            - generic [ref=e925]:
              - generic [ref=e926]: Платформы
              - generic [ref=e927]:
                - link "Веб-платформа" [ref=e929] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/web-platform
                - link "Мобильные приложение" [ref=e931] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/mobile-apps
            - generic [ref=e932]:
              - generic [ref=e933]: Интеграции
              - generic [ref=e934]:
                - link "TradingView" [ref=e936] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/trading-view
                - link "MT4" [ref=e938] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/mt4
                - link "MT5" [ref=e940] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/mt5
                - link "Интеграция ИИ" [ref=e942] [cursor=pointer]:
                  - /url: /ru-int/trading-platforms/ai-integration
            - generic [ref=e943]:
              - generic [ref=e944]: Обучение
              - generic [ref=e945]:
                - link "Торговые стратегии" [ref=e947] [cursor=pointer]:
                  - /url: /ru-int/learn/trading-strategies
                - link "Технический анализ" [ref=e949] [cursor=pointer]:
                  - /url: /ru-int/learn/technical-analysis
                - link "Психология трейдинга" [ref=e951] [cursor=pointer]:
                  - /url: /ru-int/learn/trading-psychology
                - link "Обучение" [ref=e953] [cursor=pointer]:
                  - /url: /ru-int/learn
                - link "Гиды о рынках" [ref=e955] [cursor=pointer]:
                  - /url: /ru-int/learn/market-guides
                - link "Торговля на IPO" [ref=e957] [cursor=pointer]:
                  - /url: /ru-int/learn/ipo
        - generic [ref=e958]:
          - strong [ref=e960]: Рынки
          - generic [ref=e961]:
            - generic [ref=e962]:
              - generic [ref=e963]: Наши рынки
              - generic [ref=e964]:
                - link "Рынки" [ref=e966] [cursor=pointer]:
                  - /url: /ru-int/markets
                - link "Акции" [ref=e968] [cursor=pointer]:
                  - /url: /ru-int/markets/shares
                - link "Форекс" [ref=e970] [cursor=pointer]:
                  - /url: /ru-int/markets/forex
                - link "Индексы" [ref=e972] [cursor=pointer]:
                  - /url: /ru-int/markets/indices
                - link "Сырьевые товары" [ref=e974] [cursor=pointer]:
                  - /url: /ru-int/markets/commodities
                - link "Криптовалюты" [ref=e976] [cursor=pointer]:
                  - /url: /ru-int/markets/cryptocurrencies
                - link "Облигации" [ref=e978] [cursor=pointer]:
                  - /url: /ru-int/markets/bonds
                - link "Процентные ставки" [ref=e980] [cursor=pointer]:
                  - /url: /ru-int/markets/interest-rates
            - generic [ref=e981]:
              - generic [ref=e982]: Информация о рынке
              - link "Анализ рынка" [ref=e985] [cursor=pointer]:
                - /url: /ru-int/analysis
        - link "Ценообразование" [ref=e988] [cursor=pointer]:
          - /url: /ru-int/ways-to-trade/fees-and-charges
          - strong [ref=e989]: Ценообразование
        - generic [ref=e990]:
          - strong [ref=e992]: О нас
          - generic [ref=e993]:
            - generic [ref=e994]:
              - generic [ref=e995]: О нас
              - generic [ref=e996]:
                - link "О нас" [ref=e998] [cursor=pointer]:
                  - /url: /ru-int/about-us
                - link "Наши офисы" [ref=e1000] [cursor=pointer]:
                  - /url: /ru-int/about-us/our-offices
                - link "Безопасна ли платформа Capital.com?" [ref=e1002] [cursor=pointer]:
                  - /url: /ru-int/security-measures
                - link "Наша бизнес-модель" [ref=e1004] [cursor=pointer]:
                  - /url: /ru-int/about-us/how-capital-makes-money
            - generic [ref=e1005]:
              - generic [ref=e1006]: Карьера
              - generic [ref=e1007]:
                - link "Партнерские программы" [ref=e1009] [cursor=pointer]:
                  - /url: /ru-int/partnerships
                - link "Пригласи друга" [ref=e1011] [cursor=pointer]:
                  - /url: /ru-int/refer-a-friend
            - generic [ref=e1012]:
              - generic [ref=e1013]: Помощь
              - generic [ref=e1014]:
                - link "Центр помощи" [ref=e1016] [cursor=pointer]:
                  - /url: /ru-int/help
                - link "Уязвимость клиента" [ref=e1018] [cursor=pointer]:
                  - /url: /ru-int/help/client-vulnerability
                - link "Связаться с нами" [ref=e1020] [cursor=pointer]:
                  - /url: /ru-int/contact-us
            - generic [ref=e1021]:
              - generic [ref=e1022]: Правовая информация
              - generic [ref=e1023]:
                - link "Условия и правила" [ref=e1025] [cursor=pointer]:
                  - /url: /ru-int/terms-and-policies
                - link "Жалобы" [ref=e1027] [cursor=pointer]:
                  - /url: /ru-int/help/complaints
    - generic [ref=e1029]:
      - paragraph [ref=e1030]:
        - text: CFD — это сложные инструменты, которые связаны с высоким риском быстрой потери средств из-за левереджа.
        - generic [ref=e1031]:
          - strong [ref=e1032]: 80.96% аккаунтов розничных инвесторов теряют деньги при торговле CFD с этим брокером.
          - text: Убедитесь, что вы понимаете, как работают CFD, и можете позволить себе высокий риск потери средств.
      - paragraph
      - paragraph [ref=e1033]: "Capital Com Online Investments Ltd — это компания с ограниченной ответственностью, зарегистрированная под номером 209236B. Capital Com Online Investments Ltd зарегистрирована в Содружестве Багамских Островов и имеет разрешение Комиссии по ценным бумагам Багамских Островов (номер лицензии SIA-F245). Юридический адрес компании: #3 Bayside Executive Park, Blake Road and West Bay Street, P. O. Box CB 13012, Нассау, Багамские Острова."
    - generic [ref=e1034]:
      - paragraph [ref=e1035]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e1036]:
        - link "Карта сайта" [ref=e1037] [cursor=pointer]:
          - /url: /ru-int/sitemap
        - link "Настройки файлов cookie" [ref=e1038] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /ru-int
        - link "Условия и положения" [ref=e1039] [cursor=pointer]:
          - /url: /ru-int/terms-and-policies
        - link "Процедура рассмотрения жалоб (SCB)" [ref=e1040] [cursor=pointer]:
          - /url: /ru-int/help/complaints
  - button [ref=e1041] [cursor=pointer]
  - alert [ref=e1043]: Торговать Gold Spot CFD
```

# Test source

```ts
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
  102 |     await expect(locator).toBeVisible();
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
> 129 |     await locator.click({ timeout: 5000 });
      |                   ^ TimeoutError: locator.click: Timeout 5000ms exceeded.
  130 |     const newPage = newPagePromise ? await newPagePromise : null;
  131 | 
  132 |     return { skipped: false, locator, newPage };
  133 |   }
  134 | }
  135 | 
```