# fix-black-home-screen

Khắc phục lỗi màn hình Home của Adobe Photoshop bị đen trên Windows bằng cách đổi tên thư mục thành phần `UXP` thành `UXP.old` (hoặc `UXP.old.2`, `UXP.old.3`... nếu đã tồn tại).

> File script: [`fix-black-home-screen.cmd`](../../../scripts/troubleshooting/fix-black-home-screen.cmd) · [Nhóm Troubleshooting](../README.md) · [Trang chủ](../../../README.md)

## Yêu cầu chuẩn bị

- Hệ điều hành **Windows**.
- Tài khoản có quyền **Administrator** (script sẽ tự yêu cầu xác nhận UAC khi chạy).
- Đã **đóng hoàn toàn Adobe Photoshop** (script tự kiểm tra tiến trình `Photoshop.exe` và báo lỗi nếu vẫn đang chạy).

## Cách sử dụng

1. Thoát hoàn toàn ứng dụng Adobe Photoshop.
2. Nhấp đúp vào [`fix-black-home-screen.cmd`](../../../scripts/troubleshooting/fix-black-home-screen.cmd) (hoặc chuột phải chọn **Run as administrator**).
3. Chọn **Yes** khi hộp thoại xác nhận quyền Administrator (UAC) hiện lên.
4. Đọc kết quả trên cửa sổ dòng lệnh (cửa sổ sẽ tạm dừng để bạn xem thông báo), nhấn phím bất kỳ để đóng rồi khởi động lại Adobe Photoshop.

## Kết quả đầu ra

- Kiểm tra nếu `Photoshop.exe` đang chạy thì dừng và yêu cầu đóng Photoshop trước.
- Kiểm tra sự tồn tại của `C:\Program Files\Common Files\Adobe\UXP`; nếu không tìm thấy sẽ thông báo rõ (và ghi chú nếu `UXP.old` đã có sẵn).
- Tự chọn tên sao lưu không bị trùng (`UXP.old`, `UXP.old.2`, `UXP.old.3`...) và đổi tên thư mục `UXP` sang tên đó, kiểm tra mã lỗi thực tế sau khi đổi tên.

## Lưu ý và giới hạn

> [!WARNING]
> Việc đổi tên thư mục `UXP` có thể làm vô hiệu hóa màn hình Home mới và các plugin/bảng mở rộng chạy trên nền tảng **UXP** của Photoshop.

- **Hoàn tác (Rollback):** Đóng Photoshop và đổi tên thư mục sao lưu (`UXP.old` hoặc `UXP.old.<số>`) trở lại thành `UXP`.
- Nếu lệnh đổi tên thất bại do tiến trình nền của Adobe đang giữ khóa thư mục, hãy mở Task Manager đóng hết các tiến trình Adobe liên quan rồi chạy lại.
- Tham khảo hướng dẫn gốc từ [Adobe Community](https://community.adobe.com/t5/photoshop-ecosystem-discussions/how-to-troubleshoot-black-home-screen-issues-in-photoshop-quick-tip/td-p/12815735).
