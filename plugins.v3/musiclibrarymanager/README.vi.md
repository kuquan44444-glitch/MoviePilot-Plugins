# Quản lý tài nguyên nhạc

Bàn làm việc nhạc hướng tới MoviePilot V3, tách rõ ba tình huống:

1. **Tải bộ sưu tập lớn của nghệ sĩ**: theo danh tính nghệ sĩ MusicBrainz tìm bộ sưu tập lớn PT, một lần chỉ cho phép chọn một tài nguyên; phân tích danh sách file nội bộ torrent xong hiển thị Album, EP, Single "xác nhận bao phủ / có thể bao phủ / chưa bao phủ".
2. **Bổ sung tác phẩm thiếu**: lấy danh mục tác phẩm chính thức MusicBrainz đối chiếu thư viện media, chỉ liệt kê tác phẩm thiếu rõ ràng; truy vấn thư viện media thất bại đánh dấu chưa biết, không tự động coi là thiếu; tài nguyên khớp chính xác mặc định chọn.
3. **Xem trước đặt tên tài nguyên**: liệt kê tác vụ tải nhạc, thủ công điền tên chuẩn xong xem trước đường dẫn đích. Để trống gốc lưu trữ giữ vị trí lưu hiện tại; điền gốc thì xem trước `phân loại chính / nghệ sĩ / tác phẩm (năm)`. Phiên bản này nghiêm ngặt chỉ đọc, không thực hiện đổi tên/di chuyển, cũng không tuyên bố đã hoàn thành nhận diện tự động MusicBrainz.

Phiên bản máy chủ tối thiểu: MoviePilot 3.1.2. Tìm nghệ sĩ và danh mục qua `MediaChain` thống nhất của máy chủ đọc, và giới hạn rõ nguồn MusicBrainz. Bật trong cấu hình xong, từ lối vào thanh bên "Sắp xếp media → Quản lý tài nguyên nhạc", hoặc trang chi tiết plugin mở. Plugin không cần sửa chương trình chính hoặc giao diện.

## Phạm vi hiện tại

- Danh mục tác phẩm Album, EP, Single của MusicBrainz; hiện loại trừ loại phụ Compilation, Live, Remix, Soundtrack, DJ-mix, Mixtape/Street. Mục MusicBrainz chưa thu thập không thể do plugin này suy ra bổ sung.
- Bộ sưu tập tối đa phân tích 32 ứng viên, theo khớp danh sách, có thể bao phủ và số seeder sắp xếp, hiển thị tối đa 12. Tìm thất bại hoặc không khớp không bằng trang nguồn tuyệt đối không tài nguyên.
- "Khớp danh sách" chỉ biểu thị thư mục con/tên file âm thanh và tác phẩm có manh mối danh tính, không bằng bản nhạc, phiên bản hoặc chất lượng đầy đủ. Phạm vi năm bộ sưu tập vĩnh viễn chỉ tính "có thể bao phủ". Cùng tên loại/năm chứng cứ không đủ sẽ không xác nhận.
- Đã tồn tại biểu thị trong thư viện nhạc phát hiện tác phẩm giống nhau, không đại diện bản nhạc đầy đủ; mục đã tồn tại không tham gia bổ sung thiếu. Số lượng thư viện nhạc và kết quả liệt kê không khớp, chưa cấu hình thư viện nhạc hoặc nhà cung cấp bất thường, mục chưa khớp đánh dấu chưa biết.
- Hồ sơ tải biểu thị máy chủ chấp nhận gửi, không biểu thị tải hoàn thành, sắp xếp hoàn thành hoặc lấy thông tin media hoàn thành. Sắp xếp và lấy thông tin media sau đó theo cấu hình và năng lực sẵn có của máy chủ; plugin này không sửa lịch sử sai đã có.

## Ranh giới an toàn

- Cookie, UA, cài đặt proxy và phiếu tải của trang PT chỉ giữ trong bộ nhớ ngắn hạn backend, không gửi tới trình duyệt, cũng không ghi dữ liệu plugin.
- Dò bộ sưu tập chỉ tải siêu dữ liệu torrent, không gửi tác vụ cho trình tải xuống.
- Tải bộ sưu tập lớn của nghệ sĩ một lần chỉ gửi một bộ sưu tập, không trộn với bổ sung từng tác phẩm trong cùng nút nữa.
- File đang seed không qua hệ thống file trực tiếp đổi tên; dù máy chủ tồn tại phương thức `rename_torrent_content`, cũng không tự động mở khóa ghi. Lớp API từ chối mọi yêu cầu `execute=true`.
- Ứng viên tải ràng buộc nghệ sĩ, chế độ và tác phẩm backend xác nhận, hiệu lực ngắn hạn và tiêu thụ một lần. Trình duyệt không thay thế siêu dữ liệu tác phẩm được; chỉ cho phép ứng viên tác phẩm chính xác tải. Trước gửi bổ sung đối chiếu lại thư viện media, tránh trang cũ tải lặp tác phẩm đã tồn tại.
- Mọi API đều yêu cầu tài khoản kích hoạt và quyền quản trị. Tắt plugin xóa ứng viên và chặn tải. Yêu cầu bổ sung không vòng qua giới hạn giao diện.

## Cấu hình

- `Gốc tài nguyên tải`: tùy chọn. Để trống theo cài đặt thư mục tải MoviePilot.
- `Phân loại theo Artist Collection/nghệ sĩ`: đặt gốc tài nguyên xong, thư mục tải bộ sưu tập lớn là `gốc tài nguyên/Artist Collection/nghệ sĩ`.

## Ranh giới PR lõi nhỏ sau này

Riêng thêm một nguyên thủy `rename_torrent_content` không đủ an toàn mở khóa plugin này. Giai đoạn tiếp theo trước tiên cùng người bảo trì chương trình chính xác nhận hợp đồng năng lực chung:

```python
rename_torrent_content(hash_string, downloader, old_name, new_name, kind)
```

1. Lõi chỉ phụ trách đổi tên gốc/file đơn trình tải xuống chung, ảnh chụp tác vụ và kiểm tra đường dẫn cuối/danh sách file; trả về "chấp nhận yêu cầu" không bằng "đã đồng bộ".
2. File nguồn thay đổi xong qua dịch vụ công khai máy chủ đồng bộ đường dẫn lịch sử tải/tác vụ chuyển; không thể do plugin trực tiếp sửa mô hình cơ sở dữ liệu máy chủ.
3. Plugin phụ trách nhận diện MusicBrainz, quy tắc đặt tên, phân loại và tương tác, không nhét quy tắc chuyên nhạc vào quy trình chính tải/sắp xếp.
4. Lưu bền kế hoạch chuẩn hóa, khóa đồng thời, kiểm tra/khôi phục tiếp sau thất bại, và thống nhất ba lối vào, lại phát triển và nghiệm thu riêng.
5. Phân lớp lịch sử sắp xếp bộ sưu tập, sắp xếp lại lấy thông tin media cả gói, bổ sung ảnh đại diện nghệ sĩ thuộc giai đoạn sau, không thể coi bản này là thay thế đầy đủ chức năng thử nghiệm trước đây.

PR plugin này và các năng lực máy chủ đó không phụ thuộc bắt buộc; bản đầu không thay đổi bất kỳ file nguồn qB nào.

## Kiểm chứng phát triển

Kiểm thử backend đặt tại kho `tests/v3/musiclibrarymanager`, qua đường sản xuất `app.plugins.musiclibrarymanager` nhập.
Đặt `MOVIEPILOT_BACKEND_PATH` chỉ tới backend V3 hiện tại, rồi chạy kiểm thử plugin bị ảnh hưởng, cổng phiên bản plugin, ranh giới nhập V3 và cổng Federation CSS.
Sửa Vue xong chạy `npm install --ignore-scripts` và `npm run build`, gửi cùng `dist` tạo ra.
Kiểm chứng tích hợp còn cần trong máy chủ V3 thật kiểm tra: nạp phiên bản plugin, lối vào thanh bên, lỗi ủy quyền, tách bộ sưu tập và bổ sung, chuỗi tải/sắp xếp máy chủ sau gửi. Đừng dùng kiểm thử đơn vị giả lập thay nghiệm thu trang nguồn/qB thật.
