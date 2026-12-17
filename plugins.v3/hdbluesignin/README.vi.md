# Điểm danh diễn đàn HDBlue

Dùng khóa điểm danh chuyên dụng của diễn đàn HDBlue, tự động điểm danh trong MoviePilot, xem phần thưởng thực tế, số dư và hồ sơ điểm danh liên tục.

## Cấu hình

1. Mở [diễn đàn HDBlue](https://hdblue.cc), trong cài đặt cá nhân tại "Điểm danh MoviePilot" tạo khóa chuyên dụng cho thiết bị. Khóa chỉ hiển thị một lần khi tạo, có thể thu hồi bất cứ lúc nào; đừng dùng mật khẩu diễn đàn hoặc khóa bí mật máy khách OAuth.
2. Trong chợ plugin MoviePilot tìm và cài "Điểm danh diễn đàn HDBlue". V2 chọn 1.x, V3 chọn 2.x, máy chủ tự động chọn thư mục tương ứng. Chưa được thu thập thì có thể giữ kho đã có và thêm `https://github.com/wzxcom/MoviePilot-Plugins` làm nguồn bên thứ ba.
3. Điền khóa điểm danh `hdbmp_…`, bật "Lưu xong kiểm tra kết nối" và lưu; trang chi tiết xuất hiện tài khoản đúng rồi bật điểm danh tự động.
4. Mặc định giờ Bắc Kinh mỗi ngày 08:30, thêm trì hoãn ngẫu nhiên 0-30 phút. Cron hỗ trợ định dạng năm đoạn, múi giờ cố định `Asia/Shanghai`, không chịu ảnh hưởng múi giờ máy chủ MoviePilot.

Mục tùy chọn: điểm danh lập tức, khởi động xong chạy bù tác vụ hôm nay đã lỡ, chỉ thất bại/mọi kết quả/tắt thông báo, chỉ định proxy HTTP/HTTPS. Proxy tắt thì không đọc proxy môi trường; tài khoản mật khẩu proxy và khóa điểm danh đều nhập bằng ô mật khẩu. Kiểm tra kết nối và điểm danh lập tức đồng thời chọn thì chỉ kiểm tra kết nối, hai công tắc lưu xong đều tự động đặt lại.

## Hướng dẫn hành vi

- Điểm danh web và điểm danh plugin dùng lại cùng một hồ sơ và quy tắc phần thưởng của diễn đàn. Gọi lặp lại không nhận thưởng lặp; số tiền thưởng và ngày điểm danh do máy chủ quyết định.
- Kiểm tra kết nối chỉ truy vấn tài khoản và trạng thái, mở chi tiết plugin chỉ đọc bộ nhớ đệm cục bộ. Bộ nhớ đệm cách ly theo khóa và phiên bản plugin, đổi khóa xong dọn hồ sơ tài khoản cũ.
- Kiểm tra kết nối kết thúc khôi phục tác vụ chờ thử lại hôm nay ban đầu, không tăng số lần thử điểm danh; đã điểm danh, khóa mất hiệu lực hoặc ngân sách thử lại cạn thì không khôi phục nữa. Tác vụ định kỳ thật sự tới giờ trong lúc kiểm tra cũng tiếp tục thực hiện, nhưng kiểm tra kết nối riêng không tự tạo tác vụ điểm danh.
- Sự cố mạng tối đa tự động thử lại hai lần, khoảng cách 10, 30 phút; diễn đàn giới hạn tần suất thì chờ không ít hơn `Retry-After`. Tác vụ tự động hôm nay tối đa thực hiện ba vòng, ngân sách này giữ sau khởi động lại.
- Thời hạn giới hạn tần suất diễn đàn lưu độc lập, xuyên ngày, nạp lại và thao tác thủ công đều không vòng qua được; làm mát kết thúc chỉ xử lý tác vụ hôm nay bình thường, không khôi phục điểm danh bù ngày cũ.
- Yêu cầu quá thời gian và có thể đã điểm danh thì truy vấn kết quả trước rồi quyết định có thử lại hay không. 401 tạm dừng yêu cầu tự động, điền lại khóa hoặc kiểm tra kết nối thành công rồi khôi phục; 403 dừng thử lại vòng này, kế hoạch bình thường lần sau vẫn truy vấn, để hỗ trợ diễn đàn tạm đóng điểm danh xong tự động khôi phục.
- Khởi động chạy bù chỉ nhắm tác vụ hôm nay đã tới thời gian kế hoạch. Không điểm danh bù ngày qua, không tiêu thẻ điểm danh bù; trì hoãn hoặc thử lại vượt nửa đêm giờ Bắc Kinh thì hủy tác vụ lần đó.
- Tắt plugin sẽ dọn tác vụ chờ thực hiện; nạp lại xong tác vụ cũ mất hiệu lực. Yêu cầu HTTP đang chạy có ranh giới quá thời gian, kết quả cấu hình cũ không ghi vào bộ nhớ đệm tài khoản mới.
- Tắt và không có thao tác một lần thì không tạo bộ điều phối nền. Kiểm tra kết nối hoặc điểm danh lập tức ở trạng thái tắt kết thúc (gồm thất bại) tự động giải phóng luồng điều phối và luồng làm việc.
- Hồ sơ thực hiện gần đây giữ 30 ngày (tối đa 120 mục), chi tiết hiển thị 30 mục gần nhất; lịch sử điểm danh diễn đàn tối đa 30 mục. Thông báo qua kênh đã cấu hình của MoviePilot gửi, plugin không đặt thêm dịch vụ đẩy.

## Giao diện và bảo trì

Địa chỉ dịch vụ cố định: `https://hdblue.cc/api/integrations/moviepilot/v1`. Qua khóa Bearer gọi `GET /me`, `GET /check-in`, `POST /check-in` (đối tượng JSON trống). Không theo chuyển hướng, kiểm tra chứng chỉ HTTPS, không xuất tiêu đề yêu cầu, khóa, proxy hoặc nguyên văn lỗi máy chủ.

Phản hồi giao thức thành công là `{code: 0, message, data}`, `data.protocolVersion=1`. `alreadyCheckedIn` biểu thị trạng thái điểm danh hôm nay lúc phản hồi; `performedCheckIn` biểu thị lần này có thực hiện điểm danh hay không. Tài khoản, phần thưởng, số dư, điểm danh liên tục và lịch sử đều do diễn đàn trả về.

V2 / V3 dùng cùng `core.py`, chỉ nhập nhật ký máy chủ và phiên bản plugin khác nhau. V3 dùng `app.sdk.logging` ổn định, không phụ thuộc đường dẫn mô-đun nội bộ máy chủ; không phụ thuộc Python bổ sung. Mục chợ `release:false` dùng cài đặt mã nguồn, không kích hoạt phân phối ZIP Release plugin.

Kiểm thử nằm tại `tests/v2/hdbluesignin` và `tests/v3/hdbluesignin` của kho, không cài cùng plugin. Cả hai thế hệ đều qua không gian tên sản xuất nhập, theo thế hệ chạy tiến trình riêng. Kiểm thử tích hợp máy chủ V3 dùng backend chính thức, lớp cơ sở thật, SQLite tạm, bộ nạp bản sao và APScheduler, bao phủ lưu bền cấu hình, khôi phục thử lại, đăng ký dịch vụ và dọn luồng; chỉ mô phỏng phản hồi diễn đàn, không dùng thông tin xác thực sản xuất, cũng không truy cập mạng ngoài. Cách chạy xem `tests/README.md` của kho; kiểm thử tương thích V2 không thay nghiệm thu cài đặt V2 thật.

Ranh giới cần gia cố đã biết: kiểm tra kích thước phản hồi xảy ra sau khi đọc phản hồi, chưa thực hiện giới hạn kích thước dạng luồng; quá thời gian kết nối/đọc không phải thời hạn tổng tuyệt đối của toàn bộ yêu cầu; GET kiểm tra sau kết quả POST không chắc chắn nếu gặp 429, `Retry-After` của nó chưa truyền đầy đủ tới logic làm mát lớp ngoài. Xử lý giới hạn tần suất yêu cầu thông thường đã có hồi quy, nhưng không thể theo đó coi mọi đường bất thường đều đã bao phủ.
