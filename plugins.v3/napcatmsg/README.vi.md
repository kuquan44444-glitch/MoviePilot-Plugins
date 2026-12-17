# Thông báo tin nhắn QQ (NapCat)

Qua [NapCat](https://github.com/NapNeko/NapCatQQ) (thực hiện OneBot11) tiếp quản đầy đủ kênh QQ của MoviePilot: đẩy toàn bộ thông báo tin nhắn MoviePilot tới trò chuyện riêng bạn bè hoặc trò chuyện nhóm, đồng thời nhận tin nhắn QQ làm lệnh từ xa điều khiển MoviePilot, hình thành vòng kín hai chiều "thông báo xuống + lệnh lên".

Plugin phù hợp MoviePilot V3 (`system_version >= 3.0.0`).

## Chức năng

| Chức năng | Mô tả |
| --- | --- |
| Chuyển tiếp thông báo toàn lượng | Tiếp quản thông báo tin nhắn MoviePilot, hỗ trợ phát sóng trò chuyện riêng và trò chuyện nhóm |
| Lọc loại tin nhắn | Theo loại tin nhắn (đăng ký theo dõi, tải, sắp xếp, lấy thông tin media v.v.) chọn đẩy, trò chuyện riêng và nhóm cấu hình riêng được |
| Thông báo định hướng | Liên động cài đặt thông báo người dùng MoviePilot, khớp khóa đích `qq_userid` / `qq_openid` (trò chuyện riêng) và `qq_group_openid` / `qq_group` (trò chuyện nhóm) lúc đẩy định hướng |
| Tin nhắn hình ảnh | Thông báo mang hình ảnh tự động gửi dạng đoạn tin nhắn hình ảnh |
| @toàn bộ thành viên | Phát sóng trò chuyện nhóm bật @toàn bộ thành viên được |
| Lệnh từ xa | Nhận tin nhắn QQ riêng/nhóm, chuyển cho chuỗi tin nhắn MoviePilot thực hiện lệnh tương tác tìm kiếm, đăng ký theo dõi, tải v.v. |
| Trả lời trò chuyện nhóm về nhóm gốc | Lệnh trò chuyện nhóm khởi xướng, trả lời về nhóm gốc và @ người khởi xướng, không rơi vào trò chuyện riêng |
| Cơ chế kích hoạt @ | Cấu hình QQ robot xong, lệnh trò chuyện nhóm lần đầu cần @ robot kích hoạt, trong thời gian hết hạn phiên không cần @ lặp |
| Chuyển tiếp danh sách ứng viên | Danh sách ứng viên tìm kiếm/tải (media, torrent) dạng văn bản trả lời người dùng QQ khởi xướng tương tác, hỗ trợ chọn số |
| Xác thực báo cáo | Hỗ trợ chữ ký HMAC-SHA1 `x-signature` chuẩn OneBot11, tiêu đề Bearer/Token trần và tham số URL ba cách kiểm tra |

## Nguyên lý hoạt động

Phân phát thông báo MoviePilot có hai đường, plugin lần lượt tiếp quản, phân vùng loại trừ lẫn nhau tránh gửi lặp:

1. **Thông báo phát sóng**: thông báo tin nhắn không kênh chỉ định, không đích định hướng QQ, qua đường phát sóng sự kiện `NoticeMessage` chuyển cho toàn bộ đích riêng/nhóm đã cấu hình, và theo loại tin nhắn lọc.
2. **Phân phát mô-đun**: plugin khai báo phương thức mô-đun `post_message`, `post_medias_message`, `post_torrents_message`, tiếp quản tin nhắn định hướng `channel=QQ` (trả lời tương tác) và thông báo định tuyến theo người dùng mang khóa đích QQ, và tin nhắn danh sách ứng viên media/torrent.

Nhận diện và thực hiện lệnh do chuỗi tin nhắn MoviePilot (`MessageChain`) hoàn thành, plugin chỉ phụ trách chuyển tiếp tin nhắn.

## Điều kiện tiên quyết

- Đã triển khai phiên bản MoviePilot V3 dùng được.
- Đã triển khai [NapCat](https://github.com/NapNeko/NapCatQQ) (khuyến nghị triển khai Docker), và đăng nhập một số QQ robot.
- MoviePilot và NapCat mạng tới được nhau.

## Bắt đầu nhanh

### Bước 1: triển khai và cấu hình NapCat

1. Triển khai NapCat, đăng nhập QQ robot.
2. Trong NapCat bật **máy chủ HTTP**, ghi địa chỉ dịch vụ (ví dụ `http://napcat:3000`) và AccessToken (tùy chọn, khuyến nghị đặt).
3. Trong NapCat cấu hình **máy khách HTTP**:
   - Địa chỉ báo cáo điền `http://<địa chỉ MoviePilot>/api/v1/plugin/NapCatMsg/report`
   - Cách báo cáo chọn POST
   - Token điền một giá trị tùy chỉnh (tùy chọn, khuyến nghị đặt), nhất quán "Token báo cáo" plugin.

### Bước 2: cài plugin

1. Trong MoviePilot "Cài đặt → Plugin", thêm kho plugin này vào chợ plugin:
   `https://github.com/gy520187/MoviePilot-Plugins`
2. Trong chợ plugin tìm "Thông báo tin nhắn QQ" hoặc "NapCat", nhấn cài đặt.
3. Mở trang cấu hình plugin, bật "Bật plugin".

### Bước 3: điền đích thông báo và kiểm tra

1. Tại "Địa chỉ dịch vụ NapCat" điền địa chỉ dịch vụ HTTP NapCat (ví dụ `http://napcat:3000`).
2. Tại "Số QQ (trò chuyện riêng)" hoặc "Số nhóm (trò chuyện nhóm)" điền đích nhận thông báo, nhiều đích phân cách dấu phẩy tiếng Anh.
3. Bật "Kiểm tra plugin (chạy ngay)", lưu cấu hình.
4. Robot nên nhận một tin "Kiểm tra thông báo tin nhắn QQ", nhận được biểu thị MoviePilot và NapCat đối nối thành công.

## Cấu hình

### Cấu hình phía NapCat

| Mục cấu hình | Mô tả |
| --- | --- |
| Máy chủ HTTP | Dịch vụ mạng NapCat, plugin qua địa chỉ đó gọi giao diện OneBot11 gửi tin nhắn |
| AccessToken | Token truy cập dịch vụ HTTP NapCat, nhất quán "AccessToken" plugin |
| Máy khách HTTP | NapCat làm máy khách HTTP, POST sự kiện tin nhắn QQ tới giao diện báo cáo plugin MoviePilot |

### Mục cấu hình plugin

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Bật plugin | Công tắc tổng, tắt xong không gửi bất kỳ tin nhắn, không nhận bất kỳ lệnh nào | Tắt |
| Kiểm tra plugin (chạy ngay) | Lưu xong lập tức gửi một tin kiểm tra kết nối | Tắt |
| Địa chỉ dịch vụ NapCat | Địa chỉ dịch vụ HTTP NapCat, ví dụ `http://napcat:3000` | `http://napcat:3000` |
| AccessToken (tùy chọn) | Token gọi giao diện HTTP NapCat, nhất quán Token trong cấu hình mạng NapCat; để trống không xác thực | Trống |
| Số QQ (trò chuyện riêng) | Số QQ nhận thông báo, nhiều số phân cách dấu phẩy tiếng Anh | Trống |
| Số nhóm (trò chuyện nhóm) | Số nhóm nhận thông báo, nhiều số phân cách dấu phẩy tiếng Anh | Trống |
| Tin nhắn nhóm @toàn bộ thành viên | Phát sóng trò chuyện nhóm có @ toàn bộ thành viên hay không | Tắt |
| Loại tin nhắn trò chuyện riêng | Lọc loại tin nhắn đích trò chuyện riêng, để trống gửi mọi loại | Toàn bộ |
| Loại tin nhắn trò chuyện nhóm | Lọc loại tin nhắn đích trò chuyện nhóm, **để trống theo cài đặt trò chuyện riêng** | Theo trò chuyện riêng |
| Bật tương tác hai chiều | Bật xong nhận tin nhắn QQ làm lệnh từ xa điều khiển MoviePilot | Tắt |
| Token báo cáo (tùy chọn) | Token máy khách HTTP NapCat đẩy tin nhắn mang theo, dùng kiểm tra yêu cầu báo cáo; nhất quán Token trong cấu hình máy khách HTTP NapCat | Trống |
| Số QQ tương tác được | Danh sách trắng số QQ cho phép gửi lệnh, để trống cho phép toàn bộ | Toàn bộ |
| Số QQ robot | Số QQ robot NapCat đăng nhập, cấu hình xong lệnh trò chuyện nhóm cần @ robot kích hoạt | Trống |
| Giây hết hạn phiên trò chuyện nhóm | Thời lượng hiệu lực phiên sau kích hoạt @, quá thời gian cần @ robot lại | 300 |

## Hướng dẫn sử dụng

### Nhận thông báo tin nhắn

- **Thông báo trò chuyện riêng**: tại "Số QQ (trò chuyện riêng)" điền số QQ nhận thông báo. Mọi thông báo phát sóng MoviePilot gửi tới phiên trò chuyện riêng QQ đó.
- **Thông báo trò chuyện nhóm**: tại "Số nhóm (trò chuyện nhóm)" điền số nhóm nhận thông báo. Thông báo gửi tới trò chuyện nhóm tương ứng, bật "Tin nhắn nhóm @toàn bộ thành viên" nhắc toàn viên được.
- **Lọc loại tin nhắn**: tin nhắn MoviePilot theo loại (ví dụ đăng ký theo dõi, tải, sắp xếp v.v.) phân loại. "Loại tin nhắn trò chuyện riêng" và "Loại tin nhắn trò chuyện nhóm" lần lượt kiểm soát phạm vi lọc hai loại đích. Loại tin nhắn trò chuyện nhóm để trống tự động theo cài đặt trò chuyện riêng.

### Điều khiển lệnh từ xa

1. Bật "Bật tương tác hai chiều".
2. (Tùy chọn) tại "Số QQ tương tác được" giới hạn số QQ cho phép thực hiện lệnh, để trống cho phép toàn bộ.
3. Tại "Token báo cáo" điền Token nhất quán cấu hình máy khách HTTP NapCat, và phía NapCat cấu hình máy khách HTTP, địa chỉ báo cáo là `http://<địa chỉ MoviePilot>/api/v1/plugin/NapCatMsg/report`.
4. Trò chuyện riêng robot gửi lệnh (ví dụ lệnh tìm kiếm kèm tên phim), chuỗi tin nhắn MoviePilot nhận diện và thực hiện lệnh, trả lời trực tiếp gửi tới phiên trò chuyện riêng.

### Tương tác trò chuyện nhóm

Cấu hình "Số QQ robot" xong, lệnh trò chuyện nhóm cần @ robot kích hoạt phiên:

- Trong trò chuyện nhóm lần đầu gửi lệnh cần **@ robot**, hoặc **@ toàn bộ thành viên** (coi là @ robot).
- Kích hoạt xong, trong "Giây hết hạn phiên trò chuyện nhóm" (mặc định 300 giây) gửi lệnh không cần @ lại.
- Quá thời gian cần @ robot kích hoạt lại.
- Không cấu hình "Số QQ robot" giữ tương thích thông suốt: lệnh trò chuyện nhóm không cần @ kích hoạt được.

Lệnh trò chuyện nhóm khởi xướng, trả lời **về nhóm gốc và @ người khởi xướng**, không rơi vào trò chuyện riêng.

### Danh sách ứng viên tìm kiếm/tải

Qua QQ khởi xướng tương tác tìm kiếm, đăng ký theo dõi, tải v.v. xong, danh sách ứng viên media/torrent MoviePilot trả về dạng văn bản trả lời phiên khởi xướng:

- Định dạng ứng viên media: `số thứ tự. Tiêu đề (năm) [điểm]`
- Định dạng ứng viên torrent: `số thứ tự. Tiêu đề [trang nguồn] kích thướcGB đang seed:số lượng`

Trả lời số chọn ứng viên tương ứng, hoàn thành vòng kín tải.

## Hướng dẫn an toàn

- **Token báo cáo**: NapCat dùng Token báo cáo làm khóa chữ ký HMAC-SHA1 (tiêu đề `x-signature`), plugin theo chuẩn OneBot11 kiểm tra, cũng tương thích tiêu đề Bearer/Token trần và tham số URL. Bảo đảm Token trong cấu hình máy khách HTTP NapCat hoàn toàn nhất quán "Token báo cáo" plugin; không dùng lúc hai phía đều để trống.
- **Danh sách tương tác được**: khuyến nghị tại "Số QQ tương tác được" chỉ điền số QQ của chính bạn, tránh người khác gửi lệnh cho robot.
- **AccessToken**: token gọi giao diện HTTP NapCat khuyến nghị đặt, phòng gọi giao diện robot chưa ủy quyền.
- Plugin chỉ lưu giá trị cấu hình, không xuất nguyên văn token trong nhật ký.

## Xử lý sự cố thường gặp

| Hiện tượng | Nguyên nhân có thể và xử lý |
| --- | --- |
| Không nhận tin kiểm tra | Kiểm tra "Địa chỉ dịch vụ NapCat" tới được không (NapCat và MoviePilot mạng thông nhau); kiểm tra "Số QQ/số nhóm" điền đúng không; xem nhật ký MoviePilot có hồ sơ gửi tin nhắn NapCat thất bại không |
| Gửi thất bại: mã lỗi HTTP | Dịch vụ HTTP NapCat chưa bật hoặc AccessToken không khớp; xác nhận Token trong cấu hình mạng NapCat nhất quán "AccessToken" plugin |
| Gửi thất bại: giao diện trả lỗi | Xem `retcode` và thông tin lỗi giao diện OneBot11 trả trong nhật ký, thường gặp nội dung tin nhắn bị kiểm soát rủi ro, số QQ đích không tồn tại hoặc robot bị gỡ khỏi trò chuyện nhóm |
| Xác thực báo cáo thất bại | Nhật ký nhắc xác thực báo cáo tin nhắn NapCat thất bại: xác nhận Token máy khách HTTP NapCat hoàn toàn nhất quán "Token báo cáo" plugin (gồm hoa thường); hoặc để trống Token phía NapCat và phía plugin xóa token báo cáo |
| Lệnh trò chuyện nhóm không phản hồi | Cấu hình "Số QQ robot" nhưng chưa @ robot; hoặc phiên đã hết hạn, cần @ robot kích hoạt lại |
| Tin nhắn gửi lặp | Kiểm tra có đồng thời cài plugin kênh QQ khác (ví dụ mô-đun robot QQ chính thức) gây cạnh tranh kênh không; plugin này phân vùng loại trừ đường phát sóng và định hướng, bình thường không lặp |
| Không nhận trả lời lệnh trò chuyện nhóm | Xác nhận tin nhắn lệnh trò chuyện nhóm mang ngữ cảnh ID nhóm; plugin qua phiên nhóm hoạt động bổ sung đích trả lời, phiên hết hạn quay về trò chuyện riêng |

## Lịch sử phiên bản

| Phiên bản | Mô tả |
| --- | --- |
| v1.5.0 | Hỗ trợ cấu hình riêng loại tin nhắn trò chuyện nhóm: thêm tùy chọn loại tin nhắn trò chuyện nhóm, đích trò chuyện nhóm theo tập loại độc lập lọc, để trống theo cài đặt trò chuyện riêng |
| v1.4.1 | Sửa trả lời lệnh trò chuyện nhóm rơi trò chuyện riêng: qua phiên nhóm hoạt động bổ sung đích trả lời, trả lời trò chuyện nhóm giữ về nhóm gốc và @ người khởi xướng |
| v1.4.0 | Kích hoạt @ trò chuyện nhóm và hết hạn phiên: thêm cấu hình số QQ robot, lệnh trò chuyện nhóm lần đầu cần @ robot kích hoạt, trong thời gian hết hạn phiên (mặc định 300 giây) không cần @ lặp, quá thời gian cần @ lại; @toàn bộ thành viên coi là @ robot, chưa cấu hình QQ robot giữ tương thích thông suốt |
| v1.3.0 | Trả lời tương tác trò chuyện nhóm về nhóm gốc: báo cáo tin nhắn nhóm truyền ID nhóm làm `original_chat_id` vào chuỗi tin nhắn, trả lời máy chủ mang ngữ cảnh phiên gốc lúc, plugin gửi tin nhắn nhóm và @ người khởi xướng |
| v1.2.0 | Tiếp quản đầy đủ kênh QQ: khai báo phương thức mô-đun `post_message`, tiếp quản tin nhắn định hướng `channel=QQ` và đẩy định hướng đích QQ ràng buộc cài đặt thông báo người dùng; đường phát sóng sự kiện thu hẹp chỉ xử lý phát sóng không kênh, hai đường phân vùng loại trừ loại bỏ gửi lặp |
| v1.1.5 | Chuyển tiếp danh sách ứng viên: nhận tin nhắn danh sách ứng viên media/torrent kênh QQ, văn bản hóa xong trò chuyện riêng trả lời người dùng khởi xướng tương tác |
| v1.1.4 | Điều chỉnh kiến trúc: gỡ lớp dịch lệnh gạch chéo, plugin chỉ phụ trách chuyển tiếp tin nhắn, nhận diện và thực hiện lệnh thống nhất do chuỗi tin nhắn MoviePilot hoàn thành |
| v1.1.3 | Tương thích lệnh gạch chéo: tự động ánh xạ `/search`, `/subscribe`, `/download`, `/resubscribe` kiểu V2 thành động từ tương tác V3 |
| v1.1.2 | Sửa xác thực báo cáo: theo chuẩn OneBot11 dùng Token báo cáo làm khóa chữ ký HMAC-SHA1 (tiêu đề `x-signature`) kiểm tra |
| v1.1.1 | Tăng cường xác thực báo cáo: tương thích tiêu đề Token trần không tiền tố Bearer, nhật ký xác thực thất bại xuất hình thức xác thực yêu cầu mang tiện xử lý sự cố |
| v1.1.0 | Thêm tương tác hai chiều: nhận tin nhắn QQ thực hiện lệnh từ xa, hỗ trợ báo cáo HTTP NapCat, xác thực token báo cáo, danh sách người dùng tương tác được và trả lời định hướng trò chuyện riêng |
| v1.0.0 | Phiên bản đầu: hỗ trợ qua giao diện HTTP NapCat gửi thông báo trò chuyện riêng, nhóm, hỗ trợ lọc loại tin nhắn, @toàn bộ thành viên và tin nhắn hình ảnh |

## Cập nhật và gỡ cài đặt

- **Cập nhật**: chợ plugin MoviePilot kiểm tra phiên bản mới xong nhấn cập nhật là được, cấu hình giữ.
- **Gỡ cài đặt**: gỡ xong plugin dừng gửi nhận tin nhắn, không ảnh hưởng chức năng MoviePilot khác; địa chỉ báo cáo máy khách HTTP phía NapCat có thể dọn cùng.
