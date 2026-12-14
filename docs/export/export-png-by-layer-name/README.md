# export-png-by-layer-name

Xuất hàng loạt các layer nằm trong **Export Group** (`export`) thành ảnh `.png` nền trong suốt, đặt tên tệp theo đúng tên từng layer.

> File script: [`export-png-by-layer-name.jsx`](../../../scripts/export/export-png-by-layer-name.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc phải lưu PSD trước).
- Tệp PSD có Layer Group mang tên `export` và chứa ít nhất 1 layer bên trong.
- Layer `Background` là tùy chọn (nếu có sẽ tự tắt trong lúc xuất PNG).

## Cách sử dụng

1. Đặt tên từng layer trong Layer Group `export` theo đúng tên tệp `.png` cần xuất.
2. Trong Photoshop, chọn **File > Scripts > Browse...** và chọn [`export-png-by-layer-name.jsx`](../../../scripts/export/export-png-by-layer-name.jsx).
3. Trong hộp thoại `Select Destination Folder`, chọn thư mục lưu ảnh rồi nhấn **OK** / **Select Folder** (bấm hủy sẽ dừng an toàn).
4. Chờ thông báo `Process has been completed` và nhấn **OK**.

## Kết quả đầu ra

- Định dạng: `.png` (PNG-24 có kênh trong suốt, `Interlaced = false`, `Compression = 0` — Large file size / Fastest saving, phần mở rộng viết thường).
- Quy tắc đặt tên tệp: `<tên-layer>.png`. Các ký tự không hợp lệ (`\`, `/`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) sẽ tự động chuyển thành `_`.
- Trạng thái PSD sau khi chạy: khôi phục nguyên vẹn trạng thái ẩn/hiện ban đầu của Layer `Background`, Layer Group `export` và từng layer con bên trong.

## Lưu ý và giới hạn

> [!NOTE]
> Sau khi xuất xong, Layer `Background` được khôi phục lại trạng thái ban đầu (nếu trước đó đang bật thì sẽ bật lại) nên không làm thay đổi bố cục bạn đang xem trong PSD.

- Trước khi xuất, script ẩn toàn bộ các layer trong `export` rồi mới bật lần lượt từng layer để tránh chồng hình giữa các layer đang bật sẵn.
- Script kiểm tra và thông báo sớm nếu chưa mở tài liệu hoặc Layer Group `export` không tồn tại / bị rỗng.
