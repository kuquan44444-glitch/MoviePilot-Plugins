# Tự động tải phụ đề

Sau khi sắp xếp vào thư viện hoàn tất, kiểm tra và tải phụ đề cho video cục bộ; mặc định tắt. Các mục cấu hình và khả năng dùng thực tế của nhà cung cấp phụ đề lấy theo trang cấu hình plugin.

## Vị trí lưu

"Vị trí lưu" có ba lựa chọn:

- **Cùng thư mục với video**: giá trị mặc định, phụ đề được lưu cạnh video cục bộ đã sắp xếp.
- **Thư mục nguồn của video**: lưu vào thư mục chứa video gốc; file nguồn phải là file cục bộ.
- **Đường dẫn tùy chỉnh**: dùng "Mẫu đường dẫn tùy chỉnh", ví dụ `/media/subtitles/{media_type}/{title} ({year})`.

## Nhiều tài khoản và ranh giới file cục bộ

Plugin đã thích ứng với danh tính phiên bản lưu trữ, khi nhận sự kiện file sẽ kiểm tra riêng nguồn và đích. Đích sắp xếp phải là file cục bộ; đích thuộc SMB, ổ đĩa đám mây hoặc tài khoản từ xa của plugin, dù trùng tên đường dẫn với máy này, cũng không được giao cho bộ quét phụ đề cục bộ.

Khi tài khoản từ xa thứ hai sắp xếp vào đích cục bộ, "Cùng thư mục với video" và "Đường dẫn tùy chỉnh" vẫn xử lý tiếp được; chọn "Thư mục nguồn của video" sẽ bỏ qua nguồn từ xa để tránh nhầm đường dẫn từ xa thành đường dẫn cục bộ. Đường dẫn giống nhau của hai tài khoản từ xa không khiến phụ đề bị ghi sang tài khoản còn lại hoặc file trùng tên trên máy chủ.

Hành vi đa phiên bản cần máy chủ hỗ trợ tính năng này. Dấu hiệu năng lực của plugin không có nghĩa là có khả năng tải phụ đề lên từ xa, cũng không chuyển file từ xa trong lịch sử thành file cục bộ. Hợp đồng phát triển xem tại [phát triển đa phiên bản lưu trữ](../../docs/storage-instances.md).
