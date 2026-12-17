# Nâng độ phân giải video anime

Plugin này tích hợp trực tiếp hàng đợi tác vụ, suy luận GPU và quy trình FFmpeg của [anime-upscale](https://github.com/RWDai/anime-upscale) vào MoviePilot. Plugin không kết nối tới dịch vụ riêng; sau khi cài đặt, tác vụ nâng độ phân giải chạy ngay trong tiến trình backend của MoviePilot.

## Yêu cầu chạy

- Linux x86_64
- GPU NVIDIA với trình điều khiển hoạt động được
- Container MoviePilot được cấp quyền truy cập GPU qua NVIDIA Container Runtime
- Trong container có `ffmpeg` và `ffprobe`, FFmpeg bao gồm `hevc_nvenc`
- Khi cài plugin có thể truy cập PyPI và nguồn wheel PyTorch CUDA 12.6
- Khuyến nghị cấp cho container MoviePilot ít nhất 2 GiB bộ nhớ dùng chung
- Hiện chỉ hỗ trợ image chuẩn `moviepilot-v3`; wheel OpenCV và Safetensors bản free-threaded mà `moviepilot-v3t` cần vẫn chưa được phát hành

Docker Compose cần cấp quyền truy cập GPU cho dịch vụ MoviePilot, ví dụ:

```yaml
services:
  moviepilot:
    gpus: all
    shm_size: 2gb
    environment:
      NVIDIA_DRIVER_CAPABILITIES: compute,utility,video
```

Phụ thuộc của plugin sẽ cài các gói suy luận như `torch==2.13.0+cu126`, OpenCV, Spandrel. Các gói này được cài vào môi trường Python dùng chung của MoviePilot và có dung lượng lớn; sau khi nâng cấp hoặc dựng lại image MoviePilot có thể cần cài lại phụ thuộc của plugin.

## Đường dẫn

- `Thư mục gốc đầu vào`: thư mục gốc chứa video mà tiến trình MoviePilot đọc được.
- `Thư mục gốc đầu ra`: thư mục ghi kết quả nâng độ phân giải, phải tồn tại sẵn và MoviePilot ghi được.
- Đường dẫn đầu vào và đầu ra nhập khi tạo tác vụ đều là đường dẫn tương đối trong thư mục gốc tương ứng; plugin từ chối đường dẫn tuyệt đối và việc vượt ra ngoài thư mục.
- File đầu vào không bị ghi đè; đầu ra đã có hoặc đích đã đăng ký sẽ không được đưa vào hàng đợi lại.

## Mô hình

Thư mục mô hình mặc định là `AnimeUpscale/models` trong thư mục dữ liệu plugin của MoviePilot, cũng có thể chỉ định thư mục lưu trữ bền vững. Hỗ trợ đặt mô hình thủ công, hoặc nhập URL tải đáng tin cậy rồi tải thủ công. Khi bật tải tự động, lúc plugin được bật sẽ tải lần lượt các mô hình còn thiếu đã cấu hình URL; file đã có nhưng kiểm tra không đạt sẽ không bị ghi đè tự động.

```text
2x-StarSample-V2-Lite.safetensors
4008dfc72295bb48574a389bf4bd4e55d9af3766f34b6b68cc7bc0c78bd22a0b

AnimeSR_v2.pth
d0f29c8966b53718828bd424bbdc306e7ff0cbf6350beadaf8b5b2500b108548
```

Mô hình khi tải được ghi trước vào file `.part`, tối đa 10 GiB, chỉ khi SHA256 khớp mới thay thế nguyên tử file chính thức. Lần đầu kiểm tra mô hình đã có sẽ tính toàn bộ mã băm; các lần sau dùng bộ nhớ đệm khi kích thước file và thời gian sửa đổi không đổi.

## Tác vụ và vòng đời

- Một phiên bản plugin tại một thời điểm chỉ chạy một tác vụ; tác vụ và nhật ký được lưu trong thư mục dữ liệu plugin.
- Khi MoviePilot khởi động lại, tác vụ đang chạy sẽ bị đánh dấu thất bại và có thể thử lại thủ công; tác vụ đang xếp hàng sẽ tiếp tục được xử lý.
- Khi chuyển mô hình, bộ nhớ GPU của mô hình cũ được giải phóng và mô hình mới được nạp.
- Tắt hoặc cấu hình lại plugin sẽ yêu cầu hủy tác vụ hiện tại và chờ FFmpeg cùng quy trình suy luận thoát.
- Đầu ra cố định là MKV gấp 2 lần độ phân giải, dùng HEVC Main10/NVENC của GPU đã cấu hình, đồng thời sao chép tối đa rãnh âm thanh, phụ đề, file đính kèm, chương và siêu dữ liệu của nguồn; phụ đề `mov_text` của MP4 sẽ được chuyển thành phụ đề SubRip tương thích Matroska.
- Phiên bản hiện tại chỉ hỗ trợ video nhận diện được tốc độ khung hình cố định, không ghi đè đầu ra đã có và không hỗ trợ tiếp tục theo từng khung hình.

Kiến trúc mạng AnimeSR v2 bắt nguồn từ TencentARC/AnimeSR, phần chính được phân phối theo Apache-2.0; giấy phép phía thượng nguồn và bản tổng hợp giấy phép thành phần bên thứ ba xem tại `LICENSES/AnimeSR-GPL-3.0.txt` (giữ nguyên tên file của thượng nguồn).
