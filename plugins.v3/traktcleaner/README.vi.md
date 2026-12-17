# Dọn dẹp đã xem Trakt

Cần MoviePilot 3.0.10 hoặc phiên bản mới hơn. Điền Trakt Client ID và Client Secret trong cấu hình, mở liên kết ủy quyền lấy PIN, lưu xong plugin đổi và làm mới token.

Bật "Chế độ chạy thử" có thể xem kết quả khớp trước. Plugin chỉ chấp nhận hồ sơ đã xem trùng tên chính xác duy nhất và năm, loại media phù hợp; phim bộ còn cần đối chiếu số mùa/tập của mọi video trong tác vụ đó, không xác nhận được hoặc tồn tại tập chưa xem thì bỏ qua.

"Số ngày trì hoãn dọn dẹp" bằng 0 thì xử lý lập tức, số dương tính giờ từ lần đầu xác nhận thỏa điều kiện. Hàng đợi lưu riêng theo trình tải xuống và mã băm torrent; hàng đợi cũ xác nhận được trình tải xuống duy nhất thì giữ tính giờ, nguồn mơ hồ thì quét lại tính giờ. Xóa trình tải xuống thất bại sẽ giữ mục chờ dọn dẹp cho lần thử lại sau.

"Dọn dẹp ngay" tại trang chi tiết sẽ thực tế xóa tác vụ của mục hàng đợi đó, và theo "Đồng thời xóa file" quyết định có xóa file hay không, dù đang ở chế độ chạy thử cũng thực hiện. Thao tác thủ công cần đăng nhập bằng quản trị viên cấp cao MoviePilot, dùng POST JSON; người dùng thường không có quyền gọi giao diện dọn dẹp hoặc quản lý hàng đợi, trang không chứa khóa API máy chủ. "Xóa phát hiện" chỉ gỡ hồ sơ hàng đợi, lần quét sau thỏa điều kiện sẽ tính giờ lại.
