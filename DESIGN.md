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
  study-paper: "#fffaed"
  study-ink: "#263a5a"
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
    fontSize: "clamp(44px, 6vw, 82px)"
    lineHeight: 1.25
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
    backgroundColor: "{colors.study-paper}"
    textColor: "{colors.study-ink}"
    padding: "0.75em 1em"
  paper-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: Phố Tàu Làm Giàu

## Overview

**Creative North Star: "Phố chợ dưới mái ngói xanh"**

Người chơi tìm đường bằng mặt tiền cửa tiệm. Mái ngói, biển hiệu và những sọt trái cây giúp họ nhận ra từng nơi trên phố và trên bản đồ.

Mỗi nơi có một cảnh riêng. Người chơi chạm trực tiếp vào món hàng trong tranh để học tên gọi, chọn trò trên bảng xanh ngọc ở quán trà và ôn chữ Hán trên trang sổ màu ngà.

**Key Characteristics:**
- Biển hiệu đỏ son, mái ngói xanh ngọc và đường viền vàng.
- Tiếng Việt nét tròn đi cùng chữ Hán giản thể.
- Hình một món hàng được dùng lại từ chợ đến kệ tiệm.

## Colors

- **Xanh ngọc** là màu chủ đạo của quán trà. Nhãn đang chọn và nút xác nhận dùng màu riêng của từng tiệm.
- **Đỏ son** nhấn nút nhiệm vụ. **Vàng mật** làm nổi nút nghe và tên trò chơi trên bảng xanh.
- **Nâu mực** đi trên giấy sáng hoặc nền kem. Chữ màu phấn dùng trên bảng, chữ trắng dùng trên nút xanh. Vòng xanh lam báo vị trí bàn phím.

## Typography

Baloo 2 làm tên trò chơi và tiêu đề phòng. Nunito dùng cho hướng dẫn, nhãn và pinyin. Trên biển hiệu song ngữ, tên tiếng Trung nét Khải đứng trước tên tiếng Việt. Cỡ chữ của biển giảm còn 18 px trên điện thoại dọc.

**The Hanzi Rule.** Giữ chữ Hán trên thẻ học lớn hơn pinyin và nghĩa tiếng Việt. Dùng nét Khải cho biển hiệu và tiêu đề song ngữ.

## Layout

Sân chơi cao bằng màn hình (100dvh). Thanh trạng thái nằm trên, lối đi nhanh nằm dưới. Khi chiều rộng không quá 780 px, các phím di chuyển nằm phía trên thanh lối tắt. Màn hình dọc với tỉ lệ rộng/cao tối đa 4/5 dùng tranh riêng, xếp dọc tên trò chơi và hai nút mở đầu.

Các tiệm học từ, chợ sỉ, quán trà và thư viện dùng tranh toàn màn hình. Tiệm bánh đặt bánh trên đĩa, quán mì bày tô dọc quầy, tiệm may treo đồ trên giá và tiệm đèn lồng treo đèn cao thấp. Khi tỉ lệ rộng/cao không quá 11/10, bốn tiệm này dành phần dưới màn hình cho bài học.

- **Chợ sỉ** đặt người bán và lời thoại phía trên sạp. Hàng hóa xếp hai tầng khi màn hình ngang và ba tầng khi màn hình dọc.
- **Quán trà** đặt chủ quán và bộ chọn cấp độ bên trái, bảng trò chơi xanh ngọc viền gỗ bên phải. Trên điện thoại dọc, bảng nằm dưới bộ chọn cấp độ.
- **Thư viện** đặt sổ từ gáy xanh lam ở giữa, rộng tối đa 760 px. Trên điện thoại dọc, sổ chiếm trọn chiều rộng vùng nội dung và bộ chọn chủ đề nằm dưới các cấp HSK.

## Elevation & Depth

Nền đồi núi phủ nâu giúp tách khung giấy khỏi cảnh vật. Viền vàng nằm trong khung nâu, bóng mềm đổ xuống dưới. Nút có mép dưới sẫm và thu còn 97% khi nhấn. Chế độ giảm chuyển động tắt hoạt ảnh và chuyển tiếp.

## Shapes

Ô nhập bo nhẹ. Ô hàng và nút chọn cấp độ bo nhiều hơn. Khung giấy bo góc rộng, trang thẻ học có viền kép và góc vuông, nút âm thanh hình tròn.

## Components

- **Nút** dùng xanh ngọc hoặc màu riêng của tiệm cho thao tác chính, kem cho thao tác phụ. Nút Chơi ngay có nền đỏ chuyển sắc và viền vàng. Khi rê chuột, nút sáng lên và nhích lên 2 px.
- **Tên nhân vật** có nhãn bên cạnh, nền trắng và con trỏ đỏ son. Khi dùng bàn phím, ô nhập có vòng xanh lam dày 3 px, cách mép 3 px. Trong các tiệm học từ, nút có viền vàng nhạt kèm vòng xanh lam.
- **Lối đi nhanh** đặt biểu tượng trên tên điểm đến. Bản đồ nền vàng và Luyện HSK nền xanh có màu cố định. Trong bộ lọc HSK, cấp đang chọn có nền xanh ngọc ở quán trà và xanh lam ở thư viện.
- **Hàng hóa** là nút bấm gồm hình và nhãn. Khi chọn một món, hình sáng lên, nhãn đổi màu và hiện mũi tên nhỏ phía dưới.
- **Thẻ học** trên trang giấy ngà tách nút nghe ở góc phải khỏi vùng lật thẻ. Khi lật, giữ lại chữ Hán và hiện pinyin, nghĩa cùng gợi ý.

## Do's and Don'ts

- **Nên** giữ hình món hàng nhất quán khi đổi kích thước.
- **Nên** đặt chữ Hán giản thể trong phần tử có thuộc tính `lang="zh-CN"`.
- **Tránh** để thanh điều hướng che phím di chuyển hoặc cửa tiệm.
- **Tránh** dùng màu của lối tắt Luyện HSK để suy ra trạng thái đang chọn.
