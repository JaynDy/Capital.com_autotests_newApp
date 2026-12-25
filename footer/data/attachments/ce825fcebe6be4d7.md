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
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: CFD là các công cụ phức tạp và đi kèm với rủi ro cao khiến bạn có thể nhanh chóng thua lỗ do sử dụng đòn bẩy.
      - generic [ref=e8]:
        - strong [ref=e9]: 80.96%
        - text: tài khoản nhà đầu tư nhỏ lẻ bị thua lỗ khi giao dịch CFD. Bạn nên cân nhắc liệu mình có hiểu cách thức hoạt động của CFD hay không và liệu bạn có đủ khả năng chấp nhận rủi ro cao mất tiền hay không.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /vi-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Giao dịch" [ref=e20]:
            - button "Giao dịch" [ref=e21]:
              - generic [ref=e22]: Giao dịch
          - button "Thị trường" [ref=e23]:
            - button "Thị trường" [ref=e24]:
              - generic [ref=e25]: Thị trường
          - button "Giới thiệu" [ref=e26]:
            - button "Giới thiệu" [ref=e27]:
              - generic [ref=e28]: Giới thiệu
          - link "Giá cả" [ref=e31] [cursor=pointer]:
            - /url: /vi-int/ways-to-trade/fees-and-charges
        - button "vi" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: vi
      - generic [ref=e36]:
        - button "Đăng nhập" [ref=e37] [cursor=pointer]: Đăng nhập
        - button "Mở một tài khoản" [ref=e38] [cursor=pointer]: Mở một tài khoản
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "Trong một thị trường được xây dựng cho tiếng ồn, chúng tôi xây dựng để có những quyết định tốt hơn" [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: Toàn cầu
              - text: Nền tảng giao dịch CFD
              - text: Hơn 6.500 công cụ
            - button "Mở tài khoản" [ref=e54] [cursor=pointer]: Mở tài khoản
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /vi-int/trading-platforms/mobile-apps
            - link "IOS" [ref=e59] [cursor=pointer]:
              - /url: /vi-int/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /vi-int/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /vi-int/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /vi-int/trading-platforms/trading-view
            - link "Web Terminal" [ref=e63] [cursor=pointer]:
              - /url: /vi-int/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "Hỗ trợ tại địa phương. Kết nối toàn cầu." [level=2] [ref=e67]:
            - generic [ref=e68]: Hỗ trợ tại địa phương.
            - text: Kết nối toàn cầu.
          - paragraph [ref=e70]: Được ủy quyền và quản lý bởi Ủy ban Chứng khoán Bahamas (SCB)
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "Hơn 6.500 công cụ. Môi trường quyết định tập trung" [level=2] [ref=e77]:
              - text: Hơn 6.500 công cụ.
              - text: Môi trường quyết định tập trung
            - link "Khám phá thị trường CFD" [ref=e78] [cursor=pointer]:
              - /url: /vi-int/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "Hàng hóa" [ref=e84] [cursor=pointer]:
                - heading "Hàng hóa" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "Tiền mã hóa" [ref=e89] [cursor=pointer]:
                - heading "Tiền mã hóa" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "Ngoại hối" [ref=e94] [cursor=pointer]:
                - heading "Ngoại hối" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "Cổ phiếu" [ref=e99] [cursor=pointer]:
                - heading "Cổ phiếu" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "Trái phiếu" [ref=e104] [cursor=pointer]:
                - heading "Trái phiếu" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "Chỉ số" [ref=e114] [cursor=pointer]:
                - heading "Chỉ số" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "Lãi suất" [ref=e119] [cursor=pointer]:
                - heading "Lãi suất" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "Hàng hóa" [ref=e124] [cursor=pointer]:
                - heading "Hàng hóa" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "Tiền mã hóa" [ref=e129] [cursor=pointer]:
                - heading "Tiền mã hóa" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "Ngoại hối" [ref=e134] [cursor=pointer]:
                - heading "Ngoại hối" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "Cổ phiếu" [ref=e139] [cursor=pointer]:
                - heading "Cổ phiếu" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "Trái phiếu" [ref=e144] [cursor=pointer]:
                - heading "Trái phiếu" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "Chỉ số" [ref=e154] [cursor=pointer]:
                - heading "Chỉ số" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "Lãi suất" [ref=e159] [cursor=pointer]:
                - heading "Lãi suất" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "Hàng hóa" [ref=e164] [cursor=pointer]:
                - heading "Hàng hóa" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "Tiền mã hóa" [ref=e169] [cursor=pointer]:
                - heading "Tiền mã hóa" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "Ngoại hối" [ref=e174] [cursor=pointer]:
                - heading "Ngoại hối" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "Cổ phiếu" [ref=e179] [cursor=pointer]:
                - heading "Cổ phiếu" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "Trái phiếu" [ref=e184] [cursor=pointer]:
                - heading "Trái phiếu" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "Chỉ số" [ref=e194] [cursor=pointer]:
                - heading "Chỉ số" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "Lãi suất" [ref=e199] [cursor=pointer]:
                - heading "Lãi suất" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "Mọi màn hình. Một hệ thống." [level=2] [ref=e206]:
          - text: Mọi màn hình.
          - generic [ref=e207]: Một hệ thống.
        - paragraph [ref=e209]: Nhiều nền tảng, mọi thị trường, trên mọi thiết bị. Hạ tầng giao dịch của bạn.
        - generic [ref=e211]:
          - button "Tải ứng dụng" [ref=e212] [cursor=pointer]: Tải ứng dụng
          - link "Giao dịch trên máy tính để bàn" [ref=e213] [cursor=pointer]:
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
        - heading "Cấu trúc chi phí rõ ràng trước khi bạn bắt đầu giao dịch" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "Chúng tôi thu lợi nhuận thông qua chênh lệch trên các giao dịch đã thực hiện" [level=3] [ref=e223]
              - paragraph [ref=e225]: Minh bạch trước khi mở vị thế.
            - listitem [ref=e226]:
              - heading "Không phí nạp hoặc rút tiền" [level=3] [ref=e227]
              - paragraph [ref=e229]: Thanh toán tin cậy. Chuyển khoản ngân hàng, thẻ, ví điện tử.
          - generic [ref=e231]:
            - paragraph [ref=e232]: Cơ cấu phí đầy đủ của chúng tôi có trên trang
            - paragraph [ref=e233]:
              - link "Phí và lệ phí của chúng tôi." [ref=e234] [cursor=pointer]:
                - /url: /vi-int/ways-to-trade/fees-and-charges
    - generic [ref=e235]:
      - generic [ref=e237]:
        - img "risk graph 1" [ref=e239]
        - img "risk graph 2" [ref=e241]
      - generic [ref=e242]:
        - generic [ref=e244]:
          - heading "Hầu hết các nhà giao dịch đều thua lỗ" [level=2] [ref=e246]
          - heading "Thị trường là một phần" [level=2] [ref=e248]
          - heading "nhưng quyết định mới là yếu tố tạo nên khác biệt" [level=2] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e253]:
            - heading "Thiết lập khi bình tĩnh." [level=2] [ref=e254]
            - heading "Hoạt động khi áp lực." [level=2] [ref=e255]
          - generic [ref=e256]:
            - generic [ref=e257]:
              - heading "Cài đặt cắt lỗ trước khi giao dịch" [level=3] [ref=e258]
              - img "trading" [ref=e260]
            - generic [ref=e261]:
              - heading "Chọn đòn bẩy" [level=3] [ref=e262]
              - img "cfd" [ref=e264]
              - img "leverage" [ref=e266]
            - generic [ref=e267]:
              - heading "Xác nhận lệnh" [level=3] [ref=e268]
              - img "bottomSheet" [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - heading "Kỷ luật là giá trị hữu hình. Sự tin tưởng cũng vậy." [level=2] [ref=e274]:
          - text: Kỷ luật là giá trị hữu hình.
          - text: Sự tin tưởng cũng vậy.
        - generic [ref=e275]:
          - img "Award" [ref=e278]
          - generic [ref=e279]:
            - img "Secondary phone" [ref=e282]
            - img "Main phone" [ref=e285]
      - list [ref=e291]:
        - listitem [ref=e292]:
          - link "4.7 App Store 1.000+ đánh giá" [ref=e293] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e294]:
              - generic [ref=e295]:
                - generic [ref=e296]: "4.7"
                - generic [ref=e297]: App Store
              - generic [ref=e298]: 1.000+ đánh giá
        - listitem [ref=e299]:
          - link "4.6 Google Play 79.000+ đánh giá" [ref=e300] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e301]:
              - generic [ref=e302]:
                - generic [ref=e303]: "4.6"
                - generic [ref=e304]: Google Play
              - generic [ref=e305]: 79.000+ đánh giá
        - listitem [ref=e306]:
          - link "4.5 TradingView 29.000+ đánh giá" [ref=e307] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e310]: "4.5"
                - generic [ref=e311]: TradingView
              - generic [ref=e312]: 29.000+ đánh giá
        - listitem [ref=e313]:
          - link "4.6 Trustpilot 15.000+ đánh giá" [ref=e314] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e315]:
              - generic [ref=e316]:
                - generic [ref=e317]: "4.6"
                - generic [ref=e318]: Trustpilot
              - generic [ref=e319]: 15.000+ đánh giá
        - listitem [ref=e320]:
          - link "4.7 App Store 1.000+ đánh giá" [ref=e321] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: "4.7"
                - generic [ref=e325]: App Store
              - generic [ref=e326]: 1.000+ đánh giá
        - listitem [ref=e327]:
          - link "4.6 Google Play 79.000+ đánh giá" [ref=e328] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]: "4.6"
                - generic [ref=e332]: Google Play
              - generic [ref=e333]: 79.000+ đánh giá
        - listitem [ref=e334]:
          - link "4.5 TradingView 29.000+ đánh giá" [ref=e335] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e336]:
              - generic [ref=e337]:
                - generic [ref=e338]: "4.5"
                - generic [ref=e339]: TradingView
              - generic [ref=e340]: 29.000+ đánh giá
        - listitem [ref=e341]:
          - link "4.6 Trustpilot 15.000+ đánh giá" [ref=e342] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: "4.6"
                - generic [ref=e346]: Trustpilot
              - generic [ref=e347]: 15.000+ đánh giá
        - listitem [ref=e348]:
          - link "4.7 App Store 1.000+ đánh giá" [ref=e349] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]: "4.7"
                - generic [ref=e353]: App Store
              - generic [ref=e354]: 1.000+ đánh giá
        - listitem [ref=e355]:
          - link "4.6 Google Play 79.000+ đánh giá" [ref=e356] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "4.6"
                - generic [ref=e360]: Google Play
              - generic [ref=e361]: 79.000+ đánh giá
        - listitem [ref=e362]:
          - link "4.5 TradingView 29.000+ đánh giá" [ref=e363] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e364]:
              - generic [ref=e365]:
                - generic [ref=e366]: "4.5"
                - generic [ref=e367]: TradingView
              - generic [ref=e368]: 29.000+ đánh giá
        - listitem [ref=e369]:
          - link "4.6 Trustpilot 15.000+ đánh giá" [ref=e370] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e371]:
              - generic [ref=e372]:
                - generic [ref=e373]: "4.6"
                - generic [ref=e374]: Trustpilot
              - generic [ref=e375]: 15.000+ đánh giá
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - link "Capital.com" [ref=e379] [cursor=pointer]:
        - /url: /vi-int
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
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=24a3a5e3-d865-43ba-987e-7a85d98b70ff&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e395]:
      - generic [ref=e396]:
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]: "Quốc gia:"
            - button "Vietnam" [ref=e400] [cursor=pointer]:
              - generic [ref=e402]: Vietnam
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "Ngôn ngữ:"
            - button "Vietnamese" [ref=e406] [cursor=pointer]:
              - generic [ref=e407]: Vietnamese
        - generic [ref=e408]:
          - generic [ref=e409]: "Bạn cũng có thể liên hệ với chúng tôi:"
          - link "+442080899989" [ref=e412] [cursor=pointer]:
            - /url: tel:+442080899989
            - strong [ref=e413]: "+442080899989"
            - strong
          - generic [ref=e414]: •
          - link "support@capital.com" [ref=e416] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e417]: support@capital.com
      - generic [ref=e418]:
        - generic [ref=e419]:
          - strong [ref=e421]: Giao dịch
          - generic [ref=e422]:
            - generic [ref=e423]:
              - generic [ref=e424]: Giao dịch
              - generic [ref=e425]:
                - link "Giao dịch CFD" [ref=e427] [cursor=pointer]:
                  - /url: /vi-int/ways-to-trade/cfd-trading
                - link "Nhận Tài khoản demo" [ref=e429] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/demo-account
                - link "Giao dịch CFD chỉ số 24/5" [ref=e431] [cursor=pointer]:
                  - /url: /vi-int/ways-to-trade/24h-trading
            - generic [ref=e432]:
              - generic [ref=e433]: Nền tảng
              - generic [ref=e434]:
                - link "Nền tảng web" [ref=e436] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/web-platform
                - link "Ứng dụng di động" [ref=e438] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/mobile-apps
            - generic [ref=e439]:
              - generic [ref=e440]: Tích hợp
              - generic [ref=e441]:
                - link "TradingView" [ref=e443] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/trading-view
                - link "MT4" [ref=e445] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/mt4
                - link "MT5" [ref=e447] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/mt5
                - link "Tích hợp AI" [ref=e449] [cursor=pointer]:
                  - /url: /vi-int/trading-platforms/ai-integration
        - generic [ref=e450]:
          - strong [ref=e452]: Thị trường
          - generic [ref=e454]:
            - generic [ref=e455]: Thị trường của chúng tôi
            - generic [ref=e456]:
              - link "Thị trường" [ref=e458] [cursor=pointer]:
                - /url: /vi-int/markets
              - link "Cổ phiếu" [ref=e460] [cursor=pointer]:
                - /url: /vi-int/markets/shares
              - link "Ngoại hối" [ref=e462] [cursor=pointer]:
                - /url: /vi-int/markets/forex
              - link "Chỉ số" [ref=e464] [cursor=pointer]:
                - /url: /vi-int/markets/indices
              - link "Hàng hóa" [ref=e466] [cursor=pointer]:
                - /url: /vi-int/markets/commodities
              - link "Tiền điện tử" [ref=e468] [cursor=pointer]:
                - /url: /vi-int/markets/cryptocurrencies
              - link "Trái phiếu" [ref=e470] [cursor=pointer]:
                - /url: /vi-int/markets/bonds
              - link "Lãi suất" [ref=e472] [cursor=pointer]:
                - /url: /vi-int/markets/interest-rates
        - generic [ref=e473]:
          - strong [ref=e475]: Giới thiệu
          - generic [ref=e476]:
            - generic [ref=e477]:
              - generic [ref=e478]: Chúng tôi là ai
              - generic [ref=e479]:
                - link "Về" [ref=e481] [cursor=pointer]:
                  - /url: /vi-int/about-us
                - link "Văn phòng của chúng tôi" [ref=e483] [cursor=pointer]:
                  - /url: /vi-int/about-us/our-offices
                - link "Capital.com có an toàn không?" [ref=e485] [cursor=pointer]:
                  - /url: /vi-int/security-measures
                - link "Mô hình kinh doanh của chúng tôi" [ref=e487] [cursor=pointer]:
                  - /url: /vi-int/about-us/how-capital-makes-money
            - generic [ref=e488]:
              - generic [ref=e489]: Làm việc với chúng tôi
              - link "Giới thiệu bạn bè" [ref=e492] [cursor=pointer]:
                - /url: /vi-int/refer-a-friend
            - generic [ref=e493]:
              - generic [ref=e494]: Trợ giúp
              - generic [ref=e495]:
                - link "Trung tâm trợ giúp" [ref=e497] [cursor=pointer]:
                  - /url: /vi-int/help
                - link "Tính dễ tổn thương của khách hàng" [ref=e499] [cursor=pointer]:
                  - /url: /vi-int/help/client-vulnerability
                - link "Liên hệ với chúng tôi" [ref=e501] [cursor=pointer]:
                  - /url: /vi-int/contact-us
            - generic [ref=e502]:
              - generic [ref=e503]: Pháp lý
              - generic [ref=e504]:
                - link "Điều khoản và chính sách" [ref=e506] [cursor=pointer]:
                  - /url: /vi-int/terms-and-policies
                - link "Khiếu nại" [ref=e508] [cursor=pointer]:
                  - /url: /vi-int/help/complaints
        - link "Giá cả" [ref=e511] [cursor=pointer]:
          - /url: /vi-int/ways-to-trade/fees-and-charges
          - strong [ref=e512]: Giá cả
    - generic [ref=e514]:
      - paragraph [ref=e515]:
        - text: CFD là các công cụ phức tạp và đi kèm với rủi ro cao khiến bạn có thể nhanh chóng thua lỗ do sử dụng đòn bẩy.
        - generic [ref=e516]:
          - strong [ref=e517]: 80.96%
          - text: tài khoản nhà đầu tư nhỏ lẻ bị thua lỗ khi giao dịch CFD. Bạn nên cân nhắc liệu mình có hiểu cách thức hoạt động của CFD hay không và liệu bạn có đủ khả năng chấp nhận rủi ro cao mất tiền hay không.
      - paragraph
      - paragraph [ref=e518]: Công ty TNHH Đầu tư Trực tuyến Capital Com là công ty trách nhiệm hữu hạn với mã số đăng ký doanh nghiệp là 209236B. Công ty TNHH Đầu tư Trực tuyến Capital Com là công ty được đăng ký tại Khối Thịnh vượng chung Bahamas và được Ủy ban Chứng khoán Bahamas cấp phép với số giấy phép là SIA-F245. Trụ sở đăng ký của Công ty đặt tại số 3 Bayside Executive Park, đường Blake và đường West Bay, Hộp thư P.O. Box CB 13012, Nassau, Bahamas.
    - generic [ref=e519]:
      - paragraph [ref=e520]: © 2026 Công ty TNHH Đầu tư trực tuyến Capital Com
      - generic [ref=e521]:
        - link:
          - /url: /vi-int
        - link "Cài đặt cookie" [ref=e522] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /vi-int
        - link "Điều khoản và Chính sách" [ref=e523] [cursor=pointer]:
          - /url: /vi-int/terms-and-policies
        - link "Quy trình khiếu nại (SCB)" [ref=e524] [cursor=pointer]:
          - /url: /vi-int/help/complaints
  - button [ref=e525] [cursor=pointer]
  - alert [ref=e527]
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