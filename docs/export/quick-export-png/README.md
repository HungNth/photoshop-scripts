# quick-export-png

Xuất nhanh tài liệu đang mở sang `.png` đúng theo hiện trạng hiển thị (WYSIWYG), không cần Layer Group `export` hay `id`, tối ưu để gắn trực tiếp vào Photoshop Action.

> File script: [`quick-export-png.jsx`](../../../scripts/export/quick-export-png.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc lưu trước hay đặt tên Layer Group `export` / `id`).
- Nếu muốn xuất PNG nền trong suốt, hãy tắt mắt Layer `Background` (hoặc các layer nền) trước khi chạy.

## Cách sử dụng

### Chạy trực tiếp hoặc qua Action

1. Mở bảng **Actions** và chạy Action đã gắn `Quick Export PNG` (hoặc vào **File > Scripts > Browse...** chọn [`quick-export-png.jsx`](../../../scripts/export/quick-export-png.jsx)).
2. Trong hộp thoại `Save PNG As`, chọn thư mục lưu và chỉnh tên tệp nếu cần (mặc định lấy tên tài liệu đang mở và thư mục chứa PSD, hoặc Desktop nếu chưa lưu).
3. Nhấn **Save** (hoặc `Enter`). Nhấn **Cancel** sẽ dừng im lặng.

### Gắn vào Photoshop Action

1. Sao chép [`quick-export-png.jsx`](../../../scripts/export/quick-export-png.jsx) vào thư mục `Presets/Scripts/` của Photoshop rồi khởi động lại ứng dụng.
2. Mở bảng **Actions**, tạo Action mới (có thể gán phím tắt).
3. Vào menu góc phải bảng **Actions** > **Insert Menu Item...**, chọn **File > Scripts > Quick Export PNG** rồi nhấn **OK**.
4. Dừng ghi (Stop) để dùng ngay khi cần.

## Kết quả đầu ra

- Định dạng: `.png` (PNG-24, `Compression = 0` — Large file size / Fastest saving, `Interlaced = false`, phần mở rộng `.png` viết thường).
- Xuất đúng hiện trạng đang hiển thị trên canvas; giữ nguyên trạng thái ẩn/hiện của Layer `Background`.
- Không hiện thông báo sau khi lưu xong hoặc khi hủy.

## Lưu ý và giới hạn

- Tài liệu `8-bit` và `16-bit` được lưu trực tiếp dưới dạng bản sao; nếu tài liệu đang ở **32-bit**, script tự nhân bản gộp tạm về `8 Bits/Channel` để xuất PNG rồi đóng bản tạm, không làm biến đổi tệp PSD gốc.
- Các ký tự không hợp lệ trong tên tệp mặc định (`\`, `/`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) tự động được thay bằng `_`.
