# Photoshop Scripts

Bộ thuật ngữ chuẩn cho hệ thống script tự động hóa Adobe Photoshop và tài liệu hướng dẫn trong kho lưu trữ này.

## Ngôn ngữ chuẩn

**Export Script**:
Script `.jsx` thuộc nhóm `export`, dùng để xuất ảnh từ tệp PSD theo một trong hai chế độ: **Batch Layer Export** hoặc **Quick Export**.
_Tránh_: select-folder script

**Batch Layer Export**:
Chế độ của **Export Script** tự động duyệt và xuất hàng loạt từng layer trong **Export Group** theo quy tắc **Export by Layer Name** hoặc **Export by ID Sequence**.

**Quick Export**:
Chế độ của **Export Script** xuất trực tiếp tài liệu đang mở theo đúng hiện trạng hiển thị (không cần **Export Group** hay **ID Group**), mở một hộp thoại lưu duy nhất và tối ưu để gắn vào Photoshop Action.

**Cleanup Script**:
Script `.jsx` thuộc nhóm `cleanup`, dùng để dọn dẹp các thành phần thừa trong tệp PSD như layer rỗng, layer ẩn không sử dụng hoặc Smart Filter đã tắt.
_Tránh_: Magic script, `[M]` script khi đặt tên tệp

**Troubleshooting Script**:
Script hệ thống thuộc nhóm `troubleshooting` (`.cmd` trên Windows) dùng để khắc phục sự cố vận hành của ứng dụng Adobe Photoshop.

**Export Group (`export`)**:
Layer Group bắt buộc mang tên chính xác `export` trong tệp PSD, chứa các layer nội dung sẽ lần lượt được bật hiển thị khi chạy **Export Script**.

**ID Group (`id`)**:
Layer Group bắt buộc mang tên chính xác `id` dùng cho chế độ **Export by ID Sequence**, trong đó tên layer đầu tiên được lấy làm tiền tố cho tệp ảnh đầu ra.

**Export by Layer Name**:
Chế độ xuất của **Export Script** đặt tên từng tệp ảnh trùng với tên layer tương ứng trong **Export Group**.

**Export by ID Sequence**:
Chế độ xuất của **Export Script** đặt tên tệp ảnh theo mẫu `<tên layer đầu trong ID Group>_<STT>`, đánh số tăng dần từ `1`.
_Tránh_: select-folder
