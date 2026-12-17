# Tăng lưu lượng trang nguồn (BrushFlow)

Phiên bản hiện tại là V6.1.6. Xóa torrent theo tỷ lệ chia sẻ chỉ áp dụng với torrent đã tải xong, tránh vừa bắt đầu tải tỷ lệ tải lên/tải xuống tức thời đạt chuẩn đã xóa torrent; khi trang nguồn trả về trang đăng nhập hoặc trang xác nhận tải lần đầu, plugin dùng lại chuỗi tải của chương trình chính hoàn thành xác thực và kiểm tra nội dung torrent, tránh gửi nhầm nội dung trang cho trình tải xuống. Khi giao diện tải gián tiếp trả về JSON lỗi hoặc nội dung không hợp lệ khác sẽ ghi lại thông báo của trang nguồn, và ứng viên đó lùi tới ngày hôm sau, tránh tiêu hao lặp lại hạn mức tải của trang nguồn.

BrushFlow V5 dùng liên kết mô-đun Vue cung cấp bàn làm việc tác vụ. Mỗi tác vụ gắn riêng một trang nguồn và một trình tải xuống, có chu kỳ điều phối, quy tắc chọn torrent và xóa torrent, hồ sơ quản lý, thống kê và chẩn đoán chạy của riêng mình.

Cài đặt toàn cục hỗ trợ giới hạn tổng dung lượng dữ liệu đang seed của mọi tác vụ, số tác vụ tải đồng thời và tổng băng thông tải lên/tải xuống; giới hạn chạy trong trình sửa tác vụ vẫn chỉ ràng buộc tác vụ hiện tại. Giới hạn để trống hoặc đặt `0` nghĩa là không giới hạn.

Xóa động toàn cục sẽ tổng hợp dung lượng đang seed của mọi tác vụ đang bật. Ngưỡng một giá trị (ví dụ `100`) khi đạt 100 GB sẽ xóa xuống 100 GB; ngưỡng khoảng (ví dụ `50-100`) khi đạt 100 GB sẽ xóa xuống 50 GB. Khi tác vụ bật xóa động, torrent đã hoàn thành không phải H&R của nó sẽ tham gia loại bỏ dự phòng toàn cục; tác vụ chưa bật chỉ khi ngưỡng toàn cục kích hoạt mới xử lý theo điều kiện xóa của chính nó. Tắt chế độ toàn cục, tác vụ tham gia không có ngưỡng xóa động riêng sẽ khôi phục xóa theo điều kiện.

Tác vụ có thể bật kiểm soát tỷ lệ chia sẻ tài khoản trang nguồn: plugin đọc thống kê trang nguồn mới nhất của MoviePilot, tỷ lệ hiện tại đạt mục tiêu thì chờ, thấp hơn mục tiêu thì tự động khôi phục thêm torrent mới. Bật kiểm soát nhưng chưa có dữ liệu thống kê dùng được, tác vụ sẽ chờ dữ liệu cập nhật.

Tiến độ torrent và phán đoán tải hoàn thành dùng mức hoàn thành file thực tế của trình tải xuống, lưu lượng tải tích lũy thống kê độc lập; dùng lại file đã có hoặc seed chéo mà lượng tải bằng 0 vẫn hiển thị đang seed bình thường. Nâng cấp lên V6.1.3 xong thực hiện một lần "Làm mới torrent" là cập nhật được hồ sơ đã có.

## Tương thích nâng cấp

- Phiên bản chuyên V3 phụ thuộc MoviePilot `v3.0.0+`, máy chủ phiên bản cũ sẽ từ chối phiên bản này trước khi cài và cập nhật.
- Lần đầu nạp V5, `brushsites` phiên bản cũ sẽ tách theo trang nguồn thành tác vụ độc lập.
- Nâng cấp trực tiếp từ V4, giới hạn chạy và xóa động toàn cục ban đầu sẽ chuyển sang cài đặt toàn cục mới; người dùng đã nâng cấp V5 có thể đặt lại giới hạn tổng trong cài đặt toàn cục.
- JSON ghi đè trang nguồn phiên bản cũ sẽ gộp vào tác vụ tương ứng.
- Torrent, lưu trữ và dữ liệu chưa quản lý ban đầu sẽ chuyển theo trang nguồn vào không gian tên tác vụ.
- Nhãn toàn cục `刷流` đã có tiếp tục được nhận diện; V5 thêm nhãn duy nhất cho tác vụ, tránh nhiều tác vụ tiếp quản lẫn nhau. Từ V6.0.1 mặc định dùng nhãn dễ đọc tạo theo tên trang nguồn (ví dụ `刷流-聆音`), cùng một trang nguồn có nhiều tác vụ hãy đặt nhãn trình tải xuống khác nhau trong trình sửa tác vụ.
- V5.0.2 khi plugin khởi động, kiểm tra tác vụ và sau khi xóa tác vụ sẽ dọn nhãn `刷流-*` trong qBittorrent không còn torrent nào dùng; nhãn vẫn gắn torrent sẽ không bị gỡ ép buộc.
- V5.1.0 thêm kiểm soát mục tiêu tỷ lệ chia sẻ tài khoản trang nguồn, và giới hạn danh sách chẩn đoán chạy dài cuộn trong mô-đun.
- V5.1.1 sửa liên kết tải gián tiếp YemaPT chỉ trả về token, khiến tác vụ tăng lưu lượng không lấy được mã băm torrent.
- V5.1.2 tại thời hạn khuyến mãi miễn phí gần nhất sẽ kiểm tra ngay lượt tải chưa hoàn thành, đồng thời giữ kiểm tra định kỳ dự phòng, và sửa phán đoán hết hạn xuyên múi giờ.
- V5.2.0 khôi phục xóa động toàn cục của V4, và thích ứng đa tác vụ, đa trình tải xuống cùng công tắc quản lý theo tác vụ của V5.
- V5.2.1 sửa bảo vệ xuyên tác vụ cho torrent dùng chung trong cùng trình tải xuống, và ghi nguyên nhân xóa thực tế theo tác vụ.
- V5.2.2 giới hạn cuộn hộp thoại chi tiết trong vùng làm việc bên phải, cố định thanh tiêu đề trên cùng và thanh tác vụ bên trái, gỡ nút chuyển cấu hình trùng lặp đã mất hiệu lực.
- V5.2.3 tương thích qBittorrent 5.2.3, sửa dọn nhãn không dùng sau xóa động báo thiếu tham số `hashes`.
- V6.0.1 thêm cấu hình nhãn tải torrent: mặc định tạo nhãn dễ đọc theo tên trang nguồn (ví dụ `刷流-聆音`), torrent mới chỉ gắn nhãn duy nhất đó, không chồng thêm nhãn toàn cục `刷流` và nhãn mã ngẫu nhiên; cùng một trang nguồn có nhiều tác vụ nên đặt nhãn trình tải xuống khác nhau cho tác vụ. Nhãn toàn cục `刷流` phiên bản cũ vẫn tiếp tục được nhận diện.
- Từ V6.1.2, tỷ lệ chia sẻ trang nguồn bằng không và dữ liệu tải lên, tải xuống đều trống được coi là thống kê không dùng được, chờ dữ liệu trang nguồn cập nhật rồi mới phán đoán, tránh bất thường kết nối kích hoạt nhầm tăng lưu lượng.
- V6.1.6 sửa giao diện tải gián tiếp trả JSON lỗi bằng HTTP 200 bị gửi nhầm cho trình tải xuống, và lùi ứng viên thất bại tới ngày hôm sau.

## Lối vào giao diện

Sản phẩm dựng xuất các thành phần liên kết sau:

| Thành phần | Công dụng |
| --- | --- |
| `AppPage` | Bàn làm việc tăng lưu lượng đầy đủ trong thanh bên giao diện chính |
| `Page` | Hộp thoại chi tiết plugin |
| `Config` | Hộp thoại cấu hình plugin |
| `Dashboard` | Tổng quan tác vụ trên bảng điều khiển |

Lối vào thanh bên do `get_sidebar_nav()` của plugin đăng ký, có thể tắt trong cài đặt toàn cục của bàn làm việc.

## API plugin

Mọi giao diện đều dùng xác thực Bearer của máy chủ, đường dẫn cơ sở là `/api/v1/plugin/BrushFlow`.

| Phương thức | Đường dẫn | Công dụng |
| --- | --- | --- |
| `GET` | `/status` | Lấy trạng thái toàn cục, tóm tắt tác vụ cùng trang nguồn và trình tải xuống có thể chọn |
| `POST` | `/settings` | Cập nhật công tắc plugin và lối vào thanh bên |
| `POST` | `/tasks` | Tạo tác vụ |
| `GET` / `PUT` / `DELETE` | `/tasks/{task_id}` | Truy vấn, cập nhật hoặc xóa tác vụ |
| `POST` | `/tasks/{task_id}/state` | Bật hoặc tạm dừng tác vụ |
| `POST` | `/tasks/{task_id}/run` | Thực hiện ngay làm mới tăng lưu lượng |
| `POST` | `/tasks/{task_id}/check` | Thực hiện ngay kiểm tra torrent |
| `POST` | `/tasks/{task_id}/clear` | Xóa dữ liệu độc lập của tác vụ hiện tại |

## Dựng

Trong thư mục này cài phụ thuộc xong thực hiện `yarn build`, sản phẩm tạo vào `dist/assets`, do chế độ kết xuất Vue của backend plugin nạp.
