# Tự động điểm danh trang nguồn

Có thể chọn riêng các trang nguồn cần điểm danh và cần mô phỏng đăng nhập; chọn "Tất cả" sẽ bao gồm mọi trang nguồn hiện có ở mỗi lần chạy.

Phiên bản này yêu cầu **MoviePilot v3.3.6 trở lên**, dùng khả năng kiểm tra kết nối trang nguồn và mẫu thông báo có cấu trúc do chương trình chính cung cấp.

Khi bật "Gửi thông báo", "Tối ưu kiểu thông báo" mặc định bật; tắt công tắc này sẽ khôi phục kiểu văn bản thuần đầy đủ ban đầu.
Văn bản giàu định dạng hỗ trợ Telegram Rich Message, thẻ Markdown của Feishu, Slack Block Kit, cùng DingTalk, Discord, VoceChat, Synology Chat, robot thông minh WeCom và QQ Bot có quyền Markdown.
Chế độ ứng dụng WeCom và các kênh không hỗ trợ khác giữ văn bản thuần ban đầu; quyền Markdown của QQ không đủ sẽ tự động quay về kiểu cũ.
Thông báo hiển thị ngày và thống kê lần này trước, rồi nhóm theo thất bại, chỉ đăng nhập, xác nhận thành công; trang nguồn sẽ chạy lần sau có dấu `↻`, dấu thử lại không có nghĩa là điểm danh thất bại. Hiển thị tất cả trang nguồn, vượt giới hạn một tin nhắn của kênh sẽ tự động chia đoạn gửi.
Nhóm thất bại được phân loại theo ý nghĩa lỗi, nhóm thành công và chỉ đăng nhập được gộp theo lý do kết quả giống nhau; loại hoặc lý do chỉ hiển thị một lần, bên dưới liệt kê mọi trang nguồn tương ứng.
Tóm tắt thất bại loại bỏ tiền tố hành động lặp lại, gộp lỗi đồng nghĩa và lý do kèm theo từ các lối vào khác nhau; lỗi gốc được giữ đầy đủ trong chi tiết plugin và thông báo văn bản thuần.
Telegram dùng bảng tóm tắt Rich Message của chương trình chính để hiển thị thống kê, nhóm thất bại mở trực tiếp, nhóm chỉ đăng nhập và thành công có thể thu gọn, văn bản giải thích hiển thị ở chân trang. Plugin đã khai báo hai loại thông báo `signin` và `login`, có thể ghi đè kiểu theo `notice.type` tại trang cài đặt mẫu thông báo của chương trình chính.
Tên và kết quả dài sẽ được rút ngắn, kết quả đầy đủ giữ trong chi tiết plugin.
Các kênh khác và trung tâm thông báo tiếp tục dùng thông báo văn bản thuần đầy đủ ban đầu; tắt công tắc kiểu thì mọi kênh khôi phục kiểu cũ.

Kết quả chia ba loại, thông báo đếm riêng từng loại:

* **Điểm danh thành công**: trang nguồn trả về trạng thái hoàn thành rõ ràng, phần thưởng điểm danh hoặc kết quả nghiệp vụ thành công của giao diện.
* **Đăng nhập thành công, điểm danh chưa xác nhận**: đã xác nhận truy cập đăng nhập, dùng được để giữ tài khoản; chưa chắc đã hoàn thành điểm danh, không tính là điểm danh thành công.
* **Đăng nhập hoặc truy cập thất bại**: chưa xác nhận đăng nhập, giữ lại nguyên nhân thực tế như mạng, mã xác thực, đăng nhập hết hạn.

Quy tắc phân loại thông báo thất bại:

* **Cookie / Token / trạng thái đăng nhập bất thường**: thông tin xác thực hết hạn, cần đăng nhập và không nhận diện được trạng thái đăng nhập thuộc cùng một nhóm; lỗi 404 ở lối vào điểm danh kèm theo không tách thành nhóm mới. Tiêu đề này không có nghĩa Cookie của mọi trang nguồn đều đã xác nhận hết hạn.
* **Thiếu cấu hình trang nguồn**: thông tin trang nguồn, địa chỉ hoặc Cookie / Token / API Key chưa cấu hình, không được lẫn với thông tin xác thực đã cấu hình nhưng hết hạn.
* **Xác thực bảo vệ Cloudflare thất bại**, **Lấy hoặc kiểm tra mã xác thực thất bại**, **Yêu cầu mạng quá thời gian**, **Kết nối mạng thất bại** được phân loại riêng, lỗi đồng nghĩa gộp hiển thị.
* HTTP 403, 429 và 5xx lần lượt thuộc truy cập bị từ chối, tần suất truy cập bị giới hạn và dịch vụ trang nguồn bất thường; lỗi HTTP khác giữ mã trạng thái, không quy một lỗi 404 đơn lẻ thành vấn đề Cookie.
* Bất thường phân tích trang hoặc giao diện, kết quả chưa xác nhận được phân loại riêng; lỗi nghiệp vụ chưa biết vẫn nhóm theo nguyên nhân gốc, không ép gộp.

Thiếu cấu hình hoặc thông tin xác thực hết hạn rõ ràng được ưu tiên hơn lỗi kèm theo; chỉ có "không nhận diện được trạng thái đăng nhập" thì không ghi đè bảo vệ, mã xác thực, mạng, HTTP khác 404 hoặc bất thường trang thực tế.
Phân loại chỉ ảnh hưởng tóm tắt thông báo tối ưu, không viết lại kết quả thực thi, lịch sử, sự kiện tự động cập nhật Cookie hay căn cứ từ khóa thử lại.

Khi giao diện điểm danh trả về 404, không có điều hướng đăng nhập hoặc kết quả điểm danh chưa rõ, sẽ dùng cùng cấu hình trang nguồn truy cập trang chủ hoặc giao diện đăng nhập chuyên dụng để xác nhận đăng nhập.
Khi trang điểm danh đã có thông tin đăng nhập thì không truy cập lại trang chủ. Trang nguồn chỉ có chức năng mô phỏng đăng nhập sẽ được đánh dấu rõ "chưa thực hiện điểm danh".
HTTP 200, nút điểm danh biến mất, nhảy về trang điểm danh, văn bản trong script hoặc mẫu ẩn đều không thể một mình chứng minh điểm danh hoặc đăng nhập thành công.

Biểu mẫu "truy vấn thông tin điểm danh lịch sử" của U2 không có nghĩa là đang chờ trả lời, điều hướng "đã điểm danh" ở trên cùng và hồ sơ phần thưởng trong quá khứ cũng không làm bằng chứng hoàn thành hôm nay.
Chỉ khi trang điểm danh đã đăng nhập xuất hiện nhắc hoàn thành hôm nay rõ ràng như "Cảm ơn, hôm nay đã điểm danh." và không có tham số trả lời chờ gửi mới xác nhận thành công.
Nguyên văn thông báo trang nguồn được trích trong khu vực phát biểu chứa chữ "điểm danh thất bại" không làm căn cứ kết quả hôm nay; nhắc hoàn thành khớp là xác nhận thành công.
Sau khi gửi trả về HTTP 200, dù có script chuyển hướng hay không đều đọc lại trang điểm danh để xác nhận; chưa xác nhận thì mỗi 1 giây thử lại, tối đa đọc bổ sung hai lần, không gửi lại câu trả lời.
Tham số trả lời và nút đáp án chỉ đọc từ biểu mẫu trả lời thực tế, tránh lẫn nút truy vấn lịch sử.

Điểm danh open.cd dùng địa chỉ cấu hình của trang nguồn, giữ trường CSRF và Cookie đi kèm do trang điểm danh cấp, rồi gửi mã xác thực sáu chữ số.
Gửi thất bại sẽ hiển thị trạng thái HTTP thực tế cùng tóm tắt phản hồi hoặc thông báo lỗi giao diện; chỉ khi nhận diện mã xác thực thất bại mới nhắc "chưa lấy được mã xác thực".
Hôm nay đã điểm danh rồi gửi lại, giao diện chỉ trả về `state=false` không kèm lý do, khi đó xác nhận theo "hôm nay đã điểm danh (giao diện không trả lý do)", không tính là điểm danh thất bại nữa.

Sunny (sunnypt.top) giao diện mới không còn lối vào điểm danh trên web, điểm danh chuyển sang giao diện độc lập thực hiện.
Cookie cấu hình của trang nguồn trước tiên đổi lấy accessToken của phiên, rồi truy vấn trạng thái hôm nay và gửi điểm danh; hôm nay đã điểm danh và token hết hạn đều có kết quả rõ ràng riêng.

Khi không khớp bộ xử lý điểm danh chuyên dụng và đã cấu hình Cookie, vẫn yêu cầu lối vào điểm danh web của trang nguồn trước, không vì chương trình chính hỗ trợ kiểm tra kết nối API mà bỏ qua điểm danh.
Không có Cookie, hoặc điểm danh web thất bại mà chưa xác nhận đăng nhập, mới dùng lại mọi bộ thích ứng kết nối API do chương trình chính cung cấp để xác nhận đăng nhập; tác vụ đăng nhập riêng cũng dùng lại được khả năng này.
Hiện bao phủ M-Team và trang tương thích mTorrent, Zhuque và trang tương thích TNode, Yema, HD Dolby, HDArea, Rousi Pro, Qingtian, Zhuzhu, Milkie và trang tương thích FluxTorrent.
Địa chỉ API, API Key / Token, UA, proxy và thời gian chờ theo cấu hình trang nguồn của MoviePilot, Zhuzhu tương thích token truy cập dài hạn trong Token.
Chỉ xác thực đăng nhập qua API sẽ hiển thị "Đăng nhập thành công, điểm danh chưa xác nhận", tính vào chỉ đăng nhập. Kiểm tra API vòng này thất bại thì giữ trực tiếp nguyên nhân thực tế, để tác vụ lần sau thử lại.
Trang nguồn web thông thường tiếp tục dùng Cookie, trang nguồn đã có giao diện điểm danh chuyên dụng dùng bộ xử lý điểm danh tương ứng.

M-Team chỉ cấu hình API Key thì qua giao diện hồ sơ người dùng xác nhận truy cập. Cấu hình Token trình duyệt thì tác vụ điểm danh tiếp tục cập nhật thời gian truy cập.
Yema chỉ cấu hình API Key (AuthKey) thì qua giao diện người dùng mở xác nhận đăng nhập. Cấu hình Cookie thì tiếp tục thực hiện giao diện điểm danh gốc.
API của Zhuque dùng phiên Cookie và CSRF, tác vụ điểm danh giữ quy trình giải phóng kỹ năng, đăng nhập dự phòng xác thực qua API người dùng hiện tại.

Giao diện cập nhật thời gian truy cập của M-Team mỗi vòng tối đa yêu cầu một lần, thất bại có thể qua API Key đã cấu hình xác thực đăng nhập độc lập.
Trang nguồn thông thường dự phòng xác thực đăng nhập, lỗi giống nhau trong kết quả gốc chỉ giữ một lần, nguyên nhân thất bại khác nhau gộp giữ trong chi tiết.
Trang nguồn chọn cả điểm danh và đăng nhập, tác vụ đăng nhập dùng lại kết quả điểm danh và xác thực dự phòng vòng này, lưu lịch sử đăng nhập, tránh yêu cầu và thông báo kết quả lặp lại.
Trang nguồn chỉ chọn đăng nhập vẫn thực hiện bình thường và gửi thông báo đăng nhập; trang nguồn điểm danh chưa xác nhận mà đã xác nhận đăng nhập vẫn không tính là điểm danh thành công.

Kết quả thất bại chưa xác nhận đăng nhập sẽ thử lại khi tác vụ lần sau chạy, không bị giới hạn bởi từ khóa thử lại tùy chỉnh.
Đã đăng nhập nhưng điểm danh chưa xác nhận được coi là hoàn thành lượt truy cập vòng này, từ khóa mặc định "lỗi|thất bại" sẽ không chọn lại.
Từ khóa thử lại vẫn có thể chọn thêm kết quả khác; không điền từ khóa thì giữ hành vi mỗi lần thực hiện lại mọi trang nguồn đã chọn.

Trang chi tiết hiển thị riêng trạng thái điểm danh và trạng thái đăng nhập: trang nguồn chỉ xác nhận đăng nhập, điểm danh hiển thị chưa xác nhận, đăng nhập hiển thị thành công.
Hai bảng trạng thái dùng độ rộng cột nhất quán, tiêu đề "Hôm nay" và trạng thái căn trái thống nhất.
Lịch sử lưu kết quả trả về thực tế và bằng chứng đăng nhập, không hiển thị "đã thực hiện" thành "đã điểm danh"; lịch sử giữ 14 ngày gần nhất tính cả hôm nay.
Hồ sơ thành công phiên bản cũ chưa lưu kết quả xác thực được đánh dấu kết quả lịch sử chưa xác nhận, hồ sơ cũ hôm nay thiếu kết quả rõ ràng sẽ thực hiện lại để xác thực.

`success` của giao diện điểm danh vẫn chỉ có nghĩa xác nhận điểm danh; `data.signin_success` và `data.login_success` lần lượt cung cấp trạng thái điểm danh và đăng nhập.

haidan.cc dùng giao diện chấm công chuyên dụng, theo địa chỉ cấu hình của trang nguồn truy cập `signin.php` trước, rồi mang Cookie đọc `index.php`, chỉ khi trang xuất hiện nút "đã chấm công" mới xác nhận điểm danh thành công.

Điểm danh btschool thành công chỉ xuất hiện trong nhắc vào tài khoản một lần "Hôm nay điểm danh bạn nhận được X điểm ma lực", plugin đọc nhắc này trên phản hồi điểm danh để xác nhận kết quả.

"Đã điểm danh hôm nay ✓" của htpt.cc có thể làm trạng thái hoàn thành hôm nay; "đã điểm danh" đơn lẻ trong chú thích lịch hoặc hồ sơ lịch sử không xác nhận được điểm danh hôm nay.

PTZONE (ptzone.xyz) theo địa chỉ cấu hình gửi POST điểm danh tới `attendance.php`, giữ cấu hình Cookie, UA, proxy và thời gian chờ; chỉ khi trang trả về đồng thời xác nhận đăng nhập và hoàn thành điểm danh mới ghi thành công.

AGSVPT (agsvpt.com) dùng bộ xử lý điểm danh chuyên dụng, đọc `attendance.php` trước, xuất hiện nút "Điểm danh ngay" thì gửi POST, và qua văn bản điểm danh thành công hoặc phần thưởng xác nhận kết quả.

M-Team (m-team) không có giao diện điểm danh riêng, qua giao diện `updateLastBrowse` của frontend tạo chữ ký và cập nhật thời gian truy cập để giữ tài khoản: cần điền trạng thái đăng nhập trình duyệt vào tiêu đề yêu cầu (Authorization/Token) trong cấu hình trang nguồn, trạng thái đăng nhập hết hạn cần đăng nhập lại trang nguồn để cập nhật.

HDArea (hdarea.club) từ `3.0.8` hỗ trợ API chính thức: điền token truy cập của trang nguồn vào **API Key** của trang nguồn trong MoviePilot, và chọn quyền `user` của token để thực hiện `POST /api/v1/user/signin`. Mô phỏng đăng nhập dùng `GET /api/v1/user/profile`, cần quyền `read`.
Đã cấu hình API Key thì điểm danh và xác nhận đăng nhập sau thất bại đều không dùng Cookie; API thất bại không thử lại điểm danh web hoặc bị coi là điểm danh thành công.
Trang nguồn tồn tại từ trước chưa cấu hình API Key vẫn dùng điểm danh Cookie `sign_in.php` gốc.
