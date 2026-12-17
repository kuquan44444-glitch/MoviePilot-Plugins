const messages = {
  "en-US": {"qB 任务（连同文件删除）":"qB tasks (deleted with files)","{} 第 {} 季":"{} Season {}","· 同一份数据":"· Same data","· 已不存在":"· No longer exists","· 智能":"· Smart","· 种子里还有":"· Torrent also contains","· 缓冲期还剩":"· buffer remaining","· 认不出季号":"· Season number unrecognized","· 跳过：":"· Skipped:","一次性授权码":"One-time authorization code","上次读取":"Last read","下载目录":"Download folder","不删":"Do not delete","不删（默认）":"Do not delete (default)","个 qB 任务":"qB tasks","个任务":"tasks","个入口":"entries","个别的视频":"other videos","个文件":"files","个文件认不出季号":"files with unrecognized season number","个文件（":"files (","个版本，共":"versions, total","个目录；":"directories;","个种子":"torrents","个，":"items,","令牌到期":"Token expires","保存":"Save","做种":"Seeding","做种中":"Seeding","先在「授权与刷新」里完成极空间授权":"Complete ZSpace authorization in “Authorization and refresh” first","关闭":"Off","其它":"Other","分类":"Category","分类目录（留空读极影视库）":"Category directories (empty = read ZSpace Video library)","删掉库里的入口（硬链接），下载目录里的文件继续做种，不腾空间。极影视里这部片会消失。":"Delete the library entry (hard link); files in the download directory keep seeding and no space is freed. The title disappears from ZSpace Video.","删这个版本":"Delete this version","删除":"Delete","删除…":"Delete…","删除方式":"Deletion method","删除记录":"Deletion records","删除：":"Delete:","刷新":"Refresh","刷新列表":"Refresh list","刷新失败发站内消息（同类问题只提醒一次）":"Send in-site message on refresh failure (same issue reminded once)","动漫 = /sata1/my/data/downloads/anime":"Anime = /sata1/my/data/downloads/anime","去抖：安静多少秒后提交":"Debounce: submit after how many quiet seconds","取消":"Cancel","只从库里移除":"Remove from library only","只从库里移除（继续做种，不腾空间）":"Remove from library only (keep seeding, free no space)","只删库里的入口，继续做种，不腾空间；极影视里这部片会消失。":"Only remove the library entry, keep seeding, free no space; the title disappears from ZSpace Video.","只在下载目录":"Download directory only","只处理打开自动删除之后才看完的；之前已经看过的留在已看列表里，要删请手动。":"Only handles items finished after auto-delete was turned on; previously watched items stay in the watched list and must be deleted manually.","启用":"Enable","大小":"Size","天":"days","失败":"Failed","季，一起":", together","完成":"Completed","官方云中转":"Official cloud relay","官方云中转（默认，HTTPS）":"Official cloud relay (default, HTTPS)","定时读取极影视已看":"Periodically read ZSpace Video watched","将删除":"Will delete","局域网 HTTP 直连":"LAN HTTP direct connection","局域网直连":"LAN direct","局域网直连走明文 HTTP：访问令牌会以明文经过家里网络，同网段的设备能截获它， 拿到后可以在令牌有效期内以你的极空间账号调用接口。只在你信任家里所有设备时用； 好处是不经过极空间云端，云端故障时也能刷新。":"LAN direct connection uses plaintext HTTP: the access token travels in plaintext over your home network and devices on the same segment can intercept it, then call APIs as your ZSpace account while the token is valid. Use only if you trust every device at home; the benefit is bypassing the ZSpace cloud, so refreshing works even during cloud outages.","已停止":"Stopped","已删的文件已不在条目里":"Deleted files are no longer in the item","已处理：":"Processed:","已按你的确认纳入这次删除。":"included in this deletion per your confirmation.","已授权":"Authorized","已提交刷新：{}":"Refresh submitted: {}","已清除本地授权":"Local authorization cleared","已看":"Watched","已看满多少天后执行（缓冲期，至少 1 天）":"Execute after watched for how many days (buffer period, at least 1 day)","已读取极影视：共 {} 个已看{}{}":"Read ZSpace Video: {} watched in total{}{}","库":"Library","库入口、下载目录里的做种文件、qB 任务（含辅种）一起删，腾出空间。删了只能重新下载。":"Library entry, seeding files in the download directory and qB tasks (including cross-seeds) are deleted together, freeing space. Once deleted, re-download is the only option.","库里":"In library","开始授权":"Start authorization","影片":"Title","我确认这些文件属于第":"I confirm these files belong to season","手动":"Manual","手动配置":"Manual configuration","打开下面的链接，用极空间账号登录并同意授权，然后把页面上显示的一次性授权码粘贴回来。 剩余":"Open the link below, log in with your ZSpace account and consent, then paste back the one-time authorization code shown on the page. Remaining","打开极空间授权页面":"Open ZSpace authorization page","扫描中":"Scanning","授权":"Authorization","授权与刷新":"Authorization and refresh","授权后显示":"Shown after authorization","授权成功":"Authorization succeeded","排队":"Queued","提交":"Submit","插件设置":"Plugin settings","整理":"Organization","文件":"File","方式":"Method","无":"None","无任务":"No tasks","时间":"Time","最多攒多少秒":"Maximum accumulation seconds","最近刷新":"Last refresh","有":"There are","未执行":"Not executed","未授权":"Not authorized","未知目录，不会自动刷新":"Unknown directory; no auto-refresh","来源":"Source","极影视库路径（只读）":"ZSpace Video library path (read-only)","极影视库（只读）":"ZSpace Video library (read-only)","极影视里还没有标记已看的影片":"No titles marked watched in ZSpace Video yet","极影视：已刷新":"ZSpace Video: refreshed","极空间地址":"ZSpace address","极空间官方授权登录（不用 cookie），整理后只刷新对应目录；极影视已看列表，可按选项移出库或连同做种一起删除。":"Official ZSpace authorized login (no cookie needed); after organizing, refreshes only the matching folder; for the ZSpace Video watched list, can remove titles from the library or delete them together with seeding, per option.","极空间影视":"ZSpace Video","极空间影视 · 设置":"ZSpace Video · Settings","查看状态":"View status","每行「分类名或ID = 极空间目录」。留空时从只读挂载的极影视库读取（需把 /zspace/zsrp/sqlite/zvideo 只读挂到 /zvideo）。":"One per line: “category name or ID = ZSpace directory”. Empty reads from the read-only mounted ZSpace Video library (mount /zspace/zsrp/sqlite/zvideo read-only to /zvideo).","每行「容器里的路径 => 极空间里的路径」。留空时按 MoviePilot 容器的挂载自动推断。":"One per line: “path in container => path in ZSpace”. Empty infers from the MoviePilot container's mounts.","每隔多少分钟读一次":"Read every how many minutes","没有执行":"Not executed","清除授权":"Clear authorization","清除本插件保存的极空间授权？":"Clear the ZSpace authorization saved by this plugin?","版本":"Version","状态":"Status","电影以极影视「已看过」为准；剧集只认对整季点的「已看过」，单集看完不算。库里的入口和下载目录里做种的文件是同一份数据，只移出库不腾空间。":"Movies follow ZSpace Video's “watched”; TV counts only “watched” marked on the whole season, single episodes do not count. Library entries and seeding files in the download directory are the same data; removing from the library frees no space.","目录":"Directory","目录来源：":"Directory source:","真删除":"Real delete","真删除会删掉下载目录里做种的文件和 qB 任务（含辅种），删了只能重新下载。缓冲期内在极影视里取消「已看过」就不会删。":"Real deletion deletes seeding files in the download directory and qB tasks (including cross-seeds); once deleted, re-download is the only option. Unmarking “watched” in ZSpace Video during the buffer period prevents deletion.","真删除（含做种）":"Real delete (incl. seeding)","真删除（库入口 + 做种文件 + qB 任务，腾出空间）":"Real delete (library entry + seeding files + qB tasks, frees space)","确认":"Confirm","秒，超时请重新开始。":"seconds; restart on timeout.","移出库":"remove from library","空闲":"Idle","立即刷新":"Refresh now","立即读取已看":"Read watched now","站点":"Site","第 {} 季":"Season {}","等待扫描结果上限（秒）":"Wait-for-scan-result limit (seconds)","结果":"Result","自动":"Automatic","自动删除":"Auto-delete","自动删除永远不会删这类文件，只能在这里手动确认。":"Auto-delete never deletes such files; manual confirmation here is required.","自动删除：{}，已看满 {} 天后执行":"Auto-delete: {}, executes {} days after watched","自动删除：关闭（不删）":"Auto-delete: off (no deletion)","记录追溯不到":"Record untraceable","设备":"Device","请求失败":"Request failed","读取中…":"Reading…","读取有错：":"Read error:","路径映射（留空自动推断）":"Path mapping (empty = auto-infer)","还没有记录":"No records yet","还看得到 {} 个已删文件":"{} deleted files still visible","这些库入口这次不移出":"These library entries are not removed this time","这些文件所在的版本连同种子这次都不删":"The versions containing these files and their torrents are not deleted this time","连接方式":"Connection method","连接：":"Connection:","选版本":"Select version","部分失败":"Partial failure","重新授权":"Re-authorize","首次发现已看":"First seen watched","（到期前自动续期）":"(auto-renews before expiry)","（未下载）":"(not downloaded)","（辅种）":"(cross-seed)","）路径里认不出季号（蓝光原盘之类），":") whose season number cannot be recognized from the path (Blu-ray discs etc.),","， 腾出":", freeing","，取消 {}":", cancelled {}","，只在下载目录":", download directory only","，库里":", in library","，新增 {}":", added {}","，腾出":", freed","： 删了":": deleted","：删":": deleted","极影视已看同步与自动删除":"ZSpace Video watched sync and auto-delete","界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。":"UI text now supports en-US / vi-VN (i18n.json and frontend runtime, dist rebuilt); notifications, service names, and runtime messages are translated too."},
  "vi-VN": {"qB 任务（连同文件删除）":"tác vụ qB (xóa cùng tệp)","{} 第 {} 季":"{} Mùa {}","· 同一份数据":"· Cùng dữ liệu","· 已不存在":"· Không còn tồn tại","· 智能":"· Thông minh","· 种子里还有":"· Trong torrent còn","· 缓冲期还剩":"· thời gian đệm còn","· 认不出季号":"· Không nhận ra số mùa","· 跳过：":"· Bỏ qua:","一次性授权码":"Mã ủy quyền một lần","上次读取":"Đọc lần trước","下载目录":"Thư mục tải xuống","不删":"Không xóa","不删（默认）":"Không xóa (mặc định)","个 qB 任务":"tác vụ qB","个任务":"tác vụ","个入口":"lối vào","个别的视频":"video khác","个文件":"tệp","个文件认不出季号":"tệp không nhận ra số mùa","个文件（":"tệp (","个版本，共":"phiên bản, tổng","个目录；":"thư mục;","个种子":"torrent","个，":"mục,","令牌到期":"Mã hết hạn","保存":"Lưu","做种":"Giữ seed","做种中":"Đang giữ seed","先在「授权与刷新」里完成极空间授权":"Trước hết hoàn thành ủy quyền ZSpace trong “Ủy quyền và làm mới”","关闭":"Tắt","其它":"Khác","分类":"Danh mục","分类目录（留空读极影视库）":"Thư mục danh mục (để trống đọc thư viện ZSpace Video)","删掉库里的入口（硬链接），下载目录里的文件继续做种，不腾空间。极影视里这部片会消失。":"Xóa lối vào trong thư viện (liên kết cứng), tệp trong thư mục tải tiếp tục giữ seed, không trống không gian. Phim này biến mất trong ZSpace Video.","删这个版本":"Xóa phiên bản này","删除":"Xóa","删除…":"Xóa…","删除方式":"Cách xóa","删除记录":"Bản ghi xóa","删除：":"Xóa:","刷新":"Làm mới","刷新列表":"Làm mới danh sách","刷新失败发站内消息（同类问题只提醒一次）":"Làm mới thất bại gửi tin trong trang (cùng vấn đề chỉ nhắc một lần)","动漫 = /sata1/my/data/downloads/anime":"Anime = /sata1/my/data/downloads/anime","去抖：安静多少秒后提交":"Chống dội: yên lặng bao nhiêu giây rồi gửi","取消":"Hủy","只从库里移除":"Chỉ gỡ khỏi thư viện","只从库里移除（继续做种，不腾空间）":"Chỉ gỡ khỏi thư viện (tiếp tục giữ seed, không trống không gian)","只删库里的入口，继续做种，不腾空间；极影视里这部片会消失。":"Chỉ xóa lối vào trong thư viện, tiếp tục giữ seed, không trống không gian; phim này biến mất trong ZSpace Video.","只在下载目录":"Chỉ trong thư mục tải","只处理打开自动删除之后才看完的；之前已经看过的留在已看列表里，要删请手动。":"Chỉ xử lý mục xem xong sau khi mở tự xóa; mục đã xem trước đó ở lại danh sách đã xem, muốn xóa hãy thủ công.","启用":"Bật","大小":"Kích thước","天":"ngày","失败":"Thất bại","季，一起":", cùng","完成":"Hoàn thành","官方云中转":"Trung chuyển đám mây chính thức","官方云中转（默认，HTTPS）":"Trung chuyển đám mây chính thức (mặc định, HTTPS)","定时读取极影视已看":"Định kỳ đọc đã xem của ZSpace Video","将删除":"Sẽ xóa","局域网 HTTP 直连":"Kết nối trực tiếp HTTP mạng nội bộ","局域网直连":"Trực tiếp mạng nội bộ","局域网直连走明文 HTTP：访问令牌会以明文经过家里网络，同网段的设备能截获它， 拿到后可以在令牌有效期内以你的极空间账号调用接口。只在你信任家里所有设备时用； 好处是不经过极空间云端，云端故障时也能刷新。":"Kết nối trực tiếp mạng nội bộ đi HTTP rõ: mã truy cập đi dạng rõ qua mạng nhà, thiết bị cùng phân đoạn có thể chặn nó, rồi dùng tài khoản ZSpace của bạn gọi giao diện trong thời hạn mã. Chỉ dùng khi tin mọi thiết bị trong nhà; lợi ích là không qua đám mây ZSpace, đám mây lỗi vẫn làm mới được.","已停止":"Đã dừng","已删的文件已不在条目里":"Tệp đã xóa không còn trong mục","已处理：":"Đã xử lý:","已按你的确认纳入这次删除。":"đã theo xác nhận của bạn đưa vào lần xóa này.","已授权":"Đã ủy quyền","已提交刷新：{}":"Đã gửi làm mới: {}","已清除本地授权":"Đã xóa ủy quyền cục bộ","已看":"Đã xem","已看满多少天后执行（缓冲期，至少 1 天）":"Đã xem đủ bao nhiêu ngày rồi thực thi (thời gian đệm, ít nhất 1 ngày)","已读取极影视：共 {} 个已看{}{}":"Đã đọc ZSpace Video: tổng {} đã xem{}{}","库":"Thư viện","库入口、下载目录里的做种文件、qB 任务（含辅种）一起删，腾出空间。删了只能重新下载。":"Lối vào thư viện, tệp giữ seed trong thư mục tải, tác vụ qB (gồm giữ seed phụ) xóa cùng nhau, trống không gian. Xóa rồi chỉ tải lại được.","库里":"Trong thư viện","开始授权":"Bắt đầu ủy quyền","影片":"Phim","我确认这些文件属于第":"Tôi xác nhận các tệp này thuộc mùa","手动":"Thủ công","手动配置":"Cấu hình thủ công","打开下面的链接，用极空间账号登录并同意授权，然后把页面上显示的一次性授权码粘贴回来。 剩余":"Mở liên kết dưới đây, đăng nhập tài khoản ZSpace và đồng ý ủy quyền, rồi dán lại mã ủy quyền một lần hiện trên trang. Còn","打开极空间授权页面":"Mở trang ủy quyền ZSpace","扫描中":"Đang quét","授权":"Ủy quyền","授权与刷新":"Ủy quyền và làm mới","授权后显示":"Ủy quyền rồi hiển thị","授权成功":"Ủy quyền thành công","排队":"Xếp hàng","提交":"Gửi","插件设置":"Cài đặt plugin","整理":"Sắp xếp","文件":"File","方式":"Cách","无":"Không có","无任务":"Không có tác vụ","时间":"Thời gian","最多攒多少秒":"Tích lũy tối đa bao nhiêu giây","最近刷新":"Làm mới gần nhất","有":"Có","未执行":"Chưa thực thi","未授权":"Chưa ủy quyền","未知目录，不会自动刷新":"Thư mục không rõ, không tự làm mới","来源":"Nguồn","极影视库路径（只读）":"Đường dẫn thư viện ZSpace Video (chỉ đọc)","极影视库（只读）":"Thư viện ZSpace Video (chỉ đọc)","极影视里还没有标记已看的影片":"ZSpace Video chưa có phim đánh dấu đã xem","极影视：已刷新":"ZSpace Video: đã làm mới","极空间地址":"Địa chỉ ZSpace","极空间官方授权登录（不用 cookie），整理后只刷新对应目录；极影视已看列表，可按选项移出库或连同做种一起删除。":"Đăng nhập ủy quyền chính thức của ZSpace (không cần cookie); sau khi sắp xếp chỉ làm mới thư mục tương ứng; với danh sách đã xem của ZSpace Video, có thể gỡ khỏi thư viện hoặc xóa cùng lúc với seed tùy theo lựa chọn.","极空间影视":"Phim ZSpace","极空间影视 · 设置":"ZSpace Video · Cài đặt","查看状态":"Xem trạng thái","每行「分类名或ID = 极空间目录」。留空时从只读挂载的极影视库读取（需把 /zspace/zsrp/sqlite/zvideo 只读挂到 /zvideo）。":"Mỗi dòng “tên danh mục hoặc ID = thư mục ZSpace”. Để trống đọc từ thư viện ZSpace Video gắn chỉ đọc (cần gắn chỉ đọc /zspace/zsrp/sqlite/zvideo tới /zvideo).","每行「容器里的路径 => 极空间里的路径」。留空时按 MoviePilot 容器的挂载自动推断。":"Mỗi dòng “đường dẫn trong vùng chứa => đường dẫn trong ZSpace”. Để trống suy luận theo gắn kết của vùng chứa MoviePilot.","每隔多少分钟读一次":"Mỗi bao nhiêu phút đọc một lần","没有执行":"Không thực thi","清除授权":"Xóa ủy quyền","清除本插件保存的极空间授权？":"Xóa ủy quyền ZSpace plugin này đã lưu?","版本":"Phiên bản","状态":"Trạng thái","电影以极影视「已看过」为准；剧集只认对整季点的「已看过」，单集看完不算。库里的入口和下载目录里做种的文件是同一份数据，只移出库不腾空间。":"Phim lẻ theo “đã xem” của ZSpace Video; phim bộ chỉ nhận “đã xem” bấm cho cả mùa, xem xong một tập không tính. Lối vào trong thư viện và tệp giữ seed trong thư mục tải là cùng dữ liệu, chỉ gỡ khỏi thư viện không trống không gian.","目录":"Thư mục","目录来源：":"Nguồn thư mục:","真删除":"Xóa thật","真删除会删掉下载目录里做种的文件和 qB 任务（含辅种），删了只能重新下载。缓冲期内在极影视里取消「已看过」就不会删。":"Xóa thật sẽ xóa tệp giữ seed trong thư mục tải và tác vụ qB (gồm giữ seed phụ), xóa rồi chỉ tải lại được. Trong thời gian đệm, hủy “đã xem” trong ZSpace Video sẽ không xóa.","真删除（含做种）":"Xóa thật (gồm giữ seed)","真删除（库入口 + 做种文件 + qB 任务，腾出空间）":"Xóa thật (lối vào thư viện + tệp giữ seed + tác vụ qB, trống không gian)","确认":"Xác nhận","秒，超时请重新开始。":"giây, hết giờ hãy bắt đầu lại.","移出库":"gỡ khỏi thư viện","空闲":"Nhàn rỗi","立即刷新":"Làm mới ngay","立即读取已看":"Đọc đã xem ngay","站点":"Trang nguồn","第 {} 季":"Mùa {}","等待扫描结果上限（秒）":"Giới hạn chờ kết quả quét (giây)","结果":"Kết quả","自动":"Tự động","自动删除":"Tự xóa","自动删除永远不会删这类文件，只能在这里手动确认。":"Tự xóa không bao giờ xóa tệp loại này, chỉ xác nhận thủ công ở đây được.","自动删除：{}，已看满 {} 天后执行":"Tự xóa: {}, đã xem đủ {} ngày rồi thực thi","自动删除：关闭（不删）":"Tự xóa: tắt (không xóa)","记录追溯不到":"Bản ghi không truy được","设备":"Thiết bị","请求失败":"Yêu cầu thất bại","读取中…":"Đang đọc…","读取有错：":"Đọc có lỗi:","路径映射（留空自动推断）":"Ánh xạ đường dẫn (để trống tự suy luận)","还没有记录":"Chưa có bản ghi","还看得到 {} 个已删文件":"Vẫn thấy {} tệp đã xóa","这些库入口这次不移出":"Các lối vào thư viện này lần này không gỡ","这些文件所在的版本连同种子这次都不删":"Phiên bản chứa các tệp này cùng torrent lần này đều không xóa","连接方式":"Cách kết nối","连接：":"Kết nối:","选版本":"Chọn phiên bản","部分失败":"Thất bại một phần","重新授权":"Ủy quyền lại","首次发现已看":"Lần đầu phát hiện đã xem","（到期前自动续期）":"(tự gia hạn trước khi hết hạn)","（未下载）":"(chưa tải)","（辅种）":"(giữ seed phụ)","）路径里认不出季号（蓝光原盘之类），":") đường dẫn không nhận ra số mùa (đĩa Blu-ray v.v.),","， 腾出":", trống ra","，取消 {}":", hủy {}","，只在下载目录":", chỉ trong thư mục tải","，库里":", trong thư viện","，新增 {}":", thêm {}","，腾出":", trống ra","： 删了":": đã xóa","：删":"：đã xóa","极影视已看同步与自动删除":"Đồng bộ đã xem và tự xóa ZSpace Video","界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。":"Giao diện hỗ trợ en-US / vi-VN (i18n.json và runtime frontend, dist đã build lại); thông báo, tên dịch vụ và gợi ý khi chạy cũng đã dịch."},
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
