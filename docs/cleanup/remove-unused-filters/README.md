# remove-unused-filters

Xóa các **Smart Filter** đang bị tắt hiển thị hoặc có `Opacity = 0%` trên toàn bộ **Smart Object** không bị khóa trong tệp PSD.

> File script: [`remove-unused-filters.jsx`](../../../scripts/cleanup/remove-unused-filters.jsx) · [Nhóm Cleanup](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Đang mở tệp PSD trong Adobe Photoshop có chứa ít nhất một Smart Object đã gắn Smart Filter.

## Cách sử dụng

1. Mở tệp PSD cần làm sạch bộ lọc trong Photoshop.
2. Chọn **File > Scripts > Browse...** và mở [`remove-unused-filters.jsx`](../../../scripts/cleanup/remove-unused-filters.jsx) (hoặc chọn **[M] Remove unused filters 1.0** trong **File > Scripts > Magic** nếu đã cài).
3. Script chạy ngay mà không cần hộp thoại cấu hình thêm.

## Kết quả đầu ra

- Quét toàn bộ Smart Object không bị khóa trong tài liệu và xóa:
  - Toàn bộ cụm Smart Filter nếu cả mục `Smart Filters` đang bị tắt mắt (áp dụng trên Photoshop CC 2015 / v16 trở lên).
  - Từng Smart Filter riêng lẻ đang bị tắt mắt hoặc có `Opacity = 0%`.
- Gom toàn bộ thao tác thành một bước History duy nhất (`[M] Remove unused filters`) để dễ hoàn tác.

## Lưu ý và giới hạn

- Các Smart Object đang khóa toàn bộ (`Lock All`) và các layer thông thường sẽ được bỏ qua.
- Trong quá trình chạy, script tạm chuyển chế độ Action Playback sang `Accelerated` và tắt hộp thoại cảnh báo để xử lý nhanh hơn, sau đó khôi phục lại thiết lập hộp thoại ban đầu.
- Tác giả: **Jaroslav Bereza** ([bereza.cz](https://bereza.cz)) — cho phép dùng miễn phí cho mục đích cá nhân và thương mại, giữ nguyên thông tin giấy phép khi chia sẻ lại.
