# export-multi-format-ui

Mở hộp thoại `Save Options` cho phép xuất hàng loạt các layer trong **Export Group** (`export`) sang PNG, JPG, WebP hoặc cả PNG và JPG ngay trong cùng một phiên làm việc.

> File script: [`export-multi-format-ui.jsx`](../../../scripts/export/export-multi-format-ui.jsx) · [Nhóm Export](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop đang mở sẵn tài liệu cần xuất (không bắt buộc phải lưu PSD trước).
- Tệp PSD có Layer Group mang tên `export` và chứa ít nhất 1 layer bên trong.
- Layer `Background` là tùy chọn (nếu có sẽ tự tắt khi xuất PNG, bật khi xuất JPG và giữ nguyên trạng thái ban đầu khi xuất WebP).
- Nếu sử dụng nút **Save WebP**: cần **Adobe Photoshop 2022 (v23)** trở lên để hỗ trợ lưu WebP gốc.

## Cách sử dụng

1. Trong Photoshop, chọn **File > Scripts > Browse...** và mở [`export-multi-format-ui.jsx`](../../../scripts/export/export-multi-format-ui.jsx).
2. Chọn thư mục lưu ảnh trong hộp thoại `Select Destination Folder` và xác nhận (nếu hủy, script thông báo `No folder selected. Operation cancelled.` và dừng lại).
3. Trên cửa sổ `Save Options`, bấm định dạng muốn xuất:
   - **Save PNG**: xuất ảnh `.png` nền trong suốt.
   - **Save JPG**: xuất ảnh `.jpg` có nền `Background`.
   - **Save WebP**: xuất ảnh `.webp`.
   - **Save PNG and JPG**: xuất đồng thời cả `.png` và `.jpg` cho từng layer.
4. Khi thấy thông báo `Process has been completed`, bạn có thể bấm thêm định dạng khác để xuất tiếp vào cùng thư mục hoặc bấm **Close** để đóng hộp thoại.

## Kết quả đầu ra

- Quy tắc đặt tên tệp: `<tên-layer>.<ext>` (các ký tự không hợp lệ trong tên layer tự động được thay bằng `_`).
- Thông số theo định dạng:
  - **PNG**: PNG-24 nền trong suốt, `Compression = 0` (Large file size / Fastest saving), `Interlaced = false`, tự động ẩn `Background`.
  - **JPG**: Baseline Optimized, nhúng Color Profile, `Quality = 8`, tự động bật `Background`.
  - **WebP**: Lossy `Quality = 100`, giữ dữ liệu XMP, EXIF và Photoshop Extras, lưu dưới dạng bản sao (`copy = true`) để không ghi đè hoặc đổi tên tài liệu PSD đang mở.
- Sau mỗi lượt xuất, script tự động khôi phục nguyên vẹn trạng thái ẩn/hiện ban đầu của `Background`, `export` và các layer con, đảm bảo không rò rỉ trạng thái giữa các lần bấm nút khác nhau.

## Lưu ý và giới hạn

> [!WARNING]
> Khi chọn **Save WebP**:
> - Script giữ nguyên trạng thái ẩn/hiện hiện tại của Layer `Background` (không tự động bật hay tắt).
> - Nếu tài liệu chưa ở hệ màu RGB hoặc khác 8-bit, script sẽ kiểm tra và chuyển đổi tài liệu đang mở sang profile `sRGB IEC61966-2.1` (RGB) và `8 Bits/Channel` một lần trước khi xuất. Hãy lưu PSD hoặc hoàn tác nếu bạn đang làm việc ở CMYK/16-bit.

- Nếu bấm **Save WebP** trên Photoshop cũ hơn v23, script chỉ hiện cảnh báo một lần và dừng lượt xuất đó ngay, không lặp thông báo theo từng layer.
- Tham khảo hàm lưu WebP từ [Adobe Community](https://community.adobe.com/t5/photoshop-ecosystem-discussions/saving-webp-image-by-script/m-p/13642865#M712843).
