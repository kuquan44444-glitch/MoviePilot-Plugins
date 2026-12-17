# Nhường băng thông trực tuyến đường hầm (TunnelYield)

Plugin MoviePilot V3. Khi "có người cần dùng mạng", tự động nhường băng thông tải lên cho trình tải xuống; dùng mạng kết thúc tự động khôi phục.

Hai loại nguồn kích hoạt, chọn một hoặc đồng thời bật:

- **Theo dõi máy chủ đường hầm**: phối hợp đầu thu thập (cài trên bộ định tuyến OpenWrt v.v. máy chủ đường hầm), theo dõi trạng thái trực tuyến thiết bị chỉ định trong mạng EasyTier / WireGuard — điện thoại/máy tính bảng vừa nối mạng, trình tải xuống tự động giới hạn tốc độ;
- [Mã nguồn đầu thu thập](https://github.com/RamenRa/MoviePilot-Plugins/tree/main/file), tải gói mã nguồn đầu thu thập cài đặt, không biết cài thế nào gửi readme.md của nó cho AI hỏi là được.
- **Theo dõi phát Jellyfin/Emby**: không dùng đầu thu thập, trực tiếp dùng lại máy chủ media đã đăng ký trong MoviePilot — thiết bị mạng ngoài bắt đầu xem video, trình tải xuống tự động nhường.

**Hành động nhường** (chọn một trong hai): tạm dừng tác vụ có lưu lượng tải lên trong trình tải xuống, hoặc bật giới hạn tốc độ toàn cục (giá trị giới hạn tùy chỉnh được).

**Khôi phục**: toàn bộ nguồn đều không cần nhường xong, tự động khôi phục tác vụ plugin này tạm dừng, hoàn nguyên giá trị gốc giới hạn tốc độ. Chỉ khôi phục plugin tự tạm dừng, tác vụ bạn thủ công tạm dừng không ảnh hưởng.

---

## Phần một: Hướng dẫn sử dụng (hướng người dùng)

### Một, tôi nên dùng loại nguồn kích hoạt nào?

| Tình huống của bạn | Khuyến nghị |
| --- | --- |
| Người nhà dùng máy tính bảng/điện thoại nối VPN/mạng về nhà xem video, truy cập từ xa NAS | Theo dõi máy chủ đường hầm |
| Người nhà ở ngoài dùng Jellyfin/Emby xem video, chiếm đầy băng thông tải lên dẫn tới tài nguyên bạn muốn xem đệm | Theo dõi phát Jellyfin/Emby |
| Cả hai đều có | Đồng thời bật, bất kỳ kích hoạt tức nhường (quan hệ "hoặc") |

Hai nguồn dùng chung cùng bộ logic nhường/khôi phục và hồ sơ trình tải xuống, không nhiễu lẫn nhau.

**Cấu hình cực giản chỉ dùng theo dõi phát**: danh sách máy chủ theo dõi để trống, kết nối và xác thực toàn để trống, chọn trình tải xuống, mở "Theo dõi Jellyfin/Emby" là được. Khóa, địa chỉ, nhịp tim v.v. tham số liên quan đường hầm để trống đều có bảo vệ ngắn mạch, không báo lỗi.

### Hai, cách nhường chọn thế nào?

| | Tạm dừng tác vụ tải lên (mặc định) | Giới hạn tốc độ toàn cục |
| --- | --- | --- |
| Hiệu quả | Tải lên hoàn toàn dừng (0 băng thông) | Giữ tải lên trong giá trị giới hạn (ví dụ 512 KB/s) |
| Khôi phục xong | Tác vụ tiếp tục seed, không sót | Giá trị giới hạn gốc hoàn nguyên, không sót |
| Chi phí | Trong trực tuyến mỗi lần tuần tra kéo danh sách torrent, torrent càng nhiều càng chậm | Chương trình nhỏ hằng định, không liên quan số torrent |
| Phù hợp | Lượng torrent < 2000, theo đuổi nhường triệt để | Lượng torrent lớn, hoặc chỉ muốn "giữ một hơi" |

Cách tạm dừng chỉ tạm dừng tác vụ **đang tải lên**; tác vụ seed rảnh không động, chờ nó bắt đầu truyền, lần tuần tra sau bổ sung tạm dừng.

### Ba, mục cấu hình giải thích từng mục

#### Cài đặt cơ bản

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Bật plugin | Tắt | Tắt lúc tự động khôi phục tác vụ plugin tạm dừng, hoàn nguyên giới hạn tốc độ |
| Thông báo trực tuyến | Bật | Kiểm soát thông báo máy chủ trực tuyến và thông báo bắt đầu phát; hai loại thông báo làm mát độc lập (mỗi loại 1 giờ tối đa 1 lần), tắt không ảnh hưởng hành động nhường |
| Kiểm tra ngay một lần | Tắt | Lưu xong 3 giây thực hiện một lần kiểm tra đầy đủ, thực hiện xong tự động đặt lại. Dùng cấu hình xong kiểm chứng |

#### Kết nối và xác thực (chức năng đường hầm dùng; chỉ dùng theo dõi phát toàn để trống được)

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Cách kiểm tra | Đẩy Webhook | Đầu thu thập mỗi 2 giây thu thập, thay đổi lúc đẩy (khuyến nghị, phản hồi cấp giây); thăm dò do plugin định kỳ truy vấn đầu thu thập. **Phải nhất quán `WORK_MODE` đầu thu thập**, chọn sai không hỏng dữ liệu nhưng chức năng không hiệu lực |
| Khóa truyền thông | Trống | Cùng khóa đẩy và truy vấn dùng chung, hoàn toàn nhất quán `SECRET` đầu thu thập (khoảng trắng đầu cuối cũng tính không nhất quán). Trống lúc từ chối mọi đẩy |
| Địa chỉ API đầu thu thập | Trống | Thăm dò bắt buộc, định dạng `http://<IP máy thu thập>:<cổng>/`; chế độ đẩy tùy chọn, điền mới bật dự phòng nhịp tim và đồng bộ khởi động |
| Quá thời gian API | 10 giây | Truy vấn quá thời gian ≠ ngoại tuyến, giữ hiện trạng không động |

#### Điều phối và bảo vệ mất liên lạc

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Chu kỳ kiểm tra/bù | `*/1 * * * *` | Chế độ thăm dò=chu kỳ truy vấn đầu thu thập; chế độ đẩy=chu kỳ tuần tra; theo dõi phát cũng theo chu kỳ này làm quét dự phòng (xem dưới) |
| Khoảng nhịp tim chủ động | 300 giây | Chỉ chế độ đẩy và điền địa chỉ API lúc hiệu lực. Mỗi 300 giây chủ động tra một lần đầu thu thập phòng sót đẩy, 0 tắt |
| Giải phóng mất liên lạc đầu thu thập | 60 phút | Vượt thời lượng đó không nhận bất kỳ tin đầu thu thập nào (đẩy/giữ sống/nhịp tim/thăm dò đều tính), phán đoán đầu thu thập sập, **thu hồi toàn bộ thao tác plugin với trình tải xuống**, tránh trình tải xuống tạm dừng vô hạn. 0 tắt; tối thiểu 30 phút (phải lớn hơn khoảng giữ sống 25 phút đầu thu thập). Đây là bảo vệ quá thời gian, không đại diện máy chủ ngoại tuyến — đầu thu thập khôi phục xong theo trạng thái mới nhất phán đoán lại |

**Chu kỳ theo dõi phát**: trong Jellyfin/Emby cấu hình Webhook MoviePilot lúc, bắt đầu/dừng phát cấp giây kích hoạt kiểm tra, tham số này chỉ dự phòng, `*/5 * * * *` đủ; chưa cấu hình Webhook lúc nó là thủ đoạn phát hiện duy nhất, giữ `*/1`.

#### Theo dõi và trình tải xuống

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Trình tải xuống | Trống | Chọn nhiều qBittorrent được. Hủy chọn và có hồ sơ chưa khôi phục trình tải xuống, trong trực tuyến tiếp tục nhường, ngoại tuyến khôi phục xong gỡ quản lý |
| Danh sách máy chủ theo dõi | Trống | IP ảo hoặc tên máy thiết bị trong đường hầm, mỗi dòng một, sau `#` là chú thích, hỗ trợ cách viết cùng dòng `IP,tên máy`. **Đừng điền nút máy này đầu thu thập** (ví dụ dòng Local EasyTier, luôn trực tuyến, dẫn tới nhường vĩnh viễn) |

#### Theo dõi phát Jellyfin/Emby

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Theo dõi Jellyfin/Emby | Tắt | Tự động dùng Jellyfin/Emby đã đăng ký trong cài đặt máy chủ media MoviePilot, **không cần điền riêng địa chỉ và khóa**; không chịu ảnh hưởng danh sách máy chủ theo dõi |
| Phạm vi địa chỉ không giới hạn tốc độ | Trống | IP đơn, đoạn mạng CIDR hoặc khoảng `bắt đầu-kết thúc`, phân cách dấu phẩy. **Để trống mặc định loại trừ địa chỉ mạng nội bộ/máy này/liên kết cục bộ** — thiết bị nhà phát không kích hoạt nhường; điền xong loại trừ mặc định mất hiệu lực, chỉ theo bạn điền loại trừ. **Chú ý**: thiết bị nếu qua EasyTier/Tailscale truy cập, `RemoteEndPoint` có thể là `100.64.x.x` (bị loại trừ mặc định mà nhường không hiệu lực), cần điền rõ quy tắc loại trừ đoạn đường hầm, nhưng để địa chỉ thiết bị thật cần theo dõi ra |
| Đường dẫn không giới hạn tốc độ | Trống | Đường dẫn file phát chứa bất kỳ dòng nào tức không nhường, mỗi dòng một (ví dụ đường dẫn thư viện nhạc), tương thích đường dẫn Windows |

Phán đoán phát ba yếu tố: **video** (âm thanh không tính), **chưa tạm dừng**, **địa chỉ và đường dẫn chưa bị loại trừ**. Truy vấn máy chủ media thất bại ≠ không phát: nếu trước đó xác nhận đang phát, giữ nhường dài nhất 30 phút, quá thời gian không chặn khôi phục nữa.

#### Chiến lược nhường băng thông

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Cách nhường | Tạm dừng tác vụ tải lên | Chọn một trong hai |
| Giới hạn tốc độ tải lên | 512 KB/s | Chuyên cách giới hạn tốc độ; 0 = tải lên không giới hạn (bằng không nhường băng thông) |
| Giới hạn tốc độ tải xuống | 0 | Chuyên cách giới hạn tốc độ; 0 = tải xuống không giới hạn |

### Bốn, ví dụ cấu hình

**Ví dụ A: thuần theo dõi phát (đơn giản nhất, không cần đầu thu thập)**

```text
Bật plugin: bật
Theo dõi Jellyfin/Emby: bật
Trình tải xuống: chọn qBittorrent
Danh sách máy chủ theo dõi: (để trống)
Khóa truyền thông / địa chỉ API / nhịp tim / giải phóng mất liên lạc: (toàn mặc định hoặc để trống)
Cách nhường: giới hạn tốc độ toàn cục
Giới hạn tốc độ tải lên: 512
Chu kỳ kiểm tra/bù: */5 * * * * (nếu Jellyfin cấu hình Webhook MP)
```

**Ví dụ B: theo dõi thiết bị mạng (cần đầu thu thập, xem phần hai)**

```text
Bật plugin: bật
Cách kiểm tra: Đẩy Webhook
Khóa truyền thông: <SECRET trong config.json đầu thu thập>
Danh sách máy chủ theo dõi:
  10.100.0.3
  MatePad Pro
Trình tải xuống: chọn qBittorrent
Giải phóng mất liên lạc: 60
Cách nhường: tạm dừng tác vụ tải lên
```

### Năm, kiểm chứng cấu hình có hiệu lực hay không

1. Mở "Kiểm tra ngay một lần" lưu, trang chi tiết nên xuất hiện thẻ trạng thái
2. Kiểm tra nguồn kích hoạt: để thiết bị theo dõi nối mạng / dùng thiết bị mạng ngoài phát một video
3. Quan sát: tác vụ trình tải xuống tương ứng tạm dừng hoặc giới hạn tốc độ hiệu lực, nhận thông báo
4. Kết thúc xong: tác vụ khôi phục, giới hạn tốc độ hoàn nguyên (cách giới hạn tốc độ dùng giao diện trình tải xuống đối chiếu giá trị gốc được)
5. "Giai đoạn chạy" trang chi tiết nên hiển thị đang phát Jellyfin/Emby hoặc đang duy trì nhường

### Sáu, vấn đề thường gặp

**Phát rồi lại không nhường?**
- Thẻ "Theo dõi phát Jellyfin/Emby" trang chi tiết xem IP thiết bị — nếu rơi đoạn loại trừ mặc định như 10.x / 100.64.x, trong "Phạm vi địa chỉ không giới hạn tốc độ" điền rõ quy tắc
- Xác nhận không phải âm thanh (chỉ video kích hoạt)
- Xác nhận cài đặt máy chủ media MoviePilot đăng ký Jellyfin/Emby này (khu cấu hình biểu mẫu hiển thị hiện đã đăng ký)

**Tác vụ tạm dừng mãi không khôi phục?**
- Xem giai đoạn chạy trang chi tiết: đầu thu thập mất liên lạc → chờ đầu thu thập khôi phục, hoặc xác nhận giải phóng mất liên lạc đã kích hoạt
- N tạm dừng chờ xác nhận → hồ sơ kết quả yêu cầu tạm dừng chưa biết, plugin cố ý không tự khôi phục, cần thủ công đối chiếu
- Máy chủ đường hầm ngoại tuyến nhưng người nhà vẫn xem video → thiết kế như vậy, phát kết thúc mới khôi phục

**Muốn loại trừ một số tài nguyên (người nhà xem phim hoạt hình không muốn nhường)?**
Dùng "Đường dẫn không giới hạn tốc độ", điền đường dẫn thư viện media là được.

**Cách tạm dừng phản hồi chậm?**
Tác vụ mới bắt đầu tải lên chờ chu kỳ tuần tra tiếp theo mới bị tạm dừng, hạ nhỏ "Chu kỳ kiểm tra/bù"; lượng torrent mấy nghìn trở lên khuyến nghị đổi cách giới hạn tốc độ.

### Bảy, hiệu năng và điều chỉnh

- Trạng thái ổn định (toàn ngoại tuyến và khôi phục hoàn thành) **không truy cập trình tải xuống**; phía đầu thu thập mỗi 2 giây một lần CLI, chi phí hằng định
- Tải chu kỳ duy nhất trong trực tuyến là tuần tra: **cách tạm dừng khoảng 0.25-0.7 giây/1000 torrent** (nút thắt tại qBittorrent tạo API, không đọc đĩa; đĩa cơ không thay đổi giá trị trung bình, nhưng qBT bận lúc gọi đơn có thể mấy giây); **cách giới hạn tốc độ hằng định 5-15 mili giây, không liên quan số torrent**

| Số torrent | Chu kỳ tuần tra khuyến nghị |
| --- | --- |
| < 1000 | `*/1 * * * *` |
| 1000-3000 | `*/2 * * * *` |
| 3000-10000 | `*/5 * * * *` |
| Cách giới hạn tốc độ | Bất kỳ chu kỳ, chi phí hằng định |

---

## Phần hai: Hướng dẫn triển khai đầu thu thập

Chỉ theo dõi máy chủ đường hầm cần. Đầu thu thập chạy trên máy thực hiện lệnh đường hầm được (bộ định tuyến OpenWrt, NAS/VPS chạy EasyTier), chuyển trạng thái nút thành ảnh chụp thống nhất đẩy cho plugin.

### Chuẩn bị trước triển khai

- EasyTier: biết đường dẫn tuyệt đối `easytier-cli`; WireGuard: đã cài `wireguard-tools`
- API_TOKEN MoviePilot (Cài đặt → An toàn → Khóa API)
- Quyền root, terminal tương tác; Python 3.8+; Ubuntu/Debian cần systemd đang chạy, không hỗ trợ Docker/WSL thông thường
- `tunnel_api.py` và script cài đặt đặt cùng thư mục, script không tải mã từ internet

### Cài đặt

```sh
# Ubuntu / Debian
sudo sh "Tunnel API_install.sh"
# OpenWrt (root SSH)
sh "Tunnel API_install.sh"
```

Trình cài tương tác hỏi: cách làm việc (webhook khuyến nghị / poll), trình điều khiển thu thập (easytier / wireguard / jellyfin), đường dẫn CLI, địa chỉ Webhook, API_TOKEN, khóa truyền thông (tự động tạo), địa chỉ cổng lắng nghe (mặc định `0.0.0.0:8080`), khoảng thu thập (mặc định 2 giây), khoảng giữ sống (mặc định 300 giây). Cài hoàn thành xong **tại terminal xuất một lần toàn bộ tham số MoviePilot cần điền** (gồm danh sách nút hiện tại cho chọn máy chủ theo dõi).

Vị trí cài: Ubuntu/Debian `/opt/tunnel-api/`, OpenWrt `/etc/tunnel-api/`; cấu hình `config.json` (600) và file trạng thái seq `tunnel_api_state.json` (**đừng xóa**); tên dịch vụ `tunnel-api`.

### Lệnh quản lý

```sh
# Ubuntu / Debian
sudo systemctl status tunnel-api
sudo journalctl -u tunnel-api -f
sudo systemctl restart tunnel-api
# OpenWrt
/etc/init.d/tunnel-api status
logread -e tunnel
/etc/init.d/tunnel-api restart
```

Sửa `config.json` xong phải khởi động lại dịch vụ. Dài hạn dừng dịch vụ thu thập trước, trước tiên phía plugin tắt hoặc xử lý tốt nhường.

### Đối chiếu cách làm việc (hai phía phải nhất quán)

| Cách kiểm tra plugin | WORK_MODE đầu thu thập | Bắt buộc |
| --- | --- | --- |
| Đẩy Webhook (khuyến nghị) | `webhook` | Khóa truyền thông, máy chủ theo dõi |
| Thăm dò | `poll` | Địa chỉ API, máy chủ theo dõi |

### Xử lý sự cố

- **Đẩy mãi thất bại**: trước tiên tra nhật ký MoviePilot có nhắc khóa không khớp → đối chiếu SECRET nhất quán; lại tra plugin có bật, cách kiểm tra có Đẩy Webhook; cuối curl kiểm chứng mạng thông
- **Đẩy thành công nhưng không hành động**: nhật ký plugin tìm đẩy đã nhận nhưng chưa áp dụng (seq quay lui, đa số nhiều đầu thu thập cùng tồn tại, chỉ giữ một); kiểm tra chọn trình tải xuống và máy chủ theo dõi; kiểm tra có điền nhầm nút máy này đầu thu thập
- **Hiển thị kiểm tra lần trước thất bại, giữ hiện trạng**: dịch vụ đường hầm sập/đường dẫn CLI sai/định dạng đầu ra đổi, tra nhật ký đầu thu thập
- **Máy khách WireGuard trực tuyến lại ngoại tuyến**: máy khách `[Peer]` thêm `PersistentKeepalive = 25`
- **Trình tải xuống bị tạm dừng mãi không khôi phục**: xác nhận đầu thu thập còn chạy (giải phóng mất liên lạc cần chờ thời lượng), xem giai đoạn chạy trang chi tiết

---

## Phần ba: Nguyên lý chạy (cho AI/người dùng nâng cao tra xem)

> Tiết này mô tả cơ chế nội bộ plugin. Đem README này giao AI lúc, tiết này để AI chính xác trả lời loại vấn đề "vì sao thiết kế như vậy" "hiện tượng nào có bình thường hay không".

### Kiến trúc tổng thể

```text
Máy chủ đường hầm (đầu thu thập) --đẩy thay đổi trạng thái--> Lõi plugin --trực tuyến?--> Nhường: tạm dừng tải lên / giới hạn tốc độ toàn cục
      |                                |
      +--mỗi 300 giây giữ sống đẩy lại (dự phòng mất gói)--+--kiểm tra bù: trong trực tuyến bổ sung tạm dừng tác vụ tải lên mới, thử lại thao tác thất bại
                                            (khôi phục ngoại tuyến không do nó điều khiển, do ảnh chụp tức thì điều khiển)
Jellyfin/Emby (MP tích hợp) --Webhook phát/truy vấn chu kỳ--^  quan hệ "hoặc" với phán đoán đường hầm
```

**Giữ sống**: đầu thu thập mỗi 300 giây gửi lại trạng thái đầy đủ. Phòng đẩy mất (plugin khởi động lại/rung mạng), cũng là căn cứ plugin phán đoán đầu thu thập sống.
**Kiểm tra bù**: chỉ trong trực tuyến theo chu kỳ quét trình tải xuống. Hành động khôi phục không phụ thuộc nó — đẩy máy ngoại tuyến tới lập tức khôi phục, bù chỉ phụ trách "trong trực tuyến tác vụ tải lên mới bổ sung tạm dừng" và "thao tác thất bại thử lại".
**Giải phóng mất liên lạc**: từ `max(thời gian liên lạc gần nhất, vòng này khởi động)` tính, vượt `lost_release` phút không ảnh chụp hợp lệ → phán đoán đầu thu thập sập, thu hồi toàn bộ nhường, phán đoán đặt `lost`, đầu thu thập khôi phục xong theo ảnh chụp mới phán đoán lại. Đang phát giữ nhường, phát kết thúc lại khôi phục.
**Theo dõi phát**: truy vấn ngoài khóa cấp lớp thực hiện (HTTP chậm không chặn kiểm tra đường hầm), dùng cổng kép "thế hệ cấu hình + đồng hồ đơn điệu" phòng loạn thứ tự; ngữ nghĩa ba trạng thái `sessions` — có phát (bất kỳ máy chủ có tức nhường), danh sách trống (xác nhận không phát), `None` (truy vấn thất bại ≠ không phát, giữ nhường dài nhất 30 phút).

### Cơ chế bảo vệ

1. Truy vấn thất bại / định dạng đẩy bất thường / khóa không khớp ≠ ngoại tuyến, một mực giữ hiện trạng
2. Bất kỳ máy trực tuyến hoặc có phát tức giữ nhường; toàn bộ rõ ngoại tuyến và không phát mới khôi phục
3. Chỉ khôi phục tác vụ plugin này tạm dừng: ý định tạm dừng trước ghi đĩa `pending_hashes` (an toàn sập), dừng thành công mới thuộc `paused_hashes`; khôi phục xong đọc về xác nhận
4. Giới hạn tốc độ trước đọc giá trị gốc ghi đĩa rồi sửa, hoàn nguyên xong đọc về nhất quán mới xóa ảnh chụp; đọc thất bại trả `None` tuyệt không coi "không giới hạn"
5. Ảnh chụp `seq` đơn điệu tăng phán thứ tự: bản cũ từ chối; cùng seq cùng nội dung theo đồng bộ lại; cùng seq khác nội dung từ chối
6. Kiểm tra bù ủy quyền ba lớp: vòng này đã đồng bộ + danh sách theo dõi ràng buộc phán đoán chưa đổi + phán đoán chưa hết hạn (max(nhịp tim×2, 1800) giây)
7. Xác thực kép: lớp máy chủ `X-API-KEY` + lớp plugin `X-Tunnel-Secret` (so sánh thời gian hằng, trống đối trống không cho qua)
8. Kết quả yêu cầu tạm dừng không xác nhận được (bất thường) → giữ "chờ xác nhận", **cố ý không tự khôi phục**, chỉ nhắc một lần
9. Ghi đĩa trạng thái tiết lưu: nội dung không đổi không ghi; chỉ trường loại dấu thời gian thay đổi tối đa mỗi 600 giây ghi một lần
10. Nhiều trình tải xuống ghi độc lập (`downloaders[name]`), cách ly bất thường đơn đài; hồ sơ ràng buộc định danh trình tải xuống, đổi ràng buộc xong trực tuyến tiếp tục nhường, ngoại tuyến khôi phục trình tải xuống gốc

### Máy trạng thái và quy tắc phán đoán

Phán đoán đường hầm `decision`: `online` / `offline` / `unknown` (tồn tại máy trạng thái chưa biết) / `lost` (giải phóng mất liên lạc) / `None` (chưa đồng bộ).
Khớp theo dõi: mục cấu hình và IP mục ảnh chụp (bỏ độ dài tiền tố) hoặc hostname **hoàn toàn bằng, phân biệt hoa thường**; mục cấu hình khớp đầu tiên thành danh tính ổn định máy đó (đổi IP không đặt lại làm mát thông báo).
Thông báo: kiểm tra cạnh trực tuyến + mỗi máy làm mát độc lập 3600 giây; ngoại tuyến không thông báo; chỉ gửi thành công mới tiêu hao làm mát.

### Giao thức đẩy (đầu thu thập bên thứ ba)

- `POST /api/v1/plugin/TunnelYield/webhook`, tiêu đề yêu cầu `X-API-KEY` (MP API_TOKEN) + `X-Tunnel-Secret` (khóa truyền thông)
- Điện văn: `{"schema":1, "source":"easytier", "seq":<số nguyên dương>, "timestamp":<giây>, "peer_list":[{"ipv4":"10.100.0.2/24","hostname":"x","is_online":true}, ...]}`
- `seq` bắt buộc, khởi động lại không quay lui (đoạn số lưu bền dự trữ); `is_online` phải boolean JSON; `peer_list` không trống và chứa toàn bộ nút đã biết (ngoại tuyến `false`; danh sách trống theo thất bại xử lý)
- Phản hồi `{"success":true/false,"message":...}`; đưa tới = HTTP 200 và `success` nghiêm ngặt true; `success:true` chỉ biểu thị đã nhận không nhất định đã áp dụng (seq quay lui v.v. tình huống message khác)

### Mở rộng thích ứng

- **Loại đường hầm mới**: đầu thu thập kế thừa `TunnelProvider` thực hiện `collect()` (thất bại trả `None`, tuyệt không dùng "toàn ngoại tuyến" mạo danh), đăng ký tới `PROVIDERS`, dùng lại quy trình chung seq/giữ sống/đẩy/truy vấn
- **Trình tải xuống mới**: phía plugin kế thừa `DownloaderAdapter` thực hiện 5 phương thức (`list_torrents/pause/resume/read_limits/write_limits`, thất bại trả `None`/ném bất thường), đăng ký tới `DOWNLOADER_ADAPTERS`

### Giới hạn đã biết

- Bộ thích ứng trình tải xuống chỉ tích hợp qBittorrent; theo dõi media chỉ Jellyfin/Emby
- Theo dõi phát không phán đoán độ tươi phiên (`LastPlaybackCheckIn`), phiên zombie máy khách sập sót có thể ngắn báo nhầm
- Loại media không nhận diện theo "không phát" bỏ qua (không nâng thành truy vấn chưa biết)
- Đẩy Webhook phụ thuộc API động plugin MoviePilot V3; chương trình chính bản cũ dùng chế độ thăm dò
- Cách làm việc poll và một phần chiến lược bảo vệ qua kiểm thử mô phỏng kiểm chứng, chưa hồi quy toàn lượng môi trường thật
