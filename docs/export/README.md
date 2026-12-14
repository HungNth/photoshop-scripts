# Nhóm Export Script (Xuất ảnh hàng loạt)

Nhóm **Export Script** gồm 5 script `.jsx` giúp tự động bật/tắt từng layer trong **Export Group** (`export`) và xuất hàng loạt thành tệp JPG, PNG hoặc WebP.

> [← Quay lại Trang chủ](../../README.md) · [Thuật ngữ chuẩn](../../GLOSSARY.md)

## So sánh các script

| Script | Định dạng | Quy tắc đặt tên tệp | Giao diện chọn định dạng | Group bắt buộc | Hướng dẫn |
| --- | --- | --- | --- | --- | --- |
| [`export-jpg-by-layer-name.jsx`](../../scripts/export/export-jpg-by-layer-name.jsx) | JPG | `<tên-layer>.jpg` | Không | `export` | [Chi tiết](./export-jpg-by-layer-name/README.md) |
| [`export-png-by-layer-name.jsx`](../../scripts/export/export-png-by-layer-name.jsx) | PNG-24 (nền trong suốt) | `<tên-layer>.png` | Không | `export` | [Chi tiết](./export-png-by-layer-name/README.md) |
| [`export-jpg-by-id-sequence.jsx`](../../scripts/export/export-jpg-by-id-sequence.jsx) | JPG | `<tên-layer-đầu-trong-id>_<STT>.jpg` | Không | `export`, `id` | [Chi tiết](./export-jpg-by-id-sequence/README.md) |
| [`export-png-by-id-sequence.jsx`](../../scripts/export/export-png-by-id-sequence.jsx) | PNG-24 (nền trong suốt) | `<tên-layer-đầu-trong-id>_<STT>.png` | Không | `export`, `id` | [Chi tiết](./export-png-by-id-sequence/README.md) |
| [`export-multi-format-ui.jsx`](../../scripts/export/export-multi-format-ui.jsx) | PNG, JPG, WebP | `<tên-layer>.<ext>` | Có (`Save Options`) | `export` | [Chi tiết](./export-multi-format-ui/README.md) |

## Điều kiện chung của tệp PSD

> [!IMPORTANT]
> Cả 5 **Export Script** đều yêu cầu tài liệu đang mở trong Photoshop có Layer Group mang tên chính xác là `export` (không rỗng). Riêng các script `by-id-sequence` yêu cầu thêm Layer Group `id` (không rỗng).
>
> - Tệp PSD chưa lưu vẫn chạy được bình thường (hộp thoại chọn thư mục sẽ mở tự do thay vì trỏ sẵn vào thư mục chứa PSD).
> - Layer `Background` là tùy chọn: nếu có, script sẽ tự động bật khi xuất JPG, tắt khi xuất PNG và khôi phục lại đúng trạng thái ẩn/hiện ban đầu sau khi xong.
