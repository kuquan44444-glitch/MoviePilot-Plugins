# Tăng cường nhận diện bằng ChatGPT

Dùng cấu hình mô hình do trợ lý AI của hệ thống hoặc plugin quản lý Agent Tokens cung cấp để hỗ trợ nhận diện tên phim và nhạc.

Mỗi lần nhận diện hỗ trợ có tổng ngân sách 180 giây, gồm khởi tạo mô hình, chờ phản hồi và nhà cung cấp thử lại. Quá thời gian sẽ hủy yêu cầu tới mô hình, chờ thu hồi kết nối rồi trả về nhận diện thất bại, không lưu đệm kết quả thất bại, máy chủ có thể tiếp tục xử lý tài nguyên tiếp theo. Ngân sách này cũng áp dụng cho giao diện liên tục phản hồi chậm; lời gọi đồng bộ phiên bản cũ đã bị kẹt cần nâng cấp plugin và khởi động lại MoviePilot mới khôi phục.

Trước khi gửi sẽ loại bỏ nhãn nhóm phát hành `[LoliHouse]` đã biết và hậu tố diễn viên/đoàn phim của trang nguồn trong dấu ngoặc vuông; tên phim, tên khác, năm, số mùa/tập, thông tin âm thanh/hình ảnh và phụ đề được giữ lại, không sửa tên file gốc và khóa bộ nhớ đệm.

Khi mô hình trả về ứng viên rỗng hoặc văn bản rỗng, thông báo sẽ nêu có thể là từ chối do kiểm duyệt an toàn hoặc phản hồi thượng nguồn bất thường; chỉ khi phản hồi chứa rõ dấu hiệu từ chối hoặc chặn an toàn mới thông báo mô hình từ chối. Các thất bại này vẫn giữ nhật ký và lượng dùng của lời gọi, không ghi vào bộ nhớ đệm kết quả nhận diện, sau này vẫn thử lại được.

Khi bật thông báo lỗi, phản hồi rỗng hoặc từ chối cùng loại trong năm phút chỉ gửi một thông báo, nhận diện phim và nhạc dùng chung giới hạn này. Lỗi khác gửi thông báo theo cấu hình gốc. Lưu cấu hình plugin sẽ đặt lại bộ đếm thông báo.
