# Đăng ký theo dõi tùy chỉnh

Định kỳ đọc RSS tùy chỉnh, nhận diện media rồi thêm đăng ký theo dõi, hoặc theo mục trực tiếp tải xuống.

## Khử trùng tải xuống

Từ v3.1.1, tài nguyên một mùa có số tập rõ ràng trước khi tải xuống sẽ gộp các phạm vi sau:

- Tập phim đã tồn tại trong thư viện media.
- Tập phim đã gửi tương ứng tác vụ chưa sắp xếp trong trình tải xuống hiện tại, gồm tác vụ đang tải, tạm dừng và hoàn thành chờ sắp xếp.
- Tập phim đã gửi thành công trong vòng làm mới RSS này, nhiều địa chỉ RSS dùng chung phạm vi này.

Phiên bản phụ đề hoặc định dạng file khác nhau của cùng tập, cùng mùa, cùng media chỉ gửi một lần. Vẫn xử lý theo thứ tự mục RSS, bật "Dùng quy tắc ưu tiên đăng ký theo dõi" thì thực hiện lọc quy tắc gốc trước; khử trùng không sắp xếp lại ứng viên.
Gửi tải xuống thất bại không chiếm số tập, phiên bản sau vẫn tiếp tục thử được.

Bộ sưu tập chỉ thiếu một phần tập phim, chỉ giao tập thiếu cho chuỗi tải của máy chủ chọn file tương ứng; liên kết magnet v.v. tài nguyên không chọn tập được theo kết quả xử lý của chuỗi tải máy chủ, không quay về tải trùng cả gói.

Lịch sử tải phải đồng thời khớp nguồn media, ID media, số mùa, nhóm tập và tác vụ trình tải xuống hiện tại.
Tác vụ đã xóa khỏi trình tải xuống hoặc đã đánh dấu "đã sắp xếp" không vì lịch sử tải cũ mà ngăn bổ sung tập.
Tài nguyên không có số tập rõ ràng hoặc xuyên nhiều mùa theo hành vi tải trực tiếp gốc, hành động đăng ký theo dõi theo chuỗi đăng ký theo dõi gốc.
