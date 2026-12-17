# IP tin cậy WeCom động

Theo chu kỳ lấy IPv4 công cộng mạng lối ra MoviePilot, ghi vào danh sách trắng "IP tin cậy" ứng dụng tự xây WeCom; trạng thái đăng nhập mất hiệu lực lúc nhắc quản trị viên quét lại, không cần mỗi ngày tới hậu đài thủ công sửa. Toàn bộ chỉ gửi yêu cầu HTTP thông thường, không khởi động bất kỳ lõi trình duyệt nào.

Yêu cầu **MoviePilot v3.2.9 trở lên** (mã QR đăng nhập dùng giao thức hình gốc thống nhất máy chủ).
Thực hiện này chỉ cung cấp V3, trong `plugins.v2` là phiên bản lịch sử 1.x, không bảo trì nữa.

## Nó giải quyết gì

Danh sách trắng IP tin cậy ứng dụng tự xây từ chối gọi phía máy chủ địa chỉ chưa đăng ký. Băng thông rộng gia đình, tuyến hoặc lối ra container đổi IP xong, giao diện từ dùng được thành báo `60020` IP truy cập không an toàn, mà sửa hậu đài cần người theo dõi. Plugin biến việc này thành tự động: trước tiên đối chiếu danh sách trắng hiện tại từng ứng dụng có đã chứa IP vòng này hay không, thiếu mới gửi.

Khi ghi chỉ gửi IP hiện tại này, không đọc mục khác hậu đài đã có ra rồi gửi lại. Nếu bạn trên cùng ứng dụng còn thủ công duy trì địa chỉ tin cậy khác, trước tiên xác nhận chính sách giữ của hậu đài WeCom với gửi loại này, rồi quyết định có dùng chung ứng dụng đó hay không.

## Chiếm tài nguyên

Không trình duyệt: không nạp Playwright / Selenium, không kéo lõi như Chromium, không tạo tiến trình không đầu và bộ nhớ đệm trang.
Chỉ dùng SDK mạng máy chủ kèm theo, dưới thư mục plugin không file phụ thuộc bổ sung, cài đặt không cần cài thêm gì.

Chi phí trạng thái thường là một đường điều phối cron cộng một phiên HTTP dùng lại. Mặc định 10 phút một vòng, bảng dưới đếm chỉ **số yêu cầu HTTP**: IP công cộng mỗi vòng chỉ tra một lần, thông báo mỗi vòng chỉ gửi một tóm tắt, hồ sơ trang chi tiết mỗi vòng gộp thành một nhóm.

| Hành động | Số yêu cầu HTTP mỗi vòng | Quá thời gian |
| --- | --- | --- |
| Phán đoán trạng thái đăng nhập (kéo một lần thông tin doanh nghiệp) | 1 | 10 giây |
| Truy vấn IPv4 công cộng hiện tại | 1 (khớp tức dừng, thất bại mới đổi ứng viên tiếp theo) | 3 giây |
| Đọc danh sách IP tin cậy từng ứng dụng | Số ứng dụng (WeCom theo `app_id` từng cái đọc) | 10 giây |
| Ghi IP tin cậy | Số ứng dụng thiếu IP hiện tại (cũng theo `app_id` từng cái gửi) | 15 giây |

Đọc và ghi đều theo `app_id` gửi, nên đếm theo số ứng dụng đi; trong một vòng IP công cộng chỉ tra một lần, nhiều ứng dụng dùng chung cùng giá trị.
Danh sách trắng đã chứa IP hiện tại lúc, vòng này chỉ yêu cầu loại đọc (phán đoán trạng thái đăng nhập, tra IP, từng ứng dụng đọc danh sách), không ghi cũng không gửi thông báo.

Trong bộ nhớ chỉ giữ ít trạng thái: một hình mã QR gần nhất dùnggửi (không ghi đĩa, không vào thư mục đệm), token truy cập hình đăng nhập lần này (180 giây hết hạn), dữ liệu chạy chỉ giữ 5 kết quả ghi gần nhất và một đếm thất bại. Chờ trong quét đặt luồng làm việc riêng, không chặn luồng sự kiện máy chủ, đăng nhập hoàn thành hoặc quá thời gian tức thoát. Tắt plugin hủy bộ hẹn giờ và đóng phiên.

Nhật ký cũng không phóng đại: rung mạng lấy IP chỉ ghi một mục, chi tiết từng ứng dụng kiểm tra nhiều ứng dụng hạ debug, nhiều lần ghi cùng vòng kiểm tra tại trang chi tiết gộp thành một nhóm.

## Cách thực hiện: chỉ gọi giao diện HTTP hậu đài

Plugin qua `app.sdk.network.RequestUtils` máy chủ yêu cầu giao diện hậu đài quản lý WeCom, tiêu đề yêu cầu ngụy trang thành AJAX trong trang hậu đài (UA trình duyệt, `sec-ch-ua`, `x-requested-with: XMLHttpRequest`, `referer`), nên lưu lượng trông "như trình duyệt", thực tế không bất kỳ lõi trình duyệt nào tham gia (chi phí xem tiết trước).

IP tin cậy thuộc mục cấu hình ứng dụng hậu đài quản lý. Plugin này không đi đường giao diện mở CorpID / CorpSecret đổi `access_token`, nên trang cấu hình chỉ hai mục bắt buộc "ID ứng dụng" và "Chu kỳ kiểm tra", không ô nhập Secret; thay bằng một lần quản trị viên quét đổi Cookie phiên (`wwrtx.sid`), đăng nhập xong do plugin ghi vào cấu hình của mình.

Giao diện thực tế gọi đều dưới `https://work.weixin.qq.com/wework_admin/`:

- `wwqrlogin/mng/get_key` lấy `qrcode_key` đăng nhập lần này; `wwqrlogin/mng/qrcode` lấy hình mã QR;
  `wwqrlogin/mng/check` thăm dò xác nhận điện thoại (30 giây chưa xác nhận tức lần này mất hiệu lực).
- `loginpage_wx` dùng code quét trả về hoàn thành đăng nhập, `redirect_uri` chỉ chỉ tới trang chủ hậu đài `frame`.
- `mobile_confirm/confirm_captcha` gửi mã xác thực SMS 6 chữ số; tài khoản nhiều doanh nghiệp sau đó đi `login/choose_corp` chọn doanh nghiệp.
- `contacts/party/cache` kéo một lần thông tin doanh nghiệp dùng phán đoán trạng thái đăng nhập, bước đầu mỗi vòng kiểm tra là nó.
- `apps/getCorpAppV2` đọc danh sách IP tin cậy hiện tại ứng dụng; `apps/saveIpConfig` ghi IP tin cậy.

Giá phải nói rõ cùng: đây là giao diện trang hậu đài đang dùng, WeCom đổi bản lúc có thể mất hiệu lực, biểu hiện đọc hoặc ghi báo lỗi, lúc đó cần cập nhật plugin; Cookie cũng hết hạn, plugin theo quy tắc "Mất hiệu lực đăng nhập và nhịp nhắc" dưới nhắc quét lại, không lặng lẽ mặc kệ.

## Lần đầu sử dụng

1. Mở "Bật plugin", điền **ID ứng dụng** (nhiều ID phân cách dấu phẩy tiếng Anh). ID ứng dụng tại tham số `app_id=` cuối URL trang ứng dụng hậu đài quản lý WeCom.
2. **Chu kỳ kiểm tra** giữ mặc định `*/10 * * * *`, hoặc theo nhu cầu đổi thành cron 5 trường của mình.
3. Lưu xong gửi `/update_wechat_ip`, dùng **tài khoản WeCom có quyền quản lý** quét mã QR nhận được.
4. Quét xong theo nhắc nhập mã xác thực SMS 6 chữ số: nút số, trả lời `/update_wechat_ip mã xác thực`, hoặc trước nhấn "Nhập trực tiếp" rồi gửi mã xác thực đều được.
5. Đăng nhập thành công xong Cookie tự động ghi cấu hình plugin, sau mỗi vòng kiểm tra tự động duy trì danh sách trắng, không cần quản nữa.

"Kiểm tra ngay một lần" chỉ vòng này hiệu lực: lưu xong khoảng 3 giây thực hiện một lần kiểm tra, công tắc sau tự động đặt lại.

## Cấu hình

| Mục cấu hình | Bắt buộc | Mô tả |
| --- | --- | --- |
| Bật plugin | - | Tắt xong dừng điều phối và dọn phiên nền, nhắc chưa đăng nhập cũng theo dừng |
| Chu kỳ kiểm tra | Có | Cron 5 trường, mặc định `*/10 * * * *`; mỗi vòng trước tra trạng thái đăng nhập, lại tra IP |
| ID ứng dụng | Có | Phân cách dấu phẩy, theo thứ tự điền xử lý và tự động khử trùng; để trống bỏ qua kiểm tra danh sách trắng |
| Giao diện truy vấn IPv4 | Không | Phân cách dấu phẩy, theo thứ tự thử; để trống hoặc toàn không hợp lệ lúc dùng danh sách tích hợp |
| Kiểm tra ngay một lần | Không | Lưu xong đơn lần thực hiện, không ảnh hưởng chu kỳ cron |

Địa chỉ truy vấn IPv4 tích hợp: `myip.ipip.net`, `ddns.oray.com/checkip`, `ip.3322.net`,
`ipv4.ddnspod.com`, `ipv4.ip.mir6.com`. Toàn mất hiệu lực lúc ghi một cảnh báo và quay về danh sách tích hợp.

Cookie đăng nhập (`wwrtx.sid`) không hiển thị trang cấu hình, do quy trình quét ghi và cập nhật, đừng thủ công sửa trường đó trong file cấu hình.

## Mỗi vòng kiểm tra làm gì

1. Ở kỳ giảm tần suất mất hiệu lực đăng nhập trực tiếp bỏ qua vòng này.
2. Kiểm tra trạng thái đăng nhập: chưa đăng nhập ghi một lần thất bại, đạt ngưỡng xong theo nhịp dưới nhắc.
3. Lấy IPv4 công cộng hiện tại; lấy không được bỏ qua vòng này, không ghi giá trị trống vào danh sách trắng.
4. Từng ứng dụng đọc danh sách trắng, đối chiếu có đã chứa IP vòng này hay không.
5. Chỉ ứng dụng thiếu IP đó từng cái gọi giao diện ghi, kết quả tổng hợp thành **một** thông báo, theo thành công, thất bại một phần, toàn thất bại ba cách nói đưa, thất bại lúc liệt kê ID ứng dụng; toàn đã chứa lúc không tạo bất kỳ thông báo nào, chỉ giữ một nhật ký debug.

Hồ sơ tối đa giữ 5 kết quả ghi gần nhất (theo ứng dụng tính), trang chi tiết theo "Trạng thái / ID ứng dụng / IP cập nhật / Kết quả / Thời gian cập nhật" hiển thị; nhiều ứng dụng cùng lần kiểm tra ghi dùng chung một dấu thời gian, gộp thành một nhóm hiển thị, không theo giây tách dòng.

## Mất hiệu lực đăng nhập và nhịp nhắc

Liên tục 3 lần kiểm tra mất hiệu lực đăng nhập xong vào giảm tần suất: mỗi 30 phút mới thử lại và nhắc một lần, đăng nhập khôi phục xong đếm về không.
Quy tắcgửi nhắc:

- Lần đầu mất hiệu lực không chỉ định kênh, giao máy chủ theo kênh thông báo đã cấu hình phân phát, tin nhắn trong trạm và plugin thông báo loại tổng hợp đều nhận được.
- Nhắc lặp sau từng cái gửi kênh thông báo đã bật, trong trạm (`Web` / `WebAgent`) chỉ lần đầu xuất hiện, tránh trung tâm tin nhắn chất cùng nhắc mất hiệu lực.
- Nội dung nhắc cố định là "Trạng thái đăng nhập WeCom mất hiệu lực, gửi /update_wechat_ip lấy mã QR đăng nhập lại".

## Mã QR hiển thị kênh khác nhau

- Trang trong trạm (`Web` / `WebAgent`) trực tiếp kết xuất hình, dùng địa chỉ tương đối cùng nguồn, không cần cấu hình bổ sung.
- Kênh khác do máy chủ thống nhất tải lên hình gốc; kênh không hỗ trợgửi hình lúc, nếu cấu hình địa chỉ truy cập đối ngoại được, tin nhắn kèm liên kết hình; hai cái đều không thì nhắc "Tại trang MoviePilot mở plugin này lấy mã QR".
- Địa chỉ hình mã QR dạng `GET /api/v1/plugin/UpdateWeChatIp/img/{số}?t={token}`. Token đăng nhập lần này cấp, 180 giây hiệu lực, lấy lại mã QR khiến token cũ lập tức mất hiệu lực; mã QR chờ quét trước đồng thời vô hiệu, tin nhắn viết rõ "Mã QR chờ quét lần trước đã mất hiệu lực, lấy lần này làm chuẩn".

## Lệnh và nút

| Cách dùng | Tác dụng |
| --- | --- |
| `/update_wechat_ip` | Lấy mã QR đăng nhập |
| `/update_wechat_ip 扫码完成` (nguyên văn: quét hoàn thành) | Nút không dùng được lúc, tuyên bố đã quét và vào khâu mã xác thực |
| `/update_wechat_ip 123456` | Trực tiếp gửi mã xác thực SMS 6 chữ số |
| Nút số + xóa lùi / xóa sạch / nhập trực tiếp / nhập xong | Trong trò chuyện từng vị nhập mã xác thực |

Phiên nhập văn bản 120 giây quá thời gian; máy chủ chưa cung cấp giao diện phiên nhập văn bản lúc, plugin nhắc đổi dùng nút số hoặc lệnh.

## Giao diện đối ngoại

Cần lập tức sửa danh sách trắng (ví dụ trong script DDNS đổi IP) trực tiếp gọi API plugin được, cách xác thực giống API chương trình chính:

```
POST /api/v1/plugin/UpdateWeChatIp/UpdateIP?ip=1.2.3.4
```

Chỉ chấp nhận IPv4 hợp lệ, nếu không trả 400. Phản hồi đưa số ứng dụng ghi và `failed_app_ids`, kết quả ghi đồng thời vào hồ sơ cập nhật trang chi tiết.

## Đối chiếu lỗi thường gặp

| WeCom trả về | Ý nghĩa và xử lý |
| --- | --- |
| `-3` / `-4` / `outsession` | Đăng nhập đã mất hiệu lực, quét lại |
| `60020` / `invalid ip` | IP lối ra hiện tại chưa được tin, chính là vấn đề plugin này giải quyết; lặp xuất hiện giải thích Cookie đã mất hiệu lực hoặc ghi chưa hiệu lực |
| `-80037` | ID ứng dụng không tồn tại, kiểm tra `app_id` điền |
| `-30001` | Lỗi tham số, đa số định dạng ID ứng dụng bất thường |
| `-1` / `-80013` | Phía WeCom bận hoặc bất thường, chờ vòng sau thử lại |
| Trang HTML (N ký tự) | Bị chuyển hướng tới trang đăng nhập, tương đương mất hiệu lực đăng nhập |

## Vấn đề thường gặp

- **Đổi IP lại chưa cập nhật**: trước tiên xác nhận đã đăng nhập — chưa đăng nhập lúc không ghi; lại xem ID ứng dụng có điền, nhật ký có chưa cấu hình ID ứng dụng hoặc lấy IP công cộng hiện tại thất bại.
- **IP lấy được không phải lối ra dự kiến**: giao diện truy vấn phản ánh địa chỉ container thực tế kết nối đối ngoại. Nhiều card mạng, container lối ra độc lập hoặc chuỗi proxy dưới kết quả có thể khác, tùy chỉnh giao diện truy vấn IPv4 chỉ tới dịch vụ trả địa chỉ mục tiêu được.
- **Nhiều ứng dụng sót cập nhật**: ID ứng dụng phải toàn điền cùng một mục cấu hình; ứng dụng ghi thất bại xuất hiện trong thông báo và `failed_app_ids` giao diện, không báo "thành công".
- **Có chỉ định chỉ cập nhật một phần ứng dụng được không**: được, đặt "ID ứng dụng" chỉ điền mấy cái cần duy trì; ứng dụng còn lại không ảnh hưởng.
- **Plugin có sửa cài đặt hậu đài khác hay không**: chỉ gọi `saveIpConfig` gửi IP tin cậy, không sửa mục cấu hình khác ứng dụng.

## Quyền và dữ liệu

Chỉ mục chợ đặt cấp thấy plugin này là quản trị viên cấp cao, trang cấu hình, trang chi tiết và lệnh với người dùng thường không thấy.
Cookie và hồ sơ cập nhật lưu trong cấu hình và dữ liệu chạy plugin này; hình mã QR chỉ trong bộ nhớ giữ mới nhất một tấm dùnggửi, không ghi đĩa, không vào thư mục đệm, cũng không để bất kỳ sót đệm trình duyệt hoặc trang nào.

## Lịch sử phiên bản

Xem "Lịch sử phiên bản" trang chi tiết plugin.
