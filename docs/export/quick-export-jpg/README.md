# quick-export-jpg

Xuất nhanh tài liệu đang mở sang `.jpg` đúng theo hiện trạng hiển thị (WYSIWYG), không cần tạo Layer Group `export` hay `id`, tối ưu để gắn trực tiếp vào Photoshop Action.

> File script: [`quick-export-jpg.jsx`](../../../scripts/export/quick-export-jpg.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc lưu trước hay đặt tên Layer Group `export` / `id`).

## Cách sử dụng

### Chạy trực tiếp hoặc qua Action

1. Mở bảng **Actions** và chạy Action đã gắn `Quick Export JPG` (hoặc vào **File > Scripts > Browse...** chọn [`quick-export-jpg.jsx`](../../../scripts/export/quick-export-jpg.jsx)).
2. Trong hộp thoại `Save JPG As`, chọn thư mục lưu và nhập/chỉnh tên tệp (mặc định điền sẵn tên tài liệu đang mở tại thư mục chứa PSD, hoặc Desktop nếu tài liệu chưa lưu).
3. Nhấn **Save** (hoặc phím `Enter`). Nếu nhấn **Cancel**, script dừng im lặng.

### Gắn vào Photoshop Action

1. Sao chép [`quick-export-jpg.jsx`](../../../scripts/export/quick-export-jpg.jsx) vào thư mục `Presets/Scripts/` của Photoshop rồi khởi động lại ứng dụng.
2. Mở bảng **Actions** (`Alt+F9` / `Option+F9`), tạo Action mới (có thể gán phím tắt `F2`–`F12`).
3. Mở menu góc phải bảng **Actions**, chọn **Insert Menu Item...**, sau đó chọn **File > Scripts > Quick Export JPG** rồi nhấn **OK**.
4. Dừng ghi (Stop) và sử dụng ngay bằng một phím bấm.

## Kết quả đầu ra

- Định dạng: `.jpg` (Baseline Optimized, nhúng Color Profile, `Matte = None`, `Quality = 8`, phần mở rộng `.jpg` viết thường).
- Xuất đúng toàn bộ nội dung đang hiển thị trên canvas; không tự ý bật/tắt Layer `Background`.
- Không hiện thông báo sau khi lưu thành công để tránh gián đoạn thao tác Action.

## Lưu ý và giới hạn

- Nếu tài liệu đang ở hệ **16-bit** hoặc **32-bit**, script tự nhân bản gộp tạm (`duplicate(..., true)`), chuyển bản tạm về `8 Bits/Channel` để xuất JPG rồi đóng bản tạm không lưu — giữ nguyên hoàn toàn tệp PSD gốc.
- Tên tệp mặc định tự loại bỏ phần mở rộng cũ và thay các ký tự không hợp lệ (`\`, `/`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) bằng `_`.
