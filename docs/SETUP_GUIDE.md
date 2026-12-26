# Hướng Dẫn Cài Đặt Môi Trường Phát Triển — OffMap North

Tài liệu này giúp tất cả thành viên trong nhóm (sử dụng **Windows 10/11**, **macOS Apple Silicon M-series**, hoặc **macOS Intel**) thiết lập môi trường phát triển đồng nhất cho ứng dụng di động **OffMap North** (React Native + Expo SDK 58 + TypeScript).

---

## 1. Bảng Phiên Bản Công Cụ Chuẩn Hóa

Để tránh lỗi lệch phiên bản giữa các máy trong nhóm, toàn bộ thành viên thống nhất sử dụng bộ công cụ sau (đã kiểm thử thực tế trên nhánh `main`):

| Công cụ / Thư viện | Phiên bản chuẩn của dự án | Ghi chú |
| :--- | :--- | :--- |
| **Node.js** | `v22.22.3` (Node 22 LTS) | Đã khai báo sẵn trong file `.nvmrc` ở gốc dự án |
| **npm** | `10.9.8` (đi kèm Node 22 LTS) | Dùng `npm install` để cài dependencies và `npx expo install <pkg>` khi thêm thư viện |
| **Expo SDK** | `~58.1.4` (SDK 58) | Managed workflow (Continuous Native Generation) |
| **Expo Router** | `~58.1.1` | File-based routing trong `src/app/` (`typedRoutes: true`) |
| **React / React Native** | `19.3.0` / `0.88.2` | Bật sẵn React Compiler |
| **TypeScript** | `~6.0.3` | Chế độ `strict: true` |
| **Android SDK** | **API 37** (Android 17.0) hoặc **API 34+** ổn định | Máy chuẩn đã test với máy ảo `Medium Phone` (API 37.2, Google Play) |
| **Android Platform-Tools (ADB)** | `37.0.3` (`adb 1.0.41`) | Bắt buộc có trong biến môi trường `PATH` để Expo kết nối máy ảo |

---

## 2. Cài Đặt IDE, Git & Node.js

### 2.1. VS Code / Antigravity IDE & Extensions khuyến nghị
1. Cài đặt **Visual Studio Code** hoặc **Antigravity IDE**.
2. Khi mở thư mục dự án, IDE sẽ đọc file `.vscode/extensions.json` và gợi ý cài tự động 3 extension chuẩn:
   - **Expo Tools** (`expo.vscode-expo-tools`) — hỗ trợ tự hoàn thành cấu hình `app.json` và debug Expo.
   - **ESLint** (`dbaeumer.vscode-eslint`) — kiểm tra quy tắc code trực tiếp khi gõ.
   - **Prettier - Code formatter** (`esbenp.prettier-vscode`) — định dạng code thống nhất.

### 2.2. Cài đặt Git
- **macOS**: Chạy `xcode-select --install` hoặc `brew install git`. Kiểm tra bằng `git --version`.
- **Windows 10/11**: Tải và cài đặt [Git for Windows](https://git-scm.com/download/win) (giữ cấu hình mặc định, ưu tiên dùng Git Bash hoặc PowerShell).

### 2.3. Cài đặt Node.js đúng chuẩn `.nvmrc`

#### Trên macOS (`nvm`)
```bash
# Cài nvm (nếu chưa có)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.zshrc

# Đứng tại thư mục dự án (hoặc cài trực tiếp Node 22.22.3)
nvm install 22.22.3
nvm use 22.22.3
nvm alias default 22.22.3

# Kiểm tra
node -v   # Kết quả mong đợi: v22.22.3
npm -v    # Kết quả mong đợi: 10.9.8
```

#### Trên Windows 10/11 (`nvm-windows`)
1. Gỡ bản Node.js cài rời trước đó (nếu có) để tránh xung đột đường dẫn.
2. Tải bản cài đặt `nvm-setup.exe` từ [nvm-windows Releases](https://github.com/coreybutler/nvm-windows/releases).
3. Mở **PowerShell (Run as Administrator)** và chạy:
   ```powershell
   nvm install 22.22.3
   nvm use 22.22.3
   node -v
   npm -v
   ```

---

## 3. Cài Đặt Android Studio & Tạo Máy Ảo (AVD)

> **Lưu ý quan trọng để máy chạy nhẹ:** Chúng ta cài Android Studio **chỉ để dùng `SDK Manager` và `Virtual Device Manager`**. **KHÔNG** mở thư mục code React Native/Expo bằng Android Studio — toàn bộ việc viết code được thực hiện trên VS Code / Antigravity IDE.

### 3.1. Cài đặt các thành phần trong SDK Manager
1. Tải và cài [Android Studio](https://developer.android.com/studio).
2. Tại màn hình chào mừng (**Welcome to Android Studio**), bấm **More Actions** → **SDK Manager**.
3. Ở tab **SDK Platforms**:
   - Tick chọn **Show Package Details** (góc dưới bên phải).
   - Chọn **Android API 37** (hoặc **API 34 / 35** ổn định nếu máy cấu hình vừa phải) cùng System Image phù hợp kiến trúc chip của máy:
     - **macOS Apple Silicon (M1 / M2 / M3 / M4)**: Bắt buộc chọn **`Google Play ARM 64 v8a System Image`** (`arm64-v8a`).
     - **Windows 10/11 & macOS chip Intel**: Bắt buộc chọn **`Google Play Intel x86_64 Atom System Image`** (`x86_64`).
4. Ở tab **SDK Tools**, đảm bảo đã tick đủ 4 mục sau rồi nhấn **Apply** để tải:
   - `Android SDK Build-Tools`
   - `Android Emulator`
   - `Android SDK Platform-Tools` (chứa công cụ `adb`)
   - `Android SDK Command-line Tools (latest)`
   - *(Riêng Windows)*: Tick thêm `Android Emulator hypervisor driver` (hoặc bật Windows Hypervisor Platform).

### 3.2. Tạo máy ảo chuẩn trong Virtual Device Manager
1. Từ màn hình **Welcome to Android Studio**, chọn **More Actions** → **Virtual Device Manager** → nhấn dấu **`+` (Create Virtual Device)**.
2. Chọn thiết bị **Phone** → **`Medium Phone`** → nhấn **Next**.
3. Chọn System Image đã tải ở bước trên (`arm64-v8a` cho Mac M-series, `x86_64` cho Windows/Mac Intel) → nhấn **Next** → **Finish**.
4. Nhấn nút **Play (▶)** để khởi động thử máy ảo lần đầu.

---

## 4. Thiết Lập Biến Môi Trường `ANDROID_HOME` & `ADB`

Expo CLI cần gọi được lệnh `adb` từ Terminal để tự động cài **Expo Go** và đẩy ứng dụng lên máy ảo khi bạn nhấn phím `a`.

### 4.1. Trên macOS (`~/.zshrc`)
1. Mở Terminal và chạy lệnh sau để mở file cấu hình Zsh:
   ```bash
   nano ~/.zshrc
   ```
2. Dán đoạn cấu hình sau vào cuối file:
   ```zsh
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```
3. Lưu file (`Ctrl + O` → `Enter` → `Ctrl + X`), sau đó nạp lại cấu hình:
   ```bash
   source ~/.zshrc
   ```
4. Bật máy ảo Android lên và kiểm tra:
   ```bash
   adb --version
   adb devices
   ```
   Kết quả chuẩn khi máy ảo đang chạy:
   ```text
   List of devices attached
   emulator-5554   device
   ```

### 4.2. Trên Windows 10/11 (System Environment Variables)
1. Xác nhận đường dẫn Android SDK trên máy (mặc định là `C:\Users\<TenUser>\AppData\Local\Android\Sdk` — bạn có thể copy chính xác dòng **Android SDK Location** ở đầu cửa sổ SDK Manager).
2. Nhấn phím `Windows`, gõ **`Edit environment variables for your account`** và mở lên.
3. Trong khung **User variables**:
   - Nhấn **New...**:
     - **Variable name**: `ANDROID_HOME`
     - **Variable value**: `C:\Users\<TenUser>\AppData\Local\Android\Sdk`
     - Nhấn **OK**.
   - Tìm biến **`Path`** → nhấn **Edit...** → nhấn **New** lần lượt thêm 2 dòng:
     - `%ANDROID_HOME%\platform-tools`
     - `%ANDROID_HOME%\emulator`
   - Nhấn **OK** để đóng tất cả cửa sổ.
4. **Đóng hoàn toàn** VS Code / PowerShell đang mở, sau đó mở cửa sổ Terminal mới (khi máy ảo đang bật) và kiểm tra:
   ```powershell
   echo $env:ANDROID_HOME
   adb --version
   adb devices
   ```
   Khi thấy `emulator-5554   device` là đã cấu hình thành công.

---

## 5. Clone Dự Án, Chạy Thử & Kiểm Tra Fast Refresh

> **Tuyệt đối KHÔNG chạy `npm run reset-project`** vì lệnh này sẽ xóa cấu trúc thư mục và màn hình đã dựng của nhóm.

1. **Clone repository & cài đặt thư viện**:
   ```bash
   git clone https://github.com/dkv12345/Mobile_development.git
   cd Mobile_development
   npm install
   ```

2. **Kiểm tra sức khỏe dự án & TypeScript**:
   ```bash
   npx tsc --noEmit
   npx expo-doctor
   ```

3. **Khởi động máy ảo Android trước**:
   - Mở Android Studio → **Virtual Device Manager** → nhấn **▶** bật máy ảo `Medium Phone`.
   - Kiểm tra `adb devices` đảm bảo hiện `emulator-5554   device`.

4. **Chạy Expo Dev Server & kết nối máy ảo**:
   ```bash
   npx expo start
   ```
   - Khi bảng điều khiển Metro hiện ra trong Terminal, nhấn phím **`a`** (**open Android**).
   - Expo CLI sẽ tự động cài/mở **Expo Go** trên máy ảo và tải ứng dụng **OffMap North**.

5. **Kiểm tra màn hình Demo & Fast Refresh**:
   - Tại màn hình Home, nhấn nút cam **"Mở màn hình Đăng nhập (Demo OffMap North)"** để trải nghiệm giao diện Đăng nhập / Đăng ký phong cách Seek Sophie (`src/app/login.tsx`).
   - Thử chuyển qua lại giữa tab **Đăng nhập** / **Đăng ký**, bấm icon mắt ẩn/hiện mật khẩu, thử báo lỗi validate và thử đăng nhập hợp lệ.
   - Mở `src/app/index.tsx` hoặc `src/app/login.tsx`, sửa nhẹ một dòng chữ và nhấn `Ctrl + S` / `Cmd + S`: giao diện trên máy ảo phải cập nhật tức thì (Fast Refresh) mà không mất state.

---

## 6. Bảng Xử Lý Sự Cố Thường Gặp (Troubleshooting)

### 6.1. Lỗi thường gặp trên Windows 10/11

| Triệu chứng / Thông báo lỗi | Nguyên nhân | Cách khắc phục |
| :--- | :--- | :--- |
| Máy ảo Android không bật được, báo lỗi **`WHPX` / `HAXM` / `VT-x is disabled`** | Chưa bật ảo hóa CPU trong BIOS hoặc thiếu tính năng Hypervisor của Windows | 1. Khởi động lại máy vào BIOS/UEFI, bật **Intel Virtualization Technology (VT-x)** hoặc **AMD SVM Mode**.<br>2. Vào **Turn Windows features on or off**, tick chọn **Windows Hypervisor Platform** rồi khởi động lại máy. |
| Máy ảo mở Expo Go nhưng treo ở `Connecting to Metro...` hoặc báo **`Network response timed out`** | Windows Defender Firewall chặn Node.js hoặc cổng `8081`, hoặc mạng Wi-Fi đang để chế độ Public | 1. Mở **Windows Defender Firewall** → **Allow an app through firewall** → cấp quyền cả **Private** và **Public** cho `Node.js JavaScript Runtime`.<br>2. Hoặc chạy `npx expo start --localhost` khi dùng máy ảo trên cùng máy tính (`adb reverse tcp:8081 tcp:8081`). |
| PowerShell báo lỗi **`npx.ps1 cannot be loaded because running scripts is disabled`** | Chính sách `ExecutionPolicy` mặc định của Windows chặn chạy script PowerShell | Mở PowerShell và chạy:<br>`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`<br>Nhấn `Y` xác nhận, hoặc chuyển sang dùng **Git Bash** / **Command Prompt (cmd)**. |
| `'adb' is not recognized as an internal or external command` | Chưa thêm `%ANDROID_HOME%\platform-tools` vào `Path` hoặc chưa khởi động lại IDE/Terminal | Kiểm tra lại mục 4.2, đóng hoàn toàn mọi cửa sổ VS Code / Terminal rồi mở lại để nhận biến môi trường mới. |

### 6.2. Lỗi thường gặp trên macOS

| Triệu chứng / Thông báo lỗi | Nguyên nhân | Cách khắc phục |
| :--- | :--- | :--- |
| `zsh: command not found: adb` hoặc Expo báo `Unable to resolve adb` | Chưa cấu hình `ANDROID_HOME` trong `~/.zshrc` hoặc chưa chạy `source ~/.zshrc` | Thực hiện đầy đủ mục 4.1, chạy `source ~/.zshrc`, sau đó đóng và mở lại Terminal tích hợp trong VS Code / Antigravity IDE. |
| Máy ảo trên Mac M1/M2/M3/M4 báo **`The emulator process has terminated`** hoặc giật nặng | Tải nhầm System Image kiến trúc `x86_64` thay vì `arm64-v8a` | Mở **Virtual Device Manager**, xóa máy ảo cũ và tạo lại bằng ảnh **`Google Play ARM 64 v8a System Image`**. |
| Lỗi đỏ lạ sau khi pull code mới hoặc cài thêm thư viện, giao diện không cập nhật | Cache Metro Bundler bị cũ | Dừng server (`Ctrl + C`), chạy lại với cờ xóa cache:<br>`npx expo start -c` |
| Báo cổng `8081` đang bị chiếm (`Port 8081 is being used`) | Có tiến trình Expo/Metro cũ chưa tắt hết | Tìm và tắt tiến trình cũ:<br>`lsof -ti :8081 \| xargs kill -9`<br>Sau đó chạy lại `npx expo start`. |

---

## 7. Quy Trình Git Cơ Bản Cho Cả Nhóm

Để tránh ghi đè code lên nhau trên nhánh `main`, cả nhóm tuân thủ quy trình làm việc sau:

1. **Luôn cập nhật `main` mới nhất trước khi bắt đầu việc mới**:
   ```bash
   git checkout main
   git pull origin main
   npm install
   ```

2. **Tạo nhánh riêng cho từng tính năng / màn hình**:
   ```bash
   # Đặt tên nhánh ngắn gọn, không dấu: feat/..., fix/..., docs/..., chore/...
   git checkout -b feat/ten-tinh-nang
   ```

3. **Khi cài thêm thư viện mới**:
   - **Luôn** dùng `npx expo install <ten-thu-vien>` (thay vì `npm install <ten-thu-vien>`) để Expo tự chọn đúng phiên bản tương thích với SDK 58.

4. **Kiểm tra lỗi TypeScript trước khi commit**:
   ```bash
   npx tsc --noEmit
   ```

5. **Commit rõ ràng theo tiền tố chuẩn**:
   - `feat: thêm màn hình chi tiết lộ trình Hà Giang`
   - `fix: sửa lỗi tràn chữ trên màn hình nhỏ`
   - `docs: cập nhật hướng dẫn cài đặt môi trường`
   - `chore: chuẩn hóa cấu hình dự án cho nhóm`

6. **Đẩy nhánh lên GitHub & tạo Pull Request (PR)**:
   ```bash
   git add .
   git commit -m "feat: mô tả ngắn gọn thay đổi"
   git push -u origin feat/ten-tinh-nang
   ```
   - Mở trang GitHub của nhóm (`https://github.com/dkv12345/Mobile_development`), nhấn **Compare & pull request** vào nhánh `main` để thành viên khác xem qua trước khi **Merge**.

---

## 8. Checklist Nghiệm Thu Môi Trường Dev

Mỗi thành viên tự kiểm tra đủ các mục dưới đây trước khi bắt tay vào code tính năng (trạng thái hiện tại đã xác nhận đạt trên máy chuẩn **macOS Apple Silicon**):

- [x] `node -v` đúng phiên bản Node 22 LTS (`v22.22.3` khớp `.nvmrc`) và `npm -v` hoạt động bình thường (`10.9.8`).
- [x] Đã cài VS Code / Antigravity IDE cùng bộ extensions khuyến nghị trong `.vscode/extensions.json`.
- [x] Đã cài Android SDK, Platform-Tools và tạo thành công máy ảo `Medium Phone` đúng kiến trúc CPU (`arm64-v8a` trên Mac Apple Silicon / `x86_64` trên Windows & Mac Intel).
- [x] Đã cấu hình biến môi trường `ANDROID_HOME` và `adb devices` nhận diện `emulator-5554   device`.
- [x] Đã chạy `npm install` thành công và `npx tsc --noEmit` báo **0 lỗi**.
- [x] Chạy `npx expo start`, bấm `a` mở ứng dụng trên máy ảo Android mượt mà, Fast Refresh hoạt động tức thì.
- [x] Mở thử thành công màn hình **Đăng nhập / Đăng ký Demo OffMap North** (`/login`) từ trang chủ.
