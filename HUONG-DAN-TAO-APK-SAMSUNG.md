# Hướng dẫn tạo file cài app `.apk` cho Tablet Samsung (Miễn phí qua GitHub Actions)

Bộ file này vừa giữ nguyên trang web **GitHub Pages** của bạn chạy bình thường, vừa tự động đóng gói thành app Android `.apk` thật có sẵn **thông báo nhắc học nội bộ Android** (nổ đúng 5 khung giờ kể cả khi tắt hẳn app, không cần Cloudflare Worker).

## Bước 1: Đưa toàn bộ file vào repo GitHub của bạn
1. Giải nén file `the-tu-vung-tieng-nga-android-apk-kit.zip`.
2. Tải toàn bộ các file và thư mục bên trong lên repo GitHub của bạn (nhánh `main`), **đặc biệt chú ý giữ nguyên đường dẫn thư mục ẩn `.github/workflows/build-android-apk.yml`** và thư mục `scripts/prepare-android.mjs`.
   * *Mẹo nếu tải bằng web GitHub:* Bạn có thể kéo thả cả thư mục, hoặc bấm **Add file → Create new file** rồi gõ tên `.github/workflows/build-android-apk.yml` và dán nội dung file đó vào.

## Bước 2: Chạy GitHub Actions để tạo file `.apk`
1. Trên repo GitHub, bấm vào tab **Actions** ở thanh trên cùng.
2. Bên cột trái chọn **Build Android APK (Thẻ Nga)** → bấm **Run workflow** → **Run workflow** (hoặc nó sẽ tự chạy ngay sau khi bạn đẩy `index.html` lên).
3. Đợi khoảng **2–4 phút** cho đến khi hiện dấu tích xanh ✔.
4. Bấm vào lượt chạy vừa xong → kéo xuống mục **Artifacts** → bấm tải **The-Tu-Vung-Tieng-Nga-Android-APK** (giải nén ra sẽ có file `The-Tu-Vung-Tieng-Nga-Android.apk`).

## Bước 3: Cài đặt lên Tablet Samsung
1. Chuyển file `The-Tu-Vung-Tieng-Nga-Android.apk` sang tablet Samsung (hoặc tải thẳng từ tab Actions trên trình duyệt của tablet).
2. Bấm vào file `.apk` → nếu Samsung hỏi, chọn **Cài đặt** → bật **Cho phép từ nguồn này** → bấm **Cài đặt** (nếu Google Play Protect hiện cảnh báo do app tự đóng gói không tải từ CH Play, chọn **Vẫn cài đặt**).

## Bước 4: Bật thông báo & chống ngủ đông trên Samsung (quan trọng!)
1. Mở app **Thẻ Nga** → bấm biểu tượng **🍅 Pomodoro** → bấm **Bật thông báo** → chọn **Cho phép**.
2. Bấm nút **5 khung (7–19h)** (hoặc tự thêm các khung giờ bạn muốn) và bấm **Thử** để kiểm tra chuông báo.
3. Để máy tính bảng Samsung không tự tắt thông báo ngầm, vào **Cài đặt của máy → Ứng dụng → Thẻ Nga → Pin** → chọn **Không giới hạn (Unrestricted)**.
