# Đăng ký theo dõi bảng xếp hạng Maoyan

Theo loại bảng xếp hạng, nền tảng và số lượng xếp hạng đã cấu hình lấy dữ liệu Maoyan, nhận diện media rồi thêm đăng ký theo dõi.

## Xử lý bất thường

- Thông tin phát hành trống hoặc văn bản chưa biết, dùng năm chưa biết tiếp tục nhận diện; ngày phát hành rõ ràng, số ngày đã phát hành và văn bản ngày đầu phân tích theo quy tắc tương ứng.
- Phim bộ, phim mạng và chương trình tạp kỹ dùng giao diện độ nóng hiện tại của trang chính thức, theo giờ Bắc Kinh truy vấn bảng xếp hạng hôm nay, giữ lọc từng nền tảng. Mỗi vòng làm mới dùng lại một phiên trình duyệt trang chính thức, script trang xử lý kiểm tra yêu cầu.
- Khởi động trình duyệt hoặc nạp trang thất bại, tiếp tục thử yêu cầu không Cookie cho bảng xếp hạng chưa xử lý; giao diện độ nóng cần kiểm tra trang, lúc đó có thể vẫn trả 403. Nguồn thất bại ghi rõ, không ảnh hưởng nguồn khác tiếp tục xử lý.
- Một nguồn yêu cầu thất bại, trả về không phải JSON hoặc cấu trúc phản hồi bất thường, ghi địa chỉ nguồn và tiếp tục bảng xếp hạng khác.
- Mục không hợp lệ trong bảng xếp hạng, nhận diện hoặc đăng ký theo dõi một media bất thường chỉ ảnh hưởng mục đó, nhật ký ghi rõ xếp hạng nguồn hoặc tiêu đề media.
- Bỏ qua mục xấu xong không lấy bổ sung nội dung ngoài phạm vi xếp hạng cấu hình; giữ khử trùng phim bộ xuyên nền tảng, mục đăng ký theo dõi thành công vẫn lưu lịch sử.

Xuất hiện thất bại một phần xong, có thể từ địa chỉ nguồn, xếp hạng và tiêu đề media trong nhật ký định vị vấn đề; "Làm mới hoàn thành" nghĩa là vòng duyệt này kết thúc, không đại diện mọi nguồn đều thành công.
