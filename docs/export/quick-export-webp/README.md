# quick-export-webp

Xuất nhanh tài liệu đang mở sang `.webp` đúng theo hiện trạng hiển thị (WYSIWYG), không cần Layer Group `export` hay `id`, tối ưu để gắn trực tiếp vào Photoshop Action.

> File script: [`quick-export-webp.jsx`](../../../scripts/export/quick-export-webp.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- **Adobe Photoshop 2022 (v23) trở lên** để hỗ trợ lưu định dạng WebP gốc.
- Đang mở sẵn tài liệu cần xuất (không bắt buộc lưu trước hay tạo Layer Group `export` / `id`).

## Cách sử dụng

### Chạy trực tiếp hoặc qua Action

1. Kích hoạt Action đã gắn `Quick Export WebP` (hoặc vào **File > Scripts > Browse...** chọn [`quick-export-webp.jsx`](../../../scripts/export/quick-export-webp.jsx)).
2. Trong hộp thoại `Save WebP As`, chọn thư mục lưu và chỉnh tên tệp nếu cần (mặc định điền sẵn tên tài liệu tại thư mục PSD, hoặc Desktop nếu chưa lưu).
3. Nhấn **Save** (hoặc `Enter`). Nhấn **Cancel** sẽ dừng im lặng.

### Gắn vào Photoshop Action

1. Sao chép [`quick-export-webp.jsx`](../../../scripts/export/quick-export-webp.jsx) vào thư mục `Presets/Scripts/` của Photoshop rồi khởi động lại ứng dụng.
2. Mở bảng **Actions**, tạo Action mới (gán phím tắt nếu muốn).
3. Vào menu góc phải bảng **Actions** > **Insert Menu Item...**, chọn **File > Scripts > Quick Export WebP** rồi nhấn **OK**.
4. Dừng ghi (Stop) để sử dụng nhanh.

## Kết quả đầu ra

- Định dạng: `.webp` (Lossy `Quality = 100`, giữ dữ liệu XMP, EXIF và Photoshop Extras, lưu bản sao `copy = true`, phần mở rộng `.webp` viết thường).
- Xuất đúng toàn bộ nội dung đang hiển thị trên canvas; không thay đổi Layer `Background`.
- Không hiện thông báo sau khi xuất thành công hoặc khi hủy.

## Lưu ý và giới hạn

> [!NOTE]
> Nếu tài liệu gốc đang ở hệ màu khác RGB (như CMYK, Grayscale) hoặc độ sâu bit khác `8-bit`, script tự nhân bản gộp tạm (`duplicate`), chuyển bản tạm sang profile `sRGB IEC61966-2.1` (RGB, `8 Bits/Channel`) để xuất WebP rồi đóng bản tạm không lưu — tệp PSD gốc của bạn vẫn giữ nguyên hệ màu và độ sâu bit ban đầu.

- Nếu chạy trên phiên bản Photoshop cũ hơn v23, script sẽ báo lỗi phiên bản ngay trước khi mở hộp thoại lưu.
- Tham khảo hàm lưu WebP gốc từ [Adobe Community](https://community.adobe.com/t5/photoshop-ecosystem-discussions/saving-webp-image-by-script/m-p/13642865#M712843).
