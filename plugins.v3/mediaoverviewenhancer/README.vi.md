# Tăng cường giới thiệu phim (MediaOverviewEnhancer)

Plugin MoviePilot V3: viết giới thiệu phim chi tiết hơn, để mỗi tập phim bộ đều có giới thiệu độc lập, và hỗ trợ tạo giới thiệu tiếng Trung cho MV (video nhạc); kết quả ghi về Emby và khóa trường, tránh bị lấy thông tin media sau ghi đè.

## Chức năng

- **Mở rộng giới thiệu phim điện ảnh**: giới thiệu tiếng Trung TMDB ưu tiên;tư liệu không đủ theo cấu hình dịch giới thiệu tiếng Anh, hoặc do AI theo ngữ cảnh mở rộng tới số chữ mục tiêu.
- **Giới thiệu độc lập từng tập phim bộ**: mỗi tập dùng thông tin tập của chính nó (tiêu đề tập / ngày phát sóng / giới thiệu tập TMDB) tạo riêng, không còn cả mùa dùng chung một đoạn giới thiệu; có thể bỏ qua tập đặc biệt.
- **Giới thiệu MV** (từ v1.2.0): MV không có mục TMDB / IMDb, đổi thành từ tên file phân tích nghệ sĩ / tên bài / năm / dấu phiên bản làmtư liệu, do AI tạo giới thiệu tiếng Trung; câu lệnh mang ràng buộc cứng, và sẽ loại bỏ cả câu mô tả kỹ thuật như chất lượng hình, mã hóa lẫn vào vănnội dung.
- **Ba cách chạm tới**: sắp xếp vào thư viện xong tự động bổ sung (đặt trì hoãn được), trang chi tiết plugin thủ công chạy thử / thực hiện hàng loạt, quét bổ sung thiếu định kỳ.
- **Đẩy thông báo** (từ v1.3.0): tác vụ kết thúc có thể thông báo thống kê thành công / bỏ qua / thất bại; có mục thất bại nhắc riêng; có thể bật thời gian cố định mỗi ngày (ví dụ 21:00) tổng hợp số mục xử lý thành công hôm đó.
- **Thông tin diễn viên MV** (từ v1.4.0): MV trong Emby là mục video, không dữ liệu diễn viên TMDB, plugin sẽ ghi nghệ sĩ phân tích từ tên file vào khu vực "Diễn viên" (People) của mục, tên vai tùy chỉnh được (mặc định "Hát"), và khóa cùng trường `Cast` của Emby, tránh lấy thông tin media sau ghi đè; mục diễn viên đã có sẽ giữ, không thêm lặp. MV giới thiệu đã đạt chuẩn, chỉ thiếu diễn viên cũng bổ sung diễn viên, không cần viết lại giới thiệu.
- **File siêu dữ liệu NFO** (từ v1.7.0): giới thiệu và diễn viên MV có thể đồng thời ghi vào **`.nfo` cùng tên video**, cho Kodi / Jellyfin / Emby / Infuse v.v. máy khách đọc NFO sử dụng; chỉ thêm file văn bản, không sửa bản thể video (không ảnh hưởng liên kết cứng và seed). Ánh xạ đường dẫn mặc định `/media/:/medias/media/`, sửa trong cấu hình được.
- **Ảnh đại diện diễn viên** (từ v1.8.0): tự động truy vấn ảnh đại diện diễn viên (**TMDB → Wikidata → Wikipedia**), ghi vào ảnh đại diện nhân vật Emby, và làm `<actor><thumb>` ghi vào NFO (chỉ tới hình đã tải cục bộ được); kết quả truy vấn đệm bền vững, không yêu cầu lặp giao diện bên ngoài.
- **Tách nghệ sĩ hợp tác** (từ v1.9.1):ghi tên danh hợp tác như `A & B`, `A feat. B`, `A、B` sẽ tách thành nghệ sĩ đơn,từng người ghi danh và lần lượt lấy ảnh đại diện (tên tổ hợp cả chuỗi không phải người tự nhiên, tra không được hình nhân vật); nghệ danh bản thân chứa dấu phân cách (ví dụ `AC/DC`, `Earth, Wind & Fire`) giữ nguyên, không tách.
- **Tự kiểm tra bổ sung thiếu** (từ v1.9.0): NFO thiếu / giới thiệu không nhất quán / thiếu diễn viên / thiếu ảnh đại diện, và diễn viên Emby đã ghi nhưng thiếu ảnh đại diện nhân vật, đều nhận diện là chờ xử lý; thêm chế độ "chỉ bổ sung NFO/ảnh đại diện", chỉ sửa sản phẩm phái sinh, không viết lại giới thiệu.
- **Thất bại truy vết thử lại được** (từ v1.9.0): gọi mô hình lớn thất bại không tính "bỏ qua" nữa, mà vào danh sách thất bại (gồm nguyên nhân và số lần), theo cấu hình làm thử lại lùi mũ, và hỗ trợ một chạm thử lại mọi mục thất bại.
- **Sao lưu và khôi phục giới thiệu cũ** (từ v1.9.0): trước ghi lưu giới thiệu cũ và trạng thái khóa (mặc định giữ 30 ngày), trang chi tiết khôi phục đơn mục hoặc khôi phục vòng gần nhất được, vănnội dung AI lệch hướng khôi phục được.
- **Cổng chất lượng** (từ v1.9.0): tỷ lệ tiếng Trung quá thấp (nghi chưa dịch), vẫn mô tả chất lượng hình/mã hóa, giới thiệu quá khuôn mẫu sẽ phán thất bại, không ghi thư viện media.
- **Dự phòng tiêu đề phim điện ảnh** (từ v1.9.0): phim điện ảnh thiếu định danh TMDB, cũng theo "tiêu đề + năm" khớp nghiêm ngặt TMDB (trước đây công tắc đó chỉ hiệu lực phim bộ).
- **Tăng cường chạy thử** (từ v1.9.0): tạo được 1-5 vănnội dung mẫu (không ghi), lọc theo nguồn, cưỡng chế làm lại đơn mục.
- **Nguồn dữ liệu thành viên và chế độ tên** (từ v1.6.0): nguồn dữ liệu thành viên chọn **MusicBrainz / Wikidata / hợp cả hai** (Wikidata kèm tên thành viên tiếng Trung, MusicBrainz bao phủ rộng hơn); cách hiển thị tên thành viên chọn **dịch tiếng Trung / tên gốc / tiếng Trung+tên gốc** (ví dụ tên tiếng Trung kèm (CL)).
- **Thành viên nhóm MV** (từ v1.5.0): danh sách thành viên nhóm lấy từ **MusicBrainz**, cùng tên nhóm ghi vào diễn viên được; tên vai thành viên mặc định "Thành viên"; kết quả truy vấn đệm bền vững, tránh yêu cầu lặp giao diện bên ngoài.
- **Ghi an toàn**: khi ghi cả mục ghi về và tự động đọc lại kiểm tra (không xóa tên / số tập); giới thiệu ghi xong gộp vào `LockedFields`, Emby lấy thông tin media sau không ghi đè.
- **Tiến độ thấy được**: trang chi tiết xem danh sách chờ xử lý, thống kê thành công / bỏ qua / thất bại và hồ sơ xử lý, một chạm xóa hồ sơ được.
- **Bộ ba chất lượng** (từ v1.13.0): chấm điểm mùi AI (câu sáo rỗng đầu câu, mật độ từ nối, độ đều độ dài câu, đoạn lặp, kếtcuối tổng kết), kiểm tra tên người ảo giác (giới thiệu xuất hiện tên nghi ngoài bảng diễn viên phán thất bại), ngưỡng tương tự xuyên tập (cùng mùa mặc định 0.85 phán trùng và viết lại).
- **Sửa phán nhầm tên người và tự động hạ cấp viết lại** (từ v1.14.0): kiểm tra tên người tiếng Trung đổi thành ba bảo hiểm "phải mang ngữ cảnh đóng vai + họ thường gặp mở đầu + dung sai tương tự tên diễn viên", tên xuất hiện trong nguyên văntư liệu trực tiếp cho qua, không coi cụm thường thành tên bịa nữa; cổng chất lượng thất bại xong trước tiên dùng câu lệnh bảo thủ "cấm tên người / cấm tiết lộ / cấmcâu sáo rỗng" tự động viết lại một lần và kiểm tra lại, vẫn không qua mới vào danh sách thất bại (tắt được).
- **Khám sức khỏe giới thiệu tồn tại** (từ v1.14.0): với **giới thiệu đã có** thư viện media làm quét chỉ đọc (nội dung bản cũ ghi, sửa thủ công, plugin khác ghi đều bao phủ), kiểm tra giới thiệu thiếu / quá ngắn, từ kỹ thuật, mở đầu khuôn mẫu, mùi AI nặng và cùng mùa trùng, tại trang chi tiết liệt kê danh sách chất lượng thấp; chọn xong theo lô viết lại được, viết lại vẫn đi cổng chất lượng và thử lại thất bại. Bản thân quét không gọi mô hình lớn, không ghi thư viện media.
- **Phân loại thất bại và thống kê chi phí** (từ v1.13.0): thất bại theo "thiếutư liệu / mô hình lớn giới hạn tần suất / trả trống / bất thường gọi / cổng chất lượng / ghi thất bại / NFO" phân loại thống kê; trang hiển thị số lần gọi mô hình lớn hôm đó, tốn thời gian trung bình, tỷ lệ thành công và tỷ lệ trả trống.
- **Nhịp tự thích ứng** (từ v1.13.0): đặt khoảng tối thiểu hai lần gọi được; vòng trước xuất hiện giới hạn tần suất, đồng thời vòng này tự động giảm một bậc.
- **Làm đẹp tiêu đề tập** (từ v1.13.0): tiêu đề giữ chỗ như "Tập 3 / Episode 3" viết lại thành tiêu đề ngắn tổng quát tập đó, đồng thời ghi Emby `Name` và NFO, giới hạn "chỉ tiêu đề giữ chỗ" hoặc "toàn bộ viết lại" được.
- **Chỉ bổ sung tiêu đề tập** (từ v1.13.1): "Đối tượng xử lý" trang chi tiết thêm chế độ đó, chỉ thu thập tập tiêu đề giữ chỗ, chỉ ghi Emby `Name` (và NFO tùy chọn), **hoàn toàn không đọc, không viết lại giới thiệu**; chạy thử trực tiếp xem trước tiêu đề sẽ viết lại. Dùng sửa vấn đề "muốn làm đẹp tiêu đề lại bị ép viết lại cả đoạn giới thiệu".
- **Giới thiệu cả phim / cả mùa** (từ v1.13.0): ngoài phim điện ảnh và tập, còn bổ sung Overview của Series và Season, hỗ trợ hai chế độ "mở rộng nguyên văn TMDB" và "hoàn toàn AI tạo".
- **Giới thiệu diễn viên** (từ v1.13.0): cho diễn viên, đạo diễn phim điện ảnh / phim bộ bổ sung giới thiệu tiểu sử TMDB, ghi mục nhân vật Emby.
- **Mẫu phong cách văn** (từ v1.13.0): bốn phong cách hướng tư liệu khách quan / hướng kể cốt truyện / hướng phê bình phim / hướng tuyên truyền, thêm công tắc tiết lộ.
- **Mẫu ghi trực tiếp** (từ v1.13.0): mẫu chạy thử tạo chọn một mục trực tiếp ghi được, không cần chạy lại cả lô.
- **Mở rộng NFO** (từ v1.13.0): phim điện ảnh và tập cũng ghi NFO cùng tên, NFO đã tồn tại dùng gộp tại chỗ, chỉ cập nhật giới thiệu / tiêu đề / số mùa tập, giữ trường gốc.
- **Ảnh đại diện bảo thủ** (từ v1.13.0): nhân vật đã có ảnh đại diện mặc định không ghi đè; quét tăng lượng giới hạn "chỉ chưa khóa" "chỉ giới thiệu giữ chỗ" được.
- **Hỗ trợ Jellyfin** (từ v1.13.0): API Emby và Jellyfin cùng cấu trúc, máy chủ Jellyfin trong cấu hình cũng đọc ghi được.

## Nguyên lý hoạt động

1. Qua dịch vụ máy chủ media MoviePilot kết nối Emby, theo máy chủ và thư viện media bạn chọn đọc mục.
2. Theo định danh mục (TMDB / IMDb) lấy siêu dữ liệu, ưu tiên tạo là: **giới thiệu tiếng Trung TMDB → dịch tiếng Anh → AI tạo** (từng loại sửa chế độ trong cấu hình được).
3. Ghi dùng DTO đầy đủ ghi về: bổ sung `ProviderIds`, loại `UserData`, gộp `Overview` vào `LockedFields`, ghi xong tự động đọc lại kiểm tra.
4. Kiểm tra trùng: mục giới thiệu đã có đạt số chữ mặc định bỏ qua, chọn "Cưỡng chế viết lại" mới làm lại; giới thiệu tập cùng mùa trùng (thiếutư liệu) tự động đổi dùng AI tạo được.
5. **Bảo vệ chi phí**: đối tượng xử lý chọn "Toàn bộ" lúc **không gồm MV**, tránh một lần tạo lượng gọi mô hình lớn lớn; xử lý MV phải chọn rõ "Chỉ MV".

## Sử dụng

1. Trang "Cài đặt" bật plugin, chọn máy chủ media cần xử lý (để trống biểu thị mọi Emby đã cấu hình);
2. Mở trang chi tiết plugin, đặt "Đối tượng xử lý" thành `Toàn bộ / Chỉ phim điện ảnh / Chỉ phim bộ / Chỉ MV`, trước tiên nhấn "**Chạy thử (không ghi)**" đối chiếu danh sách mục sẽ xử lý, khi cần nhấn "**Tạo 2 mẫu**" xác nhận chất lượng vănnội dung;
3. Xác nhận xong nhấn "**Thực hiện ngay**", đang chạy tùy lúc "Dừng", kết thúc tại trang xem thống kê; bổ sung thiếu NFO / ảnh đại diện MV chọn "**Chỉ bổ sung NFO/ảnh đại diện**", không viết lại giới thiệu;
4. Cần bổ sung thiếu dài hạn trong cài đặt điền "Bổ sung thiếu định kỳ (giờ)", cũng dùng "Vào thư viện xong tự động bổ sung" kích hoạt khi sắp xếp hoàn thành (đặt giây trì hoãn được, chờ Emby lấy thông tin media hoàn thành rồi ghi).

## Mục cấu hình

| Nhóm | Cấu hình | Mô tả |
| --- | --- | --- |
| Chung | Bật plugin | Công tắc tổng |
| Chung | Máy chủ media / thư viện media | Phạm vi xử lý, để trống biểu thị toàn bộ |
| Chung | Vào thư viện xong tự động bổ sung / trì hoãn (giây) | Sự kiện sắp xếp hoàn thành kích hoạt, trì hoãn chờ Emby lấy thông tin media |
| Chung | Bổ sung thiếu định kỳ (giờ) | 0 biểu thị tắt; lớn hơn 0 theo khoảng quét bổ sung thiếu |
| Chung | Số ngày quét tăng lượng | 0 biểu thị toàn thư viện; lớn hơn 0 chỉ xử lý phim điện ảnh/phim bộ vào thư viện N ngày gần nhất |
| Phim điện ảnh | Công tắc / chế độ / số chữ tối thiểu / số chữ mục tiêu | Chế độ: mở rộng (tiếng Trung TMDB→dịch→AI) / chỉ dịch / chỉ AI |
| Phim bộ | Công tắc / chế độ / số chữ tối thiểu / số chữ mục tiêu | Chế độ: tự động (giới thiệu tập TMDB ưu tiên) / chỉ TMDB / chỉ AI |
| Phim bộ | Luôn viết lại / bỏ qua tập đặc biệt | Giới thiệu tập có vô điều kiện viết lại, có bỏ qua SP hay không |
| MV | Công tắc / thư viện media / số chữ / ghi diễn viên / tên vai / tách nghệ sĩ hợp tác / thành viên nhóm / vai thành viên / chế độ tên thành viên / nguồn dữ liệu thành viên / NFO / tự kiểm tra | Tên thư viện mặc định `mv`, chỉ hiệu lực "Chỉ MV"; diễn viên ghi Emby `People` (khóa `Cast`), tùy chọn ghi `.nfo` cùng tên; tách nghệ sĩ hợp tác tách `A & B` thành nghệ sĩ đơn lần lượt lấy ảnh đại diện; tự kiểm tra bổ sung NFO và ảnh đại diện thiếu |
| MV | Phần tử gốc NFO / ánh xạ đường dẫn | `movie` tương thích thư viện video Emby/Kodi, `musicvideo` cho thư viện video nhạc Kodi; ánh xạ hỗ trợ nhiều nhóm phân cách dấu chấm phẩy |
| Nguồn dữ liệu | Dịch giới thiệu ngoại văn / thiếu lúc AI tạo / thiếutư liệu lúc đổi dùng AI / không định danh TMDB lúc theo tiêu đề tìm (phim điện ảnh + phim bộ) | Quyết định chuỗi dự phòng |
| Chất lượng | Cổng chất lượng / giới hạn dưới tỷ lệ tiếng Trung / số lần thử lại mô hình lớn / số ngày giữ sao lưu / giới hạn trên số sao lưu | Chặn vănnội dung chưa dịch hoặc rỗng, thất bại thử lại được, giới thiệu cũ khôi phục được |
| Ghi | Kiểm tra trùng / khóa giới thiệu / cưỡng chế viết lại | Khóa sẽ ghi `LockedFields` của Emby |
| Chạy | Số đồng thời / giới hạn trên một lần / lối vào thanh bên | Đồng thời mặc định 2, một lần mặc định tối đa 200 mục |
| Thông báo | Thông báo tác vụ hoàn thành / nhắc thất bại / tổng hợp mỗi ngày + thời gian | Thông báo đi kênh tin nhắn MP đã cấu hình; tổng hợp mỗi ngày thống kê kết quả từ 0 giờ hôm đó |
| Tăng cường chất lượng | Cổng mùi AI / điểm thấp nhất / kiểm tra tên người / ngưỡng tương tự | Mùi AI thấp hơn ngưỡng, xuất hiện tên nghi bịa hoặc tương tự cùng mùa vượt ngưỡng phán thất bại, không ghi |
| Phong cách văn | Mẫu phong cách văn / cho phép tiết lộ | Hướng tư liệu khách quan, hướng kể cốt truyện, hướng phê bình phim, hướng tuyên truyền; mặc định cấm tiết lộ kết cục |
| Tiêu đề tập | Công tắc / chế độ / số chữ tối đa | Chỉ tiêu đề giữ chỗ hoặc toàn bộ viết lại; tiêu đề đồng thời ghi Emby Name và NFO; trang chi tiết chọn "Chỉ bổ sung tiêu đề tập" chỉ sửa tiêu đề, không động giới thiệu |
| Cả phim cả mùa | Công tắc cả phim / công tắc cả mùa / chế độ / số chữ tối thiểu / số chữ mục tiêu | Bổ sung Overview của Series và Season |
| Diễn viên | Công tắc giới thiệu / giới hạn trên độ dài | Cho diễn viên, đạo diễn bổ sung giới thiệu tiểu sử TMDB |
| Mở rộng NFO | NFO phim điện ảnh / NFO tập | NFO đã tồn tại gộp tại chỗ, giữ trường khác |
| Chạy | Ảnh đại diện chỉ thiếu lúc ghi / chỉ chưa khóa / chỉ giới thiệu giữ chỗ / khoảng gọi tối thiểu / giới hạn tần suất tự thích ứng | Ghi bảo thủ và kiểm soát nhịp |

## Điều kiện tiên quyết

- MoviePilot **V3 (≥ 3.0.0)**
- Đã cấu hình máy chủ media **Emby** (đích ghi về; xác nhận đường dẫn thư viện media dưới máy chủ đó MoviePilot đọc được)
- Dùng "Dịch" hoặc "AI tạo" cần **cấu hình LLM** của MoviePilot dùng được

## Cài đặt

Trong "Cài đặt → Địa chỉ chợ plugin" của MoviePilot thêm địa chỉ kho này:

```
https://github.com/jxxghp/MoviePilot-Plugins
```

Sau đó tại trang "Plugin" làm mới chợ, tìm "Tăng cường giới thiệu phim" là cài được.

## Phiên bản

- v1.14.0: sửa phán nhầm ảo giác tên người tiếng Trung (mang ngữ cảnh đóng vai + họ thường gặp mở đầu + dung sai tương tự tên diễn viên + danh sách trắng nguyên văntư liệu), và thêm viết lại bảo thủ tự động sau cổng chất lượng thất bại (cấm tên người / cấm tiết lộ / cấmcâu sáo rỗng, vẫn không qua mới vào danh sách thất bại, tắt được).
- v1.13.1: thêm chế độ bảo trì "Chỉ bổ sung tiêu đề tập": chỉ viết lại tiêu đề giữ chỗ (Emby `Name` + NFO tùy chọn), không đọc, không viết lại giới thiệu; "Đối tượng xử lý" trang chi tiết thêm tùy chọn đó, chạy thử trực tiếp xem trước tiêu đề.
- v1.13.0: mở rộng chất lượng và chức năng: bộ ba chất lượng (cổng chấm điểm mùi AI, kiểm tra tên người ảo giác, ngưỡng tương tự xuyên tập), phân loại nguyên nhân thất bại và thống kê gọi mô hình lớn hôm đó (số lần / tốn thời gian / trả trống / giới hạn tần suất), khoảng gọi tối thiểu và giới hạn tần suất tự thích ứng giảm đồng thời, làm đẹp tiêu đề tập (ghi Emby Name và NFO), giới thiệu cả phim / cả mùa, giới thiệu tiểu sử diễn viên, mẫu phong cách văn và công tắc tiết lộ, mẫu chạy thử đơn mục ghi trực tiếp, ghi NFO mở rộng tới phim điện ảnh và tập (gộp tại chỗ giữ trường gốc), ảnh đại diện nhân vật mặc định chỉ thiếu lúc ghi, lọc tăng lượng thêm "chỉ chưa khóa" "chỉ giới thiệu giữ chỗ", hỗ trợ Jellyfin.
- v1.11.0: tăng cường chất lượng giới thiệu:
  **Dịch quá ngắn tự động bổ viết** — giới thiệu tiếng Anh chỉ một hai câu, kết quả dịch trực tiếp thường xa thấp hơn số chữ mục tiêu, đường `translate` sẽ khi bản dịch ngắn hơn 60% mục tiêu bổ viết một lần (theo câu lệnh mở rộng, vẫn chịu ràng buộc cổng chất lượng, bổ viết thất bại hoặc ngắn hơn giữ bản dịch gốc); dịch tập cũng khi thấp hơn ngưỡng "thấp hơn số chữ đó mới xử lý" bổ viết.
  **Ngưỡng xử lý tập mặc định 40 → 80 chữ** (cấu hình tồn tại không ảnh hưởng, điều chỉnh tại trang plugin được), để "giới thiệu ngắn 40~80 chữ" cũng vào phạm vi xử lý.
  **Mục thiếu định danh TMDB đưa gợi ý thao tác được**: nhật ký tổng hợp bỏ qua mang tên mấy mục đầu, tiện trong Emby bổ định danh rồi chạy lại, không chỉ thấy một con số.
  **Không ghi văn bản trống thành cập nhật nữa**: phương án chỉ đưa gợi ý "sẽ dịch / sẽ mở rộng" tính bỏ qua, thống kê tỷ lệ thành công chính xác hơn. **Mô hình lớn trả nội dung trống cảnh báo riêng**, phân biệt bất thường gọi.
- v1.10.0: quản trị đồng thời và hiệu năng: file trạng thái đổi thành **file tạm độc lập + khóa IO ghi đĩa nguyên tử**, thực hiện đồng thời không thể lẫn nhau cắt ngắn ghi hỏng `state.json`; bổ sung ảnh đại diện diễn viên đổi thành **ghi đĩa tiết lưu**, không mỗi ảnh đại diện viết lại cả file trạng thái; mỗi vòng tác vụ **dùng lại máy khách Emby** (không từng mục đọc lại cấu hình máy chủ, xây lại máy khách và truy vấn lặp người dùng); chi tiết TMDB thêm bộ nhớ đệm 30 phút, một mùa nhiều tập không kéo lặp cùng phim bộ; giao diện trạng thái khóa lấy ảnh chụp, chạy lô lúc giao diện thăm dò không thể 500; mục liên tục thất bại 3 lần trong quét tự động bỏ qua (thủ công "thử lại thất bại" và cưỡng chế viết lại không giới hạn), tránh tác vụ định kỳ lặp tiêu hao hạn mức AI.
- v1.9.2: quản trị trạng thái và bộ nhớ đệm: file trạng thái đổi thành **ghi nguyên tử** (file tạm + thay thế nguyên tử), phân tích thất bại đổi tên giữ file hỏng, không bị lần ghi sau ghi đè; hồ sơ xử lý giới hạn trên 5000 mục và theo thời gian cắt, đường nóng như ảnh đại diện / truy vấn tiêu đề đổi thành ghi đĩa tiết lưu (tối đa 5 giây một lần), file trạng thái lớn không mỗi lần viết lại cảphần; thêm **bộ nhớ đệm khớp tiêu đề TMDB** (kết quả dương âm giữ 30 ngày), tránh mỗi vòng với cùng lô mục không định danh TMDB yêu cầu lặp; mục thiếutư liệu tiếng Trung đổi thành ghi **danh sách bỏ cuộc và tính bỏ qua** (giới thiệu thay đổi hoặc cưỡng chế viết lại mới thử lại), không mỗi vòng gọi lặp dịch AI; trạng thái trang chi tiết thêm dung lượng file trạng thái, số bỏ cuộc và lỗi gần nhất.
- v1.9.1: tách nghệ sĩ hợp tác:ghi tên danh hợp tác `A & B` / `feat.` v.v. tách thành nghệ sĩ đơn lần lượtghi tên danh và lấy ảnh đại diện, và dọn diễn viên tổ hợp cả chuỗi cũ; đồng thời sửa chất lượng mã hóa viết liền (`1080PX264`), ngoặc vuông nghệ sĩ-bài hát, nhóm nén đuôi dẫn tới phân tích sót.
- v1.9.0: tự kiểm tra bổ sung thiếu (NFO / ảnh đại diện), danh sách thất bại và thử lại, sao lưu và khôi phục giới thiệu cũ, dự phòng tiêu đề phim điện ảnh, cổng chất lượng, phần tử gốc NFO và ánh xạ nhiều đường dẫn, mẫu chạy thử và lọc nguồn, làm lại đơn mục, chi tiết thông báo; sửa mục không MV dùng nhầm dọn vai thành viên.
- v1.8.0: tự động hóa ảnh đại diện diễn viên: ghi MV tự động truy vấn và đặt ảnh đại diện nhân vật Emby (TMDB → Wikidata → Wikipedia), `<actor>` NFO thêm `thumb` / `order` (hỗ trợ đường dẫn hình cục bộ); thêm công tắc "Tự động bổ sung ảnh đại diện diễn viên".
- v1.7.0: giới thiệu và diễn viên MV đồng thời ghi file siêu dữ liệu `.nfo` cùng tên (cho Kodi / Jellyfin / Emby / Infuse đọc), chỉ thêm file văn bản, không sửa bản thể video; hỗ trợ cấu hình ánh xạ đường dẫn máy chủ media tới đường dẫn cục bộ.
- v1.6.0: thành viên MV hỗ trợ nhiều nguồn dữ liệu (MusicBrainz + Wikidata, chọn đơn hoặc lấy hợp) và chế độ tên thành viên (dịch tiếng Trung / tên gốc / tiếng Trung+tên gốc); Wikidata kèm tên thành viên tiếng Trung, thiếu lúc vẫn dùng dịch AI bổ sung.
- v1.5.0: diễn viên MV hỗ trợ thành viên nhóm: danh sách thành viên lấy từ MusicBrainz (loại nhóm mới truy vấn), cùng nhóm ghi vào diễn viên được; tên thành viên ngoại văn dịch AI thành dịch tiếng Trung được; kết quả truy vấn và dịch đệm bền vững, MV đã ghi nhóm thiếu thành viên cũng tự động bổ sung, không viết lại giới thiệu.
- v1.4.0: MV thêm ghi thông tin diễn viên: nghệ sĩ phân tích từ tên file ghi vào khu vực "Diễn viên" (People) mục Emby, tên vai cấu hình được (mặc định "Hát"), cùng giới thiệu khóa và đọc lại kiểm tra được; diễn viên đã có không bị ghi đè hoặc thêm lặp.
- v1.3.0: thêm năng lực đẩy thông báo: thông báo tác vụ hoàn thành, nhắc riêng mục thất bại, tổng hợp thành công thời gian cố định mỗi ngày (ví dụ 21:00); trang cấu hình thêm nhóm "Đẩy thông báo" và thống kê xử lý hôm nay, thanh trạng thái trang chi tiết hiển thị số thành công / thất bại hôm nay.
- v1.2.1: thích ứng đường nhập chính thức V3; sửa truy vấn tiêu đề vượt phạm vi thư viện media, ngoặc nhọn giới thiệu dẫn tới gọi mô hình thất bại, mở rộng phim điện ảnh phớt lờ công tắc dịch, tắt khóa giải khóa trường đã có, giới hạn trên chạy bị yêu cầu ghi đè, và nạp lại hủy xong tiếp tục ghi vấn đề; trì hoãn vào thư viện theo cấu hình chờ đầy đủ, bận lúc giữ hàng đợi; MV hỗ trợ chọn rõ thư viện video gia đình và mục MusicVideo / Video.
- v1.2.0: thêm giới thiệu MV (video nhạc); thêm đối tượng xử lý "Chỉ MV" và nhóm cấu hình "Giới thiệu MV"; câu lệnh thêm ràng buộc cứng và thêm lọc cả câu từ kỹ thuật (vănnội dung không xuất hiện mô tả chất lượng hình / mã hóa nữa); "Toàn bộ" không gồm MV
- v1.1.0: sửa ghi Emby xóa tên / số tập vấn đề (cả mục ghi về + ghi xong đọc lại kiểm tra); thêm công tắc "thiếutư liệu hoặc cùng mùa trùng lúc đổi dùng AI tạo" "phim bộ không định danh TMDB lúc theo tiêu đề tìm dự phòng"; thu thập ứng viên đổi thành bao phủ toàn thư viện, sửa mục đuôi thư viện lớn sót quét
- v1.0.0: phiên bản ban đầu, mở rộng phim điện ảnh + giới thiệu độc lập tập ghi về Emby, giao diện liên kết UI

## Lưu ý

- Plugin sẽ **sửa trường giới thiệu trong Emby** (và khóa). Khuyến nghị lần đầu trước tiên trên ít media dùng "Chạy thử" xác nhận hiệu quả, rồi quyết định có thực hiện hàng loạt hay không.
- Nội dung AI tạo dựa siêu dữ liệu và manh mối tên file, mô hình không thấy hình ảnh, vì vậy giới thiệu MV đa số là mô tả cấp "bài hát + phát hành + phong cách".
- Xử lý hàng loạt tiêu hao hạn mức gọi mô hình lớn: chú ý "Số đồng thời" "Giới hạn trên một lần" và chọn rõ "Chỉ MV".
