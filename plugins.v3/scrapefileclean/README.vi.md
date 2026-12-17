# Plugin dọn dẹp liên động file nguồn MoviePilot

Plugin MoviePilot V3, chuyên thiết kế cho tình huống **thủ công dọn thư mục tải xuống**: thủ công xóa file nguồn (file media gốc trong thư mục tải xuống) xong, plugin tự động liên động dọn **file liên kết cứng**, **file lấy thông tin media** (siêu dữ liệu, hình ảnh, phụ đề) và **hồ sơ chuyển** tương ứng trong thư viện media, giữ trạng thái thư viện media và thư mục tải xuống nhất quán, tránh sót file mất hiệu lực.

Tình huống phù hợp:
- Thủ công xóa file nguồn trong thư mục tải xuống, file liên kết cứng trong thư viện media tự động bị dọn
- Liên động dọn file lấy thông tin media cùng tên của file đã xóa (.nfo, hình ảnh, phụ đề v.v. siêu dữ liệu)
- Liên động xóa hồ sơ chuyển tương ứng, tránh hồ sơ lịch sử sót
- Hỗ trợ dọn thư mục trống, trì hoãn xóa (phòng sắp xếp lại media dẫn tới xóa nhầm) và thông báo

Thiết kế tham khảo plugin dọn file media (removelink) của [DzAvril/MoviePilot-Plugins](https://github.com/DzAvril/MoviePilot-Plugins), plugin này là thực hiện độc lập, tập trung tình huống dọn liên động liên kết cứng.

## Chức năng

- Theo dõi thư mục nguồn và thư mục thư viện media, ghi `(dev, inode)` mỗi file để nhận diện quan hệ liên kết cứng
- File nguồn xóa xong, tự động xóa mọi file liên kết cứng trong thư viện media chỉ tới cùng thực thể file
- Liên động dọn file lấy thông tin media cùng tên của file đã xóa (.nfo/.jpg/.srt v.v., hậu tố tùy chỉnh được)
- Liên động xóa hồ sơ chuyển (khớp theo đường dẫn đích hoặc đường dẫn nguồn)
- Tự động dọn thư mục chỉ còn file lấy thông tin media hoặc hoàn toàn trống
- Tùy chọn liên động xóa torrent (cần cài plugin Trợ lý trình tải xuống và bật lắng nghe sự kiện file nguồn)
- Tùy chọn trì hoãn xóa (mặc định 30 giây), phòng sắp xếp lại/đổi tên media dẫn tới xóa nhầm
- Hỗ trợ thư mục loại trừ, từ khóa lọc, gửi thông báo

## Cài đặt

Cấu hình kho này thành chợ plugin MoviePilot V3 xong, trong chợ plugin cài "Dọn dẹp liên động file nguồn".

Cấu trúc thư mục kho:

    plugins.v3/scrapefileclean/__init__.py
    package.v3.json
    icons/clean.png

## Cấu hình

- **Bật plugin**: bật xong khởi động theo dõi thư mục và xây dựng toàn bộ trạng thái file.
- **Thư mục theo dõi**: mỗi dòng một thư mục. Thư mục nguồn (thư mục tải xuống) và thư mục thư viện media (thư mục liên kết cứng) đều cần thêm, plugin mới nhận diện được đối ứng file nguồn và liên kết cứng.
- **Thư mục không xóa**: file khớp trong đó sẽ không bị xóa. Nếu cần thực hiện "xóa liên kết cứng không xóa file nguồn", có thể cấu hình thư mục file nguồn tới đây.
- **Từ khóa lọc**: file đường dẫn chứa từ khóa không xử lý.
- **Dọn file lấy thông tin media**: xóa file media lúc liên động dọn file siêu dữ liệu .nfo, hình ảnh, phụ đề v.v. cùng tên.
- **Hậu tố file lấy thông tin media tùy chỉnh**: mỗi dòng hoặc phân cách dấu phẩy, cùng hậu tố tích hợp tham gia dọn dẹp.
- **Xóa hồ sơ chuyển**: xóa file lúc dọn hồ sơ chuyển tương ứng.
- **Liên động xóa torrent**: cần cài plugin Trợ lý trình tải xuống và bật lắng nghe sự kiện file nguồn.
- **Trì hoãn xóa**: sự kiện xóa vào hàng đợi, chờ thời gian chỉ định xong kiểm tra lại rồi thực hiện, phòng xóa nhầm; dừng hoặc tắt plugin lúc tác vụ trì hoãn chưa tới hạn sẽ bị bỏ, không thực hiện sớm.
- **Gửi thông báo**: dọn xong gửi thông báo tin nhắn trang nguồn.

## Lưu ý

- Dọn file lấy thông tin media sẽ xóa file siêu dữ liệu .nfo, .jpg v.v. liên quan, hãy thận trọng bật.
- Plugin không tự động xóa file không trong thư mục theo dõi; xóa liên kết cứng nếu cần giữ file nguồn, hãy thêm thư mục nguồn vào "Thư mục không xóa".
