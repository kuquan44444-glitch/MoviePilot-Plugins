# MoviePilot-Plugins

Kho plugin chính thức của MoviePilot, đồng thời là mã nguồn và chỉ mục của
chợ plugin mặc định: <https://github.com/jxxghp/MoviePilot-Plugins>

Mục tiêu phát triển hiện tại là MoviePilot V3 (`plugins.v3/` và
`package.v3.json`). Bản tiếng Trung [README.md](./README.md) là bản đầy đủ
cho nhà phát triển; trang này tóm tắt phần người dùng cần biết.

## Ngôn ngữ giao diện (en-US / vi-VN)

Cả 61 plugin V3 đều có tài nguyên ngôn ngữ `en-US` và `vi-VN`:

- Chợ plugin: tên, mô tả và nhãn trong `package.v3.json` (trường `i18n`).
- Trong plugin: biểu mẫu cấu hình, trang chi tiết, bảng điều khiển, thanh
  bên, menu lệnh, thông báo và gợi ý khi chạy nằm trong `i18n.json` của
  từng thư mục plugin, lấy nguyên văn tiếng Trung làm khóa.
- 11 plugin có giao diện Vue riêng (BrushFlow, CourseOrganizer,
  FullScreenPosterWall, HRBlocker, LunaTVSource, MediaOverviewEnhancer,
  MediaServerNotifyPlus, MusicLibraryManager, SubtitleAssistant,
  TorrentBlacklist, ZSpaceVideo) dịch cả văn bản trong giao diện theo
  ngôn ngữ máy chủ MoviePilot đang dùng.

Thuật ngữ tiếng Việt thống nhất: Lấy thông tin media, Lịch phát hành phim,
Đăng ký theo dõi, Trang nguồn, Số seeder, Trình tải xuống, Thư viện media,
Máy chủ media, Quy trình tự động, Bảng điều khiển, Trợ lý AI.

Chi tiết quy ước và cách máy chủ tích hợp: [docs/Plugin_I18n.md](./docs/Plugin_I18n.md).
Lưu ý: phần đọc `i18n` của chợ plugin, khớp mẫu động ở backend và dịch
thông báo trước khi gửi thuộc về kho máy chủ MoviePilot; khi chưa có,
văn bản chưa khớp sẽ hiển thị nguyên văn tiếng Trung. 37 plugin V3 có
`README.md` cũng có bản tiếng Anh và tiếng Việt là `README.en.md` /
`README.vi.md` trong cùng thư mục plugin.

## Cấu trúc kho

```text
MoviePilot-Plugins/
├── plugins.v3/       # Plugin V3 hiện tại, plugin mới đặt ở đây
├── package.v3.json   # Chỉ mục chợ plugin V3
├── plugins.v2/       # Plugin V2 lịch sử
├── package.v2.json   # Chỉ mục V2
├── plugins/          # Plugin các thế hệ cũ hơn
├── package.json      # Chỉ mục lịch sử mặc định
├── icons/            # Biểu tượng plugin
├── docs/             # Tài liệu phát triển, di trú, FAQ, phát hành
└── tests/            # Kiểm thử plugin và CI
```
