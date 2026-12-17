# Tự động tạo phụ đề bằng AI (v2)

Tự động tạo phụ đề video và dùng mô hình lớn dịch phụ đề sang tiếng Trung.

Sửa đổi từ [autosub](https://github.com/lightolly/MoviePilot-Plugins) và thích ứng MoviePilot V3, cảm ơn tác giả gốc.

## Tính năng

- Trích xuất phụ đề từ rãnh âm thanh của video (dùng faster-whisper)
- Trích xuất phụ đề từ phụ đề nhúng trong video
- Trích xuất phụ đề từ file phụ đề rời
- Dùng mô hình lớn (OpenAI) dịch phụ đề sang tiếng Trung
- Dịch theo lô để tăng hiệu quả
- Dùng cửa sổ trượt cấu hình ngữ cảnh để bản dịch mạch lạc hơn
- Nhiều lựa chọn ưu tiên ngôn ngữ khi trích xuất phụ đề
- Lắng nghe sự kiện media vào thư viện để tự động tạo phụ đề
- Kích hoạt thủ công tác vụ tạo phụ đề
- Cơ chế hàng đợi tác vụ, bảo đảm an toàn đồng thời
- Hiển thị danh sách trạng thái tác vụ (đang chờ / đang chạy / đã hoàn thành / thất bại)

## Cấu hình

### Cấu hình cơ bản

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Bật plugin | Có bật plugin hay không | Không |
| Xóa lịch sử | Xóa hồ sơ tác vụ đã kết thúc (hoàn thành, bỏ qua hoặc thất bại) | Không |
| Media vào thư viện tự động chạy | Sau khi nghe sự kiện media vào thư viện thì tự động tạo phụ đề | Có |
| Chạy thủ công một lần | Lưu cấu hình xong lập tức chạy một tác vụ | Không |
| Gửi thông báo | Có gửi thông báo thực thi tác vụ hay không | Không |
| Kích thước file (MB) | Kích thước file video tối thiểu được xử lý, nhỏ hơn giá trị này không xử lý | 10 |
| Ưu tiên ngôn ngữ nguồn phụ đề | Chiến lược ưu tiên trích xuất phụ đề | Ưu tiên phụ đề âm thanh gốc |
| Dịch sang tiếng Trung | Có dùng mô hình lớn dịch phụ đề sang tiếng Trung hay không | Có |

### Cấu hình ASR (nhận diện giọng nói)

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Cho phép trích xuất từ rãnh âm thanh | Có cho phép trích xuất phụ đề từ rãnh âm thanh của video hay không | Có |
| Chọn mô hình faster-whisper | Kích thước mô hình Whisper sử dụng | base |
| Dùng proxy tải mô hình | Có dùng proxy tải mô hình hay không | Có |

### Cấu hình giao diện dịch

> Có thể chọn dùng cấu hình plugin ChatGPT hoặc tham số giao diện OpenAI tùy chỉnh.

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Dùng lại cấu hình plugin ChatGPT | Có dùng trực tiếp tham số plugin ChatGPT đã cấu hình trong hệ thống hay không | Không |
| Dùng máy chủ proxy | Có qua proxy đã cấu hình trong MoviePilot truy cập giao diện OpenAI hay không | Không |
| Chế độ tương thích | Có bật chế độ tương thích (bỏ qua ghép đường dẫn `/v1`) hay không | Không |
| OpenAI API URL | Địa chỉ giao diện OpenAI tùy chỉnh | https://api.openai.com |
| Khóa API | API Key của OpenAI | Không có |
| Mô hình tùy chỉnh | Tên mô hình LLM sử dụng (ví dụ gpt-3.5-turbo) | gpt-3.5-turbo |

### Tham số dịch

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Bật dịch theo lô | Có bật dịch theo lô để tăng hiệu quả hay không | Có |
| Số dòng mỗi lô | Số dòng phụ đề xử lý mỗi lô | 10 |
| Kích thước cửa sổ ngữ cảnh | Số dòng ngữ cảnh xét khi dịch | 5 |
| Số lần thử lại yêu cầu LLM | Số lần thử lại khi dịch thất bại | 3 |
| Dịch tiếng Anh gộp cả câu | Với phụ đề tiếng Anh, gộp từ trước rồi dịch để nâng chất lượng | Không |

### Cấu hình chạy thủ công

| Mục cấu hình | Mô tả | Mặc định |
| --- | --- | --- |
| Đường dẫn media | Đường dẫn tuyệt đối của file hoặc thư mục media cần xử lý, mỗi dòng một đường dẫn | Trống |

## Chiến lược trích xuất phụ đề

Ưu tiên trích xuất phụ đề: phụ đề rời > phụ đề nhúng > nhận diện rãnh âm thanh.

Việc chọn chiến lược chủ yếu phụ thuộc ngôn ngữ nguồn của video và năng lực dịch của mô hình lớn. Với video không phải tiếng Anh có phụ đề đa ngôn ngữ, nên chọn theo nguyên tắc sau:

1. Chỉ phụ đề tiếng Anh
    - Chỉ dùng phụ đề tiếng Anh làm nguồn dịch
    - Khi video không có phụ đề tiếng Anh, dùng ASR trích xuất
    - Phù hợp khi mô hình lớn chỉ hỗ trợ dịch Trung-Anh

2. Ưu tiên phụ đề tiếng Anh
    - Ưu tiên dùng phụ đề tiếng Anh làm nguồn dịch
    - Không có phụ đề tiếng Anh thì dùng phụ đề ngôn ngữ khác
    - Khi mọi phụ đề đều không có, dùng ASR trích xuất
    - Phù hợp khi mô hình lớn làm tốt hơn ở dịch Anh sang Trung

3. Ưu tiên phụ đề âm thanh gốc
    - Ưu tiên dùng phụ đề ngôn ngữ gốc của video
    - Không có phụ đề âm thanh gốc thì dùng phụ đề tiếng Anh
    - Khi mọi phụ đề đều không có, dùng ASR trích xuất
    - Phù hợp khi mô hình lớn hỗ trợ dịch đa ngôn ngữ và chất lượng tốt

## Cách dịch

Plugin hỗ trợ hai cách gọi mô hình lớn để dịch:

1. **Dùng lại cấu hình plugin ChatGPT**
   - Bật "Dùng lại cấu hình plugin ChatGPT" sẽ tự động dùng tham số plugin ChatGPT đang duy trì trong hệ thống
   - Gồm API Key, API URL, có dùng proxy hay không, v.v.
   - Phù hợp người dùng đã có plugin ChatGPT triển khai nhanh

2. **Tham số giao diện OpenAI tùy chỉnh**
   - Tắt "Dùng lại cấu hình plugin ChatGPT" có thể cấu hình độc lập:
     - Địa chỉ API (hỗ trợ proxy ngược)
     - API Key
     - Mô hình sử dụng
     - Có dùng proxy hay không
     - Có bật chế độ tương thích hay không (tránh xung đột đường dẫn `/v1`)

---

## Lưu ý

1. Chức năng dịch phụ thuộc cấu hình mô hình lớn, trước khi dùng hãy bảo đảm đã cấu hình đúng OpenAI Key hoặc plugin ChatGPT.
2. Lần đầu dùng chức năng nhận diện rãnh âm thanh sẽ tự động tải mô hình từ HuggingFace. Bật "Dùng proxy tải mô hình" sẽ dùng proxy đã cấu hình trong MoviePilot.
3. Đường dẫn media hỗ trợ đường dẫn tuyệt đối của một file hoặc thư mục. Chọn thư mục sẽ xử lý đệ quy mọi file video bên trong, phụ đề rời sẽ tìm ở thư mục cùng cấp với file media.
4. Dịch theo lô xử lý nhiều dòng phụ đề một lần để giảm số lần gọi API, tăng hiệu quả. Nếu số dòng kết quả dịch không khớp nguyên văn, hệ thống tự động hạ xuống dịch từng dòng.
5. Kích thước cửa sổ ngữ cảnh và số dòng dịch theo lô cần điều chỉnh theo năng lực suy luận của mô hình lớn. Khi năng lực mô hình không đủ, lô hoặc cửa sổ ngữ cảnh quá lớn có thể ảnh hưởng chất lượng dịch.
6. Phụ đề tiếng Trung đã dịch sẽ gắn nhãn dịch máy.
7. Khi plugin chạy sẽ khởi động một luồng nền tiêu thụ hàng đợi tác vụ, đóng plugin sẽ xóa hàng đợi và chấm dứt tác vụ hiện tại.
8. Phụ thuộc Python 3.14 của MoviePilot V3 hỗ trợ Linux x64/ARM64, Windows x64 và macOS 14+ Apple Silicon; macOS Intel tạm chưa hỗ trợ.

## todo

- Quy trình tự động/giao diện API
- Tác vụ hoàn thành gọi làm mới thư viện media
