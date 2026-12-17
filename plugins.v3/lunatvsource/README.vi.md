# Đăng ký theo dõi tài nguyên LunaTV (MoviePilot V3)

Plugin MoviePilot V3 độc lập, đọc cấu hình `api_site` của MoonTV/LunaTV, kết nối trang tài nguyên Apple CMS V10 chuẩn.

## Phạm vi hiện tại

- Đọc địa chỉ cấu hình JSON LunaTV có thể cấu hình; mặc định dùng kho cấu hình cá nhân duy trì được.
- Mặc định đọc toàn bộ trang tài nguyên trong địa chỉ đăng ký; một nguồn thất bại không chặn nguồn khác; chỉ khi điền rõ danh sách trắng bản cũ mới lọc.
- Danh sách nguồn và sức khỏe tìm kiếm mặc định mỗi 60 phút làm mới nền một lần (cấu hình được 15-1440 phút); mở trang plugin chỉ đọc bộ nhớ đệm bền vững, không tại chỗ yêu cầu từng nguồn.
- Nguồn mới thêm hoặc điểm cuối thay đổi phải qua kiểm tra sức khỏe giao thức tìm kiếm trước; nguồn chưa kiểm tra, cấu hình đã đánh dấu không hỗ trợ/ô nhiễm/không kết quả tìm kiếm sẽ không tham gia tìm kiếm và theo dõi đăng ký theo dõi. Phản hồi giao thức bất thường hoặc kiểm tra thời gian thực thất bại chỉ ghi trạng thái mạng và số lần thất bại, nguồn vẫn thử gọi; nguồn tự động tắt theo chu kỳ kiểm tra lại và khôi phục xong bật lại. Danh sách tìm kiếm trống hợp lệ chỉ biểu thị từ khóa lần này không khớp, không bị phán nhầm thành sự cố.
- Bàn làm việc hỗ trợ thủ công tắt nguồn vĩnh viễn; tắt thủ công giữ xuyên khởi động lại plugin và làm mới cấu hình từ xa, tới khi người dùng bật lại; bật lại xong lập tức khôi phục gọi, và theo nhu cầu nhấn kiểm tra hoặc chờ kiểm tra chu kỳ.
- Dùng tên đăng ký theo dõi đang hoạt động của MoviePilot tìm tài nguyên.
- Tham gia tìm kiếm toàn cục gốc và tìm tài nguyên của MoviePilot, không đăng ký nhãn khám phá `LunaTV / Apple CMS` trùng lặp nữa; kết quả mang danh tính media `lunatv` ổn định, có thể tiếp tục tạo đăng ký theo dõi.
- Tài nguyên phim bộ theo "nguồn + mùa" hiển thị thành một thẻ tài nguyên gốc; khi tải xử lý theo cả mùa. Phim điện ảnh vẫn một phim một mục tài nguyên, nhiều nguồn không bị cùng địa chỉ phát phán gộp nhầm.
- Hàng đợi tải mặc định đồng thời chạy 2 tác vụ, mỗi tác vụ dùng 16 luồng mảnh; số tác vụ cấu hình được 1-4, luồng mảnh cấu hình được 4-32, tích hai số giới hạn trong 64. Cùng file đích luôn nối tiếp, tránh nguồn khác tranh cùng `.part` hoặc file thành phẩm.
- Hỗ trợ tải tài nguyên m3u8/HTTP tới thư mục chỉ định, hoặc tạo `.strm`; khử quảng cáo HLS chỉ thực hiện ở chế độ "tải về cục bộ và sắp xếp", STRM giữ liên kết trực tiếp phát gốc.
- Mặc định gọi chuỗi sắp xếp gốc MoviePilot; plugin chỉ khi chuỗi máy chủ không dùng được mới giữ kết quả ghi trực tiếp, hồ sơ hoàn thành thống nhất quay về lịch sử gốc MoviePilot.
- Tải hoàn thành xong theo cài đặt máy chủ media đã bật của MoviePilot kích hoạt làm mới thư viện media; phát không đặt tại trang plugin, vẫn do trang máy chủ media sẵn có phụ trách.
- Quản lý tải gốc chiếu mùa tập tác vụ plugin, tiến độ VOD khi khả dụng, thao tác tạm dừng/tiếp tục và xóa; tạm dừng hoặc xóa tác vụ đang chạy sẽ an toàn chấm dứt tiến trình tải hiện tại trước, không chuyển tác vụ ảo cho qBittorrent.
- Xóa cả mùa gốc mặc định chỉ gỡ tác vụ và giữ file đã hoàn thành; chỉ khi MoviePilot truyền rõ tùy chọn "xóa file" mới dọn file tương ứng trong thư mục tải xuống.
- Làm mới đăng ký theo dõi đồng thời kiểm tra lịch sử tải TMDB gốc MoviePilot; dù cách sắp xếp đã di chuyển file nguồn tải, phim điện ảnh hoặc mùa tập phim bộ đã hoàn thành cũng không xếp hàng lại.
- Đăng ký theo dõi phim bộ đang hoạt động của MoviePilot mặc định mỗi 30 phút kiểm tra một lần: lần đầu bổ sung mọi tập thiếu, sau đó chỉ thêm tập mới; chọn nguồn trước tiên bảo đảm mùa tập mới nhất đầy đủ, rồi so sánh độ nét.
- Bàn làm việc hiển thị bền vững kết quả theo dõi, đồng bộ thư viện media và điền tiến độ đăng ký theo dõi gần nhất; khởi động lại xong vẫn xem được nguyên nhân thất bại cuối và thời gian hoàn thành.
- Tự động dùng lại "Cấu hình trợ lý AI" của MoviePilot (DeepSeek v.v. mô hình tương thích OpenAI) làm sạch tên phim rồi tìm; chưa cấu hình hoặc gọi thất bại tự động quay về tên gốc.
- Kết quả tìm kiếm tự động gọi chuỗi nhận diện gốc MoviePilot liên kết TMDB; TMDB cung cấp được số mùa tập đầy đủ sẽ giúp tách bộ sưu tập nhiều mùa trải phẳng.
- Kết quả tìm kiếm hiển thị liên kết TMDB mặc định; tác phẩm trùng tên hoặc nhiều mùa có thể tìm lại ứng viên và chuyển thủ công, số mùa tập tác phẩm đã chọn tham gia tách an toàn.
- Cài đặt plugin chỉ giữ một thư mục tải xuống, có thể để trống tự động dùng lại thư mục MoviePilot truyền vào, thư mục lưu đăng ký theo dõi hoặc thư mục tải cục bộ theo loại media; điền rõ thì ưu tiên ghi thư mục tạm đó.
- Thông báo tác vụ qua năng lực tin nhắn plugin MoviePilot gửi; quét thư viện media của MoviePilot có thể tiếp tục tiếp quản file đã hoàn thành.

## Thư mục và đặt tên

Thư mục tải xuống có thể điền rõ thành đường dẫn tồn tại và ghi được trong container MoviePilot; để trống theo thứ tự chọn thư mục MoviePilot truyền vào, thư mục lưu đăng ký theo dõi và thư mục tải cục bộ theo loại media. Tải hoàn thành xong tiếp tục giao chuỗi sắp xếp gốc MoviePilot, thư mục thư viện media và quy tắc sắp xếp không cần cấu hình lặp trong plugin.

```text
Tên phim (năm)/Tên phim (năm).mp4
Tên phim bộ (năm)/Season 01/Tên phim bộ (năm) - S01E01.mp4
```

Tải trước tiên ghi `.part`, thành công rồi đổi thành tên file chính thức, tránh thư viện media quét phải bán thành phẩm. Trong thư mục không có file đệm đang tải, thư viện media mới hiển thị thư mục đầy đủ; theo dõi tự động MoviePilot/Emby khuyến nghị trước xác nhận tạm tắt.

Tải VOD M3U8 chỉ dùng [N_m3u8DL-RE](https://github.com/nilaoda/N_m3u8DL-RE). Plugin kèm gói gốc release chính thức `v0.5.1-beta` Linux x64/arm64 và giấy phép MIT, trước cài đồng thời kiểm tra SHA-256 cố định của kho lưu trữ và file thực thi; chỉ khi gói tích hợp tương ứng thiếu mới tải từ cùng release GitHub chính thức. N_m3u8DL-RE phụ trách tải và ghép luồng; FFmpeg chỉ làm phụ thuộc ghép luồng của nó, không phải trình tải dự phòng của plugin. Tạm dừng, thất bại và khôi phục khởi động lại giữ bộ nhớ đệm chuyên dụng cùng tác vụ để tiếp tục truyền; chỉ thành công hoặc xóa tác vụ mới dọn bộ nhớ đệm.

Cùng một tập chỉ vào tác vụ một lần; thất bại gửi lại dùng lại tác vụ gốc, MoviePilot khởi động lại dọn hồ sơ trùng bản cũ để lại, và khôi phục tác vụ thật sự gián đoạn thành chờ xử lý. Giao diện chi tiết thiếu địa chỉ phát, plugin tự động tra bổ sung Apple CMS `ac=detail`, và nhận diện dấu như `S01E01`, tập 8, mùa 1 tiếng Trung. Chỉ khi tuyến hoặc số mùa tập TMDB xác định được ranh giới mới gộp theo mùa khoảng nhiều mùa, không xác nhận được mới quay về tập đơn, tránh đặt sai lặng lẽ.

## Cấu hình

Địa chỉ cấu hình mặc định:

```text
https://raw.githubusercontent.com/hafrey1/LunaTV-config/main/LunaTV-config.json
```

Khuyến nghị trước tiên chỉ bật nguồn tài nguyên tự xác nhận dùng được và có quyền truy cập. Plugin không vòng qua DRM, bảo vệ đăng nhập hoặc giới hạn trả phí.

Thứ tự sử dụng: trong thẻ plugin lưu địa chỉ đăng ký, thư mục tải xuống và bật cầu nối gốc → dùng tìm kiếm toàn cục trên cùng MoviePilot tìm media và vào trang chi tiết gốc → qua "Tìm tài nguyên" hoặc đăng ký theo dõi gốc kích hoạt khớp tài nguyên LunaTV → tài nguyên thống nhất tải tới thư mục tạm → tải hoàn thành xong do chuỗi sắp xếp TMDB MoviePilot và đồng bộ thư viện media tiếp quản. Plugin không thêm điều hướng khám phá hoặc đăng ký theo dõi độc lập. Thư mục thư viện media, trợ lý AI, TMDB, máy chủ media và quyền liên kết không cần cấu hình lặp trong plugin.

Bàn làm việc plugin chỉ phụ trách chẩn đoán, xếp hàng và trạng thái, không tích hợp trình phát m3u8. Bạn đã có Emby thì chỉ cần theo cài đặt máy chủ media gốc MoviePilot hoàn thành ánh xạ, plugin sẽ theo máy chủ media đã bật và tự động yêu cầu đồng bộ. Thành phần bên thứ ba và bản quyền của chúng vẫn thuộc chủ quyền tương ứng, sử dụng hãy tuân thủ giấy phép của chúng; chi tiết xem [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Kiểm tra phát triển

```bash
python3 -m pytest tests
python3 -m compileall plugins.v3/lunatvsource
cd plugins.v3/lunatvsource && npm ci && npm run build
git diff --check
```

## Phát hành và khôi phục

- Trước phát hành phải qua `.github/workflows/ci.yml`: kiểm thử đầy đủ, biên dịch Python, dựng sản xuất giao diện, và `dist` đã gửi và tạo lại được.
- Nhãn phát hành phải nghiêm ngặt bằng `LunaTVSource_v<phiên bản trong package.v3.json>`; ví dụ `0.4.61` chỉ dùng `LunaTVSource_v0.4.61`, nhãn và danh sách không nhất quán CI sẽ từ chối.
- Để tương thích đường cài Release của MoviePilot, phát hành cùng tên còn nên kèm tài sản chữ thường `lunatvsource_v<version>.zip` (ví dụ `lunatvsource_v0.4.61.zip`); gốc gói nén trực tiếp đặt file plugin, không lồng thêm thư mục `lunatvsource/`.
- MoviePilot cập nhật xong trước tiên đối chiếu phiên bản plugin, trạng thái theo dõi/đồng bộ gần nhất của bàn làm việc, rồi dùng một tập nội dung mới kiểm chứng chuỗi đầy đủ "tải → sắp xếp gốc → tiến độ đăng ký theo dõi tăng → Emby/Jellyfin thấy được".
- Trước khôi phục tắt plugin trước, giữ hàng đợi, bộ nhớ đệm và file đã hoàn thành; đừng xóa dữ liệu bền vững, cũng đừng di chuyển hoặc ghi đè nhãn cũ.
- Khôi phục dùng sửa tiến về phía trước: thu hồi commit phát hành có vấn đề, nâng một phiên bản vá, qua lại cùng CI rồi tạo nhãn phiên bản cao hơn mới. Như vậy MoviePilot nhận diện cập nhật bình thường, phiên bản lịch sử và dữ liệu hàng đợi vẫn truy vết được.
