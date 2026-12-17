# Thư mục tải phim

Trước khi gửi tải, gom các phiên bản tài nguyên khác nhau của cùng một phim điện ảnh hoặc phim bộ vào một thư mục tác phẩm. Cần MoviePilot V3.2.3 hoặc phiên bản mới hơn; mặc định tắt.

Ví dụ, định dạng sắp xếp là:

```jinja2
{{title}} ({{year}}) {tmdb-{{tmdbid}}}/{{title}} - {{videoFormat}}{{fileExt}}
```

Chọn `/downloads` xong, tài nguyên 1080p và 2160p của cùng phim đều gửi tới:

```text
/downloads/Ví dụ (2026) {tmdb-123}
```

Thư mục nội bộ, tên file của chính torrent và cài đặt bố cục trình tải xuống giữ nguyên.

## Cấu hình

1. Trong cài đặt thư mục MoviePilot chuẩn bị thư mục gốc tải xuống.
2. Mở cấu hình plugin này, lần lượt chọn thư mục gốc tải xuống đã có cho phim điện ảnh và phim bộ. Không chọn loại nào thì loại đó không xử lý.
3. Xác nhận định dạng sắp xếp phim điện ảnh, phim bộ hiện tại đã có thư mục tiêu đề tác phẩm, rồi bật plugin.

Chỉ lượt tải chưa chỉ định đường dẫn lưu, hoặc chỉ định rõ chính thư mục gốc đã chọn, mới dùng thư mục gốc plugin chọn để gom nhóm.
Chọn rõ thư mục khác, thư mục con tùy chỉnh hoặc bí danh thư mục thì giữ quy tắc đường dẫn gốc. Plugin không tự động sao chép mọi ưu tiên, khớp phân loại cố định và chiến lược chọn thư mục của máy chủ. Nhiều plugin sửa đường dẫn tải đồng thời bật, kết quả xử lý vẫn theo thứ tự sự kiện sẵn có của máy chủ, khuyến nghị chỉ để một plugin phụ trách bố cục thư mục của cùng lượt tải.

Trong máy chủ hỗ trợ đa phiên bản lưu trữ, thư mục gốc khớp theo danh tính phiên bản ổn định, tên thư mục và đường dẫn, trong cấu hình hiển thị tên tùy chỉnh của tài khoản; tham chiếu loại lưu trữ cũ chỉ khớp phiên bản đầu của loại đó. Hai tài khoản dù đường dẫn giống nhau cũng không thay thế lẫn nhau.
Thư mục bị đổi tên, xóa hoặc đổi đường dẫn xong hãy chọn lại; không tự động đổi dùng thư mục cùng tên. Chức năng đa tài khoản mới cần máy chủ hỗ trợ đa phiên bản đi kèm, máy chủ cũ vẫn giữ hành vi đơn phiên bản gốc.

Công tắc loại và phân loại của thư mục gốc có hiệu lực theo cấu hình hiện tại: chưa giới hạn loại media có thể thêm thư mục loại, chưa cố định phân loại có thể thêm thư mục phân loại, rồi thêm thư mục tác phẩm.

Ví dụ bật thư mục loại và phân loại xong:

```text
/downloads/Phim điện ảnh/Châu Á/Tiếng Trung/Ví dụ (2026) {tmdb-123}
```

## Định dạng sắp xếp hỗ trợ

Plugin chọn đoạn thư mục cuối cùng trước tên file dùng biến tiêu đề, phớt lờ tiền tố trước nó và thư mục mùa sau nó.
Nó dùng lại ngữ cảnh đặt tên máy chủ đã làm sạch, hỗ trợ các biến cấp tác phẩm sau:

- `title`, `en_title`, `original_title`, `title_year`
- `year`
- `tmdbid`, `imdbid`, `doubanid`, `bangumiid`, `anilistid`

Trường thiếu giữ ngữ nghĩa biến chưa định nghĩa của Jinja, có thể dùng `default`, `is defined` hoặc `if` trong đoạn.
Chỉ chọn tác phẩm phim điện ảnh, phim bộ đã nhận diện; nhạc hoặc thiếu tên tác phẩm thì không tiếp quản đường dẫn.

Đoạn thư mục chỉ hỗ trợ các bộ lọc vô hướng và chuỗi xác định sau:
`default`, `d`, `int`, `float`, `abs`, `round`, `string`, `format`, `lower`, `upper`,
`title`, `capitalize`, `trim`, `replace`, `length`, `count`.
Bộ lọc ngẫu nhiên, truy cập thuộc tính và bộ lọc tập hợp (ví dụ `random`, `attr`, `map`, `selectattr`,
`groupby`, `sort`, `join`) không trong phạm vi hỗ trợ, không thể mượn chúng truy cập đối tượng hoặc thay đổi kết quả gom nhóm cùng tác phẩm.

Kiểm tra `is` chỉ hỗ trợ phán đoán theo giá trị: `defined`, `undefined`, `none`, `boolean`, `true`, `false`,
`integer`, `float`, `number`, `string`, `lower`, `upper`, `odd`, `even`, `divisibleby`,
`eq`, `equalto`, `ne`, `gt`, `greaterthan`, `ge`, `lt`, `lessthan`, `le`, `in`.
Không hỗ trợ kiểm tra danh tính đối tượng như `sameas`; so sánh giá trị hai tiêu đề có thể dùng `is equalto` hoặc `==`,
để thư mục cùng sự thật tác phẩm không chịu ảnh hưởng đối tượng chuỗi có dùng lại hay không.

Thư mục tác phẩm không thể phụ thuộc biến tài nguyên như mùa tập, độ phân giải, nhóm phát hành, đối tượng media gốc, cũng không hỗ trợ truy cập đối tượng, gọi hàm, vòng lặp, khối kiểm soát xuyên thư mục hoặc dấu gạch chéo trong biểu thức. Kết quả kết xuất phải là thư mục một cấp không trống, không chứa dấu phân cách đường dẫn, ký tự kiểm soát, ký tự ổ đĩa hoặc nhảy cấp trên; tên thư mục tối đa 255 byte UTF-8, không cắt ngắn lặng lẽ.

Trang cấu hình chỉ kiểm tra cấu trúc mẫu, không dùng ID ví dụ hoặc dữ liệu tác phẩm hư cấu phán đoán mẫu dùng được hay không. Khi tải vẫn theo sự thật media thật kết xuất và kiểm tra thư mục cuối; nếu định dạng trực tiếp chuyển đổi ID thiếu, có thể dùng `default` hoặc `is defined` đặt rõ hành vi khi thiếu, nếu không lượt tải đó sẽ hủy và hiển thị lỗi thực tế.

Ví dụ định dạng phim bộ:

```jinja2
{{title}} ({{year}})/Season {{season}}/{{title}} {{season_episode}}{{fileExt}}
```

Các mùa khác nhau của nó vào cùng thư mục tải `{{title}} ({{year}})`. Nếu định dạng sắp xếp chỉ có tên file, không có thư mục tiêu đề, hãy thêm thư mục tác phẩm trong cấu hình sắp xếp máy chủ trước.

## Lỗi và tác vụ đã có

Bật xong, lượt tải trong phạm vi tác động gặp tham chiếu gốc mất hiệu lực, đọc thư mục thất bại hoặc mẫu không hỗ trợ, sẽ bị hủy trước khi gửi trình tải xuống; trang chi tiết plugin hiển thị nguyên nhân. Lượt tải plugin khác đã hủy giữ nguyên nhân hủy gốc. Tắt plugin là khôi phục hành vi tải gốc của máy chủ.

Plugin này không tạo thư mục, không di chuyển file, không đổi tên file nội bộ torrent, không sửa tác vụ tải hoặc lịch sử tải đã có.
Lịch sử tác vụ mới tiếp tục do máy chủ theo đường dẫn thực tế trình tải xuống trả về ghi; tác vụ cùng mã băm đã có vẫn theo đường dẫn gốc trình tải xuống.

Trang cấu hình và trang chi tiết dùng quyền quản trị viên máy chủ, không mở thêm API, cũng không thêm phụ thuộc bên thứ ba.
