# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> interestRates page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 2000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid ibKxCq_mbXl componentsContainer gHaUCW_gXXl">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid ibKxCq_mbXl componentsContainer gHaUCW_gXXl">…</div> intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>CFD нь нарийн төвөгтэй хэрэгсэл бөгөөд хөшүүргийн…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid ibKxCq_mbXl componentsContainer gHaUCW_gXXl">…</div> intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFD нь нарийн төвөгтэй хэрэгсэл бөгөөд хөшүүргийн улмаас мөнгөө хурдан алдах өндөр эрсдэлтэй байдаг. Жижиг хөрөнгө оруулагчдын
      - generic [ref=e8]:
        - strong [ref=e9]: 80.96%
        - text: нь CFD арилжаа хийх үедээ мөнгөө алддаг. Та CFD хэрхэн ажилладгийг ойлгож байгаа эсэх мөн мөнгөө алдах өндөр эрсдэл хүлээж чадах эсэхээ бодолцож үзэх хэрэгтэй.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /mn-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Арилжаа" [ref=e20]:
            - button "Арилжаа" [ref=e21]:
              - generic [ref=e22]: Арилжаа
          - button "Зах зээлүүд" [ref=e23]:
            - button "Зах зээлүүд" [ref=e24]:
              - generic [ref=e25]: Зах зээлүүд
          - button "Тухай" [ref=e26]:
            - button "Тухай" [ref=e27]:
              - generic [ref=e28]: Тухай
          - link "Үнэ" [ref=e31] [cursor=pointer]:
            - /url: /mn-int/ways-to-trade/fees-and-charges
        - button "mn" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: mn
      - generic [ref=e36]:
        - button "Нэвтрэх" [ref=e37] [cursor=pointer]: Нэвтрэх
        - button "Данс нээх" [ref=e38] [cursor=pointer]: Данс нээх
  - generic [ref=e39]:
    - paragraph [ref=e42]:
      - generic [ref=e43]:
        - link "Нүүр хуудас" [ref=e44] [cursor=pointer]:
          - /url: /mn-int
        - text: •
      - generic [ref=e45]:
        - link "Зах зээлүүд" [ref=e46] [cursor=pointer]:
          - /url: /mn-int/markets
        - text: •
      - generic [ref=e47]:
        - link "Хүүгийн хувь хэмжээ" [ref=e48] [cursor=pointer]:
          - /url: /mn-int/markets/interest-rates
        - text: •
      - text: Euribor Future
    - generic [ref=e49]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - heading "Арилжаа Euribor Future - FEIU2027 CFD" [level=1] [ref=e56]
          - button "Дуртай хэсэг рүү нэмэх" [ref=e57] [cursor=pointer]: Дуртай хэсэг рүү нэмэх
        - generic [ref=e58]:
          - generic [ref=e60]:
            - strong [ref=e61]: Одоогоор зах зээл боломжгүй байна
            - generic [ref=e62]: Зах зээлийн мэдээллийг 2026-12-24T12:07:39+00:00 өдрийн байдлаар танилцуулж байна
          - generic [ref=e67]:
            - strong [ref=e68]: Арилжааны нөхцөл
            - table [ref=e69]:
              - rowgroup [ref=e70]:
                - 'row "Төрөл Энэ санхүүгийн зах зээл зөвхөн CFD арилжаанд зориулагдсан. Дэлгэрэнгүй мэдээллийг: CFD-үүд CFD" [ref=e71]':
                  - 'cell "Төрөл Энэ санхүүгийн зах зээл зөвхөн CFD арилжаанд зориулагдсан. Дэлгэрэнгүй мэдээллийг: CFD-үүд CFD" [ref=e72]':
                    - generic [ref=e73]:
                      - generic [ref=e74] [cursor=pointer]:
                        - generic [ref=e76]: Төрөл
                        - generic [ref=e79]:
                          - generic [ref=e80]: Энэ санхүүгийн зах зээл зөвхөн CFD арилжаанд зориулагдсан.
                          - generic [ref=e81]:
                            - generic [ref=e82]: "Дэлгэрэнгүй мэдээллийг:"
                            - link "CFD-үүд" [ref=e83]:
                              - /url: /mn-int/ways-to-trade/cfd-trading
                              - generic [ref=e84]: CFD-үүд
                      - generic [ref=e85]: CFD
                - row "Спред 0.02" [ref=e86]:
                  - cell "Спред" [ref=e87]
                  - cell "0.02" [ref=e88]
                - row "Лонг позицын шөнийн санхүүжилтийн тохируулга Лонг позицын шөнийн санхүүжилтийн тохируулга Маржин. Таны хөрөнгө оруулалт €1,000.00 Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр -0.01096 % (-€21.92) Хөшүүрэгтэй арилжааны хэмжээ ~€200,000.00 Хөшүүргийн мөнгө ~ $€199,000.00 Платформ руу орох -0.01096%" [ref=e89]:
                  - cell "Лонг позицын шөнийн санхүүжилтийн тохируулга Лонг позицын шөнийн санхүүжилтийн тохируулга Маржин. Таны хөрөнгө оруулалт €1,000.00 Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр -0.01096 % (-€21.92) Хөшүүрэгтэй арилжааны хэмжээ ~€200,000.00 Хөшүүргийн мөнгө ~ $€199,000.00 Платформ руу орох" [ref=e90]:
                    - generic [ref=e91] [cursor=pointer]:
                      - generic [ref=e93]: Лонг позицын шөнийн санхүүжилтийн тохируулга
                      - generic [ref=e95]:
                        - strong [ref=e96]: Лонг позицын шөнийн санхүүжилтийн тохируулга
                        - table [ref=e98]
                        - separator [ref=e99]
                        - generic [ref=e100]:
                          - table [ref=e101]:
                            - rowgroup [ref=e102]:
                              - row "Маржин. Таны хөрөнгө оруулалт €1,000.00" [ref=e103]:
                                - cell "Маржин. Таны хөрөнгө оруулалт" [ref=e104]:
                                  - generic [ref=e105]: Маржин. Таны хөрөнгө оруулалт
                                - cell "€1,000.00" [ref=e107]
                              - row "Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр -0.01096 % (-€21.92)" [ref=e108]:
                                - cell "Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр" [ref=e109]:
                                  - generic [ref=e110]:
                                    - text: Шөнийн санхүүжилтийн тохируулга
                                    - generic [ref=e112]: Позицын бүрэн хэмжээнээс авах төлбөр
                                - cell "-0.01096 % (-€21.92)" [ref=e113]:
                                  - generic [ref=e114]: "-0.01096 %"
                                  - generic [ref=e115]: (-€21.92)
                          - paragraph [ref=e116]:
                            - strong [ref=e117]: Хөшүүрэгтэй арилжааны хэмжээ ~€200,000.00
                          - paragraph [ref=e118]:
                            - strong [ref=e119]: Хөшүүргийн мөнгө ~ $€199,000.00
                        - separator [ref=e120]
                        - link "Платформ руу орох" [ref=e122]:
                          - /url: ""
                          - generic [ref=e123]: Платформ руу орох
                  - cell "-0.01096%" [ref=e124]:
                    - generic [ref=e125]: "-0.01096%"
                - row "Шорт позицын нэг шөнийн санхүүжилтийн тохируулга Шорт позицын нэг шөнийн санхүүжилтийн тохируулга Маржин. Таны хөрөнгө оруулалт €1,000.00 Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр -0.01096 % (-€21.92) Хөшүүрэгтэй арилжааны хэмжээ ~€200,000.00 Хөшүүргийн мөнгө ~ $€199,000.00 Платформ руу орох -0.01096%" [ref=e126]:
                  - cell "Шорт позицын нэг шөнийн санхүүжилтийн тохируулга Шорт позицын нэг шөнийн санхүүжилтийн тохируулга Маржин. Таны хөрөнгө оруулалт €1,000.00 Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр -0.01096 % (-€21.92) Хөшүүрэгтэй арилжааны хэмжээ ~€200,000.00 Хөшүүргийн мөнгө ~ $€199,000.00 Платформ руу орох" [ref=e127]:
                    - generic [ref=e128] [cursor=pointer]:
                      - generic [ref=e130]: Шорт позицын нэг шөнийн санхүүжилтийн тохируулга
                      - generic [ref=e132]:
                        - strong [ref=e133]: Шорт позицын нэг шөнийн санхүүжилтийн тохируулга
                        - table [ref=e135]
                        - separator [ref=e136]
                        - generic [ref=e137]:
                          - table [ref=e138]:
                            - rowgroup [ref=e139]:
                              - row "Маржин. Таны хөрөнгө оруулалт €1,000.00" [ref=e140]:
                                - cell "Маржин. Таны хөрөнгө оруулалт" [ref=e141]:
                                  - generic [ref=e142]: Маржин. Таны хөрөнгө оруулалт
                                - cell "€1,000.00" [ref=e144]
                              - row "Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр -0.01096 % (-€21.92)" [ref=e145]:
                                - cell "Шөнийн санхүүжилтийн тохируулга Позицын бүрэн хэмжээнээс авах төлбөр" [ref=e146]:
                                  - generic [ref=e147]:
                                    - text: Шөнийн санхүүжилтийн тохируулга
                                    - generic [ref=e149]: Позицын бүрэн хэмжээнээс авах төлбөр
                                - cell "-0.01096 % (-€21.92)" [ref=e150]:
                                  - generic [ref=e151]: "-0.01096 %"
                                  - generic [ref=e152]: (-€21.92)
                          - paragraph [ref=e153]:
                            - strong [ref=e154]: Хөшүүрэгтэй арилжааны хэмжээ ~€200,000.00
                          - paragraph [ref=e155]:
                            - strong [ref=e156]: Хөшүүргийн мөнгө ~ $€199,000.00
                        - separator [ref=e157]
                        - link "Платформ руу орох" [ref=e159]:
                          - /url: ""
                          - generic [ref=e160]: Платформ руу орох
                  - cell "-0.01096%" [ref=e161]:
                    - generic [ref=e162]: "-0.01096%"
                - row "Шөнийн санхүүжилтийг тохируулах хугацаа 22:00 (UTC)" [ref=e163]:
                  - cell "Шөнийн санхүүжилтийг тохируулах хугацаа" [ref=e164]
                  - cell "22:00 (UTC)" [ref=e165]
                - row "Валют EUR" [ref=e166]:
                  - cell "Валют" [ref=e167]
                  - cell "EUR" [ref=e168]
                - row "Арилжаалсан доод хэмжээ 0.1" [ref=e169]:
                  - cell "Арилжаалсан доод хэмжээ" [ref=e170]
                  - cell "0.1" [ref=e171]
                - row "Маржин 0.50%" [ref=e172]:
                  - cell "Маржин" [ref=e173]
                  - cell "0.50%" [ref=e174]:
                    - generic [ref=e175]: 0.50%
                - row "Хөрөнгийн бирж" [ref=e176]:
                  - cell "Хөрөнгийн бирж" [ref=e177]
                  - cell [ref=e178]
                - row "Арилжааны шимтгэл1 0%" [ref=e179]:
                  - cell "Арилжааны шимтгэл1" [ref=e180]:
                    - text: Арилжааны шимтгэл
                    - superscript [ref=e181]: "1"
                  - cell "0%" [ref=e182]
                - row "Баталгаат стопын шимтгэл Нокаутын хураамж бол таныг хоцрогдлоос хамгаалах баталгаа юм. Хэрэв та арилжааг нокаутын түвшинд хүргэлгүйгээр хаах юм бол хураамжаа буцааж авах болно. Дэлгэрэнгүй мэдээллийг манай вэбсайтын Хураамж ба шимтгэлүүдхэсгээс авна уу. 0.1%" [ref=e183]:
                  - cell "Баталгаат стопын шимтгэл Нокаутын хураамж бол таныг хоцрогдлоос хамгаалах баталгаа юм. Хэрэв та арилжааг нокаутын түвшинд хүргэлгүйгээр хаах юм бол хураамжаа буцааж авах болно. Дэлгэрэнгүй мэдээллийг манай вэбсайтын Хураамж ба шимтгэлүүдхэсгээс авна уу." [ref=e184]:
                    - generic [ref=e185] [cursor=pointer]:
                      - generic [ref=e187]: Баталгаат стопын шимтгэл
                      - generic [ref=e190]:
                        - text: Нокаутын хураамж бол таныг хоцрогдлоос хамгаалах баталгаа юм. Хэрэв та арилжааг нокаутын түвшинд хүргэлгүйгээр хаах юм бол хураамжаа буцааж авах болно. Дэлгэрэнгүй мэдээллийг манай вэбсайтын
                        - link "Хураамж ба шимтгэлүүд" [ref=e191]:
                          - /url: /mn-int/ways-to-trade/fees-and-charges
                        - text: хэсгээс авна уу.
                  - cell "0.1%" [ref=e192]:
                    - generic [ref=e193]: 0.1%
            - paragraph [ref=e194]:
              - generic [ref=e195]:
                - superscript [ref=e196]: "1"
                - text: Таны арилжааг гүйцэтгэхэд авдаг манай төлбөр нь спред буюу худалдан авах, зарах ханшийн зөрүү юм. Дэлгэрэнгүй мэдээллийг манай вэбсайтын
                - link "Хураамж ба шимтгэлүүд" [ref=e197] [cursor=pointer]:
                  - /url: https://capital.com/mn-int/ways-to-trade/fees-and-charges
                - text: хэсгээс авна уу
      - generic [ref=e199]:
        - main [ref=e200]:
          - generic [ref=e202]:
            - heading "Арилжаа Euribor Future - FEIU2027" [level=2] [ref=e203]
            - text: Euribor - Sep 2027
        - complementary [ref=e204]:
          - generic [ref=e205]:
            - generic [ref=e207]:
              - strong [ref=e208]: Холбогдох зах зээлүүд
              - generic [ref=e212]:
                - button "Хамгийн их арилжаалсан" [ref=e213]: Хамгийн их арилжаалсан
                - button "Топ өгсөгчид" [ref=e214] [cursor=pointer]: Топ өгсөгчид
                - button "Топ унагчид" [ref=e215] [cursor=pointer]: Топ унагчид
                - button "Хамгийн хэлбэлзэл ихтэй" [ref=e216] [cursor=pointer]: Хамгийн хэлбэлзэл ихтэй
              - generic [ref=e217]:
                - generic [ref=e219]:
                  - generic [ref=e220]:
                    - generic [ref=e222]:
                      - link "Euribor - Sep 2027" [ref=e223] [cursor=pointer]:
                        - /url: /mn-int/markets/interest-rates/euribor-sep-2027
                      - generic [ref=e224]: "96.79"
                    - button "Арилжаа" [ref=e225] [cursor=pointer]
                  - generic [ref=e228]: 0.00%
                - generic [ref=e233]:
                  - generic [ref=e235]:
                    - link "3-month SONIA - Jun 2027" [ref=e236] [cursor=pointer]:
                      - /url: /mn-int/markets/interest-rates/3-month-sonia-jun-2027
                    - generic [ref=e237]: "95.4800"
                  - button "Арилжаа" [ref=e238] [cursor=pointer]
                - generic [ref=e241]:
                  - generic [ref=e243]:
                    - link "Euribor - Mar 2027" [ref=e244] [cursor=pointer]:
                      - /url: /mn-int/markets/interest-rates/euribor-future
                    - generic [ref=e245]: "96.91"
                  - button "Арилжаа" [ref=e246] [cursor=pointer]
                - generic [ref=e249]:
                  - generic [ref=e251]:
                    - link "3-month SONIA - Mar 2027" [ref=e252] [cursor=pointer]:
                      - /url: /mn-int/markets/interest-rates/3-month-sonia-future-4
                    - generic [ref=e253]: "95.6475"
                  - button "Арилжаа" [ref=e254] [cursor=pointer]
                - generic [ref=e257]:
                  - generic [ref=e259]:
                    - link "Euribor - Jun 2027" [ref=e260] [cursor=pointer]:
                      - /url: /mn-int/markets/interest-rates/euribor-jun-2027
                    - generic [ref=e261]: "96.81"
                  - button "Арилжаа" [ref=e262] [cursor=pointer]
            - text: Хувьцааны үнэ нь заах төлөвтэй бөгөөд бодит зах зээлийн үнээс ялгаатай байж болно.
      - generic [ref=e263]:
        - generic [ref=e264]:
          - generic [ref=e266]:
            - heading "Хэрэглэгчийн санал хүсэлт ба үнэлгээ" [level=2] [ref=e267]
            - generic [ref=e268]: Манай үйлчлүүлэгчдийн санал сэтгэгдлийг тэдний туршлагаас үл хамааран уншина уу.
          - generic [ref=e269]:
            - generic [ref=e271]:
              - link "2026-01-23 U**** M** Хурдан платформтой бас хэрэглэхэд хялбар. Шинэ хэрэглэгч байсан ч анх хэрэглэж эхлэхэд хэцүү байгаагүй. Ялангуяа демо данс нь их хэрэгтэй ба дадлага хийж төрөл бүрийн функцуудийг нь туршиж үзэхэд дэмтэй." [ref=e272] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e275]: 2026-01-23
                - strong [ref=e276]: U**** M**
                - paragraph [ref=e278]: Хурдан платформтой бас хэрэглэхэд хялбар. Шинэ хэрэглэгч байсан ч анх хэрэглэж эхлэхэд хэцүү байгаагүй. Ялангуяа демо данс нь их хэрэгтэй ба дадлага хийж төрөл бүрийн функцуудийг нь туршиж үзэхэд дэмтэй.
              - link "2021-12-01 N******* Өсөлт бууралтыг харж болж байна сэтгэл их хангаоуун байна" [ref=e280] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e283]: 2021-12-01
                - strong [ref=e284]: N*******
                - paragraph [ref=e286]: Өсөлт бууралтыг харж болж байна сэтгэл их хангаоуун байна
              - link "2025-07-01 V***** F******* N***** S**** Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again." [ref=e288] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e291]: 2025-07-01
                - strong [ref=e292]: V***** F******* N***** S****
                - paragraph [ref=e294]: Great customer service I got to say that. They helped get my account back very fast, after i logged myself out by losing my old email, it was so fast you wouldn’t believe it thank you once again.
              - link "2025-06-24 R************** I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!" [ref=e296] [cursor=pointer]:
                - /url: https://www.tradingview.com/broker/Capitalcom/
                - generic [ref=e299]: 2025-06-24
                - strong [ref=e300]: R**************
                - paragraph [ref=e302]: I trade every day and Capital is my beloved home. I also create music and you can always feel when something has been created from the heart. Capital has soul!
              - link "2025-05-29 C********* Love the TV integration. Makes traders life smooth and comfortable." [ref=e304] [cursor=pointer]:
                - /url: https://www.trustpilot.com/review/capital.com
                - generic [ref=e307]: 2025-05-29
                - strong [ref=e308]: C*********
                - paragraph [ref=e310]: Love the TV integration. Makes traders life smooth and comfortable.
            - paragraph [ref=e312]: Манай 4 ба 5 одтой сэтгэгдлүүдийг харуулж байна. GDPR (Мэдээлэл хамгаалах ерөнхий зохицуулалт)-ын шаардлагын дагуу хэрэглэгчийн тодорхой мэдээллийг тэдний хувийн нууцыг хамгаалахын тулд зориуд нэрийг нь нууцалсан болно.
          - generic [ref=e314]:
            - link "4.5" [ref=e315] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e318]: "4.5"
            - link "Үнэлгээ ба сэтгэгдлүүд 4.7" [ref=e321] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d03e8cef-b293-4226-ab5d-fac312a17aa3&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e323]: Үнэлгээ ба сэтгэгдлүүд
              - strong [ref=e325]: "4.7"
            - link "Үнэлгээ ба сэтгэгдлүүд 4.6" [ref=e328] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d03e8cef-b293-4226-ab5d-fac312a17aa3&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e330]: Үнэлгээ ба сэтгэгдлүүд
              - strong [ref=e332]: "4.6"
            - link "4.6" [ref=e335] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e338]: "4.6"
        - generic [ref=e342]:
          - heading "Эхлэх гурван алхам" [level=2] [ref=e344]
          - generic [ref=e345]:
            - button "1. Бүртгэлээ үүсгэх (шаардлага хангасан эсэхээс хамаарна)" [ref=e347] [cursor=pointer]
            - generic [ref=e350]: 1. Бүртгэлээ үүсгэх (шаардлага хангасан эсэхээс хамаарна)
            - generic [ref=e351]: 2. Өөрийн нөхцөлөөр депозит хийх
            - generic [ref=e352]: 3. Бэлэн болсон үедээ эхлээрэй
  - contentinfo [ref=e354]:
    - generic [ref=e355]:
      - link "Capital.com" [ref=e356] [cursor=pointer]:
        - /url: /mn-int
        - img [ref=e357]
      - generic [ref=e361]:
        - link [ref=e362] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e363] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e364] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e365] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e366] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e367] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e368]:
        - link "App Store" [ref=e369] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=d03e8cef-b293-4226-ab5d-fac312a17aa3&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e370] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=d03e8cef-b293-4226-ab5d-fac312a17aa3&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e371] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=d03e8cef-b293-4226-ab5d-fac312a17aa3&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e372]:
      - generic [ref=e373]:
        - generic [ref=e374]:
          - generic [ref=e375]:
            - generic [ref=e376]: "Улс орон:"
            - button "Mongolia" [ref=e377] [cursor=pointer]:
              - generic [ref=e379]: Mongolia
          - generic [ref=e380]: •
          - generic [ref=e381]:
            - generic [ref=e382]: "Хэл:"
            - button "Mongolian" [ref=e383] [cursor=pointer]:
              - generic [ref=e384]: Mongolian
        - generic [ref=e385]:
          - generic [ref=e386]: "Мөн бидэнтэй дараах байдлаар холбогдож болно:"
          - link "+442080899989" [ref=e389] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e390]: "+442080899989"
            - strong
          - generic [ref=e391]: •
          - link "support@capital.com" [ref=e393] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e394]: support@capital.com
      - generic [ref=e395]:
        - generic [ref=e396]:
          - strong [ref=e398]: Арилжаа
          - generic [ref=e399]:
            - generic [ref=e400]:
              - generic [ref=e401]: Арилжаа
              - generic [ref=e402]:
                - link "CFD арилжаа хийх" [ref=e404] [cursor=pointer]:
                  - /url: /mn-int/ways-to-trade/cfd-trading
                - link "Демо данстай болох" [ref=e406] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/demo-account
            - generic [ref=e407]:
              - generic [ref=e408]: Платформууд
              - generic [ref=e409]:
                - link "Вэб платформ" [ref=e411] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/web-platform
                - link "Гар утасны апп" [ref=e413] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/mobile-apps
            - generic [ref=e414]:
              - generic [ref=e415]: Интеграц
              - generic [ref=e416]:
                - link "TradingView" [ref=e418] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/trading-view
                - link "MT4" [ref=e420] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/mt4
                - link "MT5" [ref=e422] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/mt5
                - link "AI интеграц" [ref=e424] [cursor=pointer]:
                  - /url: /mn-int/trading-platforms/ai-integration
        - generic [ref=e425]:
          - strong [ref=e427]: Зах зээлүүд
          - generic [ref=e429]:
            - generic [ref=e430]: Манай зах зээлүүд
            - generic [ref=e431]:
              - link "Зах зээлүүд" [ref=e433] [cursor=pointer]:
                - /url: /mn-int/markets
              - link "Хувьцаа" [ref=e435] [cursor=pointer]:
                - /url: /mn-int/markets/shares
              - link "Форекс" [ref=e437] [cursor=pointer]:
                - /url: /mn-int/markets/forex
              - link "Индекс" [ref=e439] [cursor=pointer]:
                - /url: /mn-int/markets/indices
              - link "Түүхий эд" [ref=e441] [cursor=pointer]:
                - /url: /mn-int/markets/commodities
              - link "Криптовалютууд" [ref=e443] [cursor=pointer]:
                - /url: /mn-int/markets/cryptocurrencies
              - link "Бондууд" [ref=e445] [cursor=pointer]:
                - /url: /mn-int/markets/bonds
              - link "Хүүгийн хувь хэмжээ" [ref=e447] [cursor=pointer]:
                - /url: /mn-int/markets/interest-rates
        - generic [ref=e448]:
          - strong [ref=e450]: Тухай
          - generic [ref=e451]:
            - generic [ref=e452]:
              - generic [ref=e453]: Бид хэн бэ
              - generic [ref=e454]:
                - link "Тухай" [ref=e456] [cursor=pointer]:
                  - /url: /mn-int/about-us
                - link "Манай оффисууд" [ref=e458] [cursor=pointer]:
                  - /url: /mn-int/about-us/our-offices
                - link "Capital.com аюулгүй юу?" [ref=e460] [cursor=pointer]:
                  - /url: /mn-int/security-measures
                - link "Манай бизнесийн загвар" [ref=e462] [cursor=pointer]:
                  - /url: /mn-int/about-us/how-capital-makes-money
            - generic [ref=e463]:
              - generic [ref=e464]: Бидэнтэй ажиллах
              - link "Найзаа урих" [ref=e467] [cursor=pointer]:
                - /url: /mn-int/refer-a-friend
            - generic [ref=e468]:
              - generic [ref=e469]: Тусламж
              - generic [ref=e470]:
                - link "Тусламжийн төв" [ref=e472] [cursor=pointer]:
                  - /url: /mn-int/help
                - link "Үйлчлүүлэгчийн эмзэг байдал" [ref=e474] [cursor=pointer]:
                  - /url: /mn-int/help/client-vulnerability
                - link "Бидэнтэй холбоо барих" [ref=e476] [cursor=pointer]:
                  - /url: /mn-int/contact-us
            - generic [ref=e477]:
              - generic [ref=e478]: Хууль эрх зүй
              - generic [ref=e479]:
                - link "Нөхцөл ба бодлого" [ref=e481] [cursor=pointer]:
                  - /url: /mn-int/terms-and-policies
                - link "Санал гомдол" [ref=e483] [cursor=pointer]:
                  - /url: /mn-int/help/complaints
        - link "Үнэ" [ref=e486] [cursor=pointer]:
          - /url: /mn-int/ways-to-trade/fees-and-charges
          - strong [ref=e487]: Үнэ
    - generic [ref=e489]:
      - paragraph [ref=e490]:
        - text: CFD нь нарийн төвөгтэй хэрэгсэл бөгөөд хөшүүргийн улмаас мөнгөө хурдан алдах өндөр эрсдэлтэй байдаг. Жижиг хөрөнгө оруулагчдын
        - generic [ref=e491]:
          - strong [ref=e492]: 80.96%
          - text: нь CFD арилжаа хийх үедээ мөнгөө алддаг. Та CFD хэрхэн ажилладгийг ойлгож байгаа эсэх мөн мөнгөө алдах өндөр эрсдэл хүлээж чадах эсэхээ бодолцож үзэх хэрэгтэй.
      - paragraph
      - paragraph [ref=e493]: "Capital Com Online Investments Ltd нь 209236B тоот компанийн дугаартай хязгаарлагдмал хариуцлагатай компани юм. Capital Com Online Investments Ltd нь Багамын хамтын нөхөрлөлд бүртгэлтэй бөгөөд Багамын Үнэт цаасны хорооноос SIA-F245 тоот лицензийн дугаартай зөвшөөрлөөр баталгаажсан компани юм. Компанийн бүртгэлтэй оффис #3 Bayside Executive Park, Blake Road and West Bay Street, ш/х CB 13012, Nassau Багамын арал дээр байрладаг."
    - generic [ref=e494]:
      - paragraph [ref=e495]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e496]:
        - link:
          - /url: /mn-int
        - link "Күүки тохиргоо" [ref=e497] [cursor=pointer]:
          - /url: ""
        - link "Үйлчлүүлэгчдийн мөнгө" [ref=e498] [cursor=pointer]:
          - /url: /mn-int
        - link "Нөхцөл ба бодлого" [ref=e499] [cursor=pointer]:
          - /url: /mn-int/terms-and-policies
        - link "Санал гомдлын журам (SCB)" [ref=e500] [cursor=pointer]:
          - /url: /mn-int/help/complaints
  - button [ref=e501] [cursor=pointer]
  - alert [ref=e503]: Арилжаа Euribor Future - FEIU2027 CFD
```

# Test source

```ts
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
  101 |     await expect(locator).toBeVisible();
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
> 128 |     await locator.click({ timeout: 2000 });
      |                   ^ TimeoutError: locator.click: Timeout 2000ms exceeded.
  129 |     const newPage = newPagePromise ? await newPagePromise : null;
  130 | 
  131 |     return { skipped: false, locator, newPage };
  132 |   }
  133 | }
  134 | 
```