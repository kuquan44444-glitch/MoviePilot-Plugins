# Trợ lý IP tin cậy WeCom (WeComIPGuard)

Tự động đồng bộ IP công cộng động tới **danh sách trắng IP tin cậy** của ứng dụng WeCom, giải quyết lỗi `not allow to access from your ip` xuất hiện khi gọi ứng dụng WeCom.

IP công cộng của băng thông rộng gia đình / mạng di động sẽ thay đổi không định kỳ, mỗi lần thay đổi đều thủ công tới hậu đài WeCom sửa một lượt IP tin cậy rất phiền. Plugin này định kỳ kiểm tra IP, một khi thay đổi tự động ghi vào mọi ứng dụng đã cấu hình.

## Chức năng

- **Kiểm tra IPv4 nghiêm ngặt**: chỉ dùng giao diện chuyên IPv4, và dùng `ipaddress` kiểm tra bản thân địa chỉ, lọc địa chỉ mạng riêng / vòng lặp / dành riêng, không nhầm IPv6 hoặc số phiên bản thành IP.
- **Giữ sống CPU thấp**: trước tiên gửi một yêu cầu HTTP thông thường phán đoán trạng thái đăng nhập, và gộp `Set-Cookie` trong phản hồi về cục bộ thực hiện gia hạn. Chỉ khi dò sống thất bại mới khởi động lõi trình duyệt kiểm tra lại, trạng thái thường hầu như không chiếm CPU.
- **Không sót đồng bộ**: trạng thái đăng nhập mất hiệu lực không lặng lẽ bỏ qua, mà ghi dấu chờ đồng bộ; trạng thái đăng nhập khôi phục xong tự động ghi bù.
- **Ghi xong đọc lại kiểm tra**: mỗi ứng dụng ghi xong mở lại hộp thoại cấu hình đọc về, xác nhận thật sự ghi vào rồi.
- **Bảng điều khiển trạng thái**: trang chi tiết plugin trực tiếp hiển thị IP hiện tại, trạng thái đăng nhập, kết quả đồng bộ, trạng thái chờ đồng bộ và chi tiết.
- **Nhiều nguồn Cookie**: CookieCloud, HeaderString thủ công, đăng nhập quét mã tích hợp (hỗ trợ mã xác thực điện thoại).

## Cấu hình

| Mục cấu hình | Mô tả |
| --- | --- |
| Bật plugin | Công tắc tổng; bật xong tự động kiểm tra một lần IP và đồng bộ |
| Kiểm tra ngay một lần | Lưu xong lập tức chạy một lần kiểm tra |
| Gửi thông báo | Có đẩy thông báo WeCom hay không |
| Nhật ký gỡ lỗi | Xuất thông tinkiểm tra chi tiết hơn |
| Ghi đè IP đã có (tắt thì thêm) | Bật: trực tiếp ghi đè; tắt: theo dấu chấm phẩy thêm |
| Lấy Cookie từ CookieCloud | Từ CookieCloud kéo Cookie WeCom |
| Địa chỉ quản lý ứng dụng WeCom | **Bắt buộc**, nhiều địa chỉ phân cách dấu phẩy tiếng Anh |
| Cookie mất hiệu lực tự động đăng nhập | Mất hiệu lực xong tự động vào quy trình đăng nhập quét mã |
| Chu kỳ kiểm tra IP | Mặc định `*/11 * * * *` |
| Chu kỳ giữ sống Cookie | Mặc định `*/5 * * * *` |
| Chu kỳ thông báo mất hiệu lực | Tắt đăng nhập tự động lúc có hiệu lực, mặc định `0 * * * *` |
| Quá thời gian HTTP (giây) | Mặc định 15 |
| Quá thời gian trình duyệt (giây) | Mặc định 180 |
| Cookie thủ công (không bắt buộc) | Định dạng HeaderString |
| ID thành viên nhận mã QR đăng nhập (không bắt buộc) | Để trống gửi mọi thành viên |
| Nguồn IP tùy chỉnh (không bắt buộc) | Để trống dùng nguồn tích hợp |

Nguồn IP tích hợp:
- `https://ddns.oray.com/checkip`
- `https://ipv4.icanhazip.com`
- `https://v4.ipip.net`
- `https://ipinfo.io/ip`

## Gợi ý sử dụng

1. **Lần đầu sử dụng**: điền địa chỉ quản lý ứng dụng WeCom và bật, plugin tự động kiểm tra một lần; cũng có thể tại trang chi tiết nhấn "Kiểm tra ngay một lần".
2. **Trạng thái đăng nhập mất hiệu lực**: trả lời `#登录企业微信` (lệnh nguyên văn) cho ứng dụng MoviePilot quét lại.
3. **Cần xác thực điện thoại**: theo định dạng `#123456` trả lời mã xác thực.

### Cách lấy địa chỉ ứng dụng

Hậu đài quản lý WeCom → Quản lý ứng dụng → mở bất kỳ ứng dụng tự xây nào → thanh địa chỉ trang dạng như:

```
https://work.weixin.qq.com/wework_admin/frame#/apps/modApiApp/0000000000000000
```

Có nhiều ứng dụng thì phân cách dấu phẩy tiếng Anh điền vào "Địa chỉ quản lý ứng dụng WeCom".

## Phụ thuộc

Không phụ thuộc Python bổ sung. Lõi trình duyệt `cloakbrowser` do image chạy MoviePilot V3 kèm theo.

## Giấy phép

MIT
