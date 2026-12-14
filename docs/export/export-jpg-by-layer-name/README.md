# export-jpg-by-layer-name

Xuất hàng loạt các layer nằm trong **Export Group** (`export`) thành ảnh `.jpg`, giữ bật `Background` (nếu có) và đặt tên tệp theo đúng tên từng layer.

> File script: [`export-jpg-by-layer-name.jsx`](../../../scripts/export/export-jpg-by-layer-name.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc phải lưu PSD trước).
- Tệp PSD có Layer Group mang tên `export` và chứa ít nhất 1 layer bên trong.
- Layer `Background` là tùy chọn (nếu có sẽ tự bật khi xuất JPG).

## Cách sử dụng

1. Chuẩn bị tên từng layer trong Layer Group `export` sao cho khớp với tên tệp `.jpg` mong muốn.
2. Trong Photoshop, chọn **File > Scripts > Browse...** và trỏ tới [`export-jpg-by-layer-name.jsx`](../../../scripts/export/export-jpg-by-layer-name.jsx) (hoặc chạy trực tiếp từ menu **File > Scripts** nếu đã cài).
3. Khi hộp thoại `Select Destination Folder` hiện lên, chọn thư mục lưu ảnh rồi nhấn **OK** / **Select Folder** (nếu bấm hủy, script thông báo `No folder selected. Operation cancelled.` và dừng an toàn).
4. Chờ thông báo `Process has been completed` xuất hiện và nhấn **OK**.

## Kết quả đầu ra

- Định dạng: `.jpg` (Baseline Optimized, nhúng Color Profile, `Matte = None`, `Quality = 8`, phần mở rộng viết thường).
- Quy tắc đặt tên tệp: `<tên-layer>.jpg`. Các ký tự không hợp lệ trong tên tệp (`\`, `/`, `:`, `*`, `?`, `"`, `<`, `>`, `|`) sẽ được tự động thay bằng `_`.
- Trạng thái PSD sau khi chạy: toàn bộ trạng thái ẩn/hiện ban đầu của Layer Group `export`, từng layer con bên trong và Layer `Background` được khôi phục nguyên vẹn.

## Lưu ý và giới hạn

> [!NOTE]
> Nếu tệp PSD đã được lưu trên ổ đĩa, hộp thoại chọn thư mục sẽ mở sẵn tại thư mục chứa PSD để bạn thao tác nhanh; nếu là tài liệu mới chưa lưu, hộp thoại sẽ mở cho phép chọn thư mục bất kỳ.

- Trước khi xuất từng layer, script tự động ẩn toàn bộ các layer khác trong `export` để tránh tình trạng layer đang bật sẵn bị đè (bleed) vào các ảnh xuất ra trước đó.
- Script sẽ báo lỗi rõ ràng và dừng sớm nếu chưa mở tài liệu hoặc Layer Group `export` không tồn tại / bị rỗng.
