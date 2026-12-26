# OffMap North 🧭

Ứng dụng di động khám phá lộ trình vùng cao bản địa (**Hà Giang · Sa Pa**) kèm bản đồ và tour tuyển chọn cùng người địa phương — phát triển bằng **Expo SDK 58**, **React Native 0.88**, **Expo Router** và **TypeScript**.

---

## 📖 Tài liệu cài đặt môi trường cho cả nhóm (Windows & macOS)

Nếu bạn mới clone dự án về máy lần đầu, vui lòng làm theo hướng dẫn chi tiết từng bước tại:

👉 **[Hướng dẫn cài đặt môi trường phát triển (`docs/SETUP_GUIDE.md`)](./docs/SETUP_GUIDE.md)**
*(Bao gồm cấu hình Node 22 LTS, Android Studio SDK & AVD cho Windows 10/11 và macOS Apple Silicon/Intel, biến môi trường `ANDROID_HOME` / `ADB`, bảng xử lý lỗi và quy trình Git làm việc nhóm).*

---

## 🚀 Chạy nhanh dự án

1. **Cài đặt thư viện**:
   ```bash
   npm install
   ```

2. **Bật máy ảo Android** (kiểm tra `adb devices` hiện `emulator-5554   device`), sau đó khởi động Expo Dev Server:
   ```bash
   npx expo start
   ```
   Nhấn phím **`a`** trong Terminal để mở ứng dụng trên máy ảo Android (hoặc **`w`** để xem nhanh trên trình duyệt Web).

3. **Kiểm tra kiểu dữ liệu TypeScript**:
   ```bash
   npx tsc --noEmit
   ```

> ⚠️ **Lưu ý:** Không chạy `npm run reset-project` để tránh xóa hoặc ghi đè cấu trúc màn hình hiện có trong `src/app/`.

---

## ✨ Trải nghiệm màn hình Đăng nhập Demo (Phong cách Seek Sophie)

Dự án đã dựng sẵn bộ theme màu ấm editorial (`src/theme/theme.ts`) và màn hình **Đăng nhập / Đăng ký Demo** (`src/app/login.tsx`):

1. Sau khi ứng dụng mở lên ở tab **Home** (`src/app/index.tsx`), nhấn vào nút màu cam nổi bật:
   > **"Mở màn hình Đăng nhập (Demo OffMap North)"**
2. Tại màn hình `/login`, bạn có thể thử:
   - Chuyển đổi mượt giữa 2 chế độ **Đăng nhập** và **Đăng ký** (ô *Họ tên* tự động xuất hiện ở chế độ Đăng ký).
   - Nhấn biểu tượng con mắt ở ô **Mật khẩu** để ẩn/hiện mật khẩu và quan sát hiệu ứng đổi viền khi focus ô nhập.
   - Bấm nút CTA chính (**"Bắt đầu khám phá"** / **"Tạo tài khoản miễn phí"**) để kiểm tra validate form không giật layout và hộp thoại chào mừng demo.
   - Bấm nút phụ **"Xem lịch trình miễn phí trước"** để quay thẳng về màn hình chính `/`.

---

## 📁 Cấu trúc thư mục chính

```text
├── docs/
│   └── SETUP_GUIDE.md      # Hướng dẫn cài đặt chuẩn hóa cho Windows & macOS
├── src/
│   ├── app/                # Màn hình & điều hướng Expo Router
│   │   ├── _layout.tsx     # Cấu hình Tabs & ẩn header/tab bar cho màn login
│   │   ├── index.tsx       # Tab Home + nút mở nhanh màn hình Login Demo
│   │   ├── explore.tsx     # Tab Explore mẫu của Expo
│   │   └── login.tsx       # Màn hình Đăng nhập / Đăng ký Demo OffMap North
│   ├── components/         # Các UI component dùng chung
│   ├── constants/          # Hằng số giao diện cơ sở
│   ├── hooks/              # Custom React hooks
│   └── theme/
│       └── theme.ts        # Bảng màu warm editorial phong cách Seek Sophie
├── .nvmrc                  # Phiên bản Node.js LTS chuẩn (22.22.3)
├── app.json                # Cấu hình ứng dụng OffMap North (Expo SDK 58)
└── tsconfig.json           # Cấu hình TypeScript strict + path alias @/*
```
