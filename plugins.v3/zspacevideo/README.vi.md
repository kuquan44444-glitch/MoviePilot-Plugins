![Video ZSpace](https://raw.githubusercontent.com/xiaoyaner0201/MoviePilot-ZSpaceVideo/main/docs/images/banner.jpg)

# Video ZSpace (ZSpaceVideo)

Dùng ủy quyền OAuth chính thức ZSpace (`zspace-cli`, không cookie) kết nối thư viện video ZSpace: MoviePilot sắp xếp hoàn thành xong chỉ làm mới phân loại chứa thư mục đó; phim xem xong trong thư viện video ZSpace liệt kê tập trung, theo tùy chọn gỡ khỏi thư viện hoặc cùng seed xóa được.

Hướng dẫn đầy đủ và ảnh chụp: <https://github.com/xiaoyaner0201/MoviePilot-ZSpaceVideo>

![Danh sách đã xem](https://raw.githubusercontent.com/xiaoyaner0201/MoviePilot-ZSpaceVideo/main/docs/images/watched-list.png)

## Chức năng

- **Ủy quyền chính thức**: trang plugin nhấn "Bắt đầu ủy quyền" → đăng nhập ZSpace → dán mã ủy quyền một lần. Thông tin xác thực chỉ lưu thư mục dữ liệu plugin (0700), mã ủy quyền không vào nhật ký, cấu hình, tham số lệnh và biến môi trường. `zspace-cli` theo phiên bản, số byte và SHA-256 cố định, kiểm tra không qua không thực hiện.
- **Làm mới theo thư mục**: sự kiện sắp xếp hoàn thành → đổi thành đường dẫn ZSpace → tìm phân loại thư viện video chứa nó → khử rung gộp (mặc định yên 60 giây, tối đa 300 giây) → quét lại thư mục đó và truy vấn tới hoàn thành. Thất bại gửi tin nhắn trong trạm, vấn đề cùng loại chỉ nhắc một lần.
- **Danh sách đã xem**: phim điện ảnh lấy "đã xem qua" làm chuẩn; phim bộ chỉ nhận dấu cả mùa. Mỗi phim liệt kê toàn bộ phiên bản (trước sau nâng phiên bản, seed phụ, lối vào thư viện và file seed theo liên kết cứng nhóm), hiển thị kích thước, trạng thái seed và trang nguồn.
- **Xóa ba bậc**: `Không xóa` (mặc định) / `Chỉ gỡ khỏi thư viện` (xóa lối vào thư viện, tiếp tục seed, không giải phóng không gian) / `Xóa thật` (lối vào thư viện + file seed + toàn bộ tác vụ qB liên quan gồm seed phụ). Trước tiên xem trước đóng băng danh sách, trước thực hiện từng mục đối chiếu, thay đổi tức cả đơn không thực hiện.
- **Mặc định bảo thủ**: file không nhận ra số mùa (ví dụ đĩa Blu-ray gốc) xóa thật mặc định bỏ qua, cần thủ công xác nhận; xóa tự động mặc định tắt, chỉ xử lý mục sau mở mới lần đầu xem xong, và qua kỳ đệm (mặc định 7 ngày, ít nhất 1 ngày).

## Điều kiện tiên quyết

- MoviePilot V3 ≥ 3.2.8, chạy trong Docker ZSpace (Linux x64 / arm64), truy cập mạng ngoài tải `zspace-cli` được.
- Khuyến nghị gắn chỉ đọc thư mục cơ sở dữ liệu thư viện video ZSpace vào container: `/zspace/zsrp/sqlite/zvideo:/zvideo:ro`. Plugin chỉ dùng nó tra "phân loại ↔ thư mục", không ghi. Không gắn lúc trong cài đặt thủ công điền thư mục phân loại.

## Lưu ý

- Xóa thật sẽ xóa file seed và tác vụ qB (gồm seed phụ), xóa rồi chỉ tải lại; tác vụ qB chưa xóa được lúc file seed một mực giữ.
- Cùng tài khoản ZSpace ủy quyền lại, sẽ khiến ủy quyền trước mất hiệu lực.
- Kết nối trực tiếp mạng cục bộ là HTTP văn bản thuần; chuyển tiếp đám mây chính thức mặc định đi HTTPS.
- Giao diện quét lại ZSpace với đường dẫn không thuộc phân loại đó cũng trả thành công, nên thuộc thư mục do plugin đọc cơ sở dữ liệu chỉ đọc hoặc cấu hình thủ công phán đoán.

Thành phần bên thứ ba: zspace-nas-agent-toolkit (MIT).

Dự án này không phải sản phẩm chính thức ZSpace, ZSpace và vẻ ngoài sản phẩm của nó là nhãn hiệu chủ sở hữu của chúng.
