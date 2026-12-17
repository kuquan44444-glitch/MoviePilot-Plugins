# Thông báo qua email

Hỗ trợ gửi thông báo email qua SMTP, người nhận lấy từ email trong quản lý người dùng theo phạm vi gửi thông báo (all/user/admin), email trống thì bỏ qua.

## Chức năng

- Gửi thông báo email qua máy chủ SMTP.
- Người nhận lấy từ email trong quản lý người dùng theo phạm vi gửi thông báo (all/user/admin).
- Email trống thì bỏ qua người dùng đó.
- Hỗ trợ lọc theo loại tin nhắn (Download/Organize/Subscribe/SiteMessage/MediaServer/Manual/Plugin/Agent/Other).
- Nội dung email dùng mẫu HTML đã làm đẹp, kèm áp phích tài nguyên và liên kết nhảy ("Xem chi tiết").

## Cấu hình

| Mục cấu hình | Mô tả |
| --- | --- |
| Bật plugin | Có bật plugin này hay không |
| Máy chủ SMTP | Ví dụ `smtp.qq.com` |
| Cổng SMTP | Ví dụ `465` |
| Email người gửi | Địa chỉ email gửi |
| Mã ủy quyền/mật khẩu SMTP | Mã ủy quyền email (đa số hộp thư cần dùng mã ủy quyền thay vì mật khẩu đăng nhập) |
| Dùng mã hóa SSL | Có dùng kết nối mã hóa SSL hay không |
| Loại tin nhắn | Loại tin nhắn cần gửi |
| Mẫu thông báo | Mẫu nội dung email (Đêm chảy sáng/Ảnh đầu quang ảnh/Toàn màn hình nhập vai) |

## Logic người nhận

Người nhận lấy từ email trong quản lý người dùng theo phạm vi gửi thông báo (all/user/admin):

- `admin`: gửi tới email quản trị viên (`SUPERUSER`).
- `user`: gửi tới email người dùng liên kết với tin nhắn.
- `all`: gửi tới mọi email người dùng.

Email trống thì bỏ qua người dùng đó.

## Mẫu thông báo

Nội dung email hỗ trợ ba mẫu media, chọn trong cài đặt plugin qua "Mẫu thông báo":

| Mẫu | Đặc điểm |
| --- | --- |
| Đêm chảy sáng | Nền tối + chuyển sắc xanh tím, áp phích ngang ở giữa, trường hiển thị dạng danh sách căn trái "tên trường: giá trị" |
| Ảnh đầu quang ảnh | Áp phích ngang toàn chiều rộng làm ảnh đầu + lớp phủ chuyển sắc, tiêu đề chồng lên áp phích, trường xếp từng dòng từ trên xuống |
| Toàn màn hình nhập vai | Áp phích ngang phủ kín nền email + lớp phủ chuyển sắc, lớp văn bản nổi, trường hiển thị dạng nhãn viên nang |

### Tự động hạ cấp

Plugin tự động chọn mẫu theo thông báo có kèm áp phích hay không:

- **Thông báo media** (có áp phích, như tải tài nguyên, sắp xếp vào thư viện, đăng ký theo dõi): dùng mẫu media đã cấu hình.
- **Thông báo không phải media** (không áp phích, như tin nhắn trang nguồn, tin nhắn plugin, thông báo hệ thống): tự động hạ xuống **mẫu văn bản chung** (thẻ văn bản sáng đơn giản), tránh không có áp phích vẫn áp mẫu media.

- Áp phích và liên kết đến từ dữ liệu sự kiện thông báo (trường `image` và `link`), không có áp phích hoặc liên kết thì vùng tương ứng tự động ẩn.
- Nội dung chính của mọi loại thông báo (loại, danh mục, chất lượng, số file, kích thước, v.v.) đều hiển thị đầy đủ.
