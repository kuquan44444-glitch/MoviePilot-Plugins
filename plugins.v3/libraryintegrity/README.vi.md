# Kiểm tra tính toàn vẹn thư viện phim

Kiểm tra thư viện phim thiếu tập, phiên bản cùng mùa không nhất quán và vấn đề nhiều file, kết quả hiển thị dạng báo cáo. Dữ liệu đến từ Emby hoặc thư mục cục bộ plugin trực tiếp quét. Plugin chỉ đọc Emby, file cục bộ, NFO và dữ liệu TMDB, không sửa, không xóa bất kỳ file nào, cũng không tự động đăng ký theo dõi hoặc nâng phiên bản.

## Nội dung kiểm tra

| Phân loại | Mô tả |
| --- | --- |
| Thiếu tập | So với tập đã phát sóng trên TMDB (phát sóng vượt số ngày đệm mới tính; TMDB chưa điền ngày nhưng xếp trước tập đã phát sóng cũng tính), mặc định không kiểm tra mùa 0; mùa đó trong MoviePilot có đăng ký theo dõi thì ghi trạng thái đăng ký theo dõi (chỉ đọc đăng ký theo dõi, không tạo mới hoặc sửa) |
| Lệch phiên bản | Mỗi mùa lấy phiên bản đa số làm chuẩn, báo cáo tập đơn lẻ lệch độ phân giải, mã hóa, HDR v.v.; không có đa số thì báo cáo phân bố |
| Nhiều file | Cùng một tập hoặc cùng một phim có nhiều phiên bản, hoặc nhiều mục chỉ tới cùng một tập/phim; file phân đoạn của cùng một tập như Part1/Part2, CD1/CD2 tính một phiên bản |
| Xung đột đánh số | Mỗi mùa một mục: số mùa tập trong thư viện không tồn tại trên TMDB, thiếu số mùa tập, hoặc số mùa tập NFO và Emby (thư mục cục bộ là tên file) ghi không nhất quán; kèm gợi ý xử lý |
| Không đối chiếu được | Phim bộ không có ID TMDB, truy vấn TMDB thất bại hoặc đọc tập đơn lẻ thất bại, nghĩa là chưa kiểm tra chứ không phải không có vấn đề; phim đánh số trong thư viện không nhất quán TMDB, tập giữ chỗ không tiêu đề TMDB bổ sung sau cuối mùa của phim đã kết thúc cũng thuộc loại này, không trực tiếp báo thiếu tập |
| Gợi ý AI | Gợi ý ánh xạ đánh số hoặc danh tính đã qua kiểm tra quy tắc, chờ tiếp nhận (cần bật gợi ý AI) |

## Nguồn dữ liệu

- **Emby**: dùng Emby đã cấu hình trong MoviePilot, plugin không lưu riêng địa chỉ và khóa. Đọc ID TMDB tập đơn lẻ, luồng media và thông tin nhiều phiên bản; đọc NFO khi Emby và MoviePilot thấy đường dẫn khác nhau, cần cấu hình ánh xạ đường dẫn.
- **Thư mục cục bộ**: không qua máy chủ media trực tiếp duyệt, phù hợp thư mục chưa thêm vào Emby. Khuyến nghị chỉ điền thư mục Emby chưa bao phủ, tránh cùng nội dung bị báo hai lần.
  - Danh tính phim bộ lần lượt lấy từ `tvshow.nfo`, dấu `{tmdbid=…}` trong tên thư mục, hồ sơ sắp xếp MoviePilot.
  - File tập đơn lẻ nhận diện theo số mùa tập trong tên file. Thư mục mùa gồm `Season 1`, `S01`, `第一季` (mùa 1 tiếng Trung), `Specials`, thư mục chứa `season.nfo`, và thư mục con đặt tên tùy chỉnh dưới thư mục phim bộ (ví dụ tên phần truyện); thư mục `extras`, `trailers` v.v. sẽ bỏ qua.
  - Cùng phim bộ TMDB phân tán nhiều thư mục (ví dụ trước sau đổi tên mỗi nơi một bản) thì gộp đối chiếu, nhiều file cùng một tập làm nhiều phiên bản.
  - Phim có `tvshow.nfo` nhưng chưa có bất kỳ file tập nào cũng đối chiếu, cả mùa chưa tải sẽ báo thiếu tập.
  - strm chỉ đọc chuỗi địa chỉ trong file dùng phân tích tên file, không yêu cầu file từ xa.
  - Tùy chọn đọc thông tin media video cục bộ (ưu tiên `ffprobe`, tiếp theo `mediainfo`, image chính thức MoviePilot kèm `ffprobe`). Kết quả đệm theo kích thước file và thời gian sửa đổi, file không đổi không đọc lại; mỗi vòng số file đọc mới có giới hạn trên, còn lại để vòng sau.

## Cách phán đoán

- **Khớp theo ID TMDB tập đơn lẻ**: NFO tập đơn lẻ MoviePilot lấy thông tin media ghi ID TMDB của chính tập đó, Emby đọc xong lưu trong ProviderIds. Plugin ưu tiên so theo ID tập, không chịu ảnh hưởng chênh lệch đánh số như nhóm tập, số tập tuyệt đối; ID tập thiếu hoặc không hợp lệ (gồm ID phim bộ NFO bản cũ ghi nhầm) mới quay về khớp theo số mùa tập, và áp dụng ánh xạ đánh số đã tiếp nhận.
- **Nguồn thông tin phiên bản** (theo độ tin cậy): luồng media Emby hoặc thông tin media cục bộ → streamdetails trong NFO Emby tạo → tên file → tên file trong địa chỉ strm. Chiều không lấy được ghi chưa biết, không tham gia so sánh.

## Gợi ý AI

Cần bật trợ lý AI trong cài đặt hệ thống, và trong plugin bật "Bật gợi ý AI". AI chỉ đưa giả thuyết, không trực tiếp phán đoán thiếu tập:

- **Ánh xạ đánh số**: phim bộ tồn tại tập không đối ứng được theo số mùa tập (ví dụ anime đánh số theo số tập tuyệt đối), AI đưa ánh xạ như `thư viện S1E13-E24 đối ứng TMDB từ S2E1`. Chỉ ánh xạ giảm được số tập không đối ứng, không khiến nhiều mục va vào cùng một tập, và ngày phát sóng tập TMDB ánh xạ tới đại thể nhất quán ngày phát sóng đầu trong thư viện (Emby hoặc NFO ghi) (chênh trong 14 ngày không ít hơn 70%) mới xuất hiện trong báo cáo; trong thư viện không có ngày phát sóng đầu thì không đối chiếu ngày được, gợi ý sẽ ghi rõ. Ánh xạ AI tiện tay đưa ra chỉ liên quan tập vốn đối ứng được sẽ bị lược bỏ, không ảnh hưởng kiểm tra ánh xạ còn lại.
- **Chọn danh tính**: phim bộ thiếu ID TMDB, plugin trước tiên tìm ứng viên trên TMDB, AI chỉ chọn từ ứng viên. Chỉ khi ít nhất 80% tập trong thư viện tìm được đối ứng theo số mùa tập trong phim đã chọn mới xuất hiện trong báo cáo.
- **Tóm tắt báo cáo**: tùy chọn, đính kèm thông báo và đầu trang báo cáo.

Số lần gọi không đặt giới hạn trên. Tại trang báo cáo nhấn "Tiếp nhận" sẽ ghi gợi ý vào quy tắc "Ánh xạ đánh số" hoặc "Chỉ định danh tính", quét sau trực tiếp theo quy tắc thực hiện, không gọi AI nữa; nhấn "Phớt lờ" xong phạm vi đó không yêu cầu AI nữa. Tiêu đề, tên file v.v. dữ liệu làm nội dung không tin cậy truyền cho mô hình, đầu ra mô hình phải phù hợp cấu trúc cố định và qua kiểm tra ở trên.

Câu trả lời AI đệm theo "phần trong thư viện cần phán đoán": ánh xạ đánh số xem số tập thư viện không đối ứng được, chọn danh tính xem phim bộ và ứng viên. Phần này không đổi thì không yêu cầu lại:

- Câu trả lời qua kiểm tra trực tiếp dùng tiếp, mỗi lần quét vẫn theo dữ liệu TMDB hiện tại kiểm tra lại, không còn đúng thì lần sau yêu cầu lại.
- Câu trả lời chưa qua kiểm tra 30 ngày không yêu cầu lại, nguyên nhân ghi nhật ký plugin, hết hạn yêu cầu lại một lần; trong thời gian đó mỗi lần quét vẫn theo quy tắc hiện tại đối chiếu lại, nay qua được sẽ khôi phục hiển thị.
- Thất bại như yêu cầu quá thời gian, định dạng sai không đệm, lần quét sau yêu cầu bình thường.

## Quy tắc

- **Quy tắc phớt lờ**: mỗi dòng một quy tắc, định dạng `[loại@]tmdb:ID[:Smùa[Etập]]`, loại tùy chọn `missing`, `version`, `duplicate`, `conflict`, `unchecked`, `suggestion`.
- **Ánh xạ đánh số**: `tmdb:ID S1E13-E24 => S2E1`.
- **Chỉ định danh tính**: `emby:máy chủ/ID mục => tmdb:ID` hoặc `local:thư mục => tmdb:ID`.

```text
tmdb:1399                    # phớt lờ toàn bộ vấn đề của cả phim
missing@tmdb:1399:S0         # chỉ phớt lờ thiếu tập mùa 0
version@tmdb:1399:S2         # chỉ phớt lờ lệch phiên bản mùa 2
duplicate@tmdb:1399:S1E5     # chỉ phớt lờ nhiều file S01E05
```

## Lưu dữ liệu

Báo cáo quét lưu tại `report.json` trong thư mục dữ liệu plugin, bộ nhớ đệm mùa tập TMDB, thông tin media cục bộ và câu trả lời AI (`ai_cache.json`) cũng tại thư mục đó. Báo cáo mỗi lần quét đều ghi đè, lỗi trong quét đồng thời ghi nhật ký plugin.

Chu kỳ quét định kỳ phân tích theo crontab chuẩn, trường thứ trong tuần 0 và 7 đều biểu thị Chủ nhật (mặc định `0 3 * * 0` là mỗi Chủ nhật 3 giờ). Báo cáo bản cũ lưu trong bảng dữ liệu plugin sẽ tự động chuyển đổi khi plugin khởi động.

## Giao diện và trợ lý AI

Giao diện đều cần đăng nhập (`bear`), trả về `{success, message, data}`:

- `POST /api/v1/plugin/LibraryIntegrity/scan`: lập tức quét một lần.
- `POST /api/v1/plugin/LibraryIntegrity/ignore`: thêm quy tắc phớt lờ, thân yêu cầu `{"key": "tmdb:1:S1", "type": "missing"}`.
- `POST /api/v1/plugin/LibraryIntegrity/adopt`: tiếp nhận quy tắc, thân yêu cầu `{"kind": "mapping", "rule": "tmdb:5 S1E13-E24 => S2E1"}`.
- `GET /api/v1/plugin/LibraryIntegrity/report`: báo cáo gần nhất và vấn đề sau khi áp dụng quy tắc phớt lờ.

Plugin bật sẽ đăng ký công cụ chỉ đọc `query_library_integrity` cho trợ lý AI, có thể trực tiếp hỏi "phim nào thiếu tập", "phiên bản một phim có nhất quán không" v.v. Công cụ đó chỉ đọc báo cáo gần nhất, không kích hoạt quét hoặc sửa quy tắc.
