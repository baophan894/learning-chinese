# Phố Tàu Làm Giàu

Trò chơi trình duyệt cho người Việt học tiếng Trung. Mở tiệm, đi chợ, phục vụ khách và luyện chữ Hán ở quán trà.

## Chạy và kiểm tra

Dùng Node.js 22.13+ hoặc 24 để chạy cả ứng dụng và bộ kiểm thử TypeScript tích hợp của Node.

```sh
npm ci
npm run dev
```

Mở http://localhost:3000. Chọn **Chơi ngay** để tạo nhân vật hoặc **Đã có tiệm** để tiếp tục trên cùng trình duyệt.

```sh
npm test
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Cách chơi

- Chạm một tiệm hay cư dân để đi tới. Chạm đường, dùng cụm nút điều hướng, WASD hoặc phím mũi tên để tự đi. Bản đồ đưa bạn đến thẳng một trong tám tiệm.
- Tại chợ sỉ, chọn món, xem chữ, nghe rồi trả lời. Lần đầu nhập đúng từng món nhận 15 xu và 18 XP. Ôn lại giúp bổ sung hàng. Trong tiệm, chạm vào món trên hai kệ gỗ cạnh quầy theo đúng số lượng khách gọi, rồi bấm máy tính tiền để giao hàng và nhận xu. Xem nghĩa sẽ bỏ phần tiền boa. Đồng hồ bắt đầu lúc 9 giờ mỗi lần vào tiệm và dừng khi đóng cửa. Nút ×1, ×2, ×3 đổi tốc độ đồng hồ và khách. Số đơn đã bán trong ngày hiển thị theo từng mốc 14 đơn.
- Ở tiệm bánh, quán mì, tiệm may và tiệm đèn, chạm vào đồ vật để nghe phát âm và xem nghĩa. Chọn **Thử trả lời** để ôn từ. Trả lời đúng sẽ ghi từ vào sổ và đánh dấu món đã học.
- Chọn **Luyện HSK** để vào quán trà. Chọn cấp cho cả năm trò chơi. Sổ từ có thêm bộ lọc chủ đề. Phát âm dùng giọng tiếng Trung do trình duyệt và thiết bị cung cấp.
- Nhiệm vụ tính theo ngày trên máy người chơi. Mở cài đặt để xem XP, ngọc, nâng cấp, hướng dẫn và đăng xuất.

## Nội dung học

Từ và pinyin được đối chiếu theo phần từ vựng của [đề cương HSK 3.0](https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf), trang in 77–101. Bộ luyện chọn lọc gồm 43 từ cấp 1, 23 từ cấp 2 và 26 từ cấp 3. Chế độ **Tất cả** bao gồm thêm 17 mục mở rộng. Các câu ghép do trò chơi biên soạn gồm 5 câu mỗi cấp và 7 câu tình huống trong phố. Phạm vi này không bao phủ toàn bộ từ vựng hoặc cấu trúc đề thi chính thức.

Dữ liệu ở `src/data/hanziData.ts`, `src/data/shelf.ts` và `src/data/shopData.ts`. Trường `hsk: 0` dùng cho từ và cụm từ theo chủ đề. Giữ nguyên các ID khi chỉnh sửa để bảo toàn tiến trình cũ. Kiểm thử ở `tests/learning.test.mjs` kiểm tra từ trùng, pinyin, bộ lọc, liên kết hàng hóa, lượng từ và cách tính tiền.

## Hình ảnh và hiệu năng

Tranh riêng định dạng WebP nằm trong `public/art`. Màn đầu dùng phần tử picture để chọn một trong hai tranh theo tỷ lệ màn hình. Các phòng tải theo nhu cầu. Hai bảng hình cửa tiệm và một bảng món ăn được dùng lại trong SVG. Chữ trên biển hiệu do ứng dụng hiển thị. Nhân vật tùy biến nằm trong `src/components/assets/CityArt.tsx`. Phông Nunito và Baloo 2 được đóng gói tại chỗ qua Fontsource.

Khi thay tranh, kiểm tra ảnh dọc, ngang, tọa độ từng ô, nền trong suốt và chính tả của biển hiệu. Mỗi ảnh có tệp JSON ghi nguồn tạo. Kiểm tra thủ công ở chiều rộng 320, 390, 768 và 1366 px, bao gồm cả điện thoại xoay ngang.

## Lưu trữ và kết nối

Tiến trình và tài khoản thử nghiệm nằm trong localStorage. Xóa dữ liệu trình duyệt sẽ xóa tiến trình. Mật khẩu cục bộ của bản thử nghiệm chỉ được mã hóa dạng Base64, có thể đọc lại. Không dùng mật khẩu của dịch vụ khác. Dự án chưa có máy chủ xác thực hay đồng bộ tài khoản giữa các thiết bị.

Khi ở phố, các phiên trao đổi tên nhân vật, ngoại hình, vị trí và trạng thái chào qua `/api/presence`. Dữ liệu hiện diện chỉ ở bộ nhớ của một tiến trình Node, hết hạn sau 12 giây. Các phiên ở những máy chủ khác nhau có thể không gặp được nhau.
