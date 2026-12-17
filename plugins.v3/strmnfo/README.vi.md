# Bổ sung thông tin media STRM

Sau khi MoviePilot sắp xếp vào thư viện, tự động từ nhãn kỹ thuật trong tên file `.strm` tạo `.strm.nfo` cùng tên (định dạng Kodi streamdetails), cho plugin STRM Probe NFO của Emby đọc vào thư viện, để trình phát media hiển thị độ phân giải / mã hóa / HDR / âm thanh v.v. thông tin media.

**Toàn bộ chỉ đọc tên file, không truy cập ổ đĩa đám mây, không tải bất kỳ file nào.**

## Cách dùng

1. Trong cấu hình plugin bật **Bật plugin**, thư mục theo dõi điền thư mục `.strm` container MoviePilot thấy được (mặc định `/media/Link`), nhấn lưu;
2. Lần đầu sử dụng bật **Chạy ngay một lần**, lưu xong 3 giây bắt đầu quét toàn bộ, bổ sung một lần `.strm` đã có;
3. Sau này mỗi lần sắp xếp xong, plugin tự động tạo nfo cho `.strm` mới vào thư viện; mỗi 6 giờ còn quét toàn bộ một lần dự phòng. Cũng có thể gửi lệnh `/strmnfo_scan` kích hoạt thủ công một lần quét toàn bộ.

## Phía Emby (bắt buộc làm, nếu không nfo không hiệu lực)

1. Emby cài plugin STRM Probe NFO (4.10.1.0+), trong cài đặt của nó **chọn mọi thư viện media chứa `.strm`** và lưu;
2. Bảng điều khiển Emby → Tác vụ kế hoạch → chạy **Apply pending .strm.nfo sidecars**, đọc bổ sung mục đã vào thư viện trước cài đặt;
3. Nfo thêm mới sau đó do theo dõi thời gian thực thư viện media Emby hoặc tác vụ định kỳ hằng ngày của STRM Probe NFO tự động xử lý. Hoàn thành xong trong Emby mở một phim, xem thông tin media hiển thị bình thường không.

## Nhận diện được gì

Độ phân giải (2160p/1080p v.v., cũng nhận `3840x2160` rõ ràng trong tên file), mã hóa video (HEVC/H.264/AV1 v.v.), HDR (DV ưu tiên hơn HDR10/HLG/SDR), âm thanh nhiều rãnh (TrueHD/DTS-HD MA/DDP/EAC3/AC3 v.v., mỗi rãnh mang kênh riêng), kênh (5.1/7.1, chấp nhận cách viết không phân cách như `DDP5.1`), tốc độ khung hình, tốc độ bit, ngôn ngữ rãnh âm thanh, phụ đề.

## Lưu ý

- File tên file không có bất kỳ nhãn kỹ thuật nào tạo không được (ví dụ chỉ tên phim + số tập), chỉ để trống hoặc sau này dò lại.
- Độ phân giải là giá trị danh nghĩa (`2160p` → `3840x2160`), dò thật mới cho giá trị cắt chính xác.
- Mặc định không ghi đè `.strm.nfo` đã có, chạy lặp an toàn; muốn tạo lại bật "Ghi đè .strm.nfo đã có".
- Sự kiện sắp xếp và quét toàn bộ chỉ xử lý phạm vi "Thư mục theo dõi", và tuân thủ "Thư mục loại trừ". "Một lần sự kiện sắp xếp xử lý tối đa" giới hạn tổng file cả sự kiện; file còn lại do quét toàn bộ định kỳ bổ sung.
- Trang chi tiết plugin thấy thống kê tích lũy đã tạo / bỏ qua / không phân tích được / thất bại và danh sách file thất bại.
