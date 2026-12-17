# Danh sách đen torrent

Phù hợp MoviePilot **3.2.3 trở lên**. Mặc định tắt; tại trang cấu hình chọn bật và lưu, rồi từ trang chi tiết plugin quản lý quy tắc. Quy tắc lọc ứng viên tại giai đoạn chọn tài nguyên, và trước tải thực tế kiểm tra lại, tải thủ công cũng áp dụng. Danh sách tìm kiếm vẫn có thể hiển thị tài nguyên bị chặn.

## Phạm vi quy tắc

- **Từ khóa**: khớp văn bản trong tiêu đề hoặc mô tả torrent, loại bỏ khoảng trắng đầu cuối quy tắc, chuẩn hóa Unicode NFC và bỏ qua hoa thường; không phải biểu thức chính quy hoặc ký tự đại diện. Có thể giới hạn một ID trang nguồn đã có, để trống bao phủ mọi trang nguồn.
- **Trang nguồn**: theo ID trang nguồn của MoviePilot chặn mọi torrent của trang đó; xóa rồi thêm lại trang nguồn, ID mới cần đặt quy tắc lại.
- **Lịch sử tải**: tại "Lịch sử tải" trang chi tiết nhấn "Chặn torrent cùng trang cùng tên". Máy chủ theo ID lịch sử đọc tên trang nguồn và tiêu đề torrent đầy đủ, loại bỏ khoảng trắng đầu cuối và chuẩn hóa NFC rồi khớp chính xác, phân biệt hoa thường. Trang nguồn hoặc torrent đổi tên xong không khớp nữa. Lịch sử thiếu sự thật cần thiết không thêm được.

Không có danh tính nhà phát hành đáng tin cậy thì không suy đoán nhà phát hành, cũng không theo liên kết torrent hoặc infohash đoán cùng tài nguyên. Tìm lịch sử theo truy vấn công khai của máy chủ, tìm **tiêu đề media hoặc đường dẫn tải**; trang và giao diện không trả đường dẫn tải.

## Quản lý và lưu

Giao diện quản lý chỉ cho phép tài khoản quản trị viên đang bật hiện tại. Quy tắc tối đa **1000 mục**, thêm trùng không chiếm dung lượng; đạt giới hạn hãy xóa quy tắc trước. Quy tắc giữ mãi tới khi chủ động xóa; tắt plugin không xóa quy tắc, xóa lịch sử tải cũng không xóa quy tắc đã tạo. Mỗi bản sao plugin dùng dữ liệu độc lập.

Cấu hình plugin chỉ lưu trạng thái bật. Quy tắc qua PluginData của máy chủ lưu thành một tài liệu có phiên bản và số sửa đổi, không lưu Cookie, Passkey, liên kết tải hoặc dữ liệu xác thực khác. Thao tác đồng thời cùng tiến trình, cùng phiên bản plugin dùng cùng một khóa, đọc dữ liệu mới nhất rồi lưu, thành công mới phát ảnh chụp không đổi; không hứa ghi đồng thời phân tán xuyên tiến trình hoặc nhiều phiên bản cùng ID.

Đọc thất bại hoặc dữ liệu hỏng, trang quản lý hiển thị lỗi và giữ dữ liệu gốc. **Trạng thái bật không đọc được quy tắc sẽ hủy tải**, tránh dữ liệu hỏng thành danh sách đen trống. Có thể sửa dữ liệu plugin rồi làm mới/nạp lại, hoặc tắt plugin khôi phục tải; lưu thất bại giữ quy tắc gốc và hiển thị lỗi.

## Phát triển và kiểm chứng

Python dùng SDK plugin công khai, sự kiện, an toàn và lối vào truy cập dữ liệu của máy chủ, không phụ thuộc Python bổ sung. Kiểm thử đặt tại gốc kho `tests/v3/torrentblacklist/`, không phát cùng plugin:

```sh
MOVIEPILOT_BACKEND_PATH=/path/to/MoviePilot /path/to/MoviePilot/.venv/bin/python -m pytest tests/v3/torrentblacklist -q
```

Giao diện trong thư mục này dùng Node.js 24 và file khóa npm độc lập, phiên bản chính xác:

```sh
npm ci
npm test
npm run typecheck
npm run build
```

Kiểm thử Vue dùng thành phần Vuetify thật, bao phủ lưu cấu hình, thêm xóa quy tắc, chọn trang nguồn, phân trang, chặn lịch sử, thất bại giữ đầu vào và phản hồi hết hạn; kiểm thử Python không thay kiểm thử thành phần. Config qua sự kiện `save` giao bản nháp cục bộ cho máy chủ lưu. Page dùng thuộc tính `api` máy chủ cung cấp, gói phản hồi đầy đủ và `pluginId` phiên bản chạy, không tự đọc token hoặc viết cứng định danh bản sao.

Dựng liên kết xuất `./Config` và `./Page`, dùng chung Vue/Vuetify máy chủ; kiểu plugin đều giới hạn phạm vi và lọc CSS cơ sở Vuetify. Trước phát hành phải dựng và gửi `dist/assets/` đầy đủ (gồm mọi khối JS/CSS được tham chiếu), quy trình phát hành không dựng thay.
