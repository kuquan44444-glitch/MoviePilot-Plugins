const messages = {
	"en-US": {
	"HLS 广告分片 URL 正则（可选）": "HLS ad segment URL regex (optional)",
	"LunaTV 原生桥接配置": "LunaTV native bridge configuration",
	"LunaTV 正在搜索源 {}/{}": "LunaTV searching sources {}/{}",
	"LunaTV 资源订阅": "LunaTV Resource Subscriptions",
	"LunaTV 返回 {} 条资源": "LunaTV returned {} resources",
	"LunaTV 配置地址": "LunaTV config URL",
	"MoviePilot API 客户端未注入": "MoviePilot API client not injected",
	"ffmpeg 路径": "ffmpeg path",
	"{} {}（共{}集）": "{} {} ({} episodes)",
	"{}需为 {} 到 {} 之间的整数": "{} must be an integer between {} and {}",
	"· 共": "· total",
	"· 暂停": "· paused",
	"· 等待": "· waiting",
	"下载到本地并整理（去广告）": "Download locally and organize (ad removal)",
	"下载后调用 MoviePilot 整理链": "Run the MoviePilot organizing chain after download",
	"下载目录（可留空）": "Download directory (can be empty)",
	"下载目录（可留空，自动复用 MoviePilot）": "Download folder (may be blank to reuse MoviePilot’s)",
	"不可用": "Unavailable",
	"个活动任务": "active tasks",
	"任务 ×": "tasks ×",
	"任务并发数": "Task concurrency",
	"任务并发数 × 分片线程数不能超过 64": "Task concurrency × segment threads must not exceed 64",
	"使用 MoviePilot 原生识别链给资源预选作品和季数；未匹配时仍可手动处理。": "Uses the native MoviePilot recognition chain to preselect the work and season for resources; unmatched items can still be handled manually.",
	"使用说明": "Instructions",
	"例如 198.18.0.0/15": "e.g. 198.18.0.0/15",
	"例如 adjump|redtraffic|/ad/": "e.g. adjump|redtraffic|/ad/",
	"保存后，LunaTV/苹果 CMS 将接入 MoviePilot 的原生搜索、订阅与下载入口。要去广告请选择“下载到本地并整理”；STRM 是原始直链，不经过 HLS 分片过滤。": "After saving, LunaTV/Apple CMS connects to MoviePilot's native search, subscription and download entries. To remove ads choose “Download locally and organize”; STRM is the original direct link and does not go through HLS segment filtering.",
	"保存配置": "Save configuration",
	"保存配置失败": "Failed to save configuration",
	"健康检查中…": "Health-checking…",
	"健康检查仍在后台运行，请稍后刷新状态查看结果": "The health check is still running in the background; refresh the status later to see results",
	"健康检查进行中": "Health check in progress",
	"健康状态图例": "Health status legend",
	"允许 MoviePilot 识别 LunaTV 媒体": "Allow MoviePilot to recognize LunaTV media",
	"关闭": "Off",
	"关闭时直接写入上面的下载目录；开启后由 MoviePilot 原生整理规则接管。": "When off, writes directly to the download folder above; when on, native MoviePilot organizing rules take over.",
	"内置待安装": "Built-in, to be installed",
	"分片": "segments",
	"分片线程数": "Segment threads",
	"分钟": "Minutes",
	"分钟检查新集": "minutes check for new episodes",
	"刷新 LunaTV 订阅并排队下载": "Refresh LunaTV subscriptions and queue downloads",
	"刷新健康检查状态失败": "Failed to refresh health check status",
	"刷新状态": "Refresh status",
	"加载 LunaTV 状态失败": "Failed to load LunaTV status",
	"匹配到的分片由 N_m3u8DL-RE 跳过；留空仅按闭合 CUE-OUT/CUE-IN 去除。": "Matching segments are skipped by N_m3u8DL-RE; leave blank to remove only by closed CUE-OUT/CUE-IN markers.",
	"单任务分片线程数": "Segment threads per task",
	"只有“下载到本地并整理”会执行 HLS 广告分片过滤；STRM 是原始直链，不去广告。": "Only \"Download locally and organize\" filters HLS ad segments; STRM is the original direct link with no ad removal.",
	"只有本地下载模式会执行 HLS 广告分片过滤并生成 MP4。": "Only local download mode performs HLS ad-segment filtering and generates MP4.",
	"可信网络 CIDR（可选）": "Trusted network CIDR (optional)",
	"同时下载任务数": "Concurrent download tasks",
	"同步中": "Syncing",
	"启动健康检查失败": "Failed to start health check",
	"启用原生桥接": "Enable native bridge",
	"启用后，LunaTV 将以 MoviePilot 原生搜索、订阅与下载入口出现。": "When enabled, LunaTV appears as a native MoviePilot search, subscription and download entry.",
	"启用插件": "Enable plugin",
	"启用系统智能助手识别": "Enable system assistant recognition",
	"启用资源站（可选）": "Enabled resource sites (optional)",
	"启用资源站（逗号分隔）": "Enabled resource sites (comma-separated)",
	"填写后优先使用此目录；留空则按媒体类型读取 MoviePilot 的本地下载目录。": "If filled, this folder is preferred; if blank, the local MoviePilot download folder for the media type is used.",
	"填写后优先使用；留空时依次使用 MoviePilot 传入目录、订阅保存目录、按媒体类型的本地下载目录。": "If filled, it takes priority; if empty, it uses in order the directory passed by MoviePilot, the subscription save directory, and the local download directory by media type.",
	"填写来源 key，使用逗号分隔。": "Enter source keys separated by commas.",
	"处理方式": "Handling mode",
	"复用 MoviePilot 智能助手配置（DeepSeek 等），自动清理片名后再查 TMDB/CMS；未配置时自动回退原名称。": "Reuses the MoviePilot assistant settings (DeepSeek etc.) to clean titles before querying TMDB/CMS; falls back to the original name when not configured.",
	"多季合集": "Multi-season collection",
	"失败": "Failed",
	"媒体库": "Media library",
	"完成后刷新媒体服务器（可选）": "Refresh media server on completion (optional)",
	"尚未开始健康检查": "Health check not started yet",
	"已加载": "Loaded",
	"已启用，下载目录：{}。任务按设置并发执行，完成后可刷新 Emby。": "Enabled, download directory: {}. Tasks run concurrently as configured; refresh Emby when done.",
	"已就绪": "Ready",
	"并发上限：": "Concurrency limit:",
	"开启后，下载完成并由 MoviePilot 原生整理时生成 NFO。": "When on, generates NFO when downloads complete and are organized natively by MoviePilot.",
	"当前 MoviePilot 未提供配置保存接口": "This MoviePilot does not provide a configuration save API",
	"当前平台不支持": "Not supported on this platform",
	"当前队列：运行": "Current queue: running",
	"待检查": "Pending check",
	"成功": "Success",
	"所有匹配源都排队": "Queue all matching sources",
	"打开页面仅读取缓存；搜索会跳过“配置禁用”的来源，网络不通的来源仍会尝试调用": "Opening the page only reads cache; search skips sources “disabled in config”, while unreachable sources are still attempted",
	"按电影/电视剧匹配已配置的本地下载目录；远程存储不会直接写入。": "Matches the configured local download folder by movie/TV; remote storage is never written directly.",
	"按配置顺序选一个（推荐）": "Pick one in configured order (recommended)",
	"接入 LunaTV/MoonTV 苹果 CMS 资源，复用 MoviePilot 原生搜索、订阅、目录、整理与媒体库链路。": "Connects LunaTV/MoonTV Apple CMS resources and reuses MoviePilot's native search, subscription, catalog, organizing and library pipeline.",
	"接入 MoviePilot 原生搜索、订阅与下载；播放继续交给既有 Emby。": "Connects to MoviePilot's native search, subscriptions and downloads; playback stays with the existing Emby.",
	"搜索功能": "Search feature",
	"搜索后自动关联 TMDB": "Auto-link TMDB after search",
	"播放": "Playback",
	"操作": "Action",
	"支持": "Supported",
	"无需重复配置 DeepSeek、TMDB、下载目录、整理规则、Emby 或链接权限；订阅地址内的资源站全部读取。任务按设置并发执行，目录内没有正在下载的缓存文件后才显示完整文件夹。": "No need to reconfigure DeepSeek, TMDB, download folders, organizing rules, Emby or link permissions; all resource sites in the subscription URL are read. Tasks run concurrently as configured, and the complete folder is shown only after no cache files are still downloading in it.",
	"暂无记录": "No records yet",
	"暂未读取到资源站配置": "No resource site configuration read yet",
	"更新“{}”状态失败": "Failed to update “{}” status",
	"最大任务并发数": "Maximum concurrent tasks",
	"最近一次健康检查失败：": "Last health check failed:",
	"最近一次媒体库或订阅进度同步失败：": "Last media library or subscription progress sync failed:",
	"最近一次追更失败：": "Last follow-up update failed:",
	"最近一轮": "Last round",
	"最近同步：": "Last sync:",
	"最近检查": "Last check",
	"最近追更：": "Last follow-up:",
	"未启用": "Not enabled",
	"未找到下载目录。可在插件设置填写目录，或在 MoviePilot 目录设置中配置本地下载目录。": "Download folder not found. Enter one in the plugin settings, or configure a local download folder in MoviePilot folder settings.",
	"未检查": "Not checked",
	"未配置": "Not configured",
	"本轮进度": "This round's progress",
	"来源": "Source",
	"来源健康检查间隔": "Source health check interval",
	"来源健康检查间隔（分钟）": "Source health check interval (minutes)",
	"来源健康检查：每": "Source health check: every",
	"来源健康状态": "Source health status",
	"来源：": "Source:",
	"次": "times",
	"正在读取来源清单…": "Reading source list…",
	"正在读取资源站配置…": "Reading resource site configuration…",
	"正在逐个检查来源": "Checking sources one by one",
	"正常": "Normal",
	"测试": "Test",
	"测试中…": "Testing…",
	"测试来源 ": "Test source ",
	"状态": "Status",
	"生成 NFO 元数据": "Generate NFO metadata",
	"生成 STRM（原始直链，不去广告）": "Generate STRM (original direct link, no ad removal)",
	"留空允许配置中的全部来源": "Leave empty to allow all sources in the configuration",
	"留空则刷新所有已启用媒体服务器；播放仍在 Emby/Jellyfin 页面完成。": "Leave blank to refresh all enabled media servers; playback still happens in Emby/Jellyfin.",
	"留空自动选择": "Leave empty for auto-selection",
	"目录": "Directory",
	"目录、DeepSeek、TMDB、整理规则、媒体服务器和链接权限均沿用 MoviePilot 设置；订阅地址内的资源站全部读取。默认 2 个任务、每任务 16 个分片线程，总分片并发限制为 64；遇到 429、超时或磁盘繁忙时请调低。": "Directories, DeepSeek, TMDB, organization rules, media servers and link permissions all follow MoviePilot settings; all resource sites in the subscription URL are read. Default 2 tasks, 16 segment threads per task, total segment concurrency limited to 64; lower it on 429, timeouts or busy disk.",
	"目录：": "Directory:",
	"立即健康检查": "Health check now",
	"立即健康检查所有来源": "Health-check all sources now",
	"等待本轮检查": "Waiting for this round's check",
	"缓存": "cache",
	"缓存：完成后才整理": "Cache: organize only after completion",
	"网址": "URL",
	"自动关联": "Auto-link",
	"自动刷新": "Auto-refresh",
	"自动读取 MoviePilot 目录设置": "Auto-read MoviePilot folder settings",
	"自动追更": "Auto follow-up",
	"范围 15–1440，默认 60。打开插件页仅读取缓存，定时任务才会执行健康检查。": "Range 15–1440, default 60. Opening the plugin page only reads cache; the scheduled task runs the health check.",
	"范围 1–4，默认 2。": "Range 1–4, default 2.",
	"范围 4–32，默认 16；与任务并发数相乘不能超过 64。": "Range 4–32, default 16; multiplied by task concurrency it must not exceed 64.",
	"范围 {}–{}，默认 {}。": "Range {}–{}, default {}.",
	"范围 {}–{}，默认 {}；总分片并发不超过 {}。": "Range {}–{}, default {}; total segment concurrency must not exceed {}.",
	"范围 {}–{}，默认 {}；打开插件页仅读取缓存。": "Range {}–{}, default {}; opening the plugin page only reads cache.",
	"订阅任务按设置并发执行；目录、智能助手、TMDB、整理链和媒体库均复用 MoviePilot 设置。目录内没有正在下载的缓存文件后，媒体库才会显示完整文件夹。": "Subscription tasks run concurrently as configured; folders, assistant, TMDB, organizing chain and library all reuse MoviePilot settings. The library shows the complete folder only after no cache files are still downloading in it.",
	"订阅资源站策略": "Subscription resource-site strategy",
	"让 V3 全局媒体链按 lunatv 媒体身份读取详情；只处理本插件来源，不影响 TMDB 等其它来源。": "Lets the V3 global media chain read details by lunatv media identity; only handles this plugin’s source, without affecting TMDB or other sources.",
	"请先启用插件": "Enable the plugin first",
	"请先启用插件后进行健康检查": "Enable the plugin before running a health check",
	"请求失败": "Request failed",
	"资源名称": "Resource name",
	"资源站数量": "Resource sites",
	"进行中": "In progress",
	"远程来源清单刷新失败，当前使用": "Remote source list refresh failed; currently using",
	"追更：每": "Follow-up: every",
	"配置": "Configuration",
	"配置启用": "Enabled in config",
	"配置已保存": "Configuration saved",
	"配置禁用": "Disabled in config",
	"重新检查“{}”失败": "Failed to re-check “{}”",
	"队列间隔（分钟）": "Queue interval (minutes)",
	"默认拒绝私网配置、CMS 和媒体地址；Fake-IP 或可信内网环境才填写 CIDR。": "Private-network config, CMS and media addresses are rejected by default; fill in CIDR only for Fake-IP or trusted LAN environments.",
	"默认拒绝私网配置、CMS 和媒体地址；Fake-IP 或可信内网环境才填写。": "Private-network config, CMS and media addresses are rejected by default; fill in only for Fake-IP or trusted LAN environments.",
	"默认过滤常见广告路径；留空则只删除闭合 CUE-OUT/CUE-IN 标记区间。不要用单独的 DISCONTINUITY 作为删除条件。": "Common ad paths are filtered by default; leave empty to only delete closed CUE-OUT/CUE-IN marked ranges. Do not use a lone DISCONTINUITY as a deletion condition.",
	"：MoviePilot 活跃电视剧订阅会定期重新搜索；已完成和正在下载的集数会跳过，只排队新增集。": ": active MoviePilot TV subscriptions are re-searched periodically; completed and downloading episodes are skipped, only new episodes are queued.",
	"：插件不内置 m3u8 播放器，播放仍由已有 Emby/Jellyfin 页面负责。": ": the plugin has no built-in m3u8 player; playback remains handled by the existing Emby/Jellyfin pages.",
	"：有明确季号或 TMDB 季集数能完整对应时才会自动分季；无法确认时会暂停，避免错放。": ": seasons are split automatically only with a clear season number or a complete TMDB season/episode match; if unconfirmed it pauses to avoid misplacement.",
	"：目录内没有正在下载的缓存文件后才显示完整文件夹；完成后可请求 Emby/Jellyfin 刷新。": ": the complete folder is shown only after no cache files are downloading in the directory; on completion it can ask Emby/Jellyfin to refresh.",
	"：目录留空时按媒体类型读取 MoviePilot 的本地目录；填写插件目录则优先使用插件目录。": ": leave the directory empty to read MoviePilot's local directory by media type; filling in a plugin directory takes priority.",
	"LunaTV 下载队列": "LunaTV download queue",
	"LunaTV 来源健康检查": "LunaTV source health check",
	"LunaTV 订阅刷新": "LunaTV subscription refresh",
	"TMDB 搜索失败：{}": "TMDB search failed: {}",
	"任务不存在或不可重试": "Task does not exist or cannot be retried",
	"任务重复，或未配置下载目录": "Duplicate task, or download directory not configured",
	"保存来源状态失败：{}": "Failed to save source status: {}",
	"刷新正在执行": "Refresh is in progress",
	"只允许 http/https m3u8 地址": "Only http/https m3u8 URLs are allowed",
	"已加入下载队列": "Added to download queue",
	"已加入刷新队列": "Added to refresh queue",
	"已读取 MoviePilot 智能助手配置": "MoviePilot AI assistant configuration loaded",
	"探索失败：{}": "Discover failed: {}",
	"插件尚未初始化": "Plugin is not initialized yet",
	"插件未启用": "Plugin is not enabled",
	"搜索失败：{}": "Search failed: {}",
	"无效的 LunaTV 资源令牌": "Invalid LunaTV resource token",
	"未启用系统智能助手识别": "System AI assistant recognition is not enabled",
	"未找到下载目录，请先配置插件目录或 MoviePilot 目录设置": "Download directory not found; configure the plugin directory or MoviePilot directory settings first",
	"来源不存在": "Source does not exist",
	"来源不存在或已从配置中移除": "Source does not exist or was removed from configuration",
	"来源健康检查启动失败": "Failed to start source health check",
	"来源健康检查已停止": "Source health check stopped",
	"来源健康检查已启动": "Source health check started",
	"来源健康检查正在运行": "Source health check is running",
	"缺少 m3u8 地址": "Missing m3u8 URL",
	"缺少搜索名称": "Missing search name",
	"请先启用 LunaTV 插件": "Enable the LunaTV plugin first",
	"请提供来源标识和启用状态": "Provide the source ID and enabled state",
	"请输入电影或剧集名称": "Enter a movie or show name",
	"读取 LunaTV 配置失败：{}": "Failed to read LunaTV configuration: {}",
	"界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "UI text now supports en-US / vi-VN (i18n.json and frontend runtime, dist rebuilt); notifications, service names, and runtime messages are translated too."
},
	"vi-VN": {
	"HLS 广告分片 URL 正则（可选）": "Regex URL phân đoạn quảng cáo HLS (tùy chọn)",
	"LunaTV 原生桥接配置": "Cấu hình cầu nối gốc LunaTV",
	"LunaTV 正在搜索源 {}/{}": "LunaTV đang tìm nguồn {}/{}",
	"LunaTV 资源订阅": "Đăng ký theo dõi nguồn LunaTV",
	"LunaTV 返回 {} 条资源": "LunaTV trả {} tài nguyên",
	"LunaTV 配置地址": "Địa chỉ cấu hình LunaTV",
	"MoviePilot API 客户端未注入": "Chưa tiêm máy khách API MoviePilot",
	"ffmpeg 路径": "Đường dẫn ffmpeg",
	"{} {}（共{}集）": "{} {} (tổng {} tập)",
	"{}需为 {} 到 {} 之间的整数": "{} phải là số nguyên từ {} đến {}",
	"· 共": "· tổng",
	"· 暂停": "· tạm dừng",
	"· 等待": "· chờ",
	"下载到本地并整理（去广告）": "Tải về máy và sắp xếp (bỏ quảng cáo)",
	"下载后调用 MoviePilot 整理链": "Sau khi tải xong gọi chuỗi sắp xếp của MoviePilot",
	"下载目录（可留空）": "Thư mục tải (có thể để trống)",
	"下载目录（可留空，自动复用 MoviePilot）": "Thư mục tải xuống (có thể để trống, tự dùng của MoviePilot)",
	"不可用": "Không khả dụng",
	"个活动任务": "tác vụ đang hoạt động",
	"任务 ×": "tác vụ ×",
	"任务并发数": "Số tác vụ đồng thời",
	"任务并发数 × 分片线程数不能超过 64": "Số tác vụ đồng thời × luồng phân đoạn không được vượt 64",
	"使用 MoviePilot 原生识别链给资源预选作品和季数；未匹配时仍可手动处理。": "Dùng chuỗi nhận diện gốc của MoviePilot để chọn trước tác phẩm và mùa cho tài nguyên; không khớp vẫn xử lý tay được.",
	"使用说明": "Hướng dẫn sử dụng",
	"例如 198.18.0.0/15": "Ví dụ 198.18.0.0/15",
	"例如 adjump|redtraffic|/ad/": "Ví dụ adjump|redtraffic|/ad/",
	"保存后，LunaTV/苹果 CMS 将接入 MoviePilot 的原生搜索、订阅与下载入口。要去广告请选择“下载到本地并整理”；STRM 是原始直链，不经过 HLS 分片过滤。": "Sau khi lưu, LunaTV/Apple CMS sẽ kết nối lối vào tìm kiếm, đăng ký theo dõi và tải gốc của MoviePilot. Muốn bỏ quảng cáo hãy chọn “Tải về máy và sắp xếp”; STRM là liên kết trực tiếp gốc, không qua lọc phân đoạn HLS.",
	"保存配置": "Lưu cấu hình",
	"保存配置失败": "Lưu cấu hình thất bại",
	"健康检查中…": "Đang kiểm tra sức khỏe…",
	"健康检查仍在后台运行，请稍后刷新状态查看结果": "Kiểm tra sức khỏe vẫn chạy nền; lát nữa làm mới trạng thái để xem kết quả",
	"健康检查进行中": "Đang kiểm tra sức khỏe",
	"健康状态图例": "Chú giải trạng thái sức khỏe",
	"允许 MoviePilot 识别 LunaTV 媒体": "Cho phép MoviePilot nhận diện media LunaTV",
	"关闭": "Tắt",
	"关闭时直接写入上面的下载目录；开启后由 MoviePilot 原生整理规则接管。": "Khi tắt ghi thẳng vào thư mục tải phía trên; khi bật, quy tắc sắp xếp gốc của MoviePilot tiếp quản.",
	"内置待安装": "Tích hợp sẵn, chờ cài",
	"分片": "phân đoạn",
	"分片线程数": "Luồng phân đoạn",
	"分钟": "Phút",
	"分钟检查新集": "phút kiểm tra tập mới",
	"刷新 LunaTV 订阅并排队下载": "Làm mới đăng ký theo dõi LunaTV và xếp hàng tải",
	"刷新健康检查状态失败": "Làm mới trạng thái kiểm tra sức khỏe thất bại",
	"刷新状态": "Làm mới trạng thái",
	"加载 LunaTV 状态失败": "Tải trạng thái LunaTV thất bại",
	"匹配到的分片由 N_m3u8DL-RE 跳过；留空仅按闭合 CUE-OUT/CUE-IN 去除。": "Phân đoạn khớp sẽ được N_m3u8DL-RE bỏ qua; để trống chỉ loại bỏ theo dấu CUE-OUT/CUE-IN khép kín.",
	"单任务分片线程数": "Số luồng phân đoạn mỗi tác vụ",
	"只有“下载到本地并整理”会执行 HLS 广告分片过滤；STRM 是原始直链，不去广告。": "Chỉ \"Tải về máy và sắp xếp\" mới lọc phân đoạn quảng cáo HLS; STRM là liên kết trực tiếp gốc, không bỏ quảng cáo.",
	"只有本地下载模式会执行 HLS 广告分片过滤并生成 MP4。": "Chỉ chế độ tải về máy mới lọc phân đoạn quảng cáo HLS và tạo MP4.",
	"可信网络 CIDR（可选）": "CIDR mạng tin cậy (tùy chọn)",
	"同时下载任务数": "Số tác vụ tải đồng thời",
	"同步中": "Đang đồng bộ",
	"启动健康检查失败": "Khởi động kiểm tra sức khỏe thất bại",
	"启用原生桥接": "Bật cầu nối gốc",
	"启用后，LunaTV 将以 MoviePilot 原生搜索、订阅与下载入口出现。": "Khi bật, LunaTV sẽ xuất hiện như lối vào tìm kiếm, đăng ký theo dõi và tải gốc của MoviePilot.",
	"启用插件": "Bật plugin",
	"启用系统智能助手识别": "Bật nhận diện bằng trợ lý AI của hệ thống",
	"启用资源站（可选）": "Trang tài nguyên được bật (tùy chọn)",
	"启用资源站（逗号分隔）": "Trang tài nguyên đã bật (cách nhau bằng dấu phẩy)",
	"填写后优先使用此目录；留空则按媒体类型读取 MoviePilot 的本地下载目录。": "Điền thì ưu tiên thư mục này; để trống thì đọc thư mục tải cục bộ của MoviePilot theo loại media.",
	"填写后优先使用；留空时依次使用 MoviePilot 传入目录、订阅保存目录、按媒体类型的本地下载目录。": "Điền sẽ ưu tiên dùng; để trống lần lượt dùng thư mục MoviePilot truyền vào, thư mục lưu đăng ký theo dõi, thư mục tải cục bộ theo loại media.",
	"填写来源 key，使用逗号分隔。": "Điền key nguồn, phân cách bằng dấu phẩy.",
	"处理方式": "Cách xử lý",
	"复用 MoviePilot 智能助手配置（DeepSeek 等），自动清理片名后再查 TMDB/CMS；未配置时自动回退原名称。": "Dùng lại cấu hình trợ lý AI MoviePilot (DeepSeek...) để làm sạch tên phim rồi mới tra TMDB/CMS; chưa cấu hình thì tự dự phòng tên gốc.",
	"多季合集": "Bộ nhiều mùa",
	"失败": "Thất bại",
	"媒体库": "Thư viện media",
	"完成后刷新媒体服务器（可选）": "Hoàn tất làm mới máy chủ media (tùy chọn)",
	"尚未开始健康检查": "Chưa bắt đầu kiểm tra sức khỏe",
	"已加载": "Đã tải",
	"已启用，下载目录：{}。任务按设置并发执行，完成后可刷新 Emby。": "Đã bật, thư mục tải: {}. Tác vụ chạy đồng thời theo cài đặt, xong có thể làm mới Emby.",
	"已就绪": "Sẵn sàng",
	"并发上限：": "Giới hạn đồng thời:",
	"开启后，下载完成并由 MoviePilot 原生整理时生成 NFO。": "Bật lên, khi tải xong và được MoviePilot sắp xếp gốc sẽ tạo NFO.",
	"当前 MoviePilot 未提供配置保存接口": "MoviePilot hiện tại không cung cấp giao diện lưu cấu hình",
	"当前平台不支持": "Nền tảng hiện tại không hỗ trợ",
	"当前队列：运行": "Hàng đợi hiện tại: đang chạy",
	"待检查": "Chờ kiểm tra",
	"成功": "Thành công",
	"所有匹配源都排队": "Xếp hàng mọi nguồn khớp",
	"打开页面仅读取缓存；搜索会跳过“配置禁用”的来源，网络不通的来源仍会尝试调用": "Mở trang chỉ đọc bộ đệm; tìm kiếm bỏ qua nguồn “tắt trong cấu hình”, nguồn không thông mạng vẫn được thử gọi",
	"按电影/电视剧匹配已配置的本地下载目录；远程存储不会直接写入。": "Khớp thư mục tải cục bộ đã cấu hình theo phim lẻ/phim bộ; lưu trữ từ xa không ghi trực tiếp.",
	"按配置顺序选一个（推荐）": "Chọn một theo thứ tự cấu hình (khuyến nghị)",
	"接入 LunaTV/MoonTV 苹果 CMS 资源，复用 MoviePilot 原生搜索、订阅、目录、整理与媒体库链路。": "Kết nối nguồn Apple CMS của LunaTV/MoonTV và dùng lại quy trình tìm kiếm, đăng ký theo dõi, danh mục, sắp xếp và thư viện gốc của MoviePilot.",
	"接入 MoviePilot 原生搜索、订阅与下载；播放继续交给既有 Emby。": "Kết nối tìm kiếm, đăng ký theo dõi và tải gốc của MoviePilot; phát vẫn do Emby hiện có đảm nhiệm.",
	"搜索功能": "Tính năng tìm kiếm",
	"搜索后自动关联 TMDB": "Tìm xong tự liên kết TMDB",
	"播放": "Phát",
	"操作": "Thao tác",
	"支持": "Hỗ trợ",
	"无需重复配置 DeepSeek、TMDB、下载目录、整理规则、Emby 或链接权限；订阅地址内的资源站全部读取。任务按设置并发执行，目录内没有正在下载的缓存文件后才显示完整文件夹。": "Không cần cấu hình lại DeepSeek, TMDB, thư mục tải, quy tắc sắp xếp, Emby hay quyền liên kết; mọi trang tài nguyên trong địa chỉ đăng ký đều được đọc. Tác vụ chạy song song theo cài đặt, thư mục đầy đủ chỉ hiển thị khi trong thư mục không còn file đệm đang tải.",
	"暂无记录": "Chưa có bản ghi",
	"暂未读取到资源站配置": "Chưa đọc được cấu hình trang tài nguyên",
	"更新“{}”状态失败": "Cập nhật trạng thái “{}” thất bại",
	"最大任务并发数": "Số tác vụ đồng thời tối đa",
	"最近一次健康检查失败：": "Kiểm tra sức khỏe gần nhất thất bại:",
	"最近一次媒体库或订阅进度同步失败：": "Đồng bộ thư viện media hoặc tiến độ đăng ký theo dõi gần nhất thất bại:",
	"最近一次追更失败：": "Cập nhật tập mới gần nhất thất bại:",
	"最近一轮": "Lượt gần nhất",
	"最近同步：": "Đồng bộ gần nhất:",
	"最近检查": "Kiểm tra gần nhất",
	"最近追更：": "Theo dõi tập mới gần nhất:",
	"未启用": "Chưa bật",
	"未找到下载目录。可在插件设置填写目录，或在 MoviePilot 目录设置中配置本地下载目录。": "Không tìm thấy thư mục tải. Có thể điền thư mục trong cài đặt plugin, hoặc cấu hình thư mục tải cục bộ trong cài đặt thư mục MoviePilot.",
	"未检查": "Chưa kiểm tra",
	"未配置": "Chưa cấu hình",
	"本轮进度": "Tiến độ lượt này",
	"来源": "Nguồn",
	"来源健康检查间隔": "Khoảng kiểm tra sức khỏe nguồn",
	"来源健康检查间隔（分钟）": "Khoảng kiểm tra sức khỏe nguồn (phút)",
	"来源健康检查：每": "Kiểm tra sức khỏe nguồn: mỗi",
	"来源健康状态": "Trạng thái sức khỏe nguồn",
	"来源：": "Nguồn:",
	"次": "lần",
	"正在读取来源清单…": "Đang đọc danh sách nguồn…",
	"正在读取资源站配置…": "Đang đọc cấu hình trang tài nguyên…",
	"正在逐个检查来源": "Đang kiểm tra từng nguồn",
	"正常": "Bình thường",
	"测试": "Kiểm tra",
	"测试中…": "Đang kiểm tra…",
	"测试来源 ": "Kiểm tra nguồn ",
	"状态": "Trạng thái",
	"生成 NFO 元数据": "Tạo metadata NFO",
	"生成 STRM（原始直链，不去广告）": "Tạo STRM (liên kết trực tiếp gốc, không bỏ quảng cáo)",
	"留空允许配置中的全部来源": "Để trống cho phép mọi nguồn trong cấu hình",
	"留空则刷新所有已启用媒体服务器；播放仍在 Emby/Jellyfin 页面完成。": "Để trống sẽ làm mới mọi máy chủ media đang bật; phát vẫn thực hiện ở trang Emby/Jellyfin.",
	"留空自动选择": "Để trống tự chọn",
	"目录": "Thư mục",
	"目录、DeepSeek、TMDB、整理规则、媒体服务器和链接权限均沿用 MoviePilot 设置；订阅地址内的资源站全部读取。默认 2 个任务、每任务 16 个分片线程，总分片并发限制为 64；遇到 429、超时或磁盘繁忙时请调低。": "Thư mục, DeepSeek, TMDB, quy tắc sắp xếp, máy chủ media và quyền liên kết đều theo cài đặt MoviePilot; mọi trang tài nguyên trong địa chỉ đăng ký đều được đọc. Mặc định 2 tác vụ, mỗi tác vụ 16 luồng phân đoạn, tổng đồng thời phân đoạn giới hạn 64; gặp 429, hết thời gian hoặc đĩa bận hãy giảm xuống.",
	"目录：": "Thư mục:",
	"立即健康检查": "Kiểm tra sức khỏe ngay",
	"立即健康检查所有来源": "Kiểm tra sức khỏe mọi nguồn ngay",
	"等待本轮检查": "Chờ kiểm tra lượt này",
	"缓存": "bộ đệm",
	"缓存：完成后才整理": "Bộ đệm: xong mới sắp xếp",
	"网址": "Địa chỉ web",
	"自动关联": "Tự liên kết",
	"自动刷新": "Tự làm mới",
	"自动读取 MoviePilot 目录设置": "Tự đọc cài đặt thư mục MoviePilot",
	"自动追更": "Tự theo dõi tập mới",
	"范围 15–1440，默认 60。打开插件页仅读取缓存，定时任务才会执行健康检查。": "Khoảng 15–1440, mặc định 60. Mở trang plugin chỉ đọc bộ đệm; tác vụ định kỳ mới kiểm tra sức khỏe.",
	"范围 1–4，默认 2。": "Khoảng 1–4, mặc định 2.",
	"范围 4–32，默认 16；与任务并发数相乘不能超过 64。": "Khoảng 4–32, mặc định 16; nhân với số tác vụ đồng thời không được vượt 64.",
	"范围 {}–{}，默认 {}。": "Khoảng {}–{}, mặc định {}.",
	"范围 {}–{}，默认 {}；总分片并发不超过 {}。": "Khoảng {}–{}, mặc định {}; tổng đồng thời phân đoạn không vượt {}.",
	"范围 {}–{}，默认 {}；打开插件页仅读取缓存。": "Khoảng {}–{}, mặc định {}; mở trang plugin chỉ đọc bộ đệm.",
	"订阅任务按设置并发执行；目录、智能助手、TMDB、整理链和媒体库均复用 MoviePilot 设置。目录内没有正在下载的缓存文件后，媒体库才会显示完整文件夹。": "Tác vụ đăng ký theo dõi chạy song song theo cài đặt; thư mục, trợ lý AI, TMDB, chuỗi sắp xếp và thư viện đều dùng lại cài đặt MoviePilot. Trong thư mục không còn file đệm đang tải, thư viện mới hiển thị thư mục đầy đủ.",
	"订阅资源站策略": "Chiến lược trang tài nguyên đăng ký theo dõi",
	"让 V3 全局媒体链按 lunatv 媒体身份读取详情；只处理本插件来源，不影响 TMDB 等其它来源。": "Để chuỗi media toàn cục V3 đọc chi tiết theo danh tính media lunatv; chỉ xử lý nguồn của plugin này, không ảnh hưởng TMDB và nguồn khác.",
	"请先启用插件": "Hãy bật plugin trước",
	"请先启用插件后进行健康检查": "Bật plugin rồi mới kiểm tra sức khỏe",
	"请求失败": "Yêu cầu thất bại",
	"资源名称": "Tên tài nguyên",
	"资源站数量": "Số trang tài nguyên",
	"进行中": "Đang tiến hành",
	"远程来源清单刷新失败，当前使用": "Làm mới danh sách nguồn từ xa thất bại; hiện dùng",
	"追更：每": "Theo dõi tập mới: mỗi",
	"配置": "Cấu hình",
	"配置启用": "Bật trong cấu hình",
	"配置已保存": "Đã lưu cấu hình",
	"配置禁用": "Tắt trong cấu hình",
	"重新检查“{}”失败": "Kiểm tra lại “{}” thất bại",
	"队列间隔（分钟）": "Khoảng hàng đợi (phút)",
	"默认拒绝私网配置、CMS 和媒体地址；Fake-IP 或可信内网环境才填写 CIDR。": "Mặc định từ chối cấu hình mạng riêng, CMS và địa chỉ media; môi trường Fake-IP hoặc mạng nội bộ tin cậy mới điền CIDR.",
	"默认拒绝私网配置、CMS 和媒体地址；Fake-IP 或可信内网环境才填写。": "Mặc định từ chối cấu hình mạng riêng, địa chỉ CMS và media; chỉ điền khi Fake-IP hoặc mạng nội bộ tin cậy.",
	"默认过滤常见广告路径；留空则只删除闭合 CUE-OUT/CUE-IN 标记区间。不要用单独的 DISCONTINUITY 作为删除条件。": "Mặc định lọc đường dẫn quảng cáo thường gặp; để trống chỉ xóa khoảng đánh dấu CUE-OUT/CUE-IN đã đóng. Đừng dùng riêng DISCONTINUITY làm điều kiện xóa.",
	"：MoviePilot 活跃电视剧订阅会定期重新搜索；已完成和正在下载的集数会跳过，只排队新增集。": ": đăng ký theo dõi phim bộ đang hoạt động của MoviePilot được tìm lại định kỳ; tập đã xong và đang tải bị bỏ qua, chỉ xếp hàng tập mới.",
	"：插件不内置 m3u8 播放器，播放仍由已有 Emby/Jellyfin 页面负责。": ": plugin không tích hợp trình phát m3u8; phát vẫn do trang Emby/Jellyfin hiện có đảm nhiệm.",
	"：有明确季号或 TMDB 季集数能完整对应时才会自动分季；无法确认时会暂停，避免错放。": ": chỉ tự chia mùa khi có số mùa rõ ràng hoặc số mùa/tập TMDB khớp hoàn toàn; không xác nhận được sẽ tạm dừng tránh đặt sai.",
	"：目录内没有正在下载的缓存文件后才显示完整文件夹；完成后可请求 Emby/Jellyfin 刷新。": ": thư mục đầy đủ chỉ hiện sau khi không còn tệp đệm đang tải trong thư mục; xong có thể yêu cầu Emby/Jellyfin làm mới.",
	"：目录留空时按媒体类型读取 MoviePilot 的本地目录；填写插件目录则优先使用插件目录。": ": để trống thư mục sẽ đọc thư mục cục bộ của MoviePilot theo loại media; điền thư mục plugin sẽ ưu tiên dùng thư mục plugin.",
	"LunaTV 下载队列": "Hàng đợi tải xuống LunaTV",
	"LunaTV 来源健康检查": "Kiểm tra tình trạng nguồn LunaTV",
	"LunaTV 订阅刷新": "Làm mới đăng ký theo dõi LunaTV",
	"TMDB 搜索失败：{}": "Tìm kiếm TMDB thất bại: {}",
	"任务不存在或不可重试": "Tác vụ không tồn tại hoặc không thể thử lại",
	"任务重复，或未配置下载目录": "Tác vụ trùng lặp, hoặc chưa cấu hình thư mục tải xuống",
	"保存来源状态失败：{}": "Lưu trạng thái nguồn thất bại: {}",
	"刷新正在执行": "Đang làm mới",
	"只允许 http/https m3u8 地址": "Chỉ cho phép địa chỉ m3u8 http/https",
	"已加入下载队列": "Đã vào hàng đợi tải xuống",
	"已加入刷新队列": "Đã vào hàng đợi làm mới",
	"已读取 MoviePilot 智能助手配置": "Đã đọc cấu hình trợ lý AI của MoviePilot",
	"探索失败：{}": "Khám phá thất bại: {}",
	"插件尚未初始化": "Plugin chưa khởi tạo",
	"插件未启用": "Plugin chưa bật",
	"搜索失败：{}": "Tìm kiếm thất bại: {}",
	"无效的 LunaTV 资源令牌": "Token tài nguyên LunaTV không hợp lệ",
	"未启用系统智能助手识别": "Chưa bật nhận diện bằng trợ lý AI của hệ thống",
	"未找到下载目录，请先配置插件目录或 MoviePilot 目录设置": "Không tìm thấy thư mục tải xuống, hãy cấu hình thư mục plugin hoặc cài đặt thư mục MoviePilot trước",
	"来源不存在": "Nguồn không tồn tại",
	"来源不存在或已从配置中移除": "Nguồn không tồn tại hoặc đã bị gỡ khỏi cấu hình",
	"来源健康检查启动失败": "Khởi động kiểm tra tình trạng nguồn thất bại",
	"来源健康检查已停止": "Kiểm tra tình trạng nguồn đã dừng",
	"来源健康检查已启动": "Kiểm tra tình trạng nguồn đã khởi động",
	"来源健康检查正在运行": "Kiểm tra tình trạng nguồn đang chạy",
	"缺少 m3u8 地址": "Thiếu địa chỉ m3u8",
	"缺少搜索名称": "Thiếu tên tìm kiếm",
	"请先启用 LunaTV 插件": "Hãy bật plugin LunaTV trước",
	"请提供来源标识和启用状态": "Hãy cung cấp mã nguồn và trạng thái bật",
	"请输入电影或剧集名称": "Hãy nhập tên phim hoặc bộ phim",
	"读取 LunaTV 配置失败：{}": "Đọc cấu hình LunaTV thất bại: {}",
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
