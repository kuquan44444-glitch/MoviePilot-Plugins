const messages = {
	"en-US": {
	"1. 目录来自 MoviePilot": "1. Directories come from MoviePilot",
	"2. 文件夹何时显示": "2. When folders appear",
	"3. 自动整理符合条件的项目": "3. Auto-organize qualifying items",
	"4. 智能助手（如 DeepSeek）": "4. AI assistant (e.g. DeepSeek)",
	"5. 两种整理方式": "5. Two organization methods",
	"6. 避免重复监控": "6. Avoid duplicate monitoring",
	"7. 批量任务自动排队": "7. Batch tasks queue automatically",
	"TMDB 整理": "TMDB organization",
	"{} {} 条": "{} {} items",
	"{} · 每 {} 秒扫描 · {} · {}": "{} · scan every {} s · {} · {}",
	"{} → 电视剧 {} · 电影 {} · 儿童 {}": "{} → TV {} · Movies {} · Children {}",
	"{} 项待处理": "{} items pending",
	"· 来源": "· Source",
	"下载目录": "Download folder",
	"下载目录 ": "Download directory ",
	"与当前来源目录重叠；插件已自动禁止自动整理，仅保留安全预览。": "Overlaps the current source directory; the plugin has automatically disabled auto-organization and only keeps a safe preview.",
	"使用说明": "Instructions",
	"供人工确认选择，不能重复。": "Used for manual confirmation selection; must be unique.",
	"保存": "Save",
	"保存 TMDB 关联失败，请刷新后重试": "Failed to save TMDB link; refresh and retry",
	"保存人工决定失败，请刷新后重试": "Failed to save manual decision; refresh and retry",
	"儿童": "Children",
	"儿童课程": "Children's courses",
	"全选可整理项目": "Select all organizable items",
	"关闭使用说明": "Close instructions",
	"关闭待整理项目": "Close items to organize",
	"关闭设置": "Close settings",
	"分类（可选）": "Category (optional)",
	"删除下载目录 ": "Delete download directory ",
	"删除归档目录 ": "Delete archive directory ",
	"刷新预览失败，请检查源目录后重试": "Failed to refresh preview; check the source directory and retry",
	"加载人工复核列表失败": "Failed to load the manual review list",
	"单条整理失败，记录已保留，请重试": "Single-item organization failed; the record is kept, please retry",
	"原始名称": "Original name",
	"取消": "Cancel",
	"只记录建议，不移动文件。先核对名称和目标位置，再决定是否开启自动整理。": "Only records suggestions without moving files. Verify names and target locations first, then decide whether to enable auto-organizing.",
	"可以整理": "Ready to organize",
	"可勾选多个项目后批量整理。任务会按顺序逐项执行，失败项目保留并继续下一项。": "Select multiple items to organize in batch. Tasks run one by one in order; failed items are kept and the next continues.",
	"同一来源目录不要同时启用 MoviePilot 自动监控和插件自动整理，避免两个任务竞争同一批文件。": "Do not enable both MoviePilot auto-monitoring and plugin auto-organization on the same source directory, to avoid two tasks competing for the same files.",
	"名称": "Name",
	"复制": "Copy",
	"媒体类型（可选）": "Media type (optional)",
	"安全预览": "Safe preview",
	"已使用插件配置的下载目录和归档目录。": "Using the download and archive directories configured in the plugin.",
	"已保存 TMDB 关联": "TMDB link saved",
	"已保存人工决定": "Manual decision saved",
	"已关联 TMDB：{}": "Linked TMDB: {}",
	"已关联媒体信息的项目使用 MoviePilot 的 TMDB 整理；课程等无媒体 ID 的项目按确认后的标题整理。": "Items linked to media info use MoviePilot's TMDB organization; courses and other items without a media ID are organized by the confirmed title.",
	"已关联的 TMDB 作品": "Linked TMDB title",
	"已找到 TMDB 候选": "TMDB candidates found",
	"已读取 {} 条目录规则": "Read {} directory rules",
	"已跳过": "Skipped",
	"已选": "Selected",
	"建议名称": "Suggested name",
	"建议名称（可修改）": "Suggested name (can be edited)",
	"建议名称（可改）": "Suggested name (editable)",
	"建议名称：{}": "Suggested name: {}",
	"归档目录": "Archive directory",
	"归档目录 ": "Archive directory ",
	"归档目录标识不能重复。": "Archive directory identifiers must be unique.",
	"当前一次只能整理一个项目，完成后可继续下一项。": "Only one item can be organized at a time; continue with the next when it finishes.",
	"影视刮削": "Media scraping",
	"待整理项目": "Items to organize",
	"待确认": "Pending confirmation",
	"恢复处理": "Resume processing",
	"恢复处理：{}": "Resume processing: {}",
	"手动整理": "Manual organization",
	"批量整理": "Organize in batch",
	"批量整理完成，共 {} 项。": "Batch organization complete, {} items in total.",
	"批量整理完成：成功 {} 项，失败 {} 项。失败项目已保留。": "Batch organization complete: {} succeeded, {} failed. Failed items are kept.",
	"批量队列正在处理第": "The batch queue is processing item ",
	"按文件夹分类整理": "Organize by Folder",
	"按标题整理": "Organize by title",
	"插件会递归检查整个文件夹。目录内没有正在下载的临时或缓存文件，并且内容保持稳定后，才会显示在待整理列表。": "The plugin checks the whole folder recursively. A directory appears in the to-organize list only when it contains no temporary or cache files being downloaded and its contents stay stable.",
	"插件独立维护下载目录和归档目录，不读取 MoviePilot 的目录设置。可配置多个下载目录和多个归档目录；共享配置时，请由接收者填写自己设备上的绝对路径。": "The plugin maintains its own download and archive directories and does not read MoviePilot's directory settings. Multiple download and archive directories can be configured; when sharing a configuration, recipients should fill in absolute paths on their own devices.",
	"插件独立维护下载目录和归档目录，可添加多个目录。自动识别仅映射现有 tv/movie/children 内置 key；其他归档目录可在人工确认时选择。": "The plugin maintains its own download and archive folders; multiple folders can be added. Auto-recognition only maps the existing built-in tv/movie/children keys; other archive folders can be chosen during manual confirmation.",
	"插件直接使用 MoviePilot「设置 → 智能助手」中的模型，无需在插件内重复配置。复杂目录名会先提取 TMDB 搜索词再复核候选；不可用或判断不明确时不会自动整理。": "The plugin uses the model from MoviePilot “Settings → AI Assistant” directly, with no duplicate configuration in the plugin. Complex directory names first get TMDB search terms extracted, then candidates are reviewed; if unavailable or unclear, nothing is auto-organized.",
	"插件直接读取「设置 → 存储 & 目录」，沿用媒体类型、媒体类别、存储、整理方式、智能重命名和影视刮削。": "The plugin reads “Settings → Storage & Directories” directly, reusing media type, media category, storage, organization method, smart renaming and media scraping.",
	"搜索 TMDB 候选失败，请刷新后重试": "Failed to search TMDB candidates; refresh and retry",
	"操作": "Action",
	"操作提示：{}": "Action hint: {}",
	"收起": "Collapse",
	"整理中": "Organizing",
	"整理完成": "Organization complete",
	"整理识别设置": "Organizing recognition settings",
	"文件移动完成，正在写入整理记录…": "Files moved; writing the organization record…",
	"智能重命名": "Smart renaming",
	"暂无可预览记录。选择目录并开启安全预览后，这里会显示建议。": "No preview records yet. Choose folders and enable safe preview; suggestions will appear here.",
	"暂无待整理项目": "No items to organize",
	"未命名规则": "Unnamed rule",
	"未完整配置目录或下载目录不可读取时，插件只保留安全预览。": "If directories are incompletely configured or a download directory is unreadable, the plugin only keeps a safe preview.",
	"未开启重命名": "Renaming not enabled",
	"未找到匹配，可修改名称后重试": "No match found; edit the name and retry",
	"未读取到目录规则": "No directory rules read",
	"查看使用说明": "View instructions",
	"查看规则": "View rules",
	"标识": "Identifier",
	"检查名称与目标后再整理": "Check the name and target before organizing",
	"正在加载": "Loading",
	"正在整理": "Organizing",
	"正在查找 TMDB 候选…": "Looking up TMDB candidates…",
	"正在校验目录并生成目标名称…": "Validating directories and generating target names…",
	"沿用 MoviePilot 的目录与整理设置": "Uses MoviePilot's directory and organization settings",
	"添加下载目录": "Add download directory",
	"添加归档目录": "Add archive directory",
	"状态": "Status",
	"状态：{}": "Status: {}",
	"电影": "Movies",
	"电视剧": "TV series",
	"目录未完整配置或下载目录不可读取时，将自动保持安全预览。": "If folders are incompletely configured or the download folder is unreadable, safe preview stays on automatically.",
	"目录流向": "Folder flow",
	"目录规则需要处理": "Directory rules need attention",
	"目录设置": "Directory settings",
	"目标媒体库": "Target media library",
	"目标媒体库：{}": "Target media library: {}",
	"目标：": "Target:",
	"相关目录规则": "Related directory rules",
	"知道了": "Got it",
	"硬链接": "Hardlink",
	"确认并整理": "Confirm and organize",
	"确认整理：{}": "Confirm organization: {}",
	"移动": "Move",
	"稳定后识别、分类并整理到电视剧、电影或儿童媒体库": "Once stable, recognizes, categorizes and organizes into TV, movie or kids libraries",
	"自动匹配失败，可稍后重试": "Auto-matching failed; retry later",
	"自动整理符合条件的项目": "Auto-organize eligible items",
	"自动监控": "Auto monitoring",
	"自动识别仍使用现有 tv、movie、children 内置类型映射；其他归档目录可在人工确认时选择。": "Auto-recognition still uses the built-in tv, movie and children type mappings; other archive directories can be chosen during manual confirmation.",
	"至少需要一个下载目录。": "At least one download directory is required.",
	"至少需要一个归档目录。": "At least one archive directory is required.",
	"请填写建议名称并选择目标媒体库": "Enter a suggested name and select a target media library",
	"请完整填写每个下载目录的名称和路径。": "Fill in the name and path of every download directory.",
	"请完整填写每个归档目录的标识、名称和路径。": "Fill in the identifier, name and path of every archive directory.",
	"请求失败": "Request failed",
	"请至少添加一个下载目录和一个归档目录。": "Add at least one download directory and one archive directory.",
	"请选择目标媒体库": "Select a target media library",
	"课程整理目录": "Course organizer directories",
	"课程整理目录设置": "Course organizer directory settings",
	"路径": "Path",
	"跳过": "Skipped",
	"跳过：{}": "Skip: {}",
	"软链接": "Symlink",
	"运行状态": "Run status",
	"选择": "Select",
	"选择 TMDB 候选：{}": "Select TMDB candidate: {}",
	"选择匹配的 TMDB 作品": "Select the matching TMDB title",
	"选择整理：{}": "Select to organize: {}",
	"重新扫描": "Rescan",
	"重新扫描后，这里会显示需要确认的目录。": "After rescanning, directories needing confirmation will appear here.",
	"重新扫描待整理项目": "Rescan items to organize",
	"重新搜索 TMDB": "Search TMDB again",
	"重新搜索 TMDB：{}": "Search TMDB again: {}",
	"需要确认": "Needs confirmation",
	"项": "items",
	"项，其余项目将按顺序执行。": "; the remaining items will run in order.",
	"预览已重新扫描": "Preview rescanned",
	"预览状态统计": "Preview status statistics",
	"默认只扫描并生成建议，不会移动文件。开启自动整理后，仅识别可靠且目标媒体库明确的项目会自动执行；不确定项目仍等待人工确认。": "By default it only scans and suggests, without moving files. With auto-organization on, only reliably recognized items with a clear target library run automatically; uncertain items still wait for manual confirmation.",
	"CourseOrganizer 课程整理服务": "CourseOrganizer course organization service",
	"课程人工复核权限依赖未就绪": "Course manual-review permission dependency is not ready",
	"需要超级管理员权限": "Super administrator permission required",
	"界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "UI text now supports en-US / vi-VN (i18n.json and frontend runtime, dist rebuilt); notifications, service names, and runtime messages are translated too."
},
	"vi-VN": {
	"1. 目录来自 MoviePilot": "1. Thư mục lấy từ MoviePilot",
	"2. 文件夹何时显示": "2. Khi nào thư mục hiển thị",
	"3. 自动整理符合条件的项目": "3. Tự sắp xếp mục đủ điều kiện",
	"4. 智能助手（如 DeepSeek）": "4. Trợ lý AI (như DeepSeek)",
	"5. 两种整理方式": "5. Hai cách sắp xếp",
	"6. 避免重复监控": "6. Tránh theo dõi trùng",
	"7. 批量任务自动排队": "7. Tác vụ hàng loạt tự xếp hàng",
	"TMDB 整理": "Sắp xếp TMDB",
	"{} {} 条": "{} {} mục",
	"{} · 每 {} 秒扫描 · {} · {}": "{} · quét mỗi {} giây · {} · {}",
	"{} → 电视剧 {} · 电影 {} · 儿童 {}": "{} → Phim bộ {} · Phim lẻ {} · Trẻ em {}",
	"{} 项待处理": "{} mục chờ xử lý",
	"· 来源": "· Nguồn",
	"下载目录": "Thư mục tải xuống",
	"下载目录 ": "Thư mục tải ",
	"与当前来源目录重叠；插件已自动禁止自动整理，仅保留安全预览。": "Trùng với thư mục nguồn hiện tại; plugin đã tự tắt sắp xếp tự động, chỉ giữ bản xem trước an toàn.",
	"使用说明": "Hướng dẫn sử dụng",
	"供人工确认选择，不能重复。": "Dùng để chọn khi xác nhận thủ công; không được trùng.",
	"保存": "Lưu",
	"保存 TMDB 关联失败，请刷新后重试": "Lưu liên kết TMDB thất bại; làm mới rồi thử lại",
	"保存人工决定失败，请刷新后重试": "Lưu quyết định thủ công thất bại; làm mới rồi thử lại",
	"儿童": "Trẻ em",
	"儿童课程": "Khóa học trẻ em",
	"全选可整理项目": "Chọn tất cả mục sắp xếp được",
	"关闭使用说明": "Đóng hướng dẫn",
	"关闭待整理项目": "Đóng mục chờ sắp xếp",
	"关闭设置": "Đóng cài đặt",
	"分类（可选）": "Danh mục (tùy chọn)",
	"删除下载目录 ": "Xóa thư mục tải ",
	"删除归档目录 ": "Xóa thư mục lưu trữ ",
	"刷新预览失败，请检查源目录后重试": "Làm mới bản xem trước thất bại; kiểm tra thư mục nguồn rồi thử lại",
	"加载人工复核列表失败": "Tải danh sách rà soát thủ công thất bại",
	"单条整理失败，记录已保留，请重试": "Sắp xếp một mục thất bại; bản ghi được giữ lại, hãy thử lại",
	"原始名称": "Tên gốc",
	"取消": "Hủy",
	"只记录建议，不移动文件。先核对名称和目标位置，再决定是否开启自动整理。": "Chỉ ghi gợi ý, không di chuyển file. Kiểm tra tên và vị trí đích trước, rồi mới quyết định bật sắp xếp tự động.",
	"可以整理": "Sắp xếp được",
	"可勾选多个项目后批量整理。任务会按顺序逐项执行，失败项目保留并继续下一项。": "Có thể chọn nhiều mục để sắp xếp hàng loạt. Tác vụ chạy lần lượt theo thứ tự; mục thất bại được giữ lại và tiếp tục mục sau.",
	"同一来源目录不要同时启用 MoviePilot 自动监控和插件自动整理，避免两个任务竞争同一批文件。": "Không bật đồng thời theo dõi tự động của MoviePilot và sắp xếp tự động của plugin trên cùng thư mục nguồn, tránh hai tác vụ tranh cùng tệp.",
	"名称": "Tên",
	"复制": "Sao chép",
	"媒体类型（可选）": "Loại media (tùy chọn)",
	"安全预览": "Xem trước an toàn",
	"已使用插件配置的下载目录和归档目录。": "Đã dùng thư mục tải và thư mục lưu trữ cấu hình trong plugin.",
	"已保存 TMDB 关联": "Đã lưu liên kết TMDB",
	"已保存人工决定": "Đã lưu quyết định thủ công",
	"已关联 TMDB：{}": "Đã liên kết TMDB: {}",
	"已关联媒体信息的项目使用 MoviePilot 的 TMDB 整理；课程等无媒体 ID 的项目按确认后的标题整理。": "Mục đã liên kết thông tin media dùng sắp xếp TMDB của MoviePilot; khóa học và mục không có ID media sắp xếp theo tiêu đề đã xác nhận.",
	"已关联的 TMDB 作品": "Tác phẩm TMDB đã liên kết",
	"已找到 TMDB 候选": "Đã tìm thấy ứng viên TMDB",
	"已读取 {} 条目录规则": "Đã đọc {} quy tắc thư mục",
	"已跳过": "Đã bỏ qua",
	"已选": "Đã chọn",
	"建议名称": "Tên gợi ý",
	"建议名称（可修改）": "Tên gợi ý (có thể sửa)",
	"建议名称（可改）": "Tên gợi ý (sửa được)",
	"建议名称：{}": "Tên gợi ý: {}",
	"归档目录": "Thư mục lưu trữ",
	"归档目录 ": "Thư mục lưu trữ ",
	"归档目录标识不能重复。": "Mã định danh thư mục lưu trữ không được trùng.",
	"当前一次只能整理一个项目，完成后可继续下一项。": "Mỗi lần chỉ sắp xếp được một mục; xong rồi tiếp tục mục tiếp theo.",
	"影视刮削": "Lấy thông tin media",
	"待整理项目": "Mục chờ sắp xếp",
	"待确认": "Chờ xác nhận",
	"恢复处理": "Tiếp tục xử lý",
	"恢复处理：{}": "Tiếp tục xử lý: {}",
	"手动整理": "Sắp xếp thủ công",
	"批量整理": "Sắp xếp hàng loạt",
	"批量整理完成，共 {} 项。": "Sắp xếp hàng loạt xong, tổng {} mục.",
	"批量整理完成：成功 {} 项，失败 {} 项。失败项目已保留。": "Sắp xếp hàng loạt xong: {} thành công, {} thất bại. Mục thất bại được giữ lại.",
	"批量队列正在处理第": "Hàng đợi hàng loạt đang xử lý mục ",
	"按文件夹分类整理": "Sắp xếp theo thư mục",
	"按标题整理": "Sắp xếp theo tiêu đề",
	"插件会递归检查整个文件夹。目录内没有正在下载的临时或缓存文件，并且内容保持稳定后，才会显示在待整理列表。": "Plugin kiểm tra đệ quy toàn bộ thư mục. Thư mục chỉ hiện trong danh sách chờ sắp xếp khi không có tệp tạm hoặc đệm đang tải và nội dung giữ ổn định.",
	"插件独立维护下载目录和归档目录，不读取 MoviePilot 的目录设置。可配置多个下载目录和多个归档目录；共享配置时，请由接收者填写自己设备上的绝对路径。": "Plugin tự duy trì thư mục tải và thư mục lưu trữ, không đọc cài đặt thư mục của MoviePilot. Có thể cấu hình nhiều thư mục tải và lưu trữ; khi chia sẻ cấu hình, người nhận hãy điền đường dẫn tuyệt đối trên thiết bị của mình.",
	"插件独立维护下载目录和归档目录，可添加多个目录。自动识别仅映射现有 tv/movie/children 内置 key；其他归档目录可在人工确认时选择。": "Plugin tự quản lý thư mục tải và thư mục lưu trữ, thêm được nhiều thư mục. Nhận diện tự động chỉ ánh xạ các key có sẵn tv/movie/children; thư mục lưu trữ khác chọn được khi xác nhận tay.",
	"插件直接使用 MoviePilot「设置 → 智能助手」中的模型，无需在插件内重复配置。复杂目录名会先提取 TMDB 搜索词再复核候选；不可用或判断不明确时不会自动整理。": "Plugin dùng trực tiếp mô hình trong “Cài đặt → Trợ lý AI” của MoviePilot, không cần cấu hình lại trong plugin. Tên thư mục phức tạp sẽ trích từ khóa tìm TMDB rồi rà soát ứng viên; nếu không dùng được hoặc chưa rõ, sẽ không tự sắp xếp.",
	"插件直接读取「设置 → 存储 & 目录」，沿用媒体类型、媒体类别、存储、整理方式、智能重命名和影视刮削。": "Plugin đọc trực tiếp “Cài đặt → Lưu trữ & Thư mục”, dùng lại loại media, danh mục media, lưu trữ, cách sắp xếp, đổi tên thông minh và lấy thông tin media.",
	"搜索 TMDB 候选失败，请刷新后重试": "Tìm ứng viên TMDB thất bại; làm mới rồi thử lại",
	"操作": "Thao tác",
	"操作提示：{}": "Gợi ý thao tác: {}",
	"收起": "Thu gọn",
	"整理中": "Đang sắp xếp",
	"整理完成": "Sắp xếp hoàn thành",
	"整理识别设置": "Cài đặt nhận diện sắp xếp",
	"文件移动完成，正在写入整理记录…": "Đã di chuyển tệp; đang ghi bản ghi sắp xếp…",
	"智能重命名": "Đổi tên thông minh",
	"暂无可预览记录。选择目录并开启安全预览后，这里会显示建议。": "Chưa có bản ghi xem trước. Chọn thư mục và bật xem trước an toàn, gợi ý sẽ hiện ở đây.",
	"暂无待整理项目": "Chưa có mục chờ sắp xếp",
	"未命名规则": "Quy tắc chưa đặt tên",
	"未完整配置目录或下载目录不可读取时，插件只保留安全预览。": "Nếu thư mục chưa cấu hình đầy đủ hoặc thư mục tải không đọc được, plugin chỉ giữ bản xem trước an toàn.",
	"未开启重命名": "Chưa bật đổi tên",
	"未找到匹配，可修改名称后重试": "Không tìm thấy khớp; sửa tên rồi thử lại",
	"未读取到目录规则": "Chưa đọc được quy tắc thư mục",
	"查看使用说明": "Xem hướng dẫn",
	"查看规则": "Xem quy tắc",
	"标识": "Mã định danh",
	"检查名称与目标后再整理": "Kiểm tra tên và đích trước khi sắp xếp",
	"正在加载": "Đang tải",
	"正在整理": "Đang sắp xếp",
	"正在查找 TMDB 候选…": "Đang tìm ứng viên TMDB…",
	"正在校验目录并生成目标名称…": "Đang kiểm tra thư mục và tạo tên đích…",
	"沿用 MoviePilot 的目录与整理设置": "Dùng cài đặt thư mục và sắp xếp của MoviePilot",
	"添加下载目录": "Thêm thư mục tải",
	"添加归档目录": "Thêm thư mục lưu trữ",
	"状态": "Trạng thái",
	"状态：{}": "Trạng thái: {}",
	"电影": "Phim lẻ",
	"电视剧": "Phim truyền hình",
	"目录未完整配置或下载目录不可读取时，将自动保持安全预览。": "Khi thư mục chưa cấu hình đầy đủ hoặc thư mục tải không đọc được, sẽ tự giữ xem trước an toàn.",
	"目录流向": "Luồng thư mục",
	"目录规则需要处理": "Quy tắc thư mục cần xử lý",
	"目录设置": "Cài đặt thư mục",
	"目标媒体库": "Thư viện media đích",
	"目标媒体库：{}": "Thư viện media đích: {}",
	"目标：": "Đích:",
	"相关目录规则": "Quy tắc thư mục liên quan",
	"知道了": "Đã hiểu",
	"硬链接": "Hardlink",
	"确认并整理": "Xác nhận và sắp xếp",
	"确认整理：{}": "Xác nhận sắp xếp: {}",
	"移动": "Di chuyển",
	"稳定后识别、分类并整理到电视剧、电影或儿童媒体库": "Ổn định rồi nhận diện, phân loại và sắp xếp vào thư viện phim truyền hình, phim lẻ hoặc trẻ em",
	"自动匹配失败，可稍后重试": "Khớp tự động thất bại; thử lại sau",
	"自动整理符合条件的项目": "Tự sắp xếp mục đủ điều kiện",
	"自动监控": "Theo dõi tự động",
	"自动识别仍使用现有 tv、movie、children 内置类型映射；其他归档目录可在人工确认时选择。": "Nhận diện tự động vẫn dùng ánh xạ loại tích hợp tv, movie, children; thư mục lưu trữ khác có thể chọn khi xác nhận thủ công.",
	"至少需要一个下载目录。": "Cần ít nhất một thư mục tải.",
	"至少需要一个归档目录。": "Cần ít nhất một thư mục lưu trữ.",
	"请填写建议名称并选择目标媒体库": "Hãy điền tên gợi ý và chọn thư viện media đích",
	"请完整填写每个下载目录的名称和路径。": "Hãy điền đầy đủ tên và đường dẫn của mỗi thư mục tải.",
	"请完整填写每个归档目录的标识、名称和路径。": "Hãy điền đầy đủ mã định danh, tên và đường dẫn của mỗi thư mục lưu trữ.",
	"请求失败": "Yêu cầu thất bại",
	"请至少添加一个下载目录和一个归档目录。": "Hãy thêm ít nhất một thư mục tải và một thư mục lưu trữ.",
	"请选择目标媒体库": "Chọn thư viện media đích",
	"课程整理目录": "Thư mục sắp xếp khóa học",
	"课程整理目录设置": "Cài đặt thư mục sắp xếp khóa học",
	"路径": "Đường dẫn",
	"跳过": "Bỏ qua",
	"跳过：{}": "Bỏ qua: {}",
	"软链接": "Symlink",
	"运行状态": "Trạng thái chạy",
	"选择": "Chọn",
	"选择 TMDB 候选：{}": "Chọn ứng viên TMDB: {}",
	"选择匹配的 TMDB 作品": "Chọn tác phẩm TMDB khớp",
	"选择整理：{}": "Chọn sắp xếp: {}",
	"重新扫描": "Quét lại",
	"重新扫描后，这里会显示需要确认的目录。": "Sau khi quét lại, thư mục cần xác nhận sẽ hiện ở đây.",
	"重新扫描待整理项目": "Quét lại mục chờ sắp xếp",
	"重新搜索 TMDB": "Tìm lại TMDB",
	"重新搜索 TMDB：{}": "Tìm lại TMDB: {}",
	"需要确认": "Cần xác nhận",
	"项": "mục",
	"项，其余项目将按顺序执行。": "; các mục còn lại sẽ chạy theo thứ tự.",
	"预览已重新扫描": "Đã quét lại bản xem trước",
	"预览状态统计": "Thống kê trạng thái xem trước",
	"默认只扫描并生成建议，不会移动文件。开启自动整理后，仅识别可靠且目标媒体库明确的项目会自动执行；不确定项目仍等待人工确认。": "Mặc định chỉ quét và gợi ý, không di chuyển tệp. Khi bật sắp xếp tự động, chỉ mục nhận diện chắc chắn và thư viện đích rõ ràng mới tự chạy; mục chưa chắc vẫn chờ xác nhận thủ công.",
	"CourseOrganizer 课程整理服务": "Dịch vụ sắp xếp khóa học CourseOrganizer",
	"课程人工复核权限依赖未就绪": "Phụ thuộc quyền duyệt thủ công khóa học chưa sẵn sàng",
	"需要超级管理员权限": "Cần quyền quản trị viên cấp cao",
	"界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "Giao diện hỗ trợ en-US / vi-VN (i18n.json và runtime frontend, dist đã build lại); thông báo, tên dịch vụ và gợi ý khi chạy cũng đã dịch."
}
};

// 插件前端展示文案多语言：译文表见插件目录 i18n.json（中文原文为键）。
// 运行时读宿主写入 localStorage 的 MP_LOCALE，对渲染出的文本节点与
// placeholder/title/aria-label/alt 属性做精确匹配替换；含 {} 的键按
// 占位符模式匹配并按序填充。中文 locale、未命中时保留原文。
// 只改展示文本，不碰输入值、配置值与存储枚举。

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

function resolveTable() {
  let locale = '';
  try {
    locale = window.localStorage.getItem('MP_LOCALE') || '';
  } catch {
    return null
  }
  if (!locale || locale.startsWith('zh')) return null
  if (messages[locale]) return messages[locale]
  if (locale.startsWith('vi')) return messages['vi-VN'] || null
  if (locale.startsWith('en')) return messages['en-US'] || null
  return null
}

const table = resolveTable();

const patterns = table
  ? Object.keys(table)
      .filter(key => key.includes('{}'))
      .sort((a, b) => b.length - a.length)
      .map(key => ({
        re: new RegExp(
          '^' +
            key
              .split('{}')
              .map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
              .join('(.+?)') +
            '$',
        ),
        target: table[key],
      }))
  : [];

function translate(core) {
  if (!core) return null
  const exact = table[core];
  if (exact !== undefined) return exact
  const collapsed = core.replace(/\s+/g, ' ');
  if (collapsed !== core && table[collapsed] !== undefined) {
    return table[collapsed]
  }
  for (const { re, target } of patterns) {
    const m = re.exec(core);
    if (m) {
      let i = 0;
      return target.replace(/\{\}/g, () => m[++i] ?? '')
    }
  }
  return null
}

function translateText(node) {
  const raw = node.nodeValue;
  if (!raw || !/[\u4e00-\u9fff]/.test(raw)) return
  const lead = raw.match(/^\s*/)[0];
  const trail = raw.match(/\s*$/)[0];
  const core = raw.slice(lead.length, raw.length - trail.length);
  const hit = translate(core);
  if (hit !== null && hit !== core) node.nodeValue = lead + hit + trail;
}

function translateAttrs(el) {
  for (const attr of ATTRS) {
    const val = el.getAttribute?.(attr);
    if (val && /[\u4e00-\u9fff]/.test(val)) {
      const hit = translate(val.trim());
      if (hit !== null && hit !== val) el.setAttribute(attr, hit);
    }
  }
}

function walk(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateText(root);
    return
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return
  translateAttrs(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  texts.forEach(translateText);
  root.querySelectorAll?.('[placeholder],[title],[aria-label],[alt]').forEach(translateAttrs);
}

if (table && typeof document !== 'undefined') {
  const start = () => {
    walk(document.body);
    new MutationObserver(mutations => {
      for (const m of mutations) {
        if (m.type === 'characterData') translateText(m.target);
        else if (m.type === 'attributes') translateAttrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  };
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
}

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

export { _export_sfc as _ };
