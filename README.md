# Phố Tàu Làm Giàu

Game trình duyệt học tiếng Trung bằng cách mở tiệm, đi dạo phố, học từ ở chợ và chơi minigame.

## Chạy tại máy

Yêu cầu Node.js 20.9 trở lên và npm.

```bash
npm install
npm run dev
```

Mở http://localhost:3000. Chọn **Chơi ngay** để tạo nhân vật và bắt đầu. Người chơi có thể chạm cửa tiệm để vào, chạm đường để di chuyển hoặc dùng phím A/D và ←/→. Nút Cài đặt mở nhiệm vụ, nâng cấp và hướng dẫn.

## Kiểm tra và build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## Lưu tiến trình

Tài khoản, nhân vật và tiến trình được lưu trong localStorage của trình duyệt. Từ màn hình đầu, chọn **Đã có tiệm? Chơi tiếp** để đăng nhập hoặc tiếp tục tiệm khách trên cùng trình duyệt. Xóa dữ liệu trình duyệt sẽ xóa tiến trình. Cơ chế tài khoản cục bộ phục vụ bản chơi thử, chưa có máy chủ xác thực.

## Công nghệ

Next.js, React, TypeScript và Tailwind CSS. Cảnh phố và nhân vật được vẽ bằng SVG trong `src/components/assets`. Dữ liệu từ vựng và nâng cấp nằm trong `src/data`.

## Phố và người chơi

- Đi bằng WASD, phím mũi tên, cụm bốn nút hoặc chạm vào mặt đường.
- Chọn cửa hàng hay cư dân để nhân vật đi tới. Cư dân có câu tiếng Trung và nút nghe.
- Phố có tám cửa hàng. Tiệm bánh, quán mì, tiệm may và tiệm đèn có bài học từ vựng riêng.
- Các phiên đang ở phố trao đổi vị trí và lời chào qua `/api/presence`. Mở hai trình duyệt kết nối cùng máy chủ để gặp nhau.
- Presence hiện lưu trong bộ nhớ của một tiến trình Node, hết hạn sau 12 giây. Khi triển khai nhiều instance cần kho dùng chung như Redis để tất cả người chơi thấy nhau. Tiến trình học vẫn lưu trong trình duyệt.

Các hình phố và nhân vật là SVG nguyên bản trong `src/components/assets`.
