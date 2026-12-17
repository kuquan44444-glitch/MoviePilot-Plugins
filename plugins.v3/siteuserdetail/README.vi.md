# Thu thập chi tiết người dùng trang nguồn

Định kỳ thu thập hai loại dữ liệu của **trang chi tiết người dùng** mỗi trang PT, cung cấp hiển thị trang chi tiết plugin, và xuất API plugin cho hệ thống bên thứ ba gọi thời gian thực:

1. **Danh sách máy khách BT**: `site / domain / agent / ipv4 / ipv6 / port`.
   Mỗi trang nguồn ít nhất trả một hồ sơ, trang nguồn không phân tích được thông tin máy khách trả một hồ sơ **toàn giá trị trống**.
2. **Danh sách torrent đang tải** (chỉ đang tải, không gồm đang seed): `site / domain / id / hash / name / tags (nhãn khuyến mãi) / size`.

Backend chỉ trả **hai danh sách phẳng**, API không tổng hợp; tổng hợp nhóm theo trang nguồn, IP, nhãn khuyến mãi v.v. chiều do giao diện phía gọi hoàn thành
(mỗi mục danh sách đều chứa trường `site`, `domain`, có thể theo đó liên kết và tổng hợp hai danh sách).
Plugin kèm **trang chi tiết**: thống kê tóm tắt, bảng chi tiết máy khách/torrent, tổng hợp xuyên trang IPv4/IPv6 (cùng IP xuất hiện tại những trang nào), phân bố khuyến mãi và danh sách trang thất bại.

Yêu cầu MoviePilot v3.0.0 trở lên.

## Điều kiện tiên quyết

- Trang nguồn cần cấu hình Cookie/UA hợp lệ trong "Quản lý trang nguồn" MoviePilot (trang bảo vệ Cloudflare cần bật mô phỏng trình duyệt);
- Trang loại API như M-Team cần điền APIKEY (x-api-key) trong cấu hình trang nguồn;
- Điền ngược `hash` torrent phụ thuộc trình tải xuống đã cấu hình (qBittorrent / Transmission).

## Cách hoạt động

- **Thu thập định kỳ**: mặc định mỗi 6 giờ (cấu hình được biểu thức cron 5 trường hoặc số khoảng giờ), cũng có thể "chạy ngay một lần";
- **Thu thập thời gian thực API**: gọi giao diện `collect` kích hoạt một lần thu thập, dùng chung logic thu thập với tác vụ định kỳ, kết quả cập nhật ảnh chụp lưu trữ;
- **Bộ nhớ đệm uid**: ID người dùng trang nguồn phân tích xong đệm (`uid_map`), thu thập sau ưu tiên dùng Cookie (`c_secure_uid`) hoặc đệm định vị, chỉ khi mất hiệu lực mới truy cập trang chủ trang nguồn phân tích lại;
- **Thứ tự điền ngược hash**: 1. danh sách torrent trình tải xuống theo tên torrent khớp chính xác → 2. trang chi tiết torrent phân tích infohash dự phòng
  (mỗi trang mỗi lần thu thập có giới hạn yêu cầu, mặc định 20, trang mô phỏng trình duyệt bỏ qua) → 3. để trống;
- **Lịch sự**: yêu cầu kề nhau cùng trang mặc định khoảng 3 giây (cấu hình được), đồng thời giữa trang mặc định 3 (cấu hình được).

## API plugin

Cách xác thực: tham số `apikey` (giá trị là `API_TOKEN` của MoviePilot), hỗ trợ tham số query hoặc tiêu đề yêu cầu truyền.

### 1. Thu thập thời gian thực: `GET /api/v1/plugin/SiteUserDetail/collect`

| Tham số | Mô tả |
| --- | --- |
| `apikey` | API_TOKEN MoviePilot |
| `sites` | Tùy chọn, danh sách tên miền trang nguồn (phân cách dấu phẩy, hỗ trợ địa chỉ đầy đủ mang giao thức); để trống thu thập mọi trang cấu hình |

```bash
curl "http://localhost:3000/api/v1/plugin/SiteUserDetail/collect?apikey=<API_TOKEN>&sites=kp.m-team.cc,hdsky.me"
```

### 2. Đọc ảnh chụp: `GET /api/v1/plugin/SiteUserDetail/snapshot`

Tham số như trên. Trả dữ liệu lưu của lần thu thập gần nhất (tác vụ định kỳ hoặc giao diện collect), không kích hoạt thu thập.

### Cấu trúc trả về

```json
{
  "success": true,
  "data": {
    "update_time": 1760000000,
    "clients": [
      {"site": "M-Team", "domain": "m-team.cc", "agent": "qBittorrent v5.0.1",
       "ipv4": "1.2.3.4", "ipv6": "2408:...::1", "port": 51413},
      {"site": "HDSky", "domain": "hdsky.me", "agent": "", "ipv4": "", "ipv6": "", "port": null}
    ],
    "torrents": [
      {"site": "M-Team", "domain": "m-team.cc", "id": "123456", "hash": "<infohash 40 ký tự>",
       "name": "Some.Torrent.2026.1080p.BluRay.x264-GRP", "tags": ["Free", "2x"], "size": 10737418240}
    ],
    "errors": [
      {"site": "xxx.org", "domain": "xxx.org", "error": "Cookie đã hết hạn hoặc chưa đăng nhập"}
    ]
  }
}
```

- `clients`: mỗi trang ít nhất một mục; `tags` là nhãn khuyến mãi (`Free` / `2x` / `50%` v.v., trang hỗ trợ mới trả);
- `hash` có thể trống (trình tải xuống chưa khớp và phân tích trang chi tiết thất bại lúc);
- `errors`: trang nguồn vòng thu thập này thất bại và nguyên nhân, không ảnh hưởng trang khác.

## Kiến trúc bộ thích ứng trang nguồn

Trang và trang kiến trúc khác nhau (NexusPHP / M-Team API / Unit3D...), trang chi tiết người dùng cùng kiến trúc cũng có thể chênh lệch tinh tế.
Plugin dùng "thu thập kiến trúc chung + bộ thích ứng trang nguồn":

```text
adapters/
├── __init__.py     # nhà máy: bộ thích ứng chuyên trang (tên miền chính xác) -> bộ thích ứng kiến trúc -> dự phòng giá trị trống
├── base.py         # lớp cơ sở: lấy/giới hạn tần suất/dự phòng Cloudflare/phân tích uid/hash trang chi tiết + móc ghi đè được
├── nexusphp.py     # bộ thích ứng chung NexusPHP (mặc định đa số trang)
├── mteam.py        # bộ thích ứng API M-Team (x-api-key)
└── sites/          # bộ thích ứng tinh chỉnh cấp trang: thêm thích ứng trang = thêm một file nhỏ + đăng ký một dòng
    └── xloli.py    # xloli: định danh người dùng UUID + tham số danh sách useruuid
```

**Thêm thích ứng nhỏ một trang**: dưới `adapters/sites/` tạo file mới, kế thừa bộ thích ứng kiến trúc và chỉ ghi đè móc chênh lệch
(`client_table_locator` / `client_table_parse` / `parse_torrent_rows` / `promotion_tags` /
`leeching_url` v.v.), rồi tại `SITE_ADAPTERS` của `adapters/sites/__init__.py` đăng ký tên miền là được:

```python
# adapters/sites/hdsky.py
from ..nexusphp import NexusPhpAdapter

class HdskyAdapter(NexusPhpAdapter):
    """Chênh lệch mẫu HDSky: bảng máy khách nằm div độc lập."""
    def client_table_locator(self, html):
        ...
```

```python
# adapters/sites/__init__.py
SITE_ADAPTERS["hdsky.me"] = HdskyAdapter
```

Trang không khớp bất kỳ bộ thích ứng nào đi phân tích chung NexusPHP, vẫn thất bại thì trả mục toàn giá trị trống và trong `errors` ghi nguyên nhân.

## Hướng dẫn và giới hạn

- M-Team: **dữ liệu máy khách cần điền Token trong cấu hình trang nguồn (trạng thái đăng nhập trình duyệt, localStorage.auth)** —
  qua `/api/torrent/peers` theo memberId nhận diện chính xác phiên bản thân lấy agent/IPv4/IPv6 (API không cung cấp cổng);
  Token hết hạn quay về mục giá trị trống và ghi nhắc. Danh sách đang tải đến từ `getUserTorrentList` (type=INCOMPLETE):
  danh sách đó là **chưa hoàn thành lịch sử** (gồm torrent máy khách đã xóa), lấy `myPeerStatus.leecher` và phiên hoạt động `peer` trong dòng
  phán đoán **hiện thật đang tải**; hash torrent chỉ qua khớp tên trình tải xuống điền ngược (API danh sách/chi tiết
  đều không trả infohash). Nếu trang điều chỉnh trường API, chỉ cần sửa hằng số ánh xạ của `adapters/mteam.py`;
- Phân tích bảng máy khách NexusPHP là heuristic chung (định vị tên cột đầu bảng + nhận diện đặc trưng IP/UA ô),
  trang chưa bao phủ hãy qua bộ thích ứng trang tinh chỉnh;
- xloli (mua.xloli.cc): định danh người dùng là UUID (liên kết trang chủ `userdetails.php?uuid=`,
  tham số ajax danh sách `useruuid=`), do `adapters/sites/xloli.py` thích ứng, bảng máy khách và danh sách torrent
  đi phân tích chung;
- Dự phòng trang chi tiết torrent sẽ truy cập `details.php`, chú ý cấu hình `detail_limit` và khoảng yêu cầu hợp lý, tránh yêu cầu quá nhiều.
