# Nhóm Export Script (Xuất ảnh)

Nhóm **Export Script** gồm 8 script `.jsx` chia theo 2 chế độ: **Quick Export** (xuất nhanh tài liệu đang mở, gắn vào Photoshop Action) và **Batch Layer Export** (xuất hàng loạt từng layer theo quy ước group `export` / `id`).

> [← Quay lại Trang chủ](../../README.md) · [Thuật ngữ chuẩn](../../GLOSSARY.md)

## Quick Export (xuất nhanh cho Photoshop Action)

Xuất trực tiếp tài liệu đang mở theo đúng hiện trạng hiển thị (WYSIWYG), không cần tạo Layer Group `export` hay `id`. Mỗi script mở 1 hộp thoại `Save As` duy nhất để nhập tên và chọn thư mục lưu, im lặng khi lưu xong để không làm gián đoạn Action.

| Script | Định dạng | Tên menu Photoshop | Yêu cầu riêng | Hướng dẫn |
| --- | --- | --- | --- | --- |
| [`quick-export-jpg.jsx`](../../scripts/export/quick-export-jpg.jsx) | JPG (`Quality = 8`) | `Quick Export JPG` | Đang mở tài liệu | [Chi tiết](./quick-export-jpg/README.md) |
| [`quick-export-png.jsx`](../../scripts/export/quick-export-png.jsx) | PNG-24 (`Compression = 0` — Large file size / Fastest saving) | `Quick Export PNG` | Đang mở tài liệu | [Chi tiết](./quick-export-png/README.md) |
| [`quick-export-webp.jsx`](../../scripts/export/quick-export-webp.jsx) | WebP (Lossy `Quality = 100`) | `Quick Export WebP` | Photoshop 2022 (v23)+ | [Chi tiết](./quick-export-webp/README.md) |

## Gắn Quick Export vào Photoshop Action

1. Sao chép 3 tệp `quick-export-*.jsx` vào thư mục `Presets/Scripts/` của Photoshop rồi khởi động lại ứng dụng.
2. Mở bảng **Actions**, tạo Action mới và gán phím tắt (ví dụ `F2`–`F12`) nếu muốn.
3. Chọn **Insert Menu Item...** trong menu bảng **Actions**, trỏ tới **File > Scripts > Quick Export JPG** (hoặc PNG / WebP) rồi nhấn **OK**.

## Batch Layer Export (xuất hàng loạt theo group `export`)

Tự động bật/tắt lần lượt từng layer trong **Export Group** (`export`) và xuất hàng loạt ra thư mục đích.

| Script | Định dạng | Quy tắc đặt tên tệp | Giao diện chọn định dạng | Group bắt buộc | Hướng dẫn |
| --- | --- | --- | --- | --- | --- |
| [`export-jpg-by-layer-name.jsx`](../../scripts/export/export-jpg-by-layer-name.jsx) | JPG | `<tên-layer>.jpg` | Không | `export` | [Chi tiết](./export-jpg-by-layer-name/README.md) |
| [`export-png-by-layer-name.jsx`](../../scripts/export/export-png-by-layer-name.jsx) | PNG-24 (nền trong suốt) | `<tên-layer>.png` | Không | `export` | [Chi tiết](./export-png-by-layer-name/README.md) |
| [`export-jpg-by-id-sequence.jsx`](../../scripts/export/export-jpg-by-id-sequence.jsx) | JPG | `<tên-layer-đầu-trong-id>_<STT>.jpg` | Không | `export`, `id` | [Chi tiết](./export-jpg-by-id-sequence/README.md) |
| [`export-png-by-id-sequence.jsx`](../../scripts/export/export-png-by-id-sequence.jsx) | PNG-24 (nền trong suốt) | `<tên-layer-đầu-trong-id>_<STT>.png` | Không | `export`, `id` | [Chi tiết](./export-png-by-id-sequence/README.md) |
| [`export-multi-format-ui.jsx`](../../scripts/export/export-multi-format-ui.jsx) | PNG, JPG, WebP | `<tên-layer>.<ext>` | Có (`Save Options`) | `export` | [Chi tiết](./export-multi-format-ui/README.md) |

> [!IMPORTANT]
> Nhóm **Batch Layer Export** yêu cầu tài liệu đang mở có Layer Group `export` (không rỗng), riêng 2 script `by-id-sequence` cần thêm Layer Group `id` (không rỗng). Layer `Background` là tùy chọn và trạng thái hiển thị ban đầu sẽ được khôi phục nguyên vẹn sau khi xuất.
