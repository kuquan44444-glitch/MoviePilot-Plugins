# Quản lý chứng chỉ

Triển khai chứng chỉ thủ công, tự động xin chứng chỉ và tự động gia hạn, tự động nạp lại nginx.

Hướng tới người dùng chưa quen triển khai chứng chỉ, đưa toàn bộ chuỗi "xin → triển khai → gia hạn" vào một plugin, không cần gõ lệnh acme.sh thủ công.

## Chức năng

| Chức năng | Mô tả |
| --- | --- |
| Triển khai thủ công | Dán văn bản PEM chứng chỉ và khóa riêng, plugin tự động kiểm tra khớp, ghi xuống đĩa và nạp lại nginx |
| Tự động xin | Điền tên miền và thông tin xác thực DNS, plugin gọi acme.sh hoàn thành cấp phát DNS-01 và triển khai |
| Tự động gia hạn | Định kỳ gọi acme.sh kiểm tra gia hạn, thành công tự động nạp lại nginx |
| Kiểm tra cấu hình | Kiểm tra từng mục cấu hình, và gọi thật giao diện nhà cung cấp DNS xác thực thông tin xác thực dùng được |
| Xem trạng thái | Trang chi tiết và bảng điều khiển hiển thị tên miền chứng chỉ, tổ chức cấp, thời hạn và số ngày còn lại (thời gian theo giờ Bắc Kinh) |
| Tải plugin DNS | Một chạm tải script plugin DNS của bất kỳ nhà cung cấp nào từ kho chính thức acme.sh |
| Truy vấn trường thông tin xác thực | Phân tích script nhà cung cấp, liệt kê trường thông tin xác thực thực tế cần, bao phủ toàn bộ 198 nhà cung cấp |
| Cài acme.sh | Một chạm tải cài acme.sh từ kho chính thức, đã cài thì thực hiện nâng cấp |

## Bắt đầu nhanh

### Tình huống một: đã có chứng chỉ, chỉ muốn triển khai

1. Mở "Cài đặt → Plugin → Quản lý chứng chỉ"
2. Dán nội dung chứng chỉ vào "Nội dung chứng chỉ (fullchain.pem)"
3. Dán nội dung khóa riêng vào "Nội dung khóa riêng (privkey.pem)"
4. Nhấn "Triển khai chứng chỉ"

Plugin sẽ kiểm tra chứng chỉ và khóa riêng có khớp, có hết hạn hay không, đạt rồi ghi vào `/config/certs/latest/` và nạp lại nginx. Kiểm tra thất bại tự động khôi phục, không phá chứng chỉ ban đầu.

### Tình huống hai: chưa có chứng chỉ, muốn tự động xin

1. Điền **tên miền chứng chỉ**, ví dụ `example.com`; tên miền đại diện viết `*.example.com`; nhiều tên miền phân cách bằng dấu phẩy tiếng Anh
2. Chọn hoặc nhập **nhà cung cấp DNS** (hộp thả xuống nhập trực tiếp được, xem "Phạm vi hỗ trợ nhà cung cấp" bên dưới)
3. Điền **hai ô nhập thông tin xác thực** (xem "Hướng dẫn điền thông tin xác thực" bên dưới)
4. Nếu nhà cung cấp không trong danh sách tích hợp, nhấn "Tải script plugin DNS"
5. **Nhấn "Kiểm tra cấu hình" xác nhận không lỗi** (khuyến nghị, xem "Kiểm tra cấu hình" bên dưới)
6. Nhấn "**Xin chứng chỉ**", chờ 1-3 phút hoàn thành cấp phát và triển khai

> Mọi thao tác đều hoàn thành tại **trang cấu hình**. Trang chi tiết chỉ hiển thị trạng thái chứng chỉ hiện tại.

### Tình huống ba: chỉ muốn tự động gia hạn

1. Bật "Bật plugin"
2. Xác nhận "Thư mục acme.sh" và "Thư mục triển khai chứng chỉ" đúng
3. Giữ "Chu kỳ kiểm tra gia hạn" là `0 4 * * *` (mỗi ngày 4:00)

## Hướng dẫn an toàn

### Lưu trữ thông tin xác thực

Thông tin xác thực DNS lưu **văn bản thuần** trong bảng `plugininstance` của cơ sở dữ liệu MoviePilot (nhất quán cách lưu mọi cấu hình plugin MoviePilot). Vì vậy:

- **Bản thân file cơ sở dữ liệu phải coi là dữ liệu nhạy cảm**, đừng gửi lên Git hoặc chia sẻ
- Khuyến nghị dùng **khóa tài khoản con chỉ có quyền phân giải DNS**, đừng dùng khóa tài khoản chính
- Khóa rò rỉ lập tức tới bảng điều khiển nhà cung cấp DNS luân chuyển

### Kiểm soát truy cập

| Giao diện | Yêu cầu xác thực |
| --- | --- |
| Trang cấu hình plugin (gồm hiển thị lại thông tin xác thực) | Quản trị viên cấp cao |
| `/status`, `/deploy`, `/issue`, `/renew`, `/dnsapi`, `/verify`, `/install`, `/credentials` | Token người dùng đã đăng nhập (`bear`) |

**Rủi ro phơi ra mạng công cộng**: nếu MoviePilot phơi trực tiếp ra mạng công cộng mà chưa bật HTTPS, token đăng nhập có thể bị chặn khi truyền, rồi bị dùng gọi giao diện plugin. Khuyến nghị:

1. Luôn truy cập qua HTTPS (plugin này chính là cung cấp quản lý chứng chỉ cho việc đó)
2. Không dùng mật khẩu yếu trong môi trường mạng công cộng
3. Khi cần qua proxy ngược giới hạn IP nguồn

### Che thông tin nhật ký

Plugin khi ghi đầu ra lệnh bên ngoài, trả chi tiết lỗi, đọc nhật ký acme.sh sẽ **tự động che** trường thông tin xác thực thường gặp:

```
Ali_Key=***          Ali_Secret=<redacted>
CF_Token=<redacted>
AccessKeyId=***      HUAWEICLOUD_Password=<redacted>
```

Bao phủ tên biến các plugin DNS của acme.sh dùng, tránh thông tin xác thực vào file nhật ký hoặc nhắc giao diện.

> Lưu ý: che thông tin chỉ nhắm nhật ký plugin tự tạo. Nếu bạn thực hiện acme.sh thủ công trên dòng lệnh và bật `DEBUG=1`, thông tin xác thực sẽ xuất hiện trong đầu ra terminal.

## Kiểm tra cấu hình

Nhấn nút "Kiểm tra cấu hình" tại trang cấu hình, plugin sẽ **kiểm tra từng mục** và bất kỳ mục nào thất bại lập tức dừng, tránh trong tình huống lỗi rõ ràng vẫn phát yêu cầu bên ngoài.

### Mục kiểm tra

| Thứ tự | Mục kiểm tra | Mô tả |
| --- | --- | --- |
| 1 | Tên miền chứng chỉ | Kiểm tra định dạng, hỗ trợ tên miền đại diện và nhiều tên miền |
| 2 | acme.sh | Kiểm tra đã cài hay chưa |
| 3 | Script plugin DNS | Kiểm tra `dnsapi/<provider>.sh` có tồn tại hay không |
| 4 | Thông tin xác thực 1 | Kiểm tra đã điền hay chưa |
| 5 | Kết nối nhà cung cấp | **Gọi thật giao diện nhà cung cấp DNS** xác thực thông tin xác thực |

### Nguyên lý kiểm tra kết nối

acme.sh không có lệnh kiểm tra thông tin xác thực độc lập, nên plugin trực tiếp nạp acme.sh và script plugin DNS, gọi hàm `add` / `rm` của chúng:

1. Ghi một bản ghi TXT kiểm tra tới `_acme-challenge-verify.<tên miền của bạn>`
2. Lập tức xóa bản ghi đó
3. Hai bước đều thành công mới phán đoán thông tin xác thực hợp lệ

Bản ghi kiểm tra dùng tên miền con cố định `_acme-challenge-verify`, **không ảnh hưởng phân giải tên miền thật của bạn**.

### Ví dụ kết quả kiểm tra

Toàn bộ đạt (văn bản đầu ra ví dụ theo ngôn ngữ giao diện plugin):

```
[OK] 证书域名: 共 1 个域名，格式正确
[OK] acme.sh: 已安装
[OK] DNS 插件脚本: dns_ali.sh 已就绪
[OK] 凭据 1: Ali_Key（AccessKey ID）已填写
[OK] 服务商连通性: 凭据有效，服务商连接正常
结论: 配置检测通过，可以申请证书
```

Thông tin xác thực sai sẽ đưa hướngkiểm tra:

```
[FAIL] 服务商连通性: 凭据验证失败：无法确认凭据有效性。常见原因：
① 凭据填写错误或已失效；
② 该凭据没有对应域名的 DNS 解析权限；
③ 域名未托管在当前 DNS 服务商。
```

> Một số nhà cung cấp (ví dụ Alibaba Cloud) khi thông tin xác thực sai không trả mã lỗi cụ thể, lúc đó plugin đưa gợi ýkiểm tra chung ở trên.

## Hướng dẫn điền thông tin xác thực

Plugin tách thông tin xác thực thành **hai ô nhập độc lập**, tránh viết tay định dạng `KEY=VALUE` sai. Giá trị điền vào tự động ánh xạ thành tên biến acme.sh mong đợi.

### Ví dụ Alibaba Cloud

| Ô nhập | Nội dung điền |
| --- | --- |
| Thông tin xác thực 1 | AccessKey ID, dạng như `LTAI5tExampleKeyId0000` |
| Thông tin xác thực 2 | AccessKey Secret |

Plugin tự động chuyển thành `Ali_Key` và `Ali_Secret` truyền cho acme.sh.

> Khuyến nghị dùng khóa **tài khoản con chỉ có quyền phân giải DNS**, đừng dùng khóa tài khoản chính.

### Truy vấn trường thông tin xác thực

Nhà cung cấp khác nhau cần trường thông tin xác thực khác nhau, nhấn nút "**Truy vấn nhà cung cấp hiện tại cần những thông tin xác thực nào**" tại trang cấu hình là xem được:

```
dns_cf 需要 5 个凭据字段

1. CF_Token
2. CF_Account_ID
3. CF_Zone_ID
4. CF_Key
5. CF_Email

按顺序填入下方两个输入框；
超过两个字段时，其余字段请写入脚本的 account.conf。
```

Plugin sẽ **trực tiếp phân tích script nhà cung cấp** lấy tên trường chính xác, vì vậy bao phủ toàn bộ 198 nhà cung cấp của acme.sh. Script chưa tải sẽ tự động tải.

> Đa số nhà cung cấp chỉ cần 2 trường, điền vào hai ô nhập bên dưới là được. Một số nhà cung cấp (ví dụ Cloudflare, Huawei Cloud) hỗ trợ nhiều cách xác thực, sẽ liệt kê toàn bộ trường tùy chọn, điền mục tương ứng theo cách bạn dùng là được.

## Phạm vi hỗ trợ nhà cung cấp

**acme.sh chính thức hỗ trợ 198 nhà cung cấp DNS**, plugin tích hợp chỉ là lựa chọn tắt thường dùng, **không phải giới hạn năng lực**.

### Dùng nhà cung cấp ngoài danh sách tích hợp

1. Trong hộp thả xuống "Nhà cung cấp DNS" **nhập trực tiếp** tên script, ví dụ `dns_xxx`
2. Nhấn "Tải script plugin DNS", plugin sẽ kéo từ kho chính thức acme.sh
3. Nhấn "Truy vấn nhà cung cấp hiện tại cần những thông tin xác thực nào" xác nhận tên trường
4. Theo kết quả truy vấn điền ô nhập thông tin xác thực

### Thủ công xác nhận tên trường thông tin xác thực

Nếu cần tự đối chiếu, mở script tương ứng tìm `_readaccountconf_mutable`:

```bash
grep -E "_readaccountconf_mutable" /config/acme.sh/dnsapi/dns_xxx.sh
```

Ví dụ script Alibaba Cloud xuất `Ali_Key` và `Ali_Secret`, nên thông tin xác thực 1 điền AccessKey ID, thông tin xác thực 2 điền AccessKey Secret.

> Nhà cung cấp chưa thu thập sẽ dùng tên trường chung `KEY1` / `KEY2`, lúc đó cần thủ công xác nhận tên biến script mong đợi có khớp hay không.

### Tìm tên script

Tới thư mục `dnsapi` của kho acme.sh xem danh sách đầy đủ:

```
https://github.com/acmesh-official/acme.sh/tree/master/dnsapi
```

## Điều kiện tiên quyết

Plugin phụ thuộc **acme.sh** và **openssl**. openssl thường đã kèm image cung cấp, acme.sh có thể **một chạm cài tại giao diện plugin**:

> Mở trang cấu hình plugin, nhấn nút "**Một chạm cài / nâng cấp acme.sh**" là được.
> Plugin sẽ tải script từ kho chính thức acme.sh và tạo thư mục cần thiết, đã cài thì thực hiện nâng cấp và giữ cấu hình tài khoản, chứng chỉ ban đầu.

Nếu cần cài thủ công (ví dụ môi trường ngoại tuyến):

```bash
# Kết nối trực tiếp get.acme.sh có thể bị đặt lại, đổi dùng GitHub API
mkdir -p /config/acme.sh/data /config/acme.sh/dnsapi
curl -sL -H "Accept: application/vnd.github.raw" \
  "https://api.github.com/repos/acmesh-official/acme.sh/contents/acme.sh?ref=master" \
  -o /config/acme.sh/acme.sh
chmod +x /config/acme.sh/acme.sh
```

Script plugin DNS cũng qua giao diện plugin một chạm tải, không cần thao tác thủ công.

> Plugin tự động kiểm tra acme.sh và plugin DNS có tồn tại hay không, thiếu sẽ đưa nhắc rõ ràng.

### Hướng dẫn hành vi cài đặt

| Tình huống | Hành vi |
| --- | --- |
| Chưa cài | Tải script chính, tạo cấu trúc thư mục `acme.sh`, `data`, `dnsapi` |
| Đã cài | Sao lưu rồi nâng cấp lên bản mới nhất, thành công xóa bản sao lưu |
| Nội dung tải không hợp lệ | Tự động khôi phục phiên bản ban đầu, không phá acme.sh đang dùng |
| Mạng thất bại | Trả nhắc lỗi rõ ràng, file ban đầu giữ không đổi |

## Mục cấu hình

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Bật plugin | Tắt | Bật rồi mới đăng ký tác vụ định kỳ gia hạn |
| Gửi thông báo | Bật | Thông báo kết quả triển khai/xin/gia hạn |
| Chu kỳ kiểm tra gia hạn | `0 4 * * *` | Biểu thức cron |
| Thư mục acme.sh | `/config/acme.sh` | Vị trí cài acme.sh |
| Thư mục triển khai chứng chỉ | `/config/certs/latest` | Vị trí xuất file chứng chỉ |
| Tên miền chứng chỉ | Trống | Nhiều tên miền phân cách bằng dấu phẩy tiếng Anh |
| Nhà cung cấp DNS | Alibaba Cloud | Có thể chọn hoặc nhập trực tiếp tên script |
| Thông tin xác thực 1 | Trống | Key / ID / Token |
| Thông tin xác thực 2 | Trống | Secret / Token |
| Loại khóa | EC 256 bit | Hỗ trợ EC 256/384, RSA 2048/4096 |

## Nguyên lý hoạt động

### Quy trình triển khai thủ công

```
Dán PEM → chuẩn hóa xuống dòng → sao lưu chứng chỉ cũ → ghi chứng chỉ mới
  → openssl kiểm tra chứng chỉ khớp khóa riêng → kiểm tra hết hạn
  → đạt: nạp lại nginx | thất bại: khôi phục chứng chỉ cũ
```

### Quy trình tự động xin

```
Kiểm tra tên miền/thông tin xác thực → kiểm tra acme.sh và script dnsapi
  → ánh xạ tên trường thông tin xác thực theo nhà cung cấp (ví dụ Ali_Key / Ali_Secret)
  → acme.sh --issue --dns <provider> --domain <tên miền>
  → acme.sh --install-cert xuất tới thư mục triển khai
  → nạp lại nginx
```

### Quy trình tự động gia hạn

```
acme.sh --cron (bên trong theo cửa sổ ARI phán đoán có cần gia hạn hay không)
  → đọc số ngày còn lại của chứng chỉ
  → còn lại < 20 ngày: cảnh báo
  → đầu ra chứa Cert success/Installing: nạp lại nginx và thông báo
  → khác: chỉ ghi nhật ký
```

## Hướng dẫn thông báo

| Tiêu đề | Điều kiện kích hoạt |
| --- | --- |
| [Quản lý chứng chỉ] Triển khai thành công | Triển khai thủ công hoàn thành |
| [Quản lý chứng chỉ] Xin thành công | Tự động xin hoàn thành |
| [Quản lý chứng chỉ] Gia hạn thành công | Gia hạn hoàn thành và nạp lại nginx |
| [Quản lý chứng chỉ] Gia hạn bất thường | Sau gia hạn thời hạn còn lại vẫn < 20 ngày |
| [Quản lý chứng chỉ] Thực hiện thất bại | acme.sh không tồn tại |
| [Quản lý chứng chỉ] Thực hiện quá thời gian | Lệnh thực hiện vượt 600 giây |
| [Quản lý chứng chỉ] Thực hiện bất thường | Không khởi động được lệnh bên ngoài |
| [Quản lý chứng chỉ] Trạng thái bất thường | Không đọc được thời hạn chứng chỉ |
| [Quản lý chứng chỉ] Nạp lại thất bại | Kiểm tra hoặc nạp lại nginx thất bại |

Chưa tới thời gian gia hạn **không gửi thông báo**, tránh quấy rầy mỗi ngày.

## API plugin

| Đường dẫn | Phương thức | Mô tả |
| --- | --- | --- |
| `/status` | GET | Truy vấn trạng thái chứng chỉ hiện tại |
| `/deploy` | POST | Triển khai chứng chỉ thủ công, body truyền `cert` và `key` |
| `/issue` | POST | Tự động xin chứng chỉ, body tùy chọn ghi đè `domain`, `dns_provider`, `dns_key`, `dns_secret` |
| `/renew` | POST | Lập tức thực hiện một lần kiểm tra gia hạn |
| `/dnsapi` | POST | Tải script plugin DNS, body truyền `provider` |
| `/verify` | POST | Kiểm tra cấu hình, body tùy chọn ghi đè `domain`, `dns_provider`, `dns_key`, `dns_secret` |
| `/install` | POST | Một chạm cài hoặc nâng cấp acme.sh |
| `/credentials` | POST | Truy vấn trường thông tin xác thực nhà cung cấp cần, body truyền `provider` |

## Xử lý sự cố

| Hiện tượng | Nguyên nhân | Xử lý |
| --- | --- | --- |
| Nhắc `acme.sh 不存在` (acme.sh không tồn tại) | Chưa cài acme.sh | Nhấn nút "Một chạm cài / nâng cấp acme.sh" tại trang cấu hình |
| Nhắc `缺少 DNS 插件` (thiếu plugin DNS) | Chưa tải script dnsapi tương ứng | Nhấn "Tải script plugin DNS" |
| Nhắc `服务商不存在` (nhà cung cấp không tồn tại) | Tên script viết sai | Tới kho acme.sh xác nhận tên script đúng |
| Kiểm tra nhắc thông tin xác thực không hợp lệ | Thông tin xác thực sai hoặc không quyền | Đối chiếu thông tin xác thực, xác nhận thông tin đó có quyền DNS tên miền |
| Nhắc `证书与私钥不匹配` (chứng chỉ và khóa riêng không khớp) | Nội dung dán không khớp nhau | Xác nhận chứng chỉ và khóa riêng đến từ cùng một bộ |
| Nhắc `证书已过期` (chứng chỉ đã hết hạn) | Bản thân chứng chỉ đã hết hạn | Xin lại hoặc thay chứng chỉ |
| Xin thất bại, nhắc lỗi thông tin xác thực | AccessKey mất hiệu lực hoặc quyền không đủ | Cập nhật thông tin xác thực |
| Xin thất bại, nhắc biến chưa đặt | Tên trường thông tin xác thực không khớp nhà cung cấp đó | Xem `_readaccountconf_mutable` của script xác nhận tên trường |
| Thời hạn còn lại liên tục giảm | Gia hạn chưa thành công | Xem đầu ra acme.sh trong nhật ký MoviePilot |
| Không nhận thông báo | Kênh thông báo chưa cấu hình | Kiểm tra "Cài đặt → Thông báo" |
| Danh sách plugin không hiển thị | Ảnh chụp cấu hình chưa làm mới | Khởi động lại tiến trình MoviePilot |

### Xem nhật ký

```bash
# Nhật ký thực hiện plugin (từ tìm kiếm là nhãn nhật ký nguyên văn)
grep "证书管理" /config/logs/moviepilot.log | tail -20

# Xem thời hạn chứng chỉ
openssl x509 -in /config/certs/latest/fullchain.pem -noout -subject -dates

# Xem chứng chỉ thực tế có hiệu lực trên mạng
echo | openssl s_client -connect tên-miền-của-bạn:cổng -servername tên-miền-của-bạn 2>/dev/null \
  | openssl x509 -noout -subject -dates
```

## Lưu ý

1. **Phải dùng xác thực DNS**: cổng 80 trong container thường do proxy ngược bên ngoài tiếp quản, HTTP-01 không thông.
2. **Thư mục chứng chỉ cần nhất quán cấu hình nginx**: image MoviePilot mặc định dùng `/config/certs/latest/`, nếu nginx của bạn dùng đường dẫn khác, hãy đồng bộ sửa cấu hình plugin.
3. **Đừng xóa `/config/acme.sh`**: trong đó lưu tài khoản ACME và thông tin xác thực DNS, xóa rồi cần cấu hình lại.
4. **Nhiều tên miền không cần nhiều plugin**: một phiên bản acme.sh quản lý được nhiều chứng chỉ, `--cron` sẽ gia hạn toàn bộ.
5. **An toàn thông tin xác thực**: thông tin xác thực DNS lưu trong cấu hình plugin, khuyến nghị dùng khóa tài khoản con quyền tối thiểu.
6. **Nhà cung cấp chưa thu thập**: dùng tên trường chung `KEY1`/`KEY2`, cần tự xác nhận tên biến script mong đợi.
