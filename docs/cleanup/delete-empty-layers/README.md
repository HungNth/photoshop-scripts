# delete-empty-layers

Quét nhanh và xóa toàn bộ layer pixel rỗng, Text Layer rỗng và Layer Group rỗng trong tệp PSD bằng Action Manager tốc độ cao.

> File script: [`delete-empty-layers.jsx`](../../../scripts/cleanup/delete-empty-layers.jsx) · [Nhóm Cleanup](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop **CS6 trở lên** (thanh tiến trình hiển thị trên Photoshop CC 2015 / v16 trở lên).
- Đang mở một tài liệu có nhiều hơn 1 layer.

## Cách sử dụng

1. Mở tệp PSD cần dọn dẹp trong Adobe Photoshop.
2. Chọn **File > Scripts > Browse...** và trỏ tới [`delete-empty-layers.jsx`](../../../scripts/cleanup/delete-empty-layers.jsx) (hoặc chọn **[M] Delete all empty layers faster v1.1** trong **File > Scripts > Magic** nếu đã cài đặt).
3. Chờ thanh tiến trình quét và xóa layer hoàn tất.
4. Đọc hộp thoại thống kê số layer/group đã xóa và nhấn **OK**.

## Kết quả đầu ra

- Xóa các layer pixel có kích thước rỗng (`top === bottom`), Text Layer không có nội dung chữ (`""`) và các Layer Group chỉ chứa thành phần rỗng.
- Toàn bộ thao tác được gom vào một bước History duy nhất (`Delete all empty layers faster`) để dễ dàng hoàn tác (`Ctrl+Z` / `Cmd+Z`).
- Hiển thị thông báo tổng kết số lượng layer và group đã xóa cùng số lượng còn lại (hoặc `There is nothing to delete.` nếu không có layer rỗng).

## Lưu ý và giới hạn

- Không xóa các layer hoặc Layer Group đang khóa toàn bộ (`Lock All`), cũng như các layer con nằm trong một group đang bị khóa.
- Nếu một layer rỗng sắp bị xóa có các layer đính kèm theo dạng Clipping Mask phía trên, script sẽ tự động ẩn các layer Clipping Mask đó thay vì để chúng bung ra phá vỡ bố cục.
- Trong bảng thống kê kết quả, Photoshop tính cả **Artboard** như Layer Group.
- Tác giả: **Jaroslav Bereza** ([bereza.cz](https://bereza.cz)), giấy phép GPL v3.
