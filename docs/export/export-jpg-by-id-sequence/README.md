# export-jpg-by-id-sequence

Xuất hàng loạt các layer trong **Export Group** (`export`) thành ảnh `.jpg` có nền `Background` (nếu có), đặt tên theo mẫu `<tên layer đầu trong ID Group>_<STT>.jpg`.

> File script: [`export-jpg-by-id-sequence.jsx`](../../../scripts/export/export-jpg-by-id-sequence.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc phải lưu PSD trước).
- Tệp PSD có Layer Group mang tên `export` chứa ít nhất 1 layer cần xuất.
- Tệp PSD có Layer Group mang tên `id`, trong đó layer đầu tiên (trên cùng) được đặt tên làm mã định danh/tiền tố cho bộ ảnh (ví dụ: `SP01`).
- Layer `Background` là tùy chọn (nếu có sẽ tự bật khi xuất JPG).

## Cách sử dụng

1. Kiểm tra lại tên layer đầu tiên trong Layer Group `id` (đây sẽ là phần tiền tố cho toàn bộ ảnh xuất ra).
2. Sắp xếp các layer trong Layer Group `export` theo đúng thứ tự đánh số mong muốn từ trên xuống dưới.
3. Trong Photoshop, chọn **File > Scripts > Browse...** và trỏ tới [`export-jpg-by-id-sequence.jsx`](../../../scripts/export/export-jpg-by-id-sequence.jsx).
4. Chọn thư mục đích ở hộp thoại `Select Destination Folder` rồi xác nhận (bấm hủy sẽ dừng an toàn).
5. Đợi thông báo `Process has been completed` hiện lên.

## Kết quả đầu ra

- Định dạng: `.jpg` (Baseline Optimized, nhúng Color Profile, `Matte = None`, `Quality = 8`, phần mở rộng viết thường).
- Quy tắc đặt tên tệp: `<tên-layer-đầu-trong-id>_<STT>.jpg`, với `<STT>` bắt đầu từ `1` (ví dụ: `SP01_1.jpg`, `SP01_2.jpg`, `SP01_3.jpg`). Các ký tự không hợp lệ trong tiền tố `id` sẽ được tự động thay bằng `_`.
- Trạng thái PSD sau khi chạy: khôi phục nguyên vẹn trạng thái ẩn/hiện ban đầu của Layer `Background`, Layer Group `export` và từng layer con bên trong.

## Lưu ý và giới hạn

- Số thứ tự luôn tăng dần từ `1` theo thứ tự từ trên xuống dưới trong Layer Group `export`.
- Script kiểm tra cả hai Layer Group `export` và `id` trước khi mở hộp thoại chọn thư mục; nếu thiếu hoặc rỗng, script sẽ báo lỗi rõ ràng và dừng lại.
- Trước khi xuất, script ẩn toàn bộ các layer trong `export` để các layer đang bật sẵn không bị dính sang ảnh khác.
