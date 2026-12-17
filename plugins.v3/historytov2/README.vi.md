# Chuyển lịch sử V1 sang V3

Plugin chuyên V3 này đọc lịch sử sắp xếp của MoviePilot V1 từ xa, và ghi trực tiếp vào cơ sở dữ liệu MoviePilot V3 hiện tại.
Khi chuyển đổi, ID chuyên nguồn tồn tại từ trước được chuyển thành `media_source` và `media_id`; ID plugin khi chạy và tên lớp vẫn giữ `HistoryToV2`, dùng để tương thích định danh cài đặt plugin đã lưu.
