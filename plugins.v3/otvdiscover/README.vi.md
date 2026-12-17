# Khám phá iQIYI/Tencent/Youku (OTVDiscover)

Gộp nguồn dữ liệu khám phá của ba trang **iQIYI, Tencent Video, Youku** thành một plugin, đồng thời có thể đưa bảng xếp hạng đang hot của bốn trang (gồm Mango TV) vào **trang đề xuất**.

Plugin này gộp chức năng của bốn plugin trước đây `IqiyiDiscover`, `TencentVideoDiscover`, `YoukuDiscover` và `MediaRecommendBridge`, cài một plugin bao phủ đồng thời trang khám phá và trang đề xuất.

## Chức năng

### Trang khám phá

- Ba nguồn khám phá độc lập iQIYI, Tencent Video, Youku, có thể bật tắt riêng trong cấu hình
- Hỗ trợ lọc theo loại, khu vực, năm, sắp xếp
- Cookie iQIYI hỗ trợ tự động lấy (tích hợp CloakBrowser) và điền thủ công, cấu hình được cron làm mới định kỳ
- Nhấn mục có thể trả thông tin nhận diện media, phối hợp đăng ký theo dõi sử dụng

### Trang đề xuất

Theo nền tảng nhóm đưa bảng xếp hạng đang hot, cùng nền tảng phim điện ảnh trước, phim bộ sau:

| Thứ tự | Nguồn đề xuất | Phân loại |
| --- | --- | --- |
| 1 | Phim điện ảnh hot iQIYI | Phim điện ảnh |
| 2 | Phim bộ hot iQIYI | Phim bộ |
| 3 | Phim điện ảnh hot Tencent Video | Phim điện ảnh |
| 4 | Phim bộ hot Tencent Video | Phim bộ |
| 5 | Phim điện ảnh hot Youku | Phim điện ảnh |
| 6 | Hot Youku | Phim bộ |
| 7 | Phim điện ảnh hot Mango TV | Phim điện ảnh |
| 8 | Hot Mango TV | Phim bộ |

Mỗi nguồn đề xuất có công tắc độc lập; công tắc tổng trang đề xuất tắt xong không đưa bất kỳ nguồn nào.

## Cấu hình

| Mục cấu hình | Mô tả |
| --- | --- |
| Bật plugin | Công tắc tổng plugin |
| Bật iQIYI / Tencent Video / Youku | Công tắc ba nguồn dữ liệu trang khám phá |
| Cookie iQIYI | Để trống tự động lấy; điền rồi ưu tiên dùng giá trị thủ công |
| Chu kỳ làm mới định kỳ Cookie iQIYI | Biểu thức cron, ví dụ `0 */2 * * *` |
| Bật trang đề xuất | Công tắc tổng chức năng đưa vào trang đề xuất |
| Đề xuất iQIYI / Tencent Video / Youku / Mango TV | Công tắc nguồn đề xuất phim bộ từng nền tảng |
| Đề xuất phim điện ảnh iQIYI / Tencent Video / Youku / Mango TV | Công tắc nguồn đề xuất phim điện ảnh từng nền tảng |

## Giới hạn đã biết

- **Youku**: hiện chỉ lấy ổn định dữ liệu trang chủ (khoảng 23 mục), lật trang chịu giới hạn kiểm soát rủi ro sẽ chặn, thuộc giới hạn phía nền tảng.
- **Đề xuất phim bộ Mango TV**: giao diện đến từ plugin [ExploreServices](https://github.com/DDSRem-Dev/MoviePilot-Plugins), cần giữ plugin đó bật; bảng xếp hạng phim Mango do plugin này tự thực hiện, không phụ thuộc nó.
- Giao diện iQIYI có kiểm soát rủi ro, Cookie hết hạn yêu cầu đầu tiên có thể trả trống, plugin tự động gia hạn, lát sau làm mới là khôi phục.

## Tuyên bố miễn trừ

Dự án này chỉ dùng học tập cá nhân và quản lý thư viện media tự dùng, mọi dữ liệu đến từ giao diện trang công khai của các nền tảng video, đừng dùng cho mục đích thương mại. Mọi hậu quả phát sinh do sử dụng người dùng tự chịu.
