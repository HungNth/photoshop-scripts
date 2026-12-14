# Nhóm Cleanup Script (Dọn dẹp tệp PSD)

Nhóm **Cleanup Script** gồm 3 script `.jsx` giúp loại bỏ thành phần thừa để giảm dung lượng tệp PSD và tăng tốc thao tác trong Photoshop.

> [← Quay lại Trang chủ](../../README.md) · [Thuật ngữ chuẩn](../../GLOSSARY.md)

## So sánh các script

| Script | Đối tượng dọn dẹp | Yêu cầu Photoshop | Tên trong menu Photoshop | Hướng dẫn |
| --- | --- | --- | --- | --- |
| [`delete-empty-layers.jsx`](../../scripts/cleanup/delete-empty-layers.jsx) | Layer pixel rỗng, Text Layer rỗng, Layer Group rỗng | CS6 trở lên | `[M] Delete all empty layers faster v1.1` | [Chi tiết](./delete-empty-layers/README.md) |
| [`delete-unused-layers.jsx`](../../scripts/cleanup/delete-unused-layers.jsx) | Layer đang ẩn (có xét toàn bộ Layer Comp) | CC 2015 trở lên | `[M] Delete unused layers 1.0` | [Chi tiết](./delete-unused-layers/README.md) |
| [`remove-unused-filters.jsx`](../../scripts/cleanup/remove-unused-filters.jsx) | Smart Filter đang tắt hoặc `Opacity = 0%` | Mở sẵn tài liệu có Smart Object | `[M] Remove unused filters 1.0` | [Chi tiết](./remove-unused-filters/README.md) |

## Ghi nhận tác giả

Cả 3 script trong nhóm `cleanup` là tác phẩm của **Jaroslav Bereza** ([bereza.cz](https://bereza.cz)). Tên tệp đã được chuẩn hóa trong kho lưu trữ này, đồng thời giữ nguyên thông tin bản quyền, giấy phép và thẻ `<javascriptresource>` bên trong mã nguồn.
