const messages = {
	"en-US": {
	"66.66.66.66 本地局域网": "66.66.66.66 local LAN",
	"S01E22 - 老爷子，我要筑基了": "S01E22 - 老爷子，我要筑基了",
	"http://localhost:3000/api/v1/webhook?token=API_TOKEN&source=媒体服务器名:3001": "http://localhost:3000/api/v1/webhook?token=API_TOKEN&source=媒体服务器名:3001",
	"{}可通知内容": "{} notifiable content",
	"{}展示名称": "{} display name",
	"」通知中显示的内容和顺序。": "” notifications.",
	"上移{}": "Move {} up",
	"下移{}": "Move {} down",
	"个字段已启用": "fields enabled",
	"中国大陆": "Mainland China",
	"仅用于展示排版，不会发送通知。": "For layout display only; no notification is sent.",
	"保存时发送": "Send on save",
	"保存设置": "Save settings",
	"停止播放": "Playback stopped",
	"停止时发送待聚合消息": "Send pending aggregated messages on stop",
	"光阴之外": "光阴之外",
	"入库/删除去重（秒）": "Ingest/delete deduplication (seconds)",
	"其中": "where",
	"剧情简介": "Synopsis",
	"动漫剧集": "Anime series",
	"取消": "Cancel",
	"可通知内容": "Notifiable content",
	"同一剧集在窗口内只发送一条通知": "One notification per show within the window",
	"启用{}": "Enable {}",
	"启用插件": "Enable plugin",
	"回调地址为：": "Callback URL:",
	"地区": "Region",
	"媒体库": "Media library",
	"媒体库分类": "Library category",
	"媒体库通知": "Library Notifications",
	"媒体文件从媒体库移除时通知": "Notify when a media file is removed from the library",
	"媒体文件加入媒体库时通知": "Notify when a media file is added to the library",
	"媒体服务器": "Media server",
	"媒体服务器 Webhook 配置": "Media server Webhook configuration",
	"媒体服务器登录失败时通知": "Notify when media server login fails",
	"媒体类别": "Media category",
	"字段": "Field",
	"字段没有数据时会自动隐藏整行": "Rows hide automatically when a field has no data",
	"季集": "Season/Episode",
	"完成": "Completed",
	"客厅 Plex": "Living room Plex",
	"家庭影音": "Home theater",
	"展示{}": "Show {}",
	"展示名称（可自定义）": "Display name (customizable)",
	"已保存": "Saved",
	"已入库": "Added to library",
	"已入库 {} 个文件": "{} files added to library",
	"已删除": "Deleted",
	"已标记": "Marked",
	"开始播放": "Playback started",
	"恢复默认": "Restore defaults",
	"拖动{}排序": "Drag {} to sort",
	"按“媒体服务器名:3001”填写。如果媒体服务器与 MoviePilot 不在同一台主机，请将": "is filled in as “media server name:3001”. If the media server and MoviePilot are not on the same host, change",
	"换成 MoviePilot 的实际 IP 或域名。": "to MoviePilot's actual IP or domain.",
	"排序": "Sort",
	"接收媒体服务器事件并发送通知": "Receive media server events and send notifications",
	"插件当前未启用。你仍可编辑通知字段，启用后才会发送通知。": "The plugin is not enabled. You can still edit notification fields; notifications are sent only after enabling.",
	"插件重载或停止时不丢弃队列": "Do not discard the queue on plugin reload or stop",
	"播放事件去重（秒）": "Playback event deduplication (seconds)",
	"播放相关": "Playback related",
	"播放进度": "Playback progress",
	"时间": "Time",
	"显示": "Show",
	"暂停播放": "Pause playback",
	"替换为 MoviePilot 设置中的 API Token，": "is replaced with the API Token from MoviePilot settings, and",
	"服务器": "Server",
	"未选择时监听全部": "Listen to all when none selected",
	"未选择时监听全部媒体服务器": "Listen to all media servers when none selected",
	"极简配置可自定义的媒体库通知消息": "Minimal-config, customizable media library notification messages.",
	"正在打开媒体库通知…": "Opening media library notifications…",
	"测试": "Test",
	"测试通知": "Test notification",
	"消息渠道遵循 MoviePilot 全局设置，通知类型固定为“媒体服务器”。": "Message channels follow MoviePilot global settings; the notification type is fixed as “Media Server”.",
	"消息预览": "Message preview",
	"演员": "Cast",
	"点击上下箭头调整顺序，也可拖动排序；勾选字段或修改展示名称，预览实时更新。": "Click the up/down arrows to reorder, or drag to sort; checking fields or editing display names updates the preview in real time.",
	"用于检查当前通知样式": "Used to check the current notification style",
	"用户": "User",
	"用户停止播放媒体时通知": "Notify when a user stops playing media",
	"用户开始播放媒体时通知": "Notify when a user starts playing media",
	"用户成功登录媒体服务器时通知": "Notify when a user successfully logs in to the media server",
	"用户暂停播放媒体时通知": "Notify when a user pauses media playback",
	"用户标记已看、未看或评分时通知": "Notify when a user marks watched, unwatched or rates",
	"用户继续播放媒体时通知": "Notify when a user resumes media playback",
	"登录失败": "Login failed",
	"登录成功": "Login succeeded",
	"示例媒体封面": "Sample media cover",
	"示例影片": "Sample title",
	"继续播放": "Resume playback",
	"聚合剧集入库": "Aggregate TV ingest",
	"聚合窗口（秒）": "Aggregation window (seconds)",
	"自定义「": "Customize the content and order shown in “",
	"许青为隐藏异质秘密，独自前往南凰州雨林开辟洞府筑基，布下多重法阵严防外人窥探。": "To hide his unusual secret, Xu Qing travels alone to the rainforest of Nanhuang to open a cave dwelling and build his foundation, setting multiple formations against prying outsiders.",
	"设备": "Device",
	"设备 / 客户端": "Device / client",
	"设备/客户端": "Device/client",
	"设置": "Settings",
	"设置随主页面一起保存": "Settings are saved together with the main page",
	"评分": "Rating",
	"调整": "Adjust",
	"账号与调试": "Account and debugging",
	"选择媒体服务器": "Select media server",
	"选择通知类型并调整展示内容。": "Select notification types and adjust displayed content.",
	"选择需要接收通知的 Emby、Jellyfin 或 Plex 实例。": "Select the Emby, Jellyfin or Plex instances to receive notifications from.",
	"通知内容配置": "Notification content configuration",
	"通知类型": "Notification type",
	"通知设置": "Notification settings",
	"通知预览": "Notification preview",
	"陈张太康、凌振赫、常文涛、万舒心、刘思岑": "陈张太康、凌振赫、常文涛、万舒心、刘思岑",
	"需在所选媒体服务器中设置 Webhooks，并勾选对应的通知项。": "Set up Webhooks in the selected media server and check the corresponding notification items.",
	"预览": "Preview",
	"界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "UI text now supports en-US / vi-VN (i18n.json and frontend runtime, dist rebuilt); notifications, service names, and runtime messages are translated too."
},
	"vi-VN": {
	"66.66.66.66 本地局域网": "66.66.66.66 mạng nội bộ",
	"S01E22 - 老爷子，我要筑基了": "S01E22 - 老爷子，我要筑基了",
	"http://localhost:3000/api/v1/webhook?token=API_TOKEN&source=媒体服务器名:3001": "http://localhost:3000/api/v1/webhook?token=API_TOKEN&source=媒体服务器名:3001",
	"{}可通知内容": "Nội dung có thể thông báo {}",
	"{}展示名称": "Tên hiển thị {}",
	"」通知中显示的内容和顺序。": "”.",
	"上移{}": "Đưa {} lên",
	"下移{}": "Đưa {} xuống",
	"个字段已启用": "trường đã bật",
	"中国大陆": "Trung Quốc đại lục",
	"仅用于展示排版，不会发送通知。": "Chỉ để hiển thị bố cục, không gửi thông báo.",
	"保存时发送": "Gửi khi lưu",
	"保存设置": "Lưu cài đặt",
	"停止播放": "Dừng phát",
	"停止时发送待聚合消息": "Khi dừng gửi tin đang chờ gộp",
	"光阴之外": "光阴之外",
	"入库/删除去重（秒）": "Chống trùng vào thư viện/xóa (giây)",
	"其中": "trong đó",
	"剧情简介": "Tóm tắt nội dung",
	"动漫剧集": "Phim bộ anime",
	"取消": "Hủy",
	"可通知内容": "Nội dung có thể thông báo",
	"同一剧集在窗口内只发送一条通知": "Cùng một phim bộ trong cửa sổ chỉ gửi một thông báo",
	"启用{}": "Bật {}",
	"启用插件": "Bật plugin",
	"回调地址为：": "Địa chỉ gọi lại:",
	"地区": "Khu vực",
	"媒体库": "Thư viện media",
	"媒体库分类": "Danh mục thư viện media",
	"媒体库通知": "Thông báo thư viện media",
	"媒体文件从媒体库移除时通知": "Thông báo khi tệp media bị gỡ khỏi thư viện",
	"媒体文件加入媒体库时通知": "Thông báo khi tệp media được thêm vào thư viện",
	"媒体服务器": "Máy chủ media",
	"媒体服务器 Webhook 配置": "Cấu hình Webhook máy chủ media",
	"媒体服务器登录失败时通知": "Thông báo khi đăng nhập máy chủ media thất bại",
	"媒体类别": "Danh mục media",
	"字段": "Trường",
	"字段没有数据时会自动隐藏整行": "Trường không có dữ liệu sẽ tự ẩn cả hàng",
	"季集": "Mùa/Tập",
	"完成": "Hoàn thành",
	"客厅 Plex": "Plex phòng khách",
	"家庭影音": "Rạp gia đình",
	"展示{}": "Hiện {}",
	"展示名称（可自定义）": "Tên hiển thị (tùy chỉnh được)",
	"已保存": "Đã lưu",
	"已入库": "Đã vào thư viện",
	"已入库 {} 个文件": "{} tệp đã vào thư viện",
	"已删除": "Đã xóa",
	"已标记": "Đã đánh dấu",
	"开始播放": "Bắt đầu phát",
	"恢复默认": "Khôi phục mặc định",
	"拖动{}排序": "Kéo {} để sắp xếp",
	"按“媒体服务器名:3001”填写。如果媒体服务器与 MoviePilot 不在同一台主机，请将": "điền theo “tên máy chủ media:3001”. Nếu máy chủ media và MoviePilot không cùng máy, hãy đổi",
	"换成 MoviePilot 的实际 IP 或域名。": "thành IP hoặc tên miền thực của MoviePilot.",
	"排序": "Sắp xếp",
	"接收媒体服务器事件并发送通知": "Nhận sự kiện máy chủ media và gửi thông báo",
	"插件当前未启用。你仍可编辑通知字段，启用后才会发送通知。": "Plugin chưa bật. Bạn vẫn sửa được trường thông báo; bật rồi mới gửi thông báo.",
	"插件重载或停止时不丢弃队列": "Plugin nạp lại hoặc dừng không bỏ hàng đợi",
	"播放事件去重（秒）": "Chống trùng sự kiện phát (giây)",
	"播放相关": "Liên quan phát",
	"播放进度": "Tiến độ phát",
	"时间": "Thời gian",
	"显示": "Hiện",
	"暂停播放": "Tạm dừng phát",
	"替换为 MoviePilot 设置中的 API Token，": "thay bằng API Token trong cài đặt MoviePilot,",
	"服务器": "Máy chủ",
	"未选择时监听全部": "Chưa chọn thì nghe tất cả",
	"未选择时监听全部媒体服务器": "Chưa chọn thì nghe mọi máy chủ media",
	"极简配置可自定义的媒体库通知消息": "Tin nhắn thông báo thư viện phim cấu hình tối giản, tùy chỉnh được.",
	"正在打开媒体库通知…": "Đang mở thông báo thư viện media…",
	"测试": "Kiểm tra",
	"测试通知": "Thông báo kiểm tra",
	"消息渠道遵循 MoviePilot 全局设置，通知类型固定为“媒体服务器”。": "Kênh tin nhắn theo cài đặt toàn cục MoviePilot, loại thông báo cố định là “Máy chủ media”.",
	"消息预览": "Xem trước tin nhắn",
	"演员": "Diễn viên",
	"点击上下箭头调整顺序，也可拖动排序；勾选字段或修改展示名称，预览实时更新。": "Bấm mũi tên lên/xuống để đổi thứ tự, cũng có thể kéo sắp xếp; tick trường hoặc sửa tên hiển thị, bản xem trước cập nhật thời gian thực.",
	"用于检查当前通知样式": "Dùng để kiểm tra kiểu thông báo hiện tại",
	"用户": "Người dùng",
	"用户停止播放媒体时通知": "Thông báo khi người dùng dừng phát media",
	"用户开始播放媒体时通知": "Thông báo khi người dùng bắt đầu phát media",
	"用户成功登录媒体服务器时通知": "Thông báo khi người dùng đăng nhập máy chủ media thành công",
	"用户暂停播放媒体时通知": "Thông báo khi người dùng tạm dừng phát media",
	"用户标记已看、未看或评分时通知": "Thông báo khi người dùng đánh dấu đã xem, chưa xem hoặc chấm điểm",
	"用户继续播放媒体时通知": "Thông báo khi người dùng tiếp tục phát media",
	"登录失败": "Đăng nhập thất bại",
	"登录成功": "Đăng nhập thành công",
	"示例媒体封面": "Bìa media mẫu",
	"示例影片": "Phim mẫu",
	"继续播放": "Tiếp tục phát",
	"聚合剧集入库": "Gộp phim bộ vào thư viện",
	"聚合窗口（秒）": "Cửa sổ gộp (giây)",
	"自定义「": "Tùy chỉnh nội dung và thứ tự hiện trong thông báo “",
	"许青为隐藏异质秘密，独自前往南凰州雨林开辟洞府筑基，布下多重法阵严防外人窥探。": "Để giấu bí mật dị chất, Hứa Thanh một mình đến rừng mưa Nam Hoàng Châu mở động phủ trúc cơ, bố trí nhiều pháp trận đề phòng người ngoài dòm ngó.",
	"设备": "Thiết bị",
	"设备 / 客户端": "Thiết bị / ứng dụng",
	"设备/客户端": "Thiết bị/ứng dụng",
	"设置": "Cài đặt",
	"设置随主页面一起保存": "Cài đặt lưu cùng trang chính",
	"评分": "Điểm đánh giá",
	"调整": "Điều chỉnh",
	"账号与调试": "Tài khoản và gỡ lỗi",
	"选择媒体服务器": "Chọn máy chủ media",
	"选择通知类型并调整展示内容。": "Chọn loại thông báo và điều chỉnh nội dung hiển thị.",
	"选择需要接收通知的 Emby、Jellyfin 或 Plex 实例。": "Chọn thực thể Emby, Jellyfin hoặc Plex cần nhận thông báo.",
	"通知内容配置": "Cấu hình nội dung thông báo",
	"通知类型": "Loại thông báo",
	"通知设置": "Cài đặt thông báo",
	"通知预览": "Xem trước thông báo",
	"陈张太康、凌振赫、常文涛、万舒心、刘思岑": "陈张太康、凌振赫、常文涛、万舒心、刘思岑",
	"需在所选媒体服务器中设置 Webhooks，并勾选对应的通知项。": "Cần đặt Webhooks trong máy chủ media đã chọn và tick mục thông báo tương ứng.",
	"预览": "Xem trước",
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
