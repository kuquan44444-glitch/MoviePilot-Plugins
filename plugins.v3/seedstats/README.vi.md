# Thống kê seed trang nguồn (SeedStats)

Plugin MoviePilot V3: theo tracker tổng hợp tình hình seed của từng trang nguồn trong trình tải xuống máy này, và gộp thông tin tài khoản trong "Dữ liệu trang nguồn" của MoviePilot.

## Chức năng

- **Thống kê seed theo trang nguồn**: đọc toàn bộ tác vụ trong trình tải xuống đã cấu hình, theo tracker tác vụ thuộc về trang nguồn, thống kê mỗi trang nguồn `số tác vụ / đang seed / tạm dừng / khác`, và **seed phụ (đang seed)**, **seed phụ tạm dừng**, **tổng seed phụ**. Tác vụ seed phụ mang nhãn nguyên văn `辅种`.
- **Dung lượng đang seed**: thống kê tổng dung lượng tác vụ đang seed và dung lượng seed phụ, dùng quan sát dung lượng thực tế của việc giữ seed.
- **Gộp thông tin tài khoản**: từ "Dữ liệu trang nguồn" của MoviePilot đọc `tải lên / tải xuống / tỷ lệ chia sẻ / cấp / điểm thưởng / thời gian dữ liệu`.
- **Ước tính điểm thưởng theo giờ**: plugin tự theo chu kỳ làm mới ghi ảnh chụp điểm thưởng, dùng cửa sổ 0.5-12 giờ ước tính `điểm thưởng theo giờ*`; lần đầu chạy không đủ ảnh chụp thì quay về ảnh chụp cấp ngày của dữ liệu trang nguồn, và đánh dấu "ước tính thô". Điểm thưởng giảm v.v. tình huống đánh dấu "bất thường", trang nguồn không cung cấp điểm thưởng đánh dấu "không điểm thưởng". **Không phải điểm thưởng theo giờ chính thức của trang nguồn, chỉ tham khảo.**
- **Chỉ số hiệu quả**: `hiệu quả*` = điểm thưởng mỗi giờ ÷ dung lượng đang seed (TB), dùng so sánh tỷ lệ giữ seed đổi điểm thưởng của từng trang nguồn.
- **Biểu đồ xu hướng**: theo giờ tổng hợp lưu ảnh chụp 14 ngày gần nhất, trang chi tiết hiển thị đường đang seed/seed phụ 7 ngày gần nhất.
- **Cảnh báo sức khỏe**: dữ liệu trang nguồn hết hạn, seed bằng không, tracker chưa thuộc, dữ liệu sót trang nguồn đã xóa đều nhắc ở đầu trang.
- **An toàn chỉ đọc**: không sửa, tạm dừng hoặc xóa bất kỳ tác vụ nào; plugin không xin bất kỳ API bổ sung nào.

## Khẩu kính thống kê

| Chỉ số | Khẩu kính |
| --- | --- |
| Đang seed | Tác vụ trạng thái trình tải xuống là `seeding` / `seed_pending` |
| Seed phụ (đang seed) | Tác vụ mang nhãn `辅种` và **đang seed** |
| Seed phụ tạm dừng | Tác vụ mang nhãn `辅种` nhưng ở `stopped` / `paused` |
| Tổng seed phụ | Tổng hai mục trước (số đang seed không gồm tác vụ tạm dừng, vì vậy seed phụ không lớn hơn đang seed nữa) |
| Dung lượng đang seed | Tổng dung lượng torrent của tác vụ đang seed |
| Số trang nguồn / tổng | Mặc định chỉ thống kê trang nguồn MoviePilot cấu hình hiện tại; dữ liệu sót trang nguồn đã xóa nhắc riêng, không tính vào tổng |

## Mục cấu hình

| Cấu hình | Mô tả |
| --- | --- |
| Bật plugin | Công tắc tổng |
| Hiển thị bảng điều khiển trang chủ | Có cung cấp thẻ trong bảng điều khiển trang chủ hay không |
| Khoảng làm mới (phút) | Chu kỳ thống kê nền, mặc định 60, tối thiểu 5 |
| Trình tải xuống thống kê | Chọn nhiều, để trống biểu thị thống kê mọi trình tải xuống đã bật |
| Ngưỡng hết hạn dữ liệu trang nguồn (giờ) | Trang nguồn vượt thời lượng này chưa cập nhật đánh dấu "dữ liệu hết hạn", mặc định 24 |
| Tổng gồm trang nguồn đã xóa | Tắt lúc chỉ thống kê trang nguồn cấu hình hiện tại |
| Ánh xạ tracker trang nguồn | Mỗi dòng một `tên miền=tên trang nguồn`, dùng sửa tracker chưa nhận diện (ví dụ `bgp.technology=BGP`) |

Lưu cấu hình xong lập tức thống kê lại một lần.

## Lệnh từ xa

- `/保种统计` (lệnh nguyên văn): đẩy tóm tắt thống kê đệm hiện tại (số trang nguồn, số tác vụ, đang seed, seed phụ, dung lượng, tải lên, Top5, cảnh báo).

## Nguyên lý hoạt động

- Thống kê **định kỳ thực hiện trong luồng nền và đệm**, trang và bảng điều khiển chỉ đọc bộ nhớ đệm, vì vậy mở là ra ngay, không vì thống kê tốn thời gian làm chậm giao diện Web MoviePilot.
  > Gợi ý: MoviePilot chỉ có một API worker, trong giao diện trang/bảng điều khiển plugin trực tiếp làm việc nặng sẽ khiến toàn bộ giao diện Web đứng.
- Đọc tác vụ trình tải xuống ưu tiên dùng trường nhẹ giao diện gốc Transmission (nhanh hơn), thất bại tự động quay về giao diện chung; qBittorrent v.v. trình tải xuống đi giao diện chung (tốc độ hơi chậm, chức năng như nhau).
- Thứ tự thuộc trang nguồn: ánh xạ thủ công → bộ lập chỉ mục trang nguồn MoviePilot → tên miền trang nguồn đã cấu hình (gồm tên miền đăng ký/tiền tố) dự phòng → vẫn không khớp thì theo tên miền tracker thành dòng riêng, và tại trang nhắc có thể ánh xạ thủ công.

## Cài đặt

Trong "Cài đặt → Địa chỉ chợ plugin" của MoviePilot thêm địa chỉ kho này:

```
https://github.com/miguelito39721/MoviePilot-Plugins
```

Sau đó tại trang "Plugin" làm mới chợ, tìm "Thống kê seed trang nguồn" là cài được.

## Phiên bản

- v1.6.0: tương thích trường trạng thái qBittorrent / rTorrent và seed xếp hàng (`seed pending`), văn bản trạng thái không nhận biết thì theo mức hoàn thành dự phòng; "seed bằng không" đổi theo **số đang seed** phán đoán (tác vụ toàn tạm dừng cũng tính seed bằng không); làm mới nền thất bại và dữ liệu hết hạn sẽ cảnh báo rõ tại trang/bảng điều khiển; đầu vào khoảng làm mới không hợp lệ không khiến lưu cấu hình thất bại nữa; phân tích thuộc tracker theo tên miền ghi nhớ (hàng vạn tác vụ không truy vấn lặp thư mục trang nguồn); ảnh chụp điểm thưởng trang nguồn đã xóa sẽ dọn, không chỉ tăng không giảm nữa.
- v1.5.4: "Số trang nguồn" chỉ thống kê trang nguồn hiện vẫn tồn tại, tracker chưa ánh xạ đếm riêng
- v1.5.3: bổ sung hằng số khóa dữ liệu chuyển đổi xu hướng dùng
- v1.5.2: xu hướng đổi thành gộp "history bản cũ bổ sung + ảnh chụp mới ghi đè"; khẩu kính seed phụ bản cũ gồm tác vụ tạm dừng, điểm lịch sử không chuyển giá trị seed phụ
- v1.5.1: sửa thất bại tuần tự hóa datetime khi ghi ảnh chụp thống kê; trang nguồn không cung cấp điểm thưởng (điểm thưởng luôn 0) không hiển thị 0/giờ nữa; lần đầu nâng cấp tự động chuyển ảnh chụp history bản cũ thành dữ liệu xu hướng 7 ngày
- v1.5.0: sửa khẩu kính seed phụ (seed phụ chỉ tính đang seed, tạm dừng liệt riêng, seed phụ không lớn hơn đang seed nữa); thêm dung lượng đang seed và chỉ số hiệu quả; điểm thưởng theo giờ đổi thành ảnh chụp điểm thưởng plugin tự xây ước tính và ghi ước tính thô/bất thường/không điểm thưởng; chỉ thống kê trang nguồn cấu hình hiện tại, sót trang nguồn đã xóa nhắc riêng; thêm ánh xạ tracker trang nguồn, ngưỡng hết hạn dữ liệu, biểu đồ xu hướng 7 ngày, cảnh báo sức khỏe và lệnh `/保种统计`; mã nguồn chuyển về nguồn plugin cục bộ
- v1.4.0: gộp thông tin tài khoản trang nguồn (tải lên/tải xuống/tỷ lệ chia sẻ/cấp/điểm thưởng/ước tính điểm thưởng theo giờ), trang đổi thành thẻ + biểu đồ + bảng chi tiết
- v1.2.0: đổi dùng đọc trường nhẹ gốc trình tải xuống, rút ngắn lớn thời gian thống kê; khoảng làm mới mặc định đổi thành 60 phút
- v1.1.0: đổi thành thống kê định kỳ nền và đệm, trang và bảng điều khiển ra ngay, tránh thống kê chặn giao diện Web
- v1.0.0: phiên bản ban đầu
