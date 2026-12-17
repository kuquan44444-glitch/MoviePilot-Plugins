# Thông báo thư viện media

Plugin thông báo máy chủ media Emby, Jellyfin, Plex hướng tới MoviePilot V2/V3.

## Phiên bản

- MoviePilot V2: `2.0.11`
- MoviePilot V3: `3.0.11`
- ID plugin: `MediaServerNotifyPlus`
- Loại thông báo MoviePilot cố định là "Máy chủ media", kênh tin nhắn theo cài đặt toàn cục MoviePilot.

## Giao diện cấu hình

Trang cấu hình dùng bàn làm việc trái-phải: bên trái theo thư viện media, liên quan phát, tài khoản và gỡ lỗi nhóm hiển thị loại thông báo, bên phải trực tiếp cấu hình nội dung thông báo hiện tại. "Đã đánh dấu" thuộc liên quan phát. Mỗi loại thông báo có thể bật hoặc tắt độc lập:

- Bên phải theo bố cục thẻ thông báo thật hiển thị bìa ví dụ cố định, tiêu đề, tên media và giá trị trường; chọn, đổi tên, sắp xếp sẽ cập nhật xem trước thời gian thực, dữ liệu ví dụ không gửi;
- Chọn trường cần hiển thị;
- Kéo điều chỉnh thứ tự trường, thiết bị cảm ứng cũng dùng được nút di chuyển lên xuống;
- Chỉ cho phép sửa tên hiển thị trường, ví dụ `IP` đổi thành `Địa chỉ IP`;
- Trường không có giá trị thật tự động ẩn cả dòng.

"Cài đặt" góc trên phải chứa công tắc plugin, chọn máy chủ media, tổng hợp tập vào thư viện, khử trùng và thông báo kiểm tra v.v. tùy chọn toàn cục. Siêu dữ liệu theo trường đã chọn tự động tra bổ sung, IP và nơi thuộc gộp thành một trường tùy chọn.

## Cấu trúc thông báo

Tiêu đề sự kiện và tên media là đầu cố định, không tham gia sắp xếp trường. Ví dụ:

```text
📂 Đã vào thư viện 1 file
兰香如故 (2026)

📺 Mùa tập: S01E21
🗂️ Phân loại thư viện media: Thư viện phim bộ
⭐ Điểm: 6.8/10
```

Phân tích thành công ID TMDB, toàn bộ thẻ thông báo nhảy tới trang phim điện ảnh hoặc phim bộ TMDB tương ứng, không hiển thị riêng ID TMDB và liên kết TMDB nữa.

## Lọc máy chủ media

Trang cấu hình đọc máy chủ media đã bật trong MoviePilot, có thể chọn phiên bản Emby, Jellyfin hoặc Plex cần nhận thông báo.

## Thích ứng V2/V3

- V2 dùng `NotificationType.MediaServer`, tương thích `tmdb_id` và lớp trợ giúp máy chủ media V2.
- V3 dùng SDK công khai, `MessageType.MediaServer` và danh tính media thống nhất `media_source + media_id`.
- Hai bản dùng chung logic trường thông báo, khử trùng, tổng hợp và lọc thư viện media, và lần lượt phát hành giao diện cấu hình liên kết Vue của riêng mình.
