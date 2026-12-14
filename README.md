<p align="center">
  <img src="assets/logo.svg" alt="Photoshop Scripts" width="180" />
</p>

<h1 align="center">Photoshop Scripts</h1>

<p align="center">
  Bộ script tự động hóa quy trình làm việc trên <strong>Adobe Photoshop</strong>: xuất ảnh hàng loạt theo quy ước layer, dọn dẹp tệp PSD và xử lý sự cố khởi động trên Windows.
</p>

---

## Danh mục script

### 1. Xuất ảnh ([Xem tổng quan nhóm](./docs/export/README.md))

| Script                                                                            | Công dụng                                                                 | Yêu cầu chính                             | Hướng dẫn                                                     |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------- |
| [`quick-export-jpg.jsx`](./scripts/export/quick-export-jpg.jsx)                   | Xuất nhanh tài liệu đang mở sang `.jpg` (WYSIWYG), tối ưu cho Action      | Đang mở tài liệu                          | [Chi tiết](./docs/export/quick-export-jpg/README.md)          |
| [`quick-export-png.jsx`](./scripts/export/quick-export-png.jsx)                   | Xuất nhanh tài liệu đang mở sang `.png` (WYSIWYG), tối ưu cho Action      | Đang mở tài liệu                          | [Chi tiết](./docs/export/quick-export-png/README.md)          |
| [`quick-export-webp.jsx`](./scripts/export/quick-export-webp.jsx)                 | Xuất nhanh tài liệu đang mở sang `.webp` (WYSIWYG), tối ưu cho Action     | Đang mở tài liệu, Photoshop 2022 (v23)+   | [Chi tiết](./docs/export/quick-export-webp/README.md)         |
| [`export-jpg-by-layer-name.jsx`](./scripts/export/export-jpg-by-layer-name.jsx)   | Xuất từng layer trong `export` thành `.jpg` theo tên layer                | Đang mở PSD, Layer Group `export`         | [Chi tiết](./docs/export/export-jpg-by-layer-name/README.md)  |
| [`export-png-by-layer-name.jsx`](./scripts/export/export-png-by-layer-name.jsx)   | Xuất từng layer trong `export` thành `.png` nền trong suốt theo tên layer | Đang mở PSD, Layer Group `export`         | [Chi tiết](./docs/export/export-png-by-layer-name/README.md)  |
| [`export-jpg-by-id-sequence.jsx`](./scripts/export/export-jpg-by-id-sequence.jsx) | Xuất ảnh `.jpg` đặt tên theo mẫu `<id>_<STT>.jpg`                         | Đang mở PSD, `export`, `id`               | [Chi tiết](./docs/export/export-jpg-by-id-sequence/README.md) |
| [`export-png-by-id-sequence.jsx`](./scripts/export/export-png-by-id-sequence.jsx) | Xuất ảnh `.png` nền trong suốt đặt tên theo mẫu `<id>_<STT>.png`          | Đang mở PSD, `export`, `id`               | [Chi tiết](./docs/export/export-png-by-id-sequence/README.md) |
| [`export-multi-format-ui.jsx`](./scripts/export/export-multi-format-ui.jsx)       | Mở hộp thoại `Save Options` để chọn xuất PNG, JPG, WebP hoặc PNG + JPG    | Đang mở PSD, `export` (WebP cần PS 2022+) | [Chi tiết](./docs/export/export-multi-format-ui/README.md)    |

### 2. Dọn dẹp tệp PSD ([Xem tổng quan nhóm](./docs/cleanup/README.md))

| Script                                                                     | Công dụng                                                          | Yêu cầu chính                            | Hướng dẫn                                                  |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------- | ---------------------------------------------------------- |
| [`delete-empty-layers.jsx`](./scripts/cleanup/delete-empty-layers.jsx)     | Xóa layer pixel rỗng, Text Layer rỗng và Layer Group rỗng          | Photoshop CS6+, mở tài liệu có > 1 layer | [Chi tiết](./docs/cleanup/delete-empty-layers/README.md)   |
| [`delete-unused-layers.jsx`](./scripts/cleanup/delete-unused-layers.jsx)   | Xóa các layer đang ẩn (kiểm tra chéo toàn bộ Layer Comp)           | Photoshop CC 2015+                       | [Chi tiết](./docs/cleanup/delete-unused-layers/README.md)  |
| [`remove-unused-filters.jsx`](./scripts/cleanup/remove-unused-filters.jsx) | Xóa Smart Filter đang tắt hoặc có `Opacity = 0%` trên Smart Object | Mở tài liệu có Smart Object              | [Chi tiết](./docs/cleanup/remove-unused-filters/README.md) |

### 3. Sửa lỗi hệ thống ([Xem tổng quan nhóm](./docs/troubleshooting/README.md))

| Script                                                                             | Công dụng                                                                   | Yêu cầu chính                                | Hướng dẫn                                                          |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------ |
| [`fix-black-home-screen.cmd`](./scripts/troubleshooting/fix-black-home-screen.cmd) | Đổi tên thư mục `UXP` thành `UXP.old` để khắc phục lỗi màn hình Home bị đen | Windows, quyền Administrator, đóng Photoshop | [Chi tiết](./docs/troubleshooting/fix-black-home-screen/README.md) |

## Cài đặt và cách chạy nhanh

### Chạy trực tiếp script `.jsx` (không cần cài đặt)

1. Mở tệp PSD cần xử lý trong Adobe Photoshop.
2. Vào **File > Scripts > Browse...**
3. Chọn tệp `.jsx` tương ứng trong thư mục [`scripts/`](./scripts).

### Cài đặt cố định vào menu Photoshop

> [!TIP]
> Cài vào thư mục `Presets/Scripts` giúp gọi nhanh script trực tiếp từ menu **File > Scripts** (nhóm `cleanup` hiển thị với tiền tố `[M]`), đồng thời cho phép gắn các script `Quick Export` vào **Photoshop Action** qua lệnh **Insert Menu Item...**.

1. Sao chép các tệp `.jsx` mong muốn vào thư mục cài đặt của Photoshop:
   - **Windows:** `C:\Program Files\Adobe\Adobe Photoshop <Phiên bản>\Presets\Scripts\`
   - **macOS:** `/Applications/Adobe Photoshop <Phiên bản>/Presets/Scripts/`
2. Khởi động lại Adobe Photoshop để cập nhật danh sách trong **File > Scripts**.

### Chạy script hệ thống `.cmd` (Windows)

1. Thoát hoàn toàn Adobe Photoshop.
2. Nhấp đúp [`fix-black-home-screen.cmd`](./scripts/troubleshooting/fix-black-home-screen.cmd) và chọn **Yes** khi Windows yêu cầu quyền Administrator (UAC).

## Cấu trúc dự án

```text
photoshop-scripts/
├── assets/
│   └── logo.svg                        # Logo dự án đã tối ưu cho Light/Dark Mode
├── docs/
│   ├── export/                         # Hướng dẫn nhóm Export Script
│   ├── cleanup/                        # Hướng dẫn nhóm Cleanup Script
│   └── troubleshooting/                # Hướng dẫn nhóm Troubleshooting Script
├── scripts/
│   ├── export/                         # Các script xuất ảnh .jsx
│   ├── cleanup/                        # Các script dọn dẹp PSD .jsx
│   └── troubleshooting/                # Script khắc phục sự cố hệ thống .cmd
├── GLOSSARY.md                         # Thuật ngữ chuẩn của dự án
└── README.md                           # Tài liệu tổng quan
```

## Nguồn tham khảo và ghi nhận

- **Nhóm Cleanup Script:** Tác giả **Jaroslav Bereza** ([bereza.cz](https://bereza.cz)) — thông tin bản quyền và giấy phép gốc được giữ nguyên trong đầu mỗi tệp script.
- **Xuất ảnh WebP (`export-multi-format-ui.jsx`):** Tham khảo hàm lưu WebP qua ActionDescriptor từ [Adobe Community](https://community.adobe.com/t5/photoshop-ecosystem-discussions/saving-webp-image-by-script/m-p/13642865#M712843).
- **Khắc phục màn hình Home bị đen (`fix-black-home-screen.cmd`):** Tham khảo hướng dẫn từ [Adobe Community](https://community.adobe.com/t5/photoshop-ecosystem-discussions/how-to-troubleshoot-black-home-screen-issues-in-photoshop-quick-tip/td-p/12815735).
