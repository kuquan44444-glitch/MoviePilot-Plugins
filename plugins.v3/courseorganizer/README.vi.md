# Sắp xếp phân loại theo thư mục (MoviePilot V3)

Plugin duy trì độc lập thư mục tải xuống và thư mục lưu trữ, quét các thư mục hoàn chỉnh trong nhiều thư mục tải xuống, và sắp xếp vào thư mục lưu trữ theo xác nhận thủ công hoặc kết quả nhận diện.
Mặc định chỉ tạo bản xem trước an toàn; bật "Tự động sắp xếp mục đủ điều kiện" xong chỉ tự động xử lý mục nhận diện đáng tin cậy và thư mục lưu trữ đích rõ ràng.
Thư mục không đọc từ cài đặt hệ thống MoviePilot, cũng không mang đường dẫn tuyệt đối của máy này cho người dùng khác.

## Cấu hình thư mục

- **Thư mục tải xuống**: có thể thêm nhiều thư mục, plugin quét lần lượt các thư mục đã hoàn thành ổn định trong đó.
- **Thư mục lưu trữ**: có thể thêm nhiều thư mục, mỗi mục điền tên, định danh duy nhất và đường dẫn máy này; phim bộ, phim điện ảnh, khóa học trẻ em mặc định chỉ là ví dụ, không giới hạn số lượng hay tên thư mục.
- Cả hai loại thư mục đều hỗ trợ thêm, sửa và xóa trực tiếp tại trang cấu hình plugin. Trước khi lưu hãy bảo đảm đường dẫn thuộc container hoặc máy chủ MoviePilot hiện tại, và thư mục tải xuống với thư mục lưu trữ không lồng nhau.
- Khi chia sẻ cấu hình plugin, người nhận nên xóa hoặc sửa đường dẫn tuyệt đối ban đầu, điền thư mục tải xuống và thư mục lưu trữ của mình.

## Điều kiện sử dụng

- Giữ cho phim bộ, phim điện ảnh, khóa học trẻ em mỗi loại một quy tắc thư mục cục bộ rõ ràng.
- Ba quy tắc dùng cùng một thư mục nguồn và bật đổi tên thông minh.
- Khi bật plugin tự động sắp xếp, tắt theo dõi tự động của MoviePilot cho cùng thư mục nguồn, tránh hai tác vụ tranh file.
- Trong thư mục không có file tạm hoặc file đệm đang tải, và nội dung ổn định rồi toàn bộ thư mục mới hiển thị.

## Quy trình thao tác

1. Tại trang cấu hình plugin thêm một hoặc nhiều thư mục tải xuống, và thêm thư mục lưu trữ dùng được.
2. Mở trang chi tiết plugin quét lại, kiểm tra tên gợi ý, liên kết TMDB và thư mục lưu trữ đích.
3. Khi cần bật tự động sắp xếp; mục chưa chắc chắn vẫn ở danh sách chờ xác nhận, cũng có thể xác nhận từng mục hoặc sắp xếp hàng loạt.

Tác vụ hàng loạt chỉ xếp hàng, không chạy song song; mỗi mục xử lý theo thứ tự, mục thất bại được giữ lại và tiếp tục mục tiếp theo.
Mục đã liên kết thông tin media dùng sắp xếp media gốc của MoviePilot; khóa học không có ID media hợp lệ sắp xếp theo tiêu đề đã xác nhận và quy tắc thư viện media đích.

## Trợ lý AI

Trước tiên cấu hình và bật mô hình (ví dụ DeepSeek) trong MoviePilot "Cài đặt → Trợ lý AI". Plugin dùng trực tiếp mô hình hệ thống, không cung cấp công tắc trùng lặp nữa. Tên thư mục phức tạp trước tiên do trợ lý AI trích xuất từ khóa tìm kiếm TMDB, kết quả tìm kiếm lại giao quy tắc và trợ lý AI kiểm tra. Khi trợ lý AI không dùng được hoặc kết quả không đạt, sẽ tự động quay về quy tắc cục bộ và xác nhận thủ công, không vì AI thất bại mà tự động di chuyển file.
