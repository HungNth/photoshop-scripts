# export-png-by-id-sequence

Xuất hàng loạt các layer trong **Export Group** (`export`) thành ảnh `.png` nền trong suốt, đặt tên theo mẫu `<tên layer đầu trong ID Group>_<STT>.png`.

> File script: [`export-png-by-id-sequence.jsx`](../../../scripts/export/export-png-by-id-sequence.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc phải lưu PSD trước).
- Tệp PSD có Layer Group mang tên `export` chứa ít nhất 1 layer cần xuất.
- Tệp PSD có Layer Group mang tên `id`, trong đó layer đầu tiên (trên cùng) được đặt tên làm tiền tố tệp ảnh.
- Layer `Background` là tùy chọn (nếu có sẽ tự tắt trong lúc xuất PNG).

## Cách sử dụng

1. Đặt tên layer đầu tiên trong Layer Group `id` theo mã sản phẩm hoặc tiền tố mong muốn.
2. Sắp xếp các layer trong Layer Group `export` theo thứ tự đánh số từ trên xuống dưới.
3. Trong Photoshop, chọn **File > Scripts > Browse...** và chọn [`export-png-by-id-sequence.jsx`](../../../scripts/export/export-png-by-id-sequence.jsx).
4. Chọn thư mục lưu trong hộp thoại `Select Destination Folder` rồi xác nhận (bấm hủy sẽ dừng an toàn).
5. Chờ thông báo `Process has been completed` xuất hiện.

## Kết quả đầu ra

- Định dạng: `.png` (PNG-24 nền trong suốt, `Interlaced = false`, `Compression = 0` — Large file size / Fastest saving, phần mở rộng viết thường).
- Quy tắc đặt tên tệp: `<tên-layer-đầu-trong-id>_<STT>.png`, với `<STT>` bắt đầu từ `1` (ví dụ: `SP01_1.png`, `SP01_2.png`). Các ký tự không hợp lệ trong tiền tố `id` sẽ được tự động thay bằng `_`.
- Trạng thái PSD sau khi chạy: khôi phục nguyên vẹn trạng thái ẩn/hiện ban đầu của Layer `Background`, Layer Group `export` và toàn bộ layer trong `export`.

## Lưu ý và giới hạn

> [!NOTE]
> Layer `Background` được tự động khôi phục lại trạng thái ẩn/hiện ban đầu sau khi xuất xong.

- Thứ tự đánh số phụ thuộc trực tiếp vào vị trí từ trên xuống dưới trong Layer Group `export`.
- Script kiểm tra `export` và `id` trước khi hỏi thư mục lưu; nếu thiếu hoặc rỗng, script sẽ báo lỗi rõ ràng và dừng lại.
