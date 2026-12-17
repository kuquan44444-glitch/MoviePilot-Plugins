# Nhãn tập phim (EpisodeTag)

Khi tải phim bộ, tự động gắn **nhãn tập** cho tác vụ tải của qBittorrent / Transmission, để một torrent bao phủ những tập nào nhìn là thấy, lọc được.

> Phiên bản V3 nâng cấp từ bản V2 (v1.3), chức năng như nhau; tên lớp/mục cấu hình không đổi, cấu hình plugin và dữ liệu định dạng nhãn của người dùng V2 tự động kế thừa.

## Định dạng nhãn

Định dạng: `{tiền tố}{tập bắt đầu:02d}[{dấu phân cách}{tập kết thúc:02d}]`, do ba mục cấu hình quyết định:

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Tiền tố nhãn | `E` | Bắt buộc, để trống tự động quay về `E` (tương thích liền mạch bản cũ) |
| Ngưỡng gộp | `2` | Số tập liên tục **vượt quá** giá trị này thì gộp thành một nhãn; `≤1` thì không bao giờ gộp |
| Dấu phân cách gộp | `-` | Phân cách đầu-cuối của nhãn gộp, có thể đổi thành trống hoặc ký tự khác |

| Tình huống (mặc định E / 2 / -) | Nhãn |
| --- | --- |
| Một tập | `E03` |
| 2 tập liên tục | `E03`, `E04` |
| Cả mùa 12 tập | `E01-12` |
| Bổ sung tập/seed phụ | Tập thực tế bao gồm, ví dụ `E03`, `E07-09` |

**Sửa tiền tố / ngưỡng gộp / dấu phân cách lưu xong, sẽ tự động làm mới toàn bộ nhãn của mọi torrent sang định dạng mới**; tiền tố từng dùng trong lịch sử ghi trong dữ liệu plugin, nhãn định dạng cũ (khoảng v1.0 `E01-E12`, tiền tố cũ) khi bổ sung/làm mới tự động chuyển đổi dọn dẹp.

> Nhãn qBittorrent không hỗ trợ dấu phẩy, nhiều tập tự nhiên là nhiều nhãn độc lập.

## Cách hoạt động

- **Gắn nhãn tức thì**: lắng nghe sự kiện `DownloadAdded`, lượt tải mới thêm vào lập tức gắn nhãn.
- **Nguồn số tập (dự phòng theo ưu tiên)**: `meta_info` của ngữ cảnh sự kiện (`episode_list`/`begin_episode`/`end_episode`) → trường `episodes` của lịch sử tải → phân tích tiêu đề torrent → **phân tích danh sách file torrent** (đọc tên file video trong torrent qB/Tr, bao phủ seed phụ/torrent thủ công không có lịch sử tải).
- **Phân tích danh sách file** khớp nghiêm ngặt `SxxExx`/`Exx` + lọc đuôi mở rộng video, tránh tiêu đề cả mùa `Complete` bị phán nhầm thành một tập.
- **Bổ sung lịch sử**: chọn "Bổ sung/làm mới ngay (một lần)", gắn nhãn một lần cho torrent phim bộ đã có và chuyển đổi định dạng cũ; torrent đã đúng định dạng hiện tại tự động bỏ qua, không ghi lặp.
- **Bổ sung định kỳ**: cấu hình "Chu kỳ bổ sung định kỳ" xong, quét định kỳ torrent tồn tại bổ sung nhãn, bao phủ torrent thêm thủ công, seed phụ chưa qua sự kiện kích hoạt.
- **Phim điện ảnh mặc định bỏ qua**: chỉ xử lý phim bộ / anime và series có số tập.

## Mục cấu hình

- **Bật plugin**: công tắc.
- **Bỏ qua phim điện ảnh**: loại phim điện ảnh không gắn nhãn tập (mặc định bật).
- **Bổ sung/làm mới ngay (một lần)**: kích hoạt một lần bổ sung toàn bộ/làm mới định dạng, thực hiện xong tự động tắt.
- **Chu kỳ bổ sung định kỳ**: định dạng crontab (ví dụ `0 3 * * *` mỗi ngày 3 giờ sáng), để trống thì không chạy định kỳ.
- **Nhãn bao gồm (tùy chọn)**: phân cách bằng dấu phẩy, chỉ xử lý torrent tồn tại khớp bất kỳ nhãn nào; **để trống xử lý tất cả**.
- **Nhãn loại trừ (tùy chọn)**: phân cách bằng dấu phẩy, torrent khớp bất kỳ nhãn nào trực tiếp bỏ qua.
- **Trình tải xuống**: chọn phiên bản qBittorrent / Transmission tác động (chọn nhiều được).
- **Tiền tố nhãn / ngưỡng gộp / dấu phân cách gộp**: xem định dạng nhãn ở trên.

> Nhãn bao gồm/loại trừ chỉ ảnh hưởng quét torrent tồn tại (bổ sung định kỳ, bổ sung ngay), không ảnh hưởng gắn nhãn tức thì cho tác vụ tải mới.

## Cùng tồn tại với plugin khác

Plugin này chỉ thêm/chuyển đổi nhãn tập của mình, không ảnh hưởng nhãn khác, có thể bật cùng plugin gắn nhãn như "Phân loại và nhãn tác vụ tải (DownloadSiteTag)".

- qBittorrent: `set_torrents_tag` thêm nhãn còn thiếu, `delete_torrents_tag` gỡ nhãn định dạng cũ.
- Transmission: gộp khử trùng rồi ghi toàn bộ, tránh ghi đè.
