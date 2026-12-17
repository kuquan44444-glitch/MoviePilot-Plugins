# Plugin tải lên EMOS

Plugin MoviePilot V3 tải file media lên EMOS (hệ thống tải lên phân phối của trang tài nguyên Emby).

## Tính năng

- 🔄 **Tải xong tự động tải lên**: định kỳ thăm dò trình tải xuống, khoảnh khắc torrent tải hoàn thành tự động tải file nguồn lên EMOS
- 🎯 **Nhận diện phía máy chủ**: qua giao diện EMOS tự động nhận diện file, khớp thông tin tập phim
- 📊 **So sánh phiên bản**: trước khi tải lên kiểm tra phiên bản tài nguyên đã có (độ phân giải + kích thước file), phiên bản giống nhau thì bỏ qua
- ⚡ **Đồng thời theo mảnh**: nhiều mảnh tải lên đồng thời, tối đa thông lượng
- 🚫 **Nhãn bỏ qua**: torrent mang nhãn tăng lưu lượng/seed v.v. trực tiếp lọc theo nhãn torrent, không tải lên
- 📝 **Lịch sử tải lên**: ghi 50 hồ sơ tải lên gần nhất
- 🔔 **Tích hợp thông báo**: kết quả tải lên đẩy qua kênh thông báo MoviePilot

## Cấu hình

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Bật plugin | Bật/tắt plugin | Tắt |
| Chế độ tải lên | ask=hỏi xác nhận / silent=tự động tải lên | ask |
| Nhãn bỏ qua | Torrent khớp các nhãn này thì không tải lên (phân cách dấu phẩy) | 刷流,保种,seedbox |
| Khoảng thăm dò | Khoảng thăm dò trình tải xuống (giây), phát hiện torrent mới hoàn thành là tải lên | 60 |
| Kênh thông báo | Kênh gửi tin xác nhận chế độ ask (chọn nhiều) | Để trống=không gửi thông báo |
| Đường dẫn file Token | Đường dẫn file token EMOS | /opt/data/creds/emos_token |
| Số mảnh mục tiêu | Số mảnh khi tải lên | 24 |
| Số đồng thời | Số luồng tải lên đồng thời | 16 |

## Cách kích hoạt

Plugin **định kỳ thăm dò trình tải xuống đã chọn** (MoviePilot không có sự kiện "tải hoàn thành"), phát hiện torrent tải hoàn thành (qBittorrent `progress=1` / Transmission `percent_done=1`) là kích hoạt tải lên, không cần chờ vào thư viện/lấy thông tin media.

Vì vậy:

- Tải lên là **file nguồn của torrent đã tải hoàn thành** (file gốc trong thư mục tải xuống), không phải file thư viện media
- Không chịu ảnh hưởng chiến lược sắp xếp (sao chép/liên kết cứng/di chuyển) — khi tải hoàn thành file nhất định còn trong thư mục tải xuống
- Torrent cả mùa/nhiều file tự động lần lượt tải lên toàn bộ file media

## Chế độ tải lên

Plugin hỗ trợ hai chế độ, chuyển trong "Chế độ tải lên" tại trang cấu hình:

### ask (chế độ hỏi, mặc định)

Tải hoàn thành xong tự động nhận diện và báo cáo, **chờ người dùng xác nhận rồi mới tải lên**:

1. Thăm dò phát hiện torrent tải hoàn thành → bắt đầu nhận diện
2. Gọi giao diện nhận diện EMOS, lấy thông tin tập phim (tên phim / số tập / kích thước / độ phân giải)
3. Kiểm tra và so sánh phiên bản tài nguyên EMOS đã có
4. Qua thông báo gửi báo cáo "chờ xác nhận tải lên", chờ người dùng xác nhận rồi mới thực hiện tải lên

Nhiều file cùng một torrent tải gộp thành **một thông báo chờ xác nhận**, cùng tên phim + mùa chỉ một dòng, chỉ hiển thị tổng kích thước.

Kết luận so sánh phiên bản:
- Không có tài nguyên → nhắc "sẽ tải lên làm phiên bản đầu tiên"
- Phiên bản khác → nhắc "phiên bản khác, có thể tải lên bổ sung"
- Phiên bản giống → tự động bỏ qua và nhắc "không cần trùng lặp"

**Lệnh xác nhận** (gửi qua lệnh từ xa MoviePilot; tham số tiếng Trung là nguyên văn):

| Lệnh | Mô tả |
| --- | --- |
| `/emos_confirm 传` | Tải lên toàn bộ file chờ xác nhận |
| `/emos_confirm 传 2` | Chỉ tải lên file số 2 |
| `/emos_confirm 不传 2` | Bỏ qua file số 2 |
| `/emos_status` | Xem trạng thái và danh sách chờ xác nhận |

> Mỗi file chờ xác nhận có số riêng (ví dụ [1], [2]), có thể xác nhận riêng hoặc hàng loạt.

### silent (chế độ im lặng)

Tải hoàn thành xong tự động nhận diện và so sánh phiên bản, **không cần xác nhận trực tiếp tải lên**, không quấy rầy người dùng.

## Quy tắc so sánh phiên bản

Chỉ so sánh hai mục:

| Mục so sánh | Quy tắc |
| --- | --- |
| Độ phân giải | Khớp hoàn toàn (2160P / 1080P / 720P / 480P) |
| Kích thước file | Chênh lệch ≤ 5% coi là giống nhau |

Hai mục đều khớp → phán đoán phiên bản giống nhau, bỏ qua tải lên.

## Kênh thông báo

Báo cáo "chờ xác nhận tải lên" chế độ ask gửi, kết quả tải lên v.v. thông báo gửi tới đâu:

- **Kênh chỉ định** (chọn nhiều): chỉ gửi tới kênh đã chọn (ví dụ chỉ gửi Telegram)
- **Để trống**: không gửi bất kỳ thông báo nào

Có thể chọn trong "Kênh thông báo" tại trang cấu hình.

> ⚠️ Lưu ý: chế độ ask dựa tin nhắn thông báo để xác nhận, nếu "Kênh thông báo" để trống sẽ không nhận được tin chờ xác nhận, không xác nhận tải lên được. Khuyến nghị dùng cùng chế độ silent hoặc chọn một kênh thông báo.

## Nhãn bỏ qua

Mặc định bỏ qua torrent mang nhãn "刷流 / 保种 / seedbox" (tăng lưu lượng / seed / seedbox), không tham gia tải lên EMOS.

Cách nhận diện: khi thăm dò **trực tiếp đọc nhãn của torrent đó trong trình tải xuống** (qBittorrent `tags` / Transmission `labels`), khớp "Nhãn bỏ qua" đã cấu hình là bỏ qua, không tải lên bất kỳ file nào của nó nữa.

Có thể sửa trong "Nhãn bỏ qua" tại trang cấu hình (phân cách dấu phẩy), để trống nghĩa là xử lý toàn bộ.

## Quy trình tải lên

1. Định kỳ thăm dò trình tải xuống, phát hiện torrent tải hoàn thành
2. Đọc nhãn torrent, khớp nhãn bỏ qua thì phớt lờ
3. Lấy file media torrent đó tải (file nguồn)
4. Gọi giao diện nhận diện EMOS, lấy thông tin tập phim
5. Kiểm tra phiên bản tài nguyên EMOS đã có
6. So sánh phiên bản: không tài nguyên/phiên bản khác → có thể tải lên; phiên bản giống → bỏ qua
7. Mảnh đồng thời tải lên lưu trữ EMOS
8. Hoàn thành gộp, lưu hồ sơ
9. Gửi thông báo

## Giao diện API

| Giao diện | Mô tả |
| --- | --- |
| `GET /api/v1/plugin/EmosUpload/status` | Lấy trạng thái, danh sách chờ xác nhận và lịch sử tải lên |
| `GET /api/v1/plugin/EmosUpload/pending` | Lấy danh sách chờ xác nhận tải lên |

## Lệnh từ xa

- `/emos_status` - xem trạng thái tải lên và danh sách chờ xác nhận
- `/emos_confirm 传 [số]` - xác nhận tải lên
- `/emos_confirm 不传 [số]` - bỏ qua tải lên

## Thông báo tổng hợp

Nhiều file một torrent (ví dụ cả mùa) tải gộp thành **một thông báo**, không còn từng file làm ngập:

- **Cùng tên phim + mùa** gộp thành một dòng, chỉ hiển thị tổng kích thước (ví dụ `Breaking Bad S01: 45.2GB`)
- **Chế độ ask**: một danh sách chờ xác nhận, trả lời một lần xác nhận toàn bộ
- **Chế độ silent**: một bản tổng kết hoàn thành (thống kê thành công / thất bại / bỏ qua)

## Lịch sử phiên bản

### v3.0.0
- Thích ứng V3: chuyển tới SDK ổn định MoviePilot V3 (app.sdk)
- Chức năng giữ nhất quán v2.1.0

### v2.1.0
- Thêm thông báo tổng hợp: nhiều file một torrent gộp thành một thông báo
- Cùng tên phim + mùa chỉ một dòng, chỉ hiển thị tổng kích thước
- Chế độ ask một lần xác nhận toàn bộ, chế độ silent một bản tổng kết hoàn thành

### v2.0.0
- **Thay đổi lớn**: cách kích hoạt từ "sự kiện vào thư viện hoàn thành" đổi thành "thăm dò trình tải xuống, tải hoàn thành là tải lên"
- Tải lên file nguồn của thư mục tải xuống, không chịu ảnh hưởng chiến lược sắp xếp (sao chép/liên kết cứng/di chuyển)
- Nhãn bỏ qua đổi thành trực tiếp đọc nhãn torrent trình tải xuống, nhận diện đáng tin cậy hơn
- Thêm mục cấu hình "Khoảng thăm dò"

### v1.3.0
- Sửa quan trọng: cả mùa/nhiều file vào thư viện chỉ tải lên file đầu tiên, còn lại sót
- Nay đổi thành duyệt toàn bộ file nguồn (TransferInfo.file_list) lần lượt tải lên

### v1.2.2
- Sửa truyền tham số giao diện kiểm tra phiên bản: /api/upload/video/base đổi dùng URL query truyền tham số

### v1.2.1
- Kênh thông báo để trống không còn phát sóng, đổi thành không gửi bất kỳ thông báo nào

### v1.2.0
- Thêm cấu hình kênh thông báo: tin xác nhận chế độ ask có thể chỉ định kênh gửi (chọn nhiều)

### v1.1.0
- Thêm quy trình xác nhận chế độ ask (nhận diện xong báo cáo chờ xác nhận, người dùng xác nhận rồi mới tải lên)
- Thêm chức năng nhãn bỏ qua (torrent nhãn tăng lưu lượng/seed/seedbox không tự động tải lên)
- Sửa cách lấy trường đường dẫn file nguồn

### v1.0.0
- Phiên bản ban đầu
- Hỗ trợ lắng nghe sự kiện TransferComplete
- Hỗ trợ nhận diện phía máy chủ
- Hỗ trợ so sánh phiên bản (độ phân giải + kích thước file)
- Hỗ trợ tải lên đồng thời theo mảnh
- Hỗ trợ hai chế độ ask (xác nhận) / silent (tự động)
- Hỗ trợ hồ sơ lịch sử tải lên
