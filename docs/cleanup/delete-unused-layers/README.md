# delete-unused-layers

Xóa các layer đang tắt hiển thị (ẩn) không được sử dụng trong tệp PSD, có kiểm tra chéo toàn bộ **Layer Comp** trước khi xóa.

> File script: [`delete-unused-layers.jsx`](../../../scripts/cleanup/delete-unused-layers.jsx) · [Nhóm Cleanup](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Adobe Photoshop **CC 2015 trở lên**.
- Đang mở tệp PSD cần dọn dẹp.

## Cách sử dụng

1. Sao lưu tệp PSD nếu tài liệu phức tạp hoặc chứa nhiều phương án thiết kế dự phòng đang ẩn.
2. Trong Photoshop, chọn **File > Scripts > Browse...** và chọn [`delete-unused-layers.jsx`](../../../scripts/cleanup/delete-unused-layers.jsx) (hoặc chọn **[M] Delete unused layers 1.0** trong **File > Scripts > Magic** nếu đã cài).
3. Chờ script duyệt các layer và Layer Comp cho đến khi hoàn tất.

## Kết quả đầu ra

- Xóa tất cả các layer không bị khóa đang ở trạng thái ẩn.
- Nếu tài liệu có sử dụng **Layer Comp**, script sẽ duyệt qua từng Layer Comp và chỉ xóa những layer bị ẩn trong **mọi** Layer Comp, sau đó khôi phục lại Layer Comp đang chọn ban đầu.
- Toàn bộ thao tác được gom vào một bước History (`[M] Delete unused layers`).

## Lưu ý và giới hạn

> [!WARNING]
> Script này xóa mọi layer không khóa đang tắt mắt (nếu chúng không hiển thị ở bất kỳ Layer Comp nào). Hãy chắc chắn bạn không giữ các layer ghi chú, bản nháp hoặc asset dự phòng ở trạng thái ẩn trước khi chạy.

- Các layer Clipping Mask gắn với layer bị xóa cũng được đưa vào danh sách xóa; riêng các layer Clipping Mask đang bị khóa sẽ được giữ lại và tự động ẩn trên toàn bộ Layer Comp.
- Mã nguồn script được phân phối ở dạng biên dịch JSXBIN theo bản quyền gốc của tác giả **Jaroslav Bereza** ([bereza.cz/ps](https://bereza.cz/ps)) — cho phép dùng miễn phí cho mục đích cá nhân và thương mại, không bán lại hoặc xóa thông tin giấy phép.
