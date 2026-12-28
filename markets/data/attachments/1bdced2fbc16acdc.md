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
  - text: CFD là các công cụ phức tạp và đi kèm với rủi ro cao khiến bạn có thể nhanh chóng thua lỗ do sử dụng đòn bẩy.
  - strong: 80.96%
  - text: tài khoản nhà đầu tư nhỏ lẻ bị thua lỗ khi giao dịch CFD. Bạn nên cân nhắc liệu mình có hiểu cách thức hoạt động của CFD hay không và liệu bạn có đủ khả năng chấp nhận rủi ro cao mất tiền hay không.
  - link "Capital.com":
    - /url: /vi-int
    - img
  - navigation:
    - button "Giao dịch":
      - button "Giao dịch"
    - button "Thị trường":
      - button "Thị trường"
    - button "Giới thiệu":
      - button "Giới thiệu"
    - link "Giá cả":
      - /url: /vi-int/ways-to-trade/fees-and-charges
  - button "vi"
  - button "Đăng nhập"
  - button "Mở một tài khoản"
- paragraph:
  - link "Trang chủ":
    - /url: /vi-int
  - text: •
  - link "Thị trường":
    - /url: /vi-int/markets
  - text: •
  - link "Cổ phiếu":
    - /url: /vi-int/markets/shares
  - text: •NVIDIA Corp
- heading "Giao dịch NVIDIA Corp - NVDA CFD" [level=1]
- button "Thêm vào mục yêu thích"
- strong: "137.86"
- text: "-2.72%"
- link:
  - /url: ""
- button "Xem biểu đồ chi tiết"
- link "Bán 137.86":
  - /url: /instrument?id=16150730595456196
- link "Mua 138.20":
  - /url: /instrument?id=16150730595456196
- text: "0.34 Thấp: 136.67 Cao: 143.03"
- table
- text: "Người bán: 5.63% Người mua: 94.37%"
- button "Giờ Giao dịch Thị trường (UTC)":
  - paragraph: Giờ Giao dịch Thị trường (UTC)
  - strong: Mở ngay
- strong: Hiệu suất trong quá khứ không phải là chỉ báo đáng tin cậy cho kết quả trong tương lai. Giá cổ phiếu chỉ mang tính chất tham khảo và có thể khác với giá thị trường trực tiếp.
- button "Bản tóm tắt"
- button "Dữ liệu lịch sử"
- strong: Điều kiện giao dịch
- table:
  - rowgroup:
    - 'row "Loại Thị trường tài chính này chỉ dành cho giao dịch CFD. Tìm hiểu thêm về: CFD CFD"':
      - 'cell "Loại Thị trường tài chính này chỉ dành cho giao dịch CFD. Tìm hiểu thêm về: CFD CFD"':
        - text: "Loại Thị trường tài chính này chỉ dành cho giao dịch CFD. Tìm hiểu thêm về:"
        - link "CFD":
          - /url: /vi-int/ways-to-trade/cfd-trading
        - text: CFD
    - row "Chênh lệch 0.32":
      - cell "Chênh lệch"
      - cell "0.32"
    - row "Điều chỉnh phí tài trợ qua đêm cho vị thế mua Điều chỉnh phí tài trợ qua đêm cho vị thế mua Biên lợi nhuận. Đầu tư của bạn $1,000.00 Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế. -0.02307 % (-$4.61) Quy mô giao dịch với đòn bẩy ~$20,000.00 Tiền từ đòn bẩy ~ $$19,000.00 Đi đến nền tảng -0.02307%":
      - cell "Điều chỉnh phí tài trợ qua đêm cho vị thế mua Điều chỉnh phí tài trợ qua đêm cho vị thế mua Biên lợi nhuận. Đầu tư của bạn $1,000.00 Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế. -0.02307 % (-$4.61) Quy mô giao dịch với đòn bẩy ~$20,000.00 Tiền từ đòn bẩy ~ $$19,000.00 Đi đến nền tảng":
        - text: Điều chỉnh phí tài trợ qua đêm cho vị thế mua
        - strong: Điều chỉnh phí tài trợ qua đêm cho vị thế mua
        - table
        - separator
        - table:
          - rowgroup:
            - row "Biên lợi nhuận. Đầu tư của bạn $1,000.00":
              - cell "Biên lợi nhuận. Đầu tư của bạn"
              - cell "$1,000.00"
            - row "Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế. -0.02307 % (-$4.61)":
              - cell "Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế."
              - cell "-0.02307 % (-$4.61)"
        - paragraph:
          - strong: Quy mô giao dịch với đòn bẩy ~$20,000.00
        - paragraph:
          - strong: Tiền từ đòn bẩy ~ $$19,000.00
        - separator
        - link "Đi đến nền tảng":
          - /url: ""
      - cell "-0.02307%"
    - row "Điều chỉnh phí tài trợ qua đêm cho vị thế bán Điều chỉnh phí tài trợ qua đêm cho vị thế bán Biên lợi nhuận. Đầu tư của bạn $1,000.00 Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế. 0.00085 % ($0.17) Quy mô giao dịch với đòn bẩy ~$20,000.00 Tiền từ đòn bẩy ~ $$19,000.00 Đi đến nền tảng 0.00085%":
      - cell "Điều chỉnh phí tài trợ qua đêm cho vị thế bán Điều chỉnh phí tài trợ qua đêm cho vị thế bán Biên lợi nhuận. Đầu tư của bạn $1,000.00 Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế. 0.00085 % ($0.17) Quy mô giao dịch với đòn bẩy ~$20,000.00 Tiền từ đòn bẩy ~ $$19,000.00 Đi đến nền tảng":
        - text: Điều chỉnh phí tài trợ qua đêm cho vị thế bán
        - strong: Điều chỉnh phí tài trợ qua đêm cho vị thế bán
        - table
        - separator
        - table:
          - rowgroup:
            - row "Biên lợi nhuận. Đầu tư của bạn $1,000.00":
              - cell "Biên lợi nhuận. Đầu tư của bạn"
              - cell "$1,000.00"
            - row "Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế. 0.00085 % ($0.17)":
              - cell "Điều chỉnh phí tài trợ qua đêm Phí được tính trên toàn bộ giá trị vị thế."
              - cell "0.00085 % ($0.17)"
        - paragraph:
          - strong: Quy mô giao dịch với đòn bẩy ~$20,000.00
        - paragraph:
          - strong: Tiền từ đòn bẩy ~ $$19,000.00
        - separator
        - link "Đi đến nền tảng":
          - /url: ""
      - cell "0.00085%"
    - row "Thời gian điều chỉnh phí tài trợ qua đêm 22:00 (UTC)":
      - cell "Thời gian điều chỉnh phí tài trợ qua đêm"
      - cell "22:00 (UTC)"
    - row "Tiền tệ USD":
      - cell "Tiền tệ"
      - cell "USD"
    - row "Số lượng giao dịch tối thiểu 0.1":
      - cell "Số lượng giao dịch tối thiểu"
      - cell "0.1"
    - row "Biên lợi nhuận 5.00%":
      - cell "Biên lợi nhuận"
      - cell "5.00%"
    - row "Sàn giao dịch chứng khoán United States of America":
      - cell "Sàn giao dịch chứng khoán"
      - cell "United States of America"
    - row "Phí hoa hồng giao dịch1 0%":
      - cell "Phí hoa hồng giao dịch1":
        - text: Phí hoa hồng giao dịch
        - superscript: "1"
      - cell "0%"
    - row "Bảo đảm dừng phí bảo hiểm Phí dừng lỗ đảm bảo (GSL) chỉ được tính khi mức dừng lỗ đảm bảo được kích hoạt. Vui lòng tham khảo phần Phí và Lệ phí trên trang web của chúng tôi để biết thêm chi tiết. 0.5%":
      - cell "Bảo đảm dừng phí bảo hiểm Phí dừng lỗ đảm bảo (GSL) chỉ được tính khi mức dừng lỗ đảm bảo được kích hoạt. Vui lòng tham khảo phần Phí và Lệ phí trên trang web của chúng tôi để biết thêm chi tiết.":
        - text: Bảo đảm dừng phí bảo hiểm Phí dừng lỗ đảm bảo (GSL) chỉ được tính khi mức dừng lỗ đảm bảo được kích hoạt. Vui lòng tham khảo phần
        - link "Phí và Lệ phí":
          - /url: /vi-int/ways-to-trade/fees-and-charges
        - text: trên trang web của chúng tôi để biết thêm chi tiết.
      - cell "0.5%"
- paragraph:
  - superscript: "1"
  - text: Khoản phí mà chúng tôi tính cho việc thực hiện giao dịch của bạn là chênh lệch giá – tức là sự khác biệt giữa giá mua và giá bán. Vui lòng tham khảo mục
  - link "Phí và Lệ phí":
    - /url: https://capital.com/vi-int/ways-to-trade/fees-and-charges
  - text: trên trang web của chúng tôi để biết thêm thông tin
- strong: Số liệu thống kê chính
- table:
  - rowgroup:
    - row "Trước đó Đóng 141.71":
      - cell "Trước đó Đóng"
      - cell "141.71"
    - row "Mở 141.89":
      - cell "Mở"
      - cell "141.89"
    - row "Thay đổi 1 năm -25.4%":
      - cell "Thay đổi 1 năm"
      - cell "-25.4%"
    - row "Phạm vi trong ngày 137.05 - 141.89":
      - cell "Phạm vi trong ngày"
      - cell "137.05 - 141.89"
- main:
  - heading "Giao dịch NVIDIA Corp - NVDA" [level=2]
  - text: Founded in 1993, the Nvidia Corporation (Nvidia) is a global leader in visual and GPU (Graphics Processing Unit) accelerated computing. Today, the company targets four major segments; gaming, data centre, professional visualisation and automotive, where visual computing is highly valued. Popular among the world's most demanding users, the company's work opens up innovative technologies and facilitates creativity. They also made breakthroughs in the spheres of virtual reality, artificial intelligence and autonomous cars.
  - heading "Bài viết chia sẻ mới nhất" [level=2]
  - link:
    - /url: /vi-int/analysis/nvidia-nvda-stock-forecast
  - 'link "Dự báo cổ phiếu NVIDIA: Lợi nhuận quý 3, chuyển giao CEO"':
    - /url: /vi-int/analysis/nvidia-nvda-stock-forecast
  - text: Gã khổng lồ bán dẫn Mỹ NVIDIA (NVDA) công bố doanh thu quý 3 năm tài chính 2027 đạt 115,8 tỷ USD vào ngày 17 tháng 11 năm 2026, tăng 103% so với cùng kỳ năm trước. Khám phá các mục tiêu giá từ bên thứ ba và phân tích kỹ thuật. Hiệu suất trong quá khứ không phải là chỉ báo đáng tin cậy cho kết quả tương lai. 14:02, 20 tháng 11 2026
  - 'link "Dự báo giá vàng năm 2026: Các mức giá mục tiêu từ bên thứ ba"':
    - /url: /vi-int/analysis/gold-price-forecast
    - 'img "Dự báo giá vàng năm 2026: Các mức giá mục tiêu từ bên thứ ba"'
  - 'link "Dự báo giá vàng năm 2026: Các mức giá mục tiêu từ bên thứ ba"':
    - /url: /vi-int/analysis/gold-price-forecast
  - text: Vàng giao ngay (XAU) được giao dịch ở mức $4,582.82 vào lúc 9:44 UTC ngày 27 tháng 8 năm 2026, sau khi lạm phát PCE lõi tháng 7 tăng 3.3% so với cùng kỳ năm trước. Tìm hiểu dự báo giá vàng hôm nay, dự báo giá vàng mới nhất từ bên thứ ba và phân tích kỹ thuật. 15:39, 2 tháng 10 2026
- complementary:
  - strong: Thị trường liên quan
  - button "Được giao dịch nhiều nhất" [disabled]
  - button "Cổ phiếu tăng nhiều nhất" [disabled]
  - button "Cổ phiếu giảm nhiều nhất" [disabled]
  - button "Biến động mạnh nhất." [disabled]
  - text: Giá cổ phiếu chỉ mang tính chất tham khảo và có thể khác với giá thị trường trực tiếp.
- heading "Phản hồi và xếp hạng của người dùng" [level=2]
- text: Đọc phản hồi từ khách hàng, bất kể họ có mức độ kinh nghiệm như thế nào.
- region:
  - group "1 of 8":
    - link "2023-02-01 L************* Rõ ràng, minh bạch, nhanh chóng, dễ dùng, chi phí rẻ.":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2023-02-01
      - strong: L*************
      - paragraph: Rõ ràng, minh bạch, nhanh chóng, dễ dùng, chi phí rẻ.
  - group "2 of 8":
    - link "2022-03-01 M***** Rat thich hop cho vietnam":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2022-03-01
      - strong: M*****
      - paragraph: Rat thich hop cho vietnam
  - group "3 of 8":
    - link "2023-09-01 T***** Dịch vụ rất tuyệt vời . Nhanh chóng . Uy tin":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2023-09-01
      - strong: T*****
      - paragraph: Dịch vụ rất tuyệt vời . Nhanh chóng . Uy tin
  - group "4 of 8":
    - link "2022-06-05 Q**** H** H* Rất tốt. Rất nhanh và biểu đồ rất đẹp.":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2022-06-05
      - strong: Q**** H** H*
      - paragraph: Rất tốt. Rất nhanh và biểu đồ rất đẹp.
  - button "Go to last slide"
  - button "Next slide"
- paragraph: Hiển thị đánh giá 4 và 5 sao của chúng tôi. Các chi tiết cụ thể của người dùng đã được ẩn danh một cách có chủ đích để bảo vệ quyền riêng tư của họ theo yêu cầu của GDPR
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "Xếp hạng và Đánh giá 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=5623b1b9-477d-4bba-9c32-309102347ea9&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Xếp hạng và Đánh giá
  - strong: "4.7"
- link "Xếp hạng và Đánh giá 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5623b1b9-477d-4bba-9c32-309102347ea9&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Xếp hạng và Đánh giá
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "Ba bước để bắt đầu" [level=2]
- button "1. Tạo tài khoản của bạn (tùy thuộc vào điều kiện đủ điều kiện)"
- text: 1. Tạo tài khoản của bạn (tùy thuộc vào điều kiện đủ điều kiện) 2. Nạp tiền theo điều khoản của bạn 3. Bắt đầu khi bạn sẵn sàng
- contentinfo:
  - link "Capital.com":
    - /url: /vi-int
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=5623b1b9-477d-4bba-9c32-309102347ea9&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=5623b1b9-477d-4bba-9c32-309102347ea9&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=5623b1b9-477d-4bba-9c32-309102347ea9&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "Quốc gia:"
  - button "Vietnam"
  - text: "• Ngôn ngữ:"
  - button "Vietnamese"
  - text: "Bạn cũng có thể liên hệ với chúng tôi:"
  - link "+442080899989":
    - /url: tel:+442080899989
    - strong: "+442080899989"
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: Giao dịch
  - text: Giao dịch
  - link "Giao dịch CFD":
    - /url: /vi-int/ways-to-trade/cfd-trading
  - link "Nhận Tài khoản demo":
    - /url: /vi-int/trading-platforms/demo-account
  - link "Giao dịch CFD chỉ số 24/5":
    - /url: /vi-int/ways-to-trade/24h-trading
  - text: Nền tảng
  - link "Nền tảng web":
    - /url: /vi-int/trading-platforms/web-platform
  - link "Ứng dụng di động":
    - /url: /vi-int/trading-platforms/mobile-apps
  - text: Tích hợp
  - link "TradingView":
    - /url: /vi-int/trading-platforms/trading-view
  - link "MT4":
    - /url: /vi-int/trading-platforms/mt4
  - link "MT5":
    - /url: /vi-int/trading-platforms/mt5
  - link "Tích hợp AI":
    - /url: /vi-int/trading-platforms/ai-integration
  - strong: Thị trường
  - text: Thị trường của chúng tôi
  - link "Thị trường":
    - /url: /vi-int/markets
  - link "Cổ phiếu":
    - /url: /vi-int/markets/shares
  - link "Ngoại hối":
    - /url: /vi-int/markets/forex
  - link "Chỉ số":
    - /url: /vi-int/markets/indices
  - link "Hàng hóa":
    - /url: /vi-int/markets/commodities
  - link "Tiền điện tử":
    - /url: /vi-int/markets/cryptocurrencies
  - link "Trái phiếu":
    - /url: /vi-int/markets/bonds
  - link "Lãi suất":
    - /url: /vi-int/markets/interest-rates
  - strong: Giới thiệu
  - text: Chúng tôi là ai
  - link "Về":
    - /url: /vi-int/about-us
  - link "Văn phòng của chúng tôi":
    - /url: /vi-int/about-us/our-offices
  - link "Capital.com có an toàn không?":
    - /url: /vi-int/security-measures
  - link "Mô hình kinh doanh của chúng tôi":
    - /url: /vi-int/about-us/how-capital-makes-money
  - text: Làm việc với chúng tôi
  - link "Giới thiệu bạn bè":
    - /url: /vi-int/refer-a-friend
  - text: Trợ giúp
  - link "Trung tâm trợ giúp":
    - /url: /vi-int/help
  - link "Tính dễ tổn thương của khách hàng":
    - /url: /vi-int/help/client-vulnerability
  - link "Liên hệ với chúng tôi":
    - /url: /vi-int/contact-us
  - text: Pháp lý
  - link "Điều khoản và chính sách":
    - /url: /vi-int/terms-and-policies
  - link "Khiếu nại":
    - /url: /vi-int/help/complaints
  - link "Giá cả":
    - /url: /vi-int/ways-to-trade/fees-and-charges
    - strong: Giá cả
  - paragraph:
    - text: CFD là các công cụ phức tạp và đi kèm với rủi ro cao khiến bạn có thể nhanh chóng thua lỗ do sử dụng đòn bẩy.
    - strong: 80.96%
    - text: tài khoản nhà đầu tư nhỏ lẻ bị thua lỗ khi giao dịch CFD. Bạn nên cân nhắc liệu mình có hiểu cách thức hoạt động của CFD hay không và liệu bạn có đủ khả năng chấp nhận rủi ro cao mất tiền hay không.
  - paragraph
  - paragraph: Công ty TNHH Đầu tư Trực tuyến Capital Com là công ty trách nhiệm hữu hạn với mã số đăng ký doanh nghiệp là 209236B. Công ty TNHH Đầu tư Trực tuyến Capital Com là công ty được đăng ký tại Khối Thịnh vượng chung Bahamas và được Ủy ban Chứng khoán Bahamas cấp phép với số giấy phép là SIA-F245. Trụ sở đăng ký của Công ty đặt tại số 3 Bayside Executive Park, đường Blake và đường West Bay, Hộp thư P.O. Box CB 13012, Nassau, Bahamas.
  - paragraph: © 2026 Công ty TNHH Đầu tư trực tuyến Capital Com
  - link:
    - /url: /vi-int
  - link "Cài đặt cookie":
    - /url: ""
  - link:
    - /url: /vi-int
  - link "Điều khoản và Chính sách":
    - /url: /vi-int/terms-and-policies
  - link "Quy trình khiếu nại (SCB)":
    - /url: /vi-int/help/complaints
- button
- alert: Giao dịch NVIDIA Corp - NVDA CFD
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