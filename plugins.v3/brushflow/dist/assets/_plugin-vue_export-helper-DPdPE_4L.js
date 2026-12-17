const messages = {
	"en-US": {
	"2X 免费": "2X free",
	"CRON 表达式": "CRON expression",
	"H&R {} 小时": "H&R {} hours",
	"H&R 做种时间（小时）": "H&R seeding time (hours)",
	"qBittorrent 分类": "qBittorrent category",
	"{} 分钟": "{} minutes",
	"{} 小时后检查": "Check after {} hours",
	"{} 秒": "{} seconds",
	"· 下次": "· Next",
	"· 最近": "· Last",
	"”？存在活跃种子时不会执行删除。": "”? Deletion will not run while active torrents exist.",
	"上传": "Upload",
	"上传量（GB）": "Uploaded amount (GB)",
	"上传限速（KB/s）": "Upload speed limit (KB/s)",
	"上限 {} GB": "Limit {} GB",
	"下载 {}%": "Downloading {}%",
	"下载器": "Downloader",
	"下载器中的任务标签种子会在下次检查时重新纳入": "Torrents with the task label in the downloader will be re-included at the next check",
	"下载器中的种子标签，留空自动使用「刷流-站点名」；同一站点存在多个任务时请设置为不同标签": "Torrent tag in the downloader; leave empty to automatically use “刷流-站点名”. If a site has multiple tasks, set different tags",
	"下载器已确认": "Confirmed by downloader",
	"下载器标签（可选）": "Downloader tag (optional)",
	"下载器适配": "Downloader adaptation",
	"下载超时（小时）": "Download timeout (hours)",
	"下载限速（KB/s）": "Download speed limit (KB/s)",
	"不参与托管": "Do not join management",
	"不自动归档": "Do not auto-archive",
	"不限": "Unlimited",
	"个待归档": "to archive",
	"个种子": "torrents",
	"以下操作只影响当前任务": "The following actions affect only the current task",
	"任务名称": "Task name",
	"任务数据": "Task data",
	"任务数据已清除": "Task data cleared",
	"任务概览": "Task overview",
	"任务状态": "Task status",
	"任务规则": "Task rules",
	"任务身份": "Task identity",
	"任务配置": "Task configuration",
	"使用 RSS": "Use RSS",
	"促销": "Promotion",
	"促销要求": "Promotion requirement",
	"保存": "Save",
	"保存任务": "Save task",
	"保存全局设置失败": "Failed to save global settings",
	"保存刷流任务失败": "Failed to save ratio-farming task",
	"保存目录": "Save folder",
	"保留原有分类、提示跳过和自动归档能力": "Keeps the existing category, skip-prompt and auto-archive features",
	"保种上限": "Seeding limit",
	"保种体积（GB）": "Seeding volume (GB)",
	"候选过滤": "Candidate filtering",
	"做种": "Seeding",
	"做种人数": "Seeders",
	"做种时间（小时）": "Seeding time (hours)",
	"免费": "Free",
	"全天": "All day",
	"全局保种体积（GB）": "Global seeding volume (GB)",
	"全局删种托管": "Global deletion management",
	"全局动态删种": "Global dynamic torrent deletion",
	"全局动态删种阈值（GB）": "Global dynamic deletion threshold (GB)",
	"全局同时下载任务数": "Global concurrent download tasks",
	"全局总上传带宽（KB/s）": "Global total upload bandwidth (KB/s)",
	"全局总下载带宽（KB/s）": "Global total download bandwidth (KB/s)",
	"全局设置": "Global settings",
	"全局设置已保存": "Global settings saved",
	"全站 H&R": "Site-wide H&R",
	"全部": "All",
	"全部（包括普通）": "All (including normal)",
	"关闭": "Off",
	"内容": "Content",
	"分享率": "Ratio",
	"分享率 {}": "Ratio {}",
	"分钟": "Minutes",
	"创建任务后可为每个站点分别设置刷新、筛选和删种规则": "After creating a task, you can set refresh, filtering and torrent-deletion rules for each site",
	"创建第一个任务": "Create your first task",
	"删种策略": "Torrent deletion policy",
	"删种规则": "Torrent deletion rules",
	"删除": "Delete",
	"删除任务": "Delete task",
	"删除促销过期的未完成下载": "Delete incomplete downloads whose promotion expired",
	"删除刷流任务": "Delete ratio-farming task",
	"删除刷流任务失败": "Failed to delete ratio-farming task",
	"删除排除标签": "Deletion exclusion tags",
	"删除模式": "Deletion mode",
	"刷新": "Refresh",
	"刷新周期": "Refresh interval",
	"刷新计划": "Refresh schedule",
	"刷流任务": "Ratio-farming task",
	"刷流任务已创建": "Ratio-farming task created",
	"刷流任务已删除": "Ratio-farming task deleted",
	"刷流任务已启用": "Ratio-farming task enabled",
	"刷流任务已暂停": "Ratio-farming task paused",
	"刷流任务已更新": "Ratio-farming task updated",
	"刷流任务数据已刷新": "Ratio-farming task data refreshed",
	"刷流刷新": "Ratio-farming refresh",
	"刷流刷新 #{}": "Ratio-farming refresh #{}",
	"刷流刷新与种子检查独立记录": "Ratio-farming refreshes and torrent checks are recorded independently",
	"刷流刷新周期（分钟）": "Ratio-farming refresh interval (minutes)",
	"刷流刷新和下载状态检查分别调度": "Ratio-farming refresh and download status checks are scheduled separately",
	"刷流刷新已提交": "Ratio-farming refresh submitted",
	"加载任务详情失败": "Failed to load task details",
	"加载刷流任务失败": "Failed to load ratio-farming tasks",
	"动态 {} GB": "Dynamic {} GB",
	"动态删种": "Dynamic torrent deletion",
	"动态删种托管": "Dynamic deletion managed",
	"动态删种阈值（GB）": "Dynamic deletion threshold (GB)",
	"动态模式会在超过体积阈值后按现有算法托管删种": "Dynamic mode manages torrent deletion with the existing algorithm once the volume threshold is exceeded",
	"包含规则": "Include rules",
	"单种限速": "Per-torrent speed limit",
	"参与全局托管": "Join global management",
	"发布时间": "Release time",
	"发布时间（分钟）": "Published within (minutes)",
	"发送": "Send",
	"发送通知": "Send notifications",
	"取消": "Cancel",
	"只作用于当前任务新添加的种子": "Applies only to torrents newly added by the current task",
	"同时下载任务数": "Concurrent download tasks",
	"否": "No",
	"启用": "Enable",
	"启用任务": "Enable task",
	"启用插件": "Enable plugin",
	"启用站点分享率控制": "Enable site ratio control",
	"基础与调度": "Basics and scheduling",
	"处理条件": "Processing condition",
	"多任务运行概览": "Multi-task run overview",
	"多站点任务独立调度与托管": "Independent scheduling and management of multi-site tasks",
	"大小": "Size",
	"失败": "Failed",
	"如 00:00-08:00": "e.g. 00:00-08:00",
	"如 350-500": "e.g. 350-500",
	"存在活跃种子时后端会拒绝删除，避免留下失管任务": "The backend rejects deletion while active torrents exist, to avoid unmanaged tasks",
	"完成": "Completed",
	"将清除当前任务的统计、运行诊断、托管和归档记录，下载器内的种子与文件不会删除。": "This clears the current task's statistics, run diagnostics, managed and archive records. Torrents and files in the downloader are not deleted.",
	"尚未运行": "Not run yet",
	"已删除": "Deleted",
	"已暂停": "Paused",
	"平均上传速度（KB/s）": "Average upload speed (KB/s)",
	"开启时段": "Active hours",
	"开启时间段": "Active time range",
	"归档天数": "Archive after (days)",
	"当前任务": "Current task",
	"当前任务独立记录": "Recorded independently for the current task",
	"当前任务累计": "Current task total",
	"当前任务调度与核心策略": "Current task schedule and core policy",
	"当前做种": "Currently seeding",
	"当前服务端生效配置": "Configuration currently in effect on the server",
	"当前筛选下没有种子记录": "No torrent records under the current filter",
	"待刷流": "Waiting to farm",
	"必填": "Required",
	"总上传带宽（KB/s）": "Total upload bandwidth (KB/s)",
	"总下载带宽（KB/s）": "Total download bandwidth (KB/s)",
	"托管种子": "Managed torrents",
	"执行一次任务后将显示筛选流水线和过滤原因": "After running a task once, the filtering pipeline and filter reasons will be shown",
	"执行失败": "Execution failed",
	"按条件删除": "Delete by condition",
	"排除 H&R": "Exclude H&R",
	"排除 {} 个": "Excluded {}",
	"排除规则": "Exclude rules",
	"排除订阅": "Exclude subscriptions",
	"排除订阅内容": "Exclude subscribed content",
	"提交任务失败": "Failed to submit task",
	"插件停用": "Plugin disabled",
	"插件当前未启用，任务配置与历史仍可查看，启用后才会注册刷新和检查服务。": "The plugin is not enabled. Task configuration and history are still viewable; refresh and check services are registered only after enabling.",
	"操作失败": "Operation failed",
	"支持正则表达式": "Regex supported",
	"新增 / 候选": "Added / candidates",
	"新增 {}，过滤 {}": "Added {}, filtered {}",
	"新增下载": "New downloads",
	"新增任务上限": "New task limits",
	"新建任务": "New task",
	"新建刷流任务": "New ratio-farming task",
	"无": "None",
	"时段": "Time range",
	"是": "Yes",
	"显示侧栏入口": "Show sidebar entry",
	"普通模式满足任一条件即删除": "In normal mode, meeting any condition deletes the torrent",
	"暂停": "Paused",
	"暂停任务": "Pause task",
	"暂无": "None yet",
	"暂无刷流刷新记录": "No ratio-farming refresh records yet",
	"暂无启用的刷流任务": "No enabled ratio-farming tasks",
	"暂无站点统计数据": "No site statistics yet",
	"暂无计划": "No schedule",
	"暂无运行事件": "No run events yet",
	"暂无运行记录": "No run records yet",
	"更新任务状态失败": "Failed to update task status",
	"最近一次刷新": "Last refresh run",
	"最近事件": "Recent events",
	"最近刷新": "Last refresh",
	"未活动时间（分钟）": "Inactive time (minutes)",
	"未知种子": "Unknown torrent",
	"未设置": "Not set",
	"未设置体积上限": "No volume limit set",
	"未选择": "Not selected",
	"本轮候选在各阶段的剩余数量": "Remaining candidates at each stage of this round",
	"本轮未进入下载器的候选分布": "Distribution of candidates that did not enter the downloader this round",
	"本轮没有记录过滤原因": "No filter reasons recorded this round",
	"来源与促销": "Source and promotions",
	"查看运行诊断": "View run diagnostics",
	"标题": "Title",
	"根据最新站点统计自动等待或恢复刷流": "Automatically wait or resume farming based on the latest site statistics",
	"检查": "Check",
	"检查周期": "Check interval",
	"检查种子": "Check torrents",
	"正在刷新": "Refreshing",
	"正在检查": "Checking",
	"每": "Every",
	"每 {} 分钟": "Every {} minutes",
	"每个任务绑定一个站点和下载器": "Each task binds one site and one downloader",
	"沿用站点列表页或 RSS 获取链路": "Uses the site list page or RSS fetching path",
	"活跃": "Active",
	"活跃 {}，删除 {}": "Active {}, deleted {}",
	"活跃种子": "Active torrents",
	"添加下载任务": "Add download task",
	"清除": "Clear",
	"清除任务数据": "Clear task data",
	"清除任务数据失败": "Failed to clear task data",
	"清除数据": "Clear data",
	"清除统计与记录": "Clear statistics and records",
	"满足任一条件": "Any condition met",
	"状态": "Status",
	"状态检查周期（分钟）": "Status check interval (minutes)",
	"留空使用下载器默认目录": "Leave empty to use the downloader's default directory",
	"留空使用固定刷新周期": "Leave empty to use a fixed refresh interval",
	"目标 {}": "Target {}",
	"目标分享率": "Target ratio",
	"确认删除“": "Confirm deleting “",
	"种子": "Torrent",
	"种子大小": "Torrent size",
	"种子大小（GB）": "Torrent size (GB)",
	"种子检查": "Torrent check",
	"种子检查已提交": "Torrent check submitted",
	"立即刷新": "Refresh now",
	"站点": "Site",
	"站点候选": "Site candidates",
	"站点分享率": "Site ratio",
	"站点分享率控制": "Site ratio control",
	"站点列表页": "Site list page",
	"站点刷流": "Site Ratio Farming",
	"站点时区偏移（小时）": "Site timezone offset (hours)",
	"等待删除条件": "Waiting for deletion condition",
	"等待数据": "Waiting for data",
	"等待时段": "Waiting for time window",
	"累计上传": "Total uploaded",
	"累计上传 / 下载": "Total uploaded / downloaded",
	"编辑任务": "Edit task",
	"编辑刷流任务": "Edit ratio-farming task",
	"自动归档天数": "Auto-archive after (days)",
	"自动托管多个站点刷流任务，并独立调度、统计与诊断。": "Automatically manages ratio-farming tasks across multiple sites, with independent scheduling, statistics and diagnostics.",
	"自动跳过下载提示": "Automatically skip download prompts",
	"范围字段支持单值或“最小值-最大值”": "Range fields accept a single value or “min-max”",
	"获取站点种子": "Fetch site torrents",
	"规则过滤": "Rule filtering",
	"触发条件": "Trigger conditions",
	"请输入任务名称": "Enter a task name",
	"请输入大于 0 的目标分享率": "Enter a target ratio greater than 0",
	"请选择下载器": "Select a downloader",
	"请选择站点": "Select a site",
	"达到任一上限后停止为当前任务新增种子": "Stop adding torrents for the current task once any limit is reached",
	"过滤 {} 个": "Filtered {}",
	"过滤原因": "Filter reasons",
	"运行": "Running",
	"运行中": "Running",
	"运行任务": "Running tasks",
	"运行异常": "Run error",
	"运行状态": "Run status",
	"运行诊断": "Run diagnostics",
	"运行限额": "Run limits",
	"还没有刷流任务": "No ratio-farming tasks yet",
	"选择此任务是否参加全局阈值兜底淘汰": "Choose whether this task joins the global threshold fallback eviction",
	"选种条件过滤": "Torrent selection filtering",
	"选种来源": "Torrent selection source",
	"选种流水线": "Torrent selection pipeline",
	"选种规则": "Torrent selection rules",
	"通知": "Notifications",
	"配置摘要": "Configuration summary",
	"高级": "Advanced",
	"默认：刷流-站点名": "Default: 刷流-站点名",
	"【刷流任务全局动态删除】": "[Traffic-farming task global dynamic deletion]",
	"【刷流任务种子下载】": "[Traffic-farming task torrent download]",
	"【刷流任务种子删除】": "[Traffic-farming task torrent deletion]",
	"任务仍有活跃种子，请先处理后再删除": "Task still has active torrents; handle them before deleting",
	"任务已提交": "Task submitted",
	"任务已有操作正在执行": "Another operation is already running for this task",
	"任务提交失败": "Task submission failed",
	"任务正在执行，请稍后再修改": "Task is running; edit it later",
	"任务正在执行，请稍后再删除": "Task is running; delete it later",
	"任务正在执行，请稍后再清除": "Task is running; clear it later",
	"任务：{}\n删除：{} 个种子\n当前做种：{} GB": "Task: {}\nDeleted: {} torrents\nCurrently seeding: {} GB",
	"促销到期检查 - {}": "Promotion expiry check - {}",
	"刷流任务不存在": "Traffic-farming task does not exist",
	"刷流刷新 - {}": "Traffic-farming refresh - {}",
	"刷流检查 - {}": "Traffic-farming check - {}",
	"插件或任务未启用": "Plugin or task is not enabled",
	"站点或下载器配置无效": "Invalid site or downloader configuration",
	"间接下载返回内容无效": "Indirect download returned invalid content",
	"界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "UI text now supports en-US / vi-VN (i18n.json and frontend runtime, dist rebuilt); notifications, service names, and runtime messages are translated too."
},
	"vi-VN": {
	"2X 免费": "Miễn phí 2X",
	"CRON 表达式": "Biểu thức CRON",
	"H&R {} 小时": "H&R {} giờ",
	"H&R 做种时间（小时）": "Thời gian giữ seed H&R (giờ)",
	"qBittorrent 分类": "Danh mục qBittorrent",
	"{} 分钟": "{} phút",
	"{} 小时后检查": "Kiểm tra sau {} giờ",
	"{} 秒": "{} giây",
	"· 下次": "· Lần tới",
	"· 最近": "· Lần trước",
	"”？存在活跃种子时不会执行删除。": "”? Sẽ không xóa khi còn torrent đang hoạt động.",
	"上传": "Tải lên",
	"上传量（GB）": "Lượng tải lên (GB)",
	"上传限速（KB/s）": "Giới hạn tốc độ tải lên (KB/s)",
	"上限 {} GB": "Giới hạn {} GB",
	"下载 {}%": "Đang tải {}%",
	"下载器": "Trình tải xuống",
	"下载器中的任务标签种子会在下次检查时重新纳入": "Torrent mang nhãn tác vụ trong trình tải xuống sẽ được đưa lại vào ở lần kiểm tra tới",
	"下载器中的种子标签，留空自动使用「刷流-站点名」；同一站点存在多个任务时请设置为不同标签": "Nhãn torrent trong trình tải xuống; để trống sẽ tự dùng “刷流-站点名”. Nếu một trang nguồn có nhiều tác vụ, hãy đặt nhãn khác nhau",
	"下载器已确认": "Trình tải xuống đã xác nhận",
	"下载器标签（可选）": "Nhãn trình tải xuống (tùy chọn)",
	"下载器适配": "Thích ứng trình tải xuống",
	"下载超时（小时）": "Hết thời gian tải (giờ)",
	"下载限速（KB/s）": "Giới hạn tốc độ tải xuống (KB/s)",
	"不参与托管": "Không tham gia quản lý",
	"不自动归档": "Không tự lưu trữ",
	"不限": "Không giới hạn",
	"个待归档": "chờ lưu trữ",
	"个种子": "torrent",
	"以下操作只影响当前任务": "Các thao tác sau chỉ ảnh hưởng tác vụ hiện tại",
	"任务名称": "Tên tác vụ",
	"任务数据": "Dữ liệu tác vụ",
	"任务数据已清除": "Đã xóa dữ liệu tác vụ",
	"任务概览": "Tổng quan tác vụ",
	"任务状态": "Trạng thái tác vụ",
	"任务规则": "Quy tắc tác vụ",
	"任务身份": "Định danh tác vụ",
	"任务配置": "Cấu hình tác vụ",
	"使用 RSS": "Dùng RSS",
	"促销": "Khuyến mãi",
	"促销要求": "Yêu cầu khuyến mãi",
	"保存": "Lưu",
	"保存任务": "Lưu tác vụ",
	"保存全局设置失败": "Lưu cài đặt chung thất bại",
	"保存刷流任务失败": "Lưu tác vụ cày lưu lượng thất bại",
	"保存目录": "Thư mục lưu",
	"保留原有分类、提示跳过和自动归档能力": "Giữ tính năng danh mục, bỏ qua nhắc và tự lưu trữ hiện có",
	"保种上限": "Giới hạn giữ seed",
	"保种体积（GB）": "Dung lượng giữ seed (GB)",
	"候选过滤": "Lọc ứng viên",
	"做种": "Giữ seed",
	"做种人数": "Số seeder",
	"做种时间（小时）": "Thời gian giữ seed (giờ)",
	"免费": "Miễn phí",
	"全天": "Cả ngày",
	"全局保种体积（GB）": "Dung lượng giữ seed toàn cục (GB)",
	"全局删种托管": "Quản lý xóa toàn cục",
	"全局动态删种": "Xóa torrent động toàn cục",
	"全局动态删种阈值（GB）": "Ngưỡng xóa động toàn cục (GB)",
	"全局同时下载任务数": "Số tác vụ tải đồng thời toàn cục",
	"全局总上传带宽（KB/s）": "Tổng băng thông tải lên toàn cục (KB/s)",
	"全局总下载带宽（KB/s）": "Tổng băng thông tải xuống toàn cục (KB/s)",
	"全局设置": "Cài đặt chung",
	"全局设置已保存": "Đã lưu cài đặt chung",
	"全站 H&R": "H&R toàn trang",
	"全部": "Tất cả",
	"全部（包括普通）": "Tất cả (gồm loại thường)",
	"关闭": "Tắt",
	"内容": "Nội dung",
	"分享率": "Tỷ lệ chia sẻ",
	"分享率 {}": "Tỷ lệ chia sẻ {}",
	"分钟": "Phút",
	"创建任务后可为每个站点分别设置刷新、筛选和删种规则": "Sau khi tạo tác vụ, bạn có thể đặt quy tắc làm mới, lọc và xóa torrent cho từng trang nguồn",
	"创建第一个任务": "Tạo tác vụ đầu tiên",
	"删种策略": "Chính sách xóa torrent",
	"删种规则": "Quy tắc xóa torrent",
	"删除": "Xóa",
	"删除任务": "Xóa tác vụ",
	"删除促销过期的未完成下载": "Xóa bản tải chưa hoàn thành đã hết khuyến mãi",
	"删除刷流任务": "Xóa tác vụ cày lưu lượng",
	"删除刷流任务失败": "Xóa tác vụ cày lưu lượng thất bại",
	"删除排除标签": "Nhãn loại trừ khi xóa",
	"删除模式": "Chế độ xóa",
	"刷新": "Làm mới",
	"刷新周期": "Chu kỳ làm mới",
	"刷新计划": "Lịch làm mới",
	"刷流任务": "Tác vụ cày lưu lượng",
	"刷流任务已创建": "Đã tạo tác vụ cày lưu lượng",
	"刷流任务已删除": "Đã xóa tác vụ cày lưu lượng",
	"刷流任务已启用": "Đã bật tác vụ cày lưu lượng",
	"刷流任务已暂停": "Đã tạm dừng tác vụ cày lưu lượng",
	"刷流任务已更新": "Đã cập nhật tác vụ cày lưu lượng",
	"刷流任务数据已刷新": "Đã làm mới dữ liệu tác vụ cày lưu lượng",
	"刷流刷新": "Làm mới cày lưu lượng",
	"刷流刷新 #{}": "Làm mới cày lưu lượng #{}",
	"刷流刷新与种子检查独立记录": "Làm mới cày lưu lượng và kiểm tra torrent được ghi riêng",
	"刷流刷新周期（分钟）": "Chu kỳ làm mới cày lưu lượng (phút)",
	"刷流刷新和下载状态检查分别调度": "Làm mới cày lưu lượng và kiểm tra trạng thái tải được lên lịch riêng",
	"刷流刷新已提交": "Đã gửi yêu cầu làm mới cày lưu lượng",
	"加载任务详情失败": "Tải chi tiết tác vụ thất bại",
	"加载刷流任务失败": "Tải tác vụ cày lưu lượng thất bại",
	"动态 {} GB": "Động {} GB",
	"动态删种": "Xóa torrent động",
	"动态删种托管": "Xóa động được quản lý",
	"动态删种阈值（GB）": "Ngưỡng xóa động (GB)",
	"动态模式会在超过体积阈值后按现有算法托管删种": "Chế độ động quản lý xóa torrent bằng thuật toán hiện có khi vượt ngưỡng dung lượng",
	"包含规则": "Quy tắc bao gồm",
	"单种限速": "Giới hạn tốc độ từng torrent",
	"参与全局托管": "Tham gia quản lý toàn cục",
	"发布时间": "Thời gian phát hành",
	"发布时间（分钟）": "Thời gian đăng (phút)",
	"发送": "Gửi",
	"发送通知": "Gửi thông báo",
	"取消": "Hủy",
	"只作用于当前任务新添加的种子": "Chỉ áp dụng cho torrent tác vụ hiện tại mới thêm",
	"同时下载任务数": "Số tác vụ tải đồng thời",
	"否": "Không",
	"启用": "Bật",
	"启用任务": "Bật tác vụ",
	"启用插件": "Bật plugin",
	"启用站点分享率控制": "Bật kiểm soát tỷ lệ chia sẻ của trang nguồn",
	"基础与调度": "Cơ bản và lịch chạy",
	"处理条件": "Điều kiện xử lý",
	"多任务运行概览": "Tổng quan chạy đa tác vụ",
	"多站点任务独立调度与托管": "Lên lịch và quản lý độc lập tác vụ nhiều trang nguồn",
	"大小": "Kích thước",
	"失败": "Thất bại",
	"如 00:00-08:00": "Ví dụ 00:00-08:00",
	"如 350-500": "Ví dụ 350-500",
	"存在活跃种子时后端会拒绝删除，避免留下失管任务": "Máy chủ từ chối xóa khi còn torrent đang hoạt động, tránh để lại tác vụ không được quản lý",
	"完成": "Hoàn thành",
	"将清除当前任务的统计、运行诊断、托管和归档记录，下载器内的种子与文件不会删除。": "Sẽ xóa thống kê, chẩn đoán chạy, bản ghi quản lý và lưu trữ của tác vụ hiện tại. Torrent và tệp trong trình tải xuống không bị xóa.",
	"尚未运行": "Chưa chạy",
	"已删除": "Đã xóa",
	"已暂停": "Đã tạm dừng",
	"平均上传速度（KB/s）": "Tốc độ tải lên trung bình (KB/s)",
	"开启时段": "Khung giờ hoạt động",
	"开启时间段": "Khung giờ hoạt động",
	"归档天数": "Lưu trữ sau (ngày)",
	"当前任务": "Tác vụ hiện tại",
	"当前任务独立记录": "Ghi riêng cho tác vụ hiện tại",
	"当前任务累计": "Tổng của tác vụ hiện tại",
	"当前任务调度与核心策略": "Lịch và chính sách cốt lõi của tác vụ hiện tại",
	"当前做种": "Đang giữ seed",
	"当前服务端生效配置": "Cấu hình đang có hiệu lực trên máy chủ",
	"当前筛选下没有种子记录": "Không có bản ghi torrent theo bộ lọc hiện tại",
	"待刷流": "Chờ cày",
	"必填": "Bắt buộc",
	"总上传带宽（KB/s）": "Tổng băng thông tải lên (KB/s)",
	"总下载带宽（KB/s）": "Tổng băng thông tải xuống (KB/s)",
	"托管种子": "Torrent được quản lý",
	"执行一次任务后将显示筛选流水线和过滤原因": "Sau khi chạy tác vụ một lần, quy trình lọc và lý do lọc sẽ hiển thị",
	"执行失败": "Thực thi thất bại",
	"按条件删除": "Xóa theo điều kiện",
	"排除 H&R": "Loại trừ H&R",
	"排除 {} 个": "Đã loại trừ {}",
	"排除规则": "Quy tắc loại trừ",
	"排除订阅": "Loại trừ đăng ký theo dõi",
	"排除订阅内容": "Loại trừ nội dung đã đăng ký theo dõi",
	"提交任务失败": "Gửi tác vụ thất bại",
	"插件停用": "Plugin đã tắt",
	"插件当前未启用，任务配置与历史仍可查看，启用后才会注册刷新和检查服务。": "Plugin chưa được bật. Vẫn xem được cấu hình tác vụ và lịch sử; dịch vụ làm mới và kiểm tra chỉ được đăng ký sau khi bật.",
	"操作失败": "Thao tác thất bại",
	"支持正则表达式": "Hỗ trợ biểu thức chính quy",
	"新增 / 候选": "Mới thêm / ứng viên",
	"新增 {}，过滤 {}": "Thêm {}, lọc {}",
	"新增下载": "Tải mới",
	"新增任务上限": "Giới hạn tác vụ mới",
	"新建任务": "Tác vụ mới",
	"新建刷流任务": "Tác vụ cày lưu lượng mới",
	"无": "Không có",
	"时段": "Khung giờ",
	"是": "Có",
	"显示侧栏入口": "Hiện mục ở thanh bên",
	"普通模式满足任一条件即删除": "Ở chế độ thường, thỏa bất kỳ điều kiện nào sẽ xóa",
	"暂停": "Tạm dừng",
	"暂停任务": "Tạm dừng tác vụ",
	"暂无": "Chưa có",
	"暂无刷流刷新记录": "Chưa có bản ghi làm mới cày lưu lượng",
	"暂无启用的刷流任务": "Chưa có tác vụ cày lưu lượng đang bật",
	"暂无站点统计数据": "Chưa có thống kê trang nguồn",
	"暂无计划": "Chưa có lịch",
	"暂无运行事件": "Chưa có sự kiện chạy",
	"暂无运行记录": "Chưa có bản ghi chạy",
	"更新任务状态失败": "Cập nhật trạng thái tác vụ thất bại",
	"最近一次刷新": "Lần làm mới gần nhất",
	"最近事件": "Sự kiện gần đây",
	"最近刷新": "Làm mới gần nhất",
	"未活动时间（分钟）": "Thời gian không hoạt động (phút)",
	"未知种子": "Torrent không rõ",
	"未设置": "Chưa đặt",
	"未设置体积上限": "Chưa đặt giới hạn dung lượng",
	"未选择": "Chưa chọn",
	"本轮候选在各阶段的剩余数量": "Số ứng viên còn lại ở từng giai đoạn của lượt này",
	"本轮未进入下载器的候选分布": "Phân bố ứng viên không vào trình tải xuống ở lượt này",
	"本轮没有记录过滤原因": "Lượt này không ghi lý do lọc",
	"来源与促销": "Nguồn và khuyến mãi",
	"查看运行诊断": "Xem chẩn đoán chạy",
	"标题": "Tiêu đề",
	"根据最新站点统计自动等待或恢复刷流": "Tự động chờ hoặc tiếp tục cày dựa trên thống kê trang nguồn mới nhất",
	"检查": "Kiểm tra",
	"检查周期": "Chu kỳ kiểm tra",
	"检查种子": "Kiểm tra torrent",
	"正在刷新": "Đang làm mới",
	"正在检查": "Đang kiểm tra",
	"每": "Mỗi",
	"每 {} 分钟": "Mỗi {} phút",
	"每个任务绑定一个站点和下载器": "Mỗi tác vụ gắn một trang nguồn và một trình tải xuống",
	"沿用站点列表页或 RSS 获取链路": "Dùng trang danh sách của trang nguồn hoặc đường lấy RSS",
	"活跃": "Đang hoạt động",
	"活跃 {}，删除 {}": "Đang hoạt động {}, đã xóa {}",
	"活跃种子": "Torrent đang hoạt động",
	"添加下载任务": "Thêm tác vụ tải",
	"清除": "Xóa sạch",
	"清除任务数据": "Xóa dữ liệu tác vụ",
	"清除任务数据失败": "Xóa dữ liệu tác vụ thất bại",
	"清除数据": "Xóa dữ liệu",
	"清除统计与记录": "Xóa thống kê và bản ghi",
	"满足任一条件": "Thỏa bất kỳ điều kiện nào",
	"状态": "Trạng thái",
	"状态检查周期（分钟）": "Chu kỳ kiểm tra trạng thái (phút)",
	"留空使用下载器默认目录": "Để trống để dùng thư mục mặc định của trình tải xuống",
	"留空使用固定刷新周期": "Để trống để dùng chu kỳ làm mới cố định",
	"目标 {}": "Mục tiêu {}",
	"目标分享率": "Tỷ lệ chia sẻ mục tiêu",
	"确认删除“": "Xác nhận xóa “",
	"种子": "Torrent",
	"种子大小": "Kích thước torrent",
	"种子大小（GB）": "Kích thước torrent (GB)",
	"种子检查": "Kiểm tra torrent",
	"种子检查已提交": "Đã gửi yêu cầu kiểm tra torrent",
	"立即刷新": "Làm mới ngay",
	"站点": "Trang nguồn",
	"站点候选": "Ứng viên từ trang nguồn",
	"站点分享率": "Tỷ lệ chia sẻ của trang nguồn",
	"站点分享率控制": "Kiểm soát tỷ lệ chia sẻ của trang nguồn",
	"站点列表页": "Trang danh sách của trang nguồn",
	"站点刷流": "Cày lưu lượng trang nguồn",
	"站点时区偏移（小时）": "Độ lệch múi giờ trang nguồn (giờ)",
	"等待删除条件": "Chờ điều kiện xóa",
	"等待数据": "Chờ dữ liệu",
	"等待时段": "Chờ khung giờ",
	"累计上传": "Tổng tải lên",
	"累计上传 / 下载": "Tổng tải lên / tải xuống",
	"编辑任务": "Sửa tác vụ",
	"编辑刷流任务": "Sửa tác vụ cày lưu lượng",
	"自动归档天数": "Tự lưu trữ sau (ngày)",
	"自动托管多个站点刷流任务，并独立调度、统计与诊断。": "Tự động quản lý tác vụ cày lưu lượng trên nhiều trang nguồn, với lịch chạy, thống kê và chẩn đoán độc lập.",
	"自动跳过下载提示": "Tự bỏ qua nhắc tải",
	"范围字段支持单值或“最小值-最大值”": "Trường khoảng nhận một giá trị hoặc “nhỏ nhất-lớn nhất”",
	"获取站点种子": "Lấy torrent từ trang nguồn",
	"规则过滤": "Lọc theo quy tắc",
	"触发条件": "Điều kiện kích hoạt",
	"请输入任务名称": "Nhập tên tác vụ",
	"请输入大于 0 的目标分享率": "Nhập tỷ lệ chia sẻ mục tiêu lớn hơn 0",
	"请选择下载器": "Chọn trình tải xuống",
	"请选择站点": "Chọn trang nguồn",
	"达到任一上限后停止为当前任务新增种子": "Dừng thêm torrent cho tác vụ hiện tại khi chạm bất kỳ giới hạn nào",
	"过滤 {} 个": "Đã lọc {}",
	"过滤原因": "Lý do lọc",
	"运行": "Đang chạy",
	"运行中": "Đang chạy",
	"运行任务": "Tác vụ đang chạy",
	"运行异常": "Chạy bất thường",
	"运行状态": "Trạng thái chạy",
	"运行诊断": "Chẩn đoán chạy",
	"运行限额": "Giới hạn chạy",
	"还没有刷流任务": "Chưa có tác vụ cày lưu lượng",
	"选择此任务是否参加全局阈值兜底淘汰": "Chọn tác vụ này có tham gia loại bỏ dự phòng theo ngưỡng toàn cục hay không",
	"选种条件过滤": "Lọc điều kiện chọn torrent",
	"选种来源": "Nguồn chọn torrent",
	"选种流水线": "Quy trình chọn torrent",
	"选种规则": "Quy tắc chọn torrent",
	"通知": "Thông báo",
	"配置摘要": "Tóm tắt cấu hình",
	"高级": "Nâng cao",
	"默认：刷流-站点名": "Mặc định: 刷流-站点名",
	"【刷流任务全局动态删除】": "[Xóa động toàn cục torrent của tác vụ cày lưu lượng]",
	"【刷流任务种子下载】": "[Tải torrent của tác vụ cày lưu lượng]",
	"【刷流任务种子删除】": "[Xóa torrent của tác vụ cày lưu lượng]",
	"任务仍有活跃种子，请先处理后再删除": "Tác vụ vẫn còn torrent đang hoạt động, hãy xử lý trước khi xóa",
	"任务已提交": "Đã gửi tác vụ",
	"任务已有操作正在执行": "Tác vụ đã có thao tác đang chạy",
	"任务提交失败": "Gửi tác vụ thất bại",
	"任务正在执行，请稍后再修改": "Tác vụ đang chạy, hãy sửa sau",
	"任务正在执行，请稍后再删除": "Tác vụ đang chạy, hãy xóa sau",
	"任务正在执行，请稍后再清除": "Tác vụ đang chạy, hãy xóa sạch sau",
	"任务：{}\n删除：{} 个种子\n当前做种：{} GB": "Tác vụ: {}\nĐã xóa: {} torrent\nĐang giữ seed: {} GB",
	"促销到期检查 - {}": "Kiểm tra hết hạn khuyến mãi - {}",
	"刷流任务不存在": "Tác vụ cày lưu lượng không tồn tại",
	"刷流刷新 - {}": "Làm mới cày lưu lượng - {}",
	"刷流检查 - {}": "Kiểm tra cày lưu lượng - {}",
	"插件或任务未启用": "Plugin hoặc tác vụ chưa bật",
	"站点或下载器配置无效": "Cấu hình trang nguồn hoặc trình tải xuống không hợp lệ",
	"间接下载返回内容无效": "Tải gián tiếp trả về nội dung không hợp lệ",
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

const taskDefaults = {
  id: '',
  name: '',
  enabled: true,
  notify: true,
  site_id: null,
  downloader: '',
  brush_interval: 10,
  check_interval: 5,
  cron: null,
  active_time_range: null,
  site_ratio_control: false,
  site_ratio_target: null,
  disksize: null,
  maxupspeed: null,
  maxdlspeed: null,
  maxdlcount: null,
  freeleech: 'free',
  hr: 'yes',
  include: null,
  exclude: null,
  size: null,
  seeder: null,
  timezone_offset: 0,
  pubtime: null,
  seed_time: null,
  hr_seed_time: null,
  seed_ratio: null,
  seed_size: null,
  download_time: null,
  seed_avgspeed: null,
  seed_inactivetime: null,
  delete_size_range: null,
  up_speed: null,
  dl_speed: null,
  auto_archive_days: null,
  save_path: null,
  delete_except_tags: null,
  except_subscribe: true,
  proxy_delete: false,
  del_no_free: false,
  qb_category: null,
  site_hr_active: false,
  site_skip_tips: false,
  rss_support: false,
  tag: null,
};

/** 统一提取宿主 API 客户端与标准响应模型中的业务数据。 */
function unwrapResponse(response) {
  if (response && Object.prototype.hasOwnProperty.call(response, 'success')) {
    if (response.success === false) throw new Error(response.message || '操作失败')
    return response.data
  }
  return response?.data ?? response
}

/** 基于完整默认值创建可安全编辑的任务深拷贝。 */
function cloneTask(task = {}) {
  return JSON.parse(JSON.stringify({ ...taskDefaults, ...(task || {}) }))
}

/** 把表单空值和数字字段标准化为后端请求模型需要的类型。 */
function normalizeTask(task) {
  const result = cloneTask(task);
  const nullableNumbers = [
    'disksize',
    'maxupspeed',
    'maxdlspeed',
    'maxdlcount',
    'site_ratio_target',
    'seed_time',
    'hr_seed_time',
    'seed_ratio',
    'seed_size',
    'download_time',
    'seed_avgspeed',
    'seed_inactivetime',
    'up_speed',
    'dl_speed',
    'auto_archive_days',
  ];
  const optionalText = [
    'cron',
    'active_time_range',
    'include',
    'exclude',
    'size',
    'seeder',
    'pubtime',
    'delete_size_range',
    'save_path',
    'delete_except_tags',
    'qb_category',
    'tag',
  ];
  nullableNumbers.forEach(key => {
    const value = result[key] === '' || result[key] === null ? null : Number(result[key]);
    result[key] = value === 0 ? null : value;
  });
  optionalText.forEach(key => {
    result[key] = String(result[key] || '').trim() || null;
  });
  result.site_id = Number(result.site_id);
  result.brush_interval = Number(result.brush_interval || 10);
  result.check_interval = Number(result.check_interval || 5);
  result.timezone_offset = Number(result.timezone_offset || 0);
  return result
}

/** 把全局设置中的空值、零值和正数标准化为后端请求类型。 */
function normalizeSettings(settings = {}) {
  const result = { ...(settings || {}) };
  const limitFields = ['global_disksize', 'global_maxdlcount', 'global_maxupspeed', 'global_maxdlspeed'];
  limitFields.forEach(key => {
    const value = Number(result[key] || 0);
    result[key] = value > 0 ? value : null;
  });
  result.global_proxy_delete = Boolean(result.global_proxy_delete);
  result.global_delete_size_range = result.global_proxy_delete
    ? String(result.global_delete_size_range || '').trim() || null
    : null;
  return result
}

/** 将字节数格式化为适合紧凑界面展示的容量文本。 */
function formatBytes(value) {
  const bytes = Number(value || 0);
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const number = bytes / 1024 ** index;
  return `${number >= 100 ? number.toFixed(0) : number.toFixed(1)} ${units[index]}`
}

/** 将时间值格式化为当前界面使用的月日与时分。 */
function formatDateTime(value) {
  if (!value) return '暂无'
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value)
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

/** 计算一次运行记录的秒级耗时。 */
function formatDuration(startedAt, finishedAt) {
  if (!startedAt || !finishedAt) return '-'
  const seconds = Math.max(Math.round((new Date(finishedAt) - new Date(startedAt)) / 1000), 0);
  return `${seconds} 秒`
}

/** 返回任务状态对应的中文文本、主题色和图标。 */
function taskStateMeta(state) {
  const states = {
    running: { text: '运行中', color: 'success', icon: 'mdi-check-circle-outline' },
    brush: { text: '正在刷新', color: 'primary', icon: 'mdi-sync' },
    check: { text: '正在检查', color: 'info', icon: 'mdi-progress-check' },
    paused: { text: '已暂停', color: 'secondary', icon: 'mdi-pause-circle-outline' },
    waiting: { text: '等待时段', color: 'warning', icon: 'mdi-clock-outline' },
    waiting_ratio: { text: '待刷流', color: 'warning', icon: 'mdi-target' },
    ratio_unavailable: { text: '等待数据', color: 'info', icon: 'mdi-database-clock-outline' },
    disabled: { text: '插件停用', color: 'secondary', icon: 'mdi-stop-circle-outline' },
    error: { text: '运行异常', color: 'error', icon: 'mdi-alert-circle-outline' },
  };
  return states[state] || states.running
}

/** 优先使用下载器文件完成度，旧记录兼容下载量；未完成时不舍入成做种。 */
function torrentProgress(item) {
  const size = Number(item?.size || 0);
  const progress = item?.progress != null
    ? Number(item.progress)
    : size > 0 ? Number(item?.downloaded || 0) / size : 0;
  if (!Number.isFinite(progress)) return 0
  if (progress >= 1) return 100
  return Math.max(0, Math.min(Math.round(progress * 100), 99))
}

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

export { _export_sfc as _, formatDateTime as a, formatDuration as b, cloneTask as c, torrentProgress as d, normalizeSettings as e, formatBytes as f, normalizeTask as n, taskStateMeta as t, unwrapResponse as u };
