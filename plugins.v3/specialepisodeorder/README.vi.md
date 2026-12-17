# Thứ tự phát tập đặc biệt

Plugin MoviePilot V3, yêu cầu MP ≥ 3.2.6. Qua ID bên ngoài tập đơn lẻ của TMDb liên kết chính xác TVDB, ghi vị trí phát tập đặc biệt Season 0 vào NFO, cho Jellyfin v.v. máy chủ media hỗ trợ các nhãn này đọc.

## Cài đặt

Trong chợ plugin MoviePilot tìm và cài "Thứ tự phát tập đặc biệt". Theo cấu hình TMDb API, TVDB V4 API Key, TVDB PIN và proxy của MP, không cần điền lại khóa trong plugin. Plugin không khai báo phụ thuộc Python bổ sung.

## Sử dụng và cấu hình

| Mục cấu hình | Mặc định | Mô tả |
| --- | --- | --- |
| Bật plugin | Tắt | Bật xong, với tập Season 0 đánh số mặc định TMDb mới lấy thông tin media tự động đồng bộ vị trí phát |
| Thư mục quét (mỗi dòng một) | Trống | Thư mục cục bộ MP truy cập được; phạm vi quét phải chứa tvshow.nfo của phim bộ; để trống không quét |
| Sửa ánh xạ thủ công | Trống | Mỗi dòng bắt đầu bằng ID tập TMDb, tiếp theo `,ignore`, `,tvdb=ID tập` hoặc trường vị trí phát phân cách dấu phẩy. Hỗ trợ chú thích `#` |
| Chỉ xem trước (không sửa NFO) | Bật | Quét tồn tại chỉ hiển thị thay đổi dự kiến |
| Chạy ngay một lần | Tắt | Lưu cấu hình xong thực hiện một lần quét tồn tại; trước gửi tác vụ tự động đặt lại, không quét định kỳ |
| Xóa bộ nhớ đệm | Tắt | Khi lưu thực hiện một lần và đặt lại. Nếu đồng thời chọn "Chạy ngay một lần", sẽ xóa trước rồi quét |

Sửa file đã có: trước tiên bật plugin, điền **thư mục cả phim bộ hoặc thư mục cấp cao hơn**, giữ "Chỉ xem trước" bật, chọn "Chạy ngay một lần" và lưu. Tới trang chi tiết plugin đối chiếu ánh xạ từng tập, kết quả và giá trị trước sau của ba trường vị trí phát.
Xác nhận xong tắt "Chỉ xem trước", lại chọn "Chạy ngay một lần" và lưu. Hoàn thành khuyến nghị bật lại "Chỉ xem trước".
Giá trị không thay đổi trong "Vị trí phát" chỉ hiển thị một lần. Giá trị cũ thay đổi nền đỏ, giá trị mới nền xanh, phối màu theo chủ đề sáng tối. Tóm tắt hiển thị thời gian kết thúc quét, phía trên tên file dùng chữ nhỏ hiển thị thư mục kèm dấu phân cách cuối. Bảng hiển thị toàn bộ chi tiết quét, cuộn xem được. Trong cột "Ánh xạ" nhấn chọn ID tập TMDb hoặc TVDB là chọn số, tiện sao chép vào quy tắc sửa thủ công.
Mục thiếu ánh xạ hoặc tập TVDB không kiểm chứng được hiển thị "chờ sửa", và trong tóm tắt đếm riêng.

Trang chi tiết chỉ hiển thị kết quả quét gần nhất của phiên bản plugin hiện tại, nạp lại xong có thể chạy lại xem trước. Sửa chính thức trực tiếp cập nhật NFO, plugin không tạo sao lưu hoặc báo cáo bền vững. Bật nhật ký DEBUG của MP xem được mỗi file hoặc tập bổ sung, nguồn ánh xạ và thay đổi trường.

Ánh xạ TMDb đầy đủ và vị trí phát TVDB hợp lệ lưu trong lưu trữ plugin MP, khởi động lại xong dùng lại được, không thời gian hết hạn tự động.
Kết quả trống hoặc kết quả truy vấn không đầy đủ chỉ giữ trong tiến trình 5 phút, lỗi mạng và dịch vụ sẽ thử lại ở truy vấn sau.
Tập TVDB trả 404, plugin bỏ qua đệm phản hồi đó, và gỡ bộ nhớ đệm ánh xạ tự động TMDb tương ứng. Lần chạy sau truy vấn lại ánh xạ đó.
Nghi dữ liệu thượng nguồn thay đổi, chọn "Xóa bộ nhớ đệm" và lưu, lần quét sau truy vấn lại.
Quét sau còn bỏ qua NFO đã xác nhận không phải tập Season 0 và trạng thái không đổi, phần bộ nhớ đệm nhận diện này giữ trong tiến trình.

## Ánh xạ và hành vi an toàn

- Ánh xạ thành công xong, theo kết quả lần này cập nhật `airsafter_season`, `airsbefore_season`, `airsbefore_episode`. Trường không giá trị sẽ xóa, bí danh Jellyfin tương ứng cũng xử lý cùng.
- Dùng `,ignore` giữ NFO gốc tập đó, trực tiếp bỏ qua truy vấn và ghi.
- Qua danh tính tập khớp chính xác, không yêu cầu số tập đặc biệt TMDb và TVDB giống nhau; không theo tiêu đề tự động đoán.
- Truy vấn TVDB sẽ kiểm chứng danh tính mùa tập mặc định TMDb và thuộc phim bộ của tập TVDB. Sửa thủ công điền là **ID tập**, định dạng sai hoặc quy tắc xung đột sẽ tạm dừng xử lý plugin.
- Khi truy vấn API thiếu khóa, không ánh xạ, trả 404 hoặc thất bại, plugin báo nguyên nhân và theo NFO cơ sở.
- Sửa tồn tại dùng API sẽ đối chiếu đánh số mặc định. Trực tiếp chỉ định vị trí lấy ID tập TMDb nhất quán trong NFO và đánh số Season 0 làm chuẩn.
- Không sửa video, phụ đề, tiêu đề phim bộ hoặc đánh số mùa tập; không quét liên kết tượng trưng; file bị chương trình khác cập nhật thì bỏ qua ghi.
- Bổ sung tự động qua điểm mở rộng NFO máy chủ chạy. Dùng đồng thời plugin khác tiếp quản tạo NFO, kết quả chịu ảnh hưởng ưu tiên plugin máy chủ, không bảo đảm nhiều plugin nối chuỗi; có thể dùng xem trước tồn tại của plugin này kiểm chứng file cuối.
- Kết quả lấy thông tin media tự động do MP theo quy trình gốc lưu, dùng được lưu trữ nó hỗ trợ; sửa tồn tại chỉ hỗ trợ thư mục cục bộ.

## Ví dụ sửa thủ công

Mỗi dòng cấu hình một tập, mỗi tập chọn một quy tắc. Văn bản sau `#` làm chú thích. Trường vị trí chấp nhận số nguyên không âm.

```text
# Truy vấn vị trí phát tập TVDB chỉ định
938553,tvdb=8636540
# Trực tiếp chỉ định vị trí, xóa vị trí đã có khác, bỏ qua truy vấn TMDb và TVDB
938554,airsafter_season=1
# Lấy kết quả TVDB làm cơ sở, trường chỉ định ưu tiên. Giá trị trống xóa vị trí tương ứng
938555,tvdb=8636542,airsbefore_season=2,airsbefore_episode=
# Giữ vị trí phát gốc tập này
1174618,ignore
```

Ba trường vị trí có thể kết hợp theo nhu cầu. Đặt `tvdb=` lúc, giá trị thủ công ưu tiên, trường chưa điền trong quy tắc dùng giá trị TVDB trả về. Điền giá trị trống xóa vị trí tương ứng. `ignore` nên dùng riêng.

Một phần ánh xạ bên ngoài TMDb của Oreimo (phim bộ TMDb 56353) chỉ tới tập TVDB đã mất hiệu lực.
Ba mục sau đã qua danh tính phim bộ, tiêu đề tiếng Nhật và ngày phát sóng đối chiếu, ngày đối chiếu là 2026-11-18:

```text
938553,tvdb=8636540
938554,tvdb=8636541
938555,tvdb=8636542
```

E01-E04 của nó nên phát sau mùa 1, E21-E23 nên phát sau mùa 2. Ví dụ trên không tự động ghi cấu hình mặc định, tác phẩm khác hãy theo danh tính tập thực tế điền.

## Kiểm chứng Jellyfin

NFO cập nhật xong cần để Jellyfin đọc lại siêu dữ liệu cục bộ tác phẩm đó. Plugin này không tự động làm mới toàn thư viện, cũng không sửa cài đặt Jellyfin. Làm mới định hướng xong kiểm tra được `AirsAfterSeasonNumber`, `AirsBeforeSeasonNumber`, `AirsBeforeEpisodeNumber` của tập. Máy khách có hiển thị tập đặc biệt trong danh sách mùa hay không, còn phụ thuộc cài đặt hiển thị Jellyfin.
Phản hồi danh sách phân tập có thể lược trường vị trí, nên đọc chi tiết tập mang ngữ cảnh người dùng; đồng thời kiểm tra dãy phân tập theo mùa trả về có chứa tập đặc biệt tại vị trí đúng hay không.

Đo thực tế: 2026-11-18 trong MP v3.2.8 cài và bật plugin, xem trước tồn tại bảy tập, sửa và thực hiện lặp đều qua; qua lối vào lấy thông tin media bình thường kiểm chứng tập đặc biệt hai mùa và tập thường. Jellyfin làm mới định hướng xong, trường vị trí chi tiết tập đúng, sau 12 tập chính mùa một trả E01-E04, sau 13 tập chính mùa hai trả E21-E23.

## Phiên bản

- v3.2.0: hỗ trợ quy tắc phớt lờ theo tập giữ NFO. Ánh xạ thành công xong theo kết quả lần này cập nhật ba vị trí phát, xóa trường không giá trị.
- v3.1.1: vị trí thủ công ghi đè hoặc xóa được trường NFO đã có. Bảng kết quả hiển thị ID tập TMDb và TVDB, và thích ứng chênh lệch vị trí phát chủ đề sáng tối.
- v3.1.0: sửa thủ công hỗ trợ trực tiếp chỉ định vị trí phát hoặc ghi đè kết quả truy vấn TVDB. Chi tiết quét hiển thị "chờ sửa" và ID tập TMDb chọn sao chép được.
- v3.0.1: tập TVDB trả 404 gỡ bộ nhớ đệm ánh xạ tự động TMDb tương ứng, lần chạy sau tự động truy vấn lại.
- v3.0.0: bản đầu hỗ trợ bổ sung tự động vị trí phát tập đặc biệt Season 0, xem trước và sửa NFO tồn tại, ánh xạ thủ công và bộ nhớ đệm bền vững.
