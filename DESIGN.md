---
name: "Phố Tàu Làm Giàu"
description: "Học tiếng Trung qua một con phố buôn bán bằng tranh."
colors:
  jade: "#006859"
  cinnabar: "#ac3020"
  honey: "#ffdf81"
  ink: "#4a2e22"
  paper: "#fff8ea"
  cream: "#fff3d2"
  board: "#164c43"
  chalk: "#fff5d6"
  white: "#ffffff"
  focus: "#0977bc"
typography:
  display:
    fontFamily: '"Baloo 2 Variable", "Nunito Variable", sans-serif'
    fontSize: "clamp(30px, min(8vw, 11.3dvh), 108px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: '"Baloo 2 Variable", "Nunito Variable", sans-serif'
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
  title:
    fontFamily: '"Kaiti SC", "STKaiti", "KaiTi", serif'
    fontSize: "26px"
    fontWeight: 800
  body:
    fontFamily: '"Nunito Variable", sans-serif'
    fontSize: "16px"
    lineHeight: 1.5
  label:
    fontFamily: '"Nunito Variable", sans-serif'
    fontSize: "16px"
    fontWeight: 900
  hanzi:
    fontSize: "clamp(45px, 9vw, 76px)"
    lineHeight: 1.3
rounded:
  input: "8px"
  tile: "12px"
  button: "15px"
  card: "18px"
  frame: "20px"
  start: "100px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.jade}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-start:
    rounded: "{rounded.start}"
    padding: "12px 1.4em"
  name-input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "10px"
  level-selected:
    backgroundColor: "{colors.jade}"
    textColor: "{colors.white}"
    rounded: "{rounded.tile}"
    padding: "8px 14px"
  dock:
    rounded: "{rounded.frame}"
    padding: "6px"
  study-card:
    backgroundColor: "{colors.board}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.card}"
    padding: "18px"
  paper-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: Phố Tàu Làm Giàu

## Overview

**Creative North Star: "Phố chợ dưới mái ngói xanh"**

Người chơi tìm đường bằng mặt tiền cửa tiệm. Mái ngói, biển hiệu và những sọt trái cây giúp họ nhận ra từng nơi trên phố và trên bản đồ.

Trong tiệm, nền giấy sáng dành chỗ cho món hàng và tên gọi. Khi ôn từ, bảng xanh đưa chữ Hán vào giữa tầm nhìn.

**Key Characteristics:**
- Biển hiệu đỏ son, mái ngói xanh ngọc và đường viền vàng.
- Tiếng Việt nét tròn đi cùng chữ Hán giản thể.
- Hình một món hàng được dùng lại từ chợ đến kệ tiệm.

## Colors

- **Xanh ngọc** đánh dấu lựa chọn, câu trả lời đúng và nút xác nhận.
- **Đỏ son** nhấn tên phòng bằng tiếng Trung và nút nhiệm vụ. **Vàng mật** làm nổi nút nghe và phần giải nghĩa trên bảng xanh.
- **Nâu mực** đi trên giấy sáng hoặc nền kem. Chữ màu phấn dùng trên bảng, chữ trắng dùng trên nút xanh. Vòng xanh lam báo vị trí bàn phím.

## Typography

Baloo 2 làm tên trò chơi và tiêu đề phòng. Nunito dùng cho hướng dẫn, nhãn và pinyin. Tiêu đề phòng thường giảm từ 34 xuống 28 px trên điện thoại. Tên tiếng Trung bên cạnh dùng nét Khải.

**The Hanzi Rule.** Giữ chữ Hán trên thẻ học lớn hơn pinyin và nghĩa tiếng Việt. Dùng nét Khải cho biển hiệu và tiêu đề song ngữ.

## Layout

Sân chơi cao bằng màn hình (100dvh). Thanh trạng thái nằm trên, lối đi nhanh nằm dưới. Khi chiều rộng không quá 780 px, các phím di chuyển nằm phía trên thanh lối tắt. Màn hình dọc với tỉ lệ rộng/cao tối đa 4/5 dùng tranh riêng, xếp dọc tên trò chơi và hai nút mở đầu.

Phòng cuộn dọc, rộng tối đa 1080 px. Sổ từ và phòng trà thu về 740 px. Tại chợ, danh sách hàng chiếm 40% chiều rộng rồi chuyển thành hàng cuộn ngang ở 930 px trở xuống.

## Elevation & Depth

Nền đồi núi phủ nâu giúp tách khung giấy khỏi cảnh vật. Viền vàng nằm trong khung nâu, bóng mềm đổ xuống dưới. Nút có mép dưới sẫm và thu còn 97% khi nhấn. Chế độ giảm chuyển động tắt hoạt ảnh và chuyển tiếp.

## Shapes

Ô nhập bo nhẹ. Ô hàng và nút chọn cấp độ bo nhiều hơn. Khung giấy và thẻ học có góc tròn rộng, nút âm thanh hình tròn.

## Components

- **Nút** dùng xanh ngọc cho thao tác chính, kem cho thao tác phụ. Nút Chơi ngay có nền đỏ chuyển sắc và viền vàng. Khi rê chuột, nút sáng lên và nhích lên 2 px.
- **Tên nhân vật** có nhãn bên cạnh, nền trắng và con trỏ đỏ son. Khi dùng bàn phím, ô nhập và nút có vòng xanh lam dày 3 px, cách mép 3 px.
- **Lối đi nhanh** đặt biểu tượng trên tên điểm đến. Bản đồ nền vàng và Luyện HSK nền xanh có màu cố định. Trong bộ lọc HSK, nền xanh thể hiện cấp đang chọn.
- **Thẻ học** tách nút nghe ở góc phải khỏi vùng lật thẻ. Khi lật, giữ lại chữ Hán và hiện pinyin, nghĩa cùng gợi ý.

## Do's and Don'ts

- **Nên** giữ hình món hàng nhất quán khi đổi kích thước.
- **Nên** đặt chữ Hán giản thể trong phần tử có thuộc tính `lang="zh-CN"`.
- **Tránh** để thanh điều hướng che phím di chuyển hoặc cửa tiệm.
- **Tránh** dùng màu của lối tắt Luyện HSK để suy ra trạng thái đang chọn.
