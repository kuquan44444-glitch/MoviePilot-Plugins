const currentImports = {};
      const exportSet = new Set(['Module', '__esModule', 'default', '_export_sfc']);
      let moduleMap = {
"./Page":()=>{
      dynamicLoadingCss(["__federation_expose_Page-KdCCiHby.css"], false, './Page');
      return __federation_import('./__federation_expose_Page-B_5eXoc8.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./Config":()=>{
      dynamicLoadingCss(["__federation_expose_Config-B6GwL-47.css"], false, './Config');
      return __federation_import('./__federation_expose_Config-BS1ffTHh.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},};
      const seen = {};
      const dynamicLoadingCss = (cssFilePaths, dontAppendStylesToHead, exposeItemName) => {
        const metaUrl = import.meta.url;
        if (typeof metaUrl === 'undefined') {
          console.warn('The remote style takes effect only when the build.target option in the vite.config.ts file is higher than that of "es2020".');
          return;
        }

        const curUrl = metaUrl.substring(0, metaUrl.lastIndexOf('remoteEntry.js'));
        const base = '/';
        'assets';

        cssFilePaths.forEach(cssPath => {
         let href = '';
         const baseUrl = base || curUrl;
         if (baseUrl) {
           const trimmer = {
             trailing: (path) => (path.endsWith('/') ? path.slice(0, -1) : path),
             leading: (path) => (path.startsWith('/') ? path.slice(1) : path)
           };
           const isAbsoluteUrl = (url) => url.startsWith('http') || url.startsWith('//');

           const cleanBaseUrl = trimmer.trailing(baseUrl);
           const cleanCssPath = trimmer.leading(cssPath);
           const cleanCurUrl = trimmer.trailing(curUrl);

           if (isAbsoluteUrl(baseUrl)) {
             href = [cleanBaseUrl, cleanCssPath].filter(Boolean).join('/');
           } else {
            if (cleanCurUrl.includes(cleanBaseUrl)) {
              href = [cleanCurUrl, cleanCssPath].filter(Boolean).join('/');
            } else {
              href = [cleanCurUrl + cleanBaseUrl, cleanCssPath].filter(Boolean).join('/');
            }
           }
         } else {
           href = cssPath;
         }
         
          if (dontAppendStylesToHead) {
            const key = 'css__HRBlocker__' + exposeItemName;
            window[key] = window[key] || [];
            window[key].push(href);
            return;
          }

          if (href in seen) return;
          seen[href] = true;

          const element = document.createElement('link');
          element.rel = 'stylesheet';
          element.href = href;
          document.head.appendChild(element);
        });
      };
      async function __federation_import(name) {
        currentImports[name] ??= import(name);
        return currentImports[name]
      }      const get =(module) => {
        if(!moduleMap[module]) throw new Error('Can not find remote module ' + module)
        return moduleMap[module]();
      };
      const init =(shareScope) => {
        globalThis.__federation_shared__= globalThis.__federation_shared__|| {};
        Object.entries(shareScope).forEach(([key, value]) => {
          for (const [versionKey, versionValue] of Object.entries(value)) {
            const scope = versionValue.scope || 'default';
            globalThis.__federation_shared__[scope] = globalThis.__federation_shared__[scope] || {};
            const shared= globalThis.__federation_shared__[scope];
            (shared[key] = shared[key]||{})[versionKey] = versionValue;
          }
        });
      };

export { dynamicLoadingCss, get, init };

// [i18n-runtime] 无前端源码插件的展示文案多语言运行时：与有源码插件的
// src/i18n.js 同一逻辑，译文表为插件目录 i18n.json 的打包副本。
// 补回前端源码并重新构建 dist 后应移除本段，改由 src/i18n.js 提供。
;(() => {
const messages = {"en-US": {" · 联动 ": " · Linked ", " 个全站H&R站点": " site-wide H&R sites", " 工作方式：在「资源选择」阶段从候选列表中剔除H&R种子（订阅、搜索择优、豆瓣同步等自动场景均生效）， 并在「实际下载」前二次兜底拦截。H&R判定来源：①站点搜索结果中的H&R标记； ②H&R助手配置中 hr_active 已激活的全站H&R站点（需已安装并配置H&R助手）。 ": " How it works: at the “resource selection” stage it removes H&R torrents from the candidate list (effective in automatic scenarios such as subscriptions, search best-pick and Douban sync), and intercepts again as a fallback before the “actual download”. H&R determination sources: ① H&R marks in site search results; ② site-wide H&R sites activated by hr_active in the H&R Assistant configuration (the H&R Assistant plugin must be installed and configured). ", " 已屏蔽 ": " Blocked ", " 条 H&R 种子 ": " H&R torrents ", " 条（保留最近 ": " records (keeping the latest ", " 条） ": " records) ", " 查看屏蔽记录 ": " View block records ", " 设置 ": " Settings ", "H&R Blocker — 插件设置": "H&R Blocker — Plugin settings", "H&R 屏蔽记录": "H&R block records", "下载拦截": "Download interception", "保存": "Save", "全部 ": "All ", "启用插件": "Enable plugin", "屏蔽H&R助手配置中已激活全站H&R的站点（该站所有种子均视为H&R）": "Block sites with site-wide H&R activated in the H&R assistant settings (all torrents from that site count as H&R)", "屏蔽H&R标记种子": "Block H&R-flagged torrents", "屏蔽所有带H&R的种子，搜索、订阅等任何场景都不会选中H&R种子。": "Blocks all H&R torrents; they are never selected in search, subscriptions or any other scenario.", "屏蔽站点搜索结果中带有H&R标记的种子": "Block torrents with the H&R flag in site search results", "工作方式：在「资源选择」阶段从候选列表中剔除H&R种子（订阅、搜索择优、豆瓣同步等自动场景均生效），并在「实际下载」前二次兜底拦截。H&R判定来源：①站点搜索结果中的H&R标记；②H&R助手配置中 hr_active 已激活的全站H&R站点（需已安装并配置H&R助手）。": "How it works: removes H&R torrents from the candidate list at the resource-selection stage (subscriptions, search best-pick, Douban sync and other automatic scenarios), with a second fallback block right before the actual download. H&R sources: ① the H&R flag in site search results; ② site-wide H&R sites with hr_active enabled in the H&R assistant settings (requires the H&R assistant installed and configured).", "手动下载H&R种子时同样拦截（关闭则仅自动选择场景生效）": "Also block manual H&R downloads (when off, only automatic selection scenarios apply)", "拦截H&R种子时发送消息通知": "Send a notification when blocking an H&R torrent", "拦截手动下载": "Block manual downloads", "拦截通知": "Block notifications", "插件设置": "Plugin settings", "显示拦截": "Show interception", "暂无屏蔽记录": "No block records yet", "未知种子": "Unknown torrent", "来源：": "Source:", "查看当前生效配置及联动解析出的全站H&R站点清单": "View the effective config and the resolved site-wide H&R site list", "查看最近屏蔽的H&R种子记录（最多100条）": "View recently blocked H&R torrent records (max 100)", "清空全部屏蔽记录": "Clear all block records", "清除记录": "Clear records", "确认清除": "Confirm clear", "站点：": "Site:", "联动H&R助手": "Link H&R assistant", "被拦截的 H&R 种子会显示在这里": "Intercepted H&R torrents will appear here", "订阅拦截": "Subscription interception", "该分类下暂无记录": "No records in this category", "资源选择": "Resource selection", "重置默认": "Reset to defaults", "【{}】拦截H&R种子": "[{}] Blocked H&R torrent", "【{}】拦截H&R种子下载": "[{}] Blocked H&R torrent download", "种子：{}\n站点：{}\n原因：{}\n来源：{}": "Torrent: {}\nSite: {}\nReason: {}\nSource: {}", "界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "UI text now supports en-US / vi-VN (i18n.json and frontend runtime, dist rebuilt); notifications, service names, and runtime messages are translated too."}, "vi-VN": {" · 联动 ": " · Liên kết ", " 个全站H&R站点": " trang H&R toàn trang", " 工作方式：在「资源选择」阶段从候选列表中剔除H&R种子（订阅、搜索择优、豆瓣同步等自动场景均生效）， 并在「实际下载」前二次兜底拦截。H&R判定来源：①站点搜索结果中的H&R标记； ②H&R助手配置中 hr_active 已激活的全站H&R站点（需已安装并配置H&R助手）。 ": " Cách hoạt động: ở giai đoạn “chọn tài nguyên”, loại torrent H&R khỏi danh sách ứng viên (có hiệu lực trong các tình huống tự động như đăng ký theo dõi, tìm kiếm chọn tốt nhất, đồng bộ Douban), và chặn dự phòng lần hai trước khi “tải thực tế”. Nguồn xác định H&R: ① dấu H&R trong kết quả tìm kiếm của trang nguồn; ② trang H&R toàn trang đã kích hoạt hr_active trong cấu hình Trợ lý H&R (cần cài và cấu hình plugin Trợ lý H&R). ", " 已屏蔽 ": " Đã chặn ", " 条 H&R 种子 ": " torrent H&R ", " 条（保留最近 ": " bản ghi (giữ gần nhất ", " 条） ": " bản ghi) ", " 查看屏蔽记录 ": " Xem bản ghi chặn ", " 设置 ": " Cài đặt ", "H&R Blocker — 插件设置": "H&R Blocker — Cài đặt plugin", "H&R 屏蔽记录": "Bản ghi chặn H&R", "下载拦截": "Chặn tải", "保存": "Lưu", "全部 ": "Tất cả ", "启用插件": "Bật plugin", "屏蔽H&R助手配置中已激活全站H&R的站点（该站所有种子均视为H&R）": "Chặn trang đã kích hoạt H&R toàn trang trong cấu hình trợ lý H&R (mọi torrent của trang đó coi là H&R)", "屏蔽H&R标记种子": "Chặn torrent có dấu H&R", "屏蔽所有带H&R的种子，搜索、订阅等任何场景都不会选中H&R种子。": "Chặn mọi torrent H&R; không bao giờ được chọn khi tìm kiếm, đăng ký theo dõi hay bất kỳ trường hợp nào khác.", "屏蔽站点搜索结果中带有H&R标记的种子": "Chặn torrent có dấu H&R trong kết quả tìm kiếm của trang nguồn", "工作方式：在「资源选择」阶段从候选列表中剔除H&R种子（订阅、搜索择优、豆瓣同步等自动场景均生效），并在「实际下载」前二次兜底拦截。H&R判定来源：①站点搜索结果中的H&R标记；②H&R助手配置中 hr_active 已激活的全站H&R站点（需已安装并配置H&R助手）。": "Cách hoạt động: loại torrent H&R khỏi danh sách ứng viên ở giai đoạn chọn tài nguyên (đăng ký theo dõi, chọn tốt nhất khi tìm kiếm, đồng bộ Douban và các tình huống tự động khác đều áp dụng), đồng thời chặn dự phòng lần hai ngay trước khi tải thật. Nguồnxác định H&R: ① dấu H&R trong kết quả tìm kiếm của trang; ② trang H&R toàn trang đã bật hr_active trong cấu hình trợ lý H&R (cần đã cài và cấu hình trợ lý H&R).", "手动下载H&R种子时同样拦截（关闭则仅自动选择场景生效）": "Tải tay torrent H&R cũng chặn (tắt thì chỉ áp dụng tình huống chọn tự động)", "拦截H&R种子时发送消息通知": "Chặn torrent H&R thì gửi thông báo", "拦截手动下载": "Chặn tải thủ công", "拦截通知": "Thông báo chặn", "插件设置": "Cài đặt plugin", "显示拦截": "Hiện chặn", "暂无屏蔽记录": "Chưa có bản ghi chặn", "未知种子": "Torrent không rõ", "来源：": "Nguồn:", "查看当前生效配置及联动解析出的全站H&R站点清单": "Xem cấu hình đang hiệu lực và danh sách trang H&R toàn trang phân tích liên đới", "查看最近屏蔽的H&R种子记录（最多100条）": "Xem bản ghi torrent H&R bị chặn gần đây (tối đa 100)", "清空全部屏蔽记录": "Xóa sạch mọi bản ghi chặn", "清除记录": "Xóa bản ghi", "确认清除": "Xác nhận xóa sạch", "站点：": "Trang nguồn:", "联动H&R助手": "Liên đới trợ lý H&R", "被拦截的 H&R 种子会显示在这里": "Torrent H&R bị chặn sẽ hiện ở đây", "订阅拦截": "Chặn đăng ký theo dõi", "该分类下暂无记录": "Danh mục này chưa có bản ghi", "资源选择": "Chọn tài nguyên", "重置默认": "Đặt lại mặc định", "【{}】拦截H&R种子": "[{}] Đã chặn torrent H&R", "【{}】拦截H&R种子下载": "[{}] Đã chặn tải torrent H&R", "种子：{}\n站点：{}\n原因：{}\n来源：{}": "Torrent: {}\nTrang nguồn: {}\nLý do: {}\nNguồn: {}", "界面文案接入 en-US / vi-VN 多语言（i18n.json 与前端运行时，dist 已重新构建），通知、服务名称与运行时提示同步补齐译文。": "Giao diện hỗ trợ en-US / vi-VN (i18n.json và runtime frontend, dist đã build lại); thông báo, tên dịch vụ và gợi ý khi chạy cũng đã dịch."}};
// 插件前端展示文案多语言：译文表见插件目录 i18n.json（中文原文为键）。
// 运行时读宿主写入 localStorage 的 MP_LOCALE，对渲染出的文本节点与
// placeholder/title/aria-label/alt 属性做精确匹配替换；含 {} 的键按
// 占位符模式匹配并按序填充。中文 locale、未命中时保留原文。
// 只改展示文本，不碰输入值、配置值与存储枚举。

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']

function resolveTable() {
  let locale = ''
  try {
    locale = window.localStorage.getItem('MP_LOCALE') || ''
  } catch {
    return null
  }
  if (!locale || locale.startsWith('zh')) return null
  if (messages[locale]) return messages[locale]
  if (locale.startsWith('vi')) return messages['vi-VN'] || null
  if (locale.startsWith('en')) return messages['en-US'] || null
  return null
}

const table = resolveTable()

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
  : []

function translate(core) {
  if (!core) return null
  const exact = table[core]
  if (exact !== undefined) return exact
  const collapsed = core.replace(/\s+/g, ' ')
  if (collapsed !== core && table[collapsed] !== undefined) {
    return table[collapsed]
  }
  for (const { re, target } of patterns) {
    const m = re.exec(core)
    if (m) {
      let i = 0
      return target.replace(/\{\}/g, () => m[++i] ?? '')
    }
  }
  return null
}

function translateText(node) {
  const raw = node.nodeValue
  if (!raw || !/[\u4e00-\u9fff]/.test(raw)) return
  const lead = raw.match(/^\s*/)[0]
  const trail = raw.match(/\s*$/)[0]
  const core = raw.slice(lead.length, raw.length - trail.length)
  const hit = translate(core)
  if (hit !== null && hit !== core) node.nodeValue = lead + hit + trail
}

function translateAttrs(el) {
  for (const attr of ATTRS) {
    const val = el.getAttribute?.(attr)
    if (val && /[\u4e00-\u9fff]/.test(val)) {
      const hit = translate(val.trim())
      if (hit !== null && hit !== val) el.setAttribute(attr, hit)
    }
  }
}

function walk(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateText(root)
    return
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return
  translateAttrs(root)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const texts = []
  while (walker.nextNode()) texts.push(walker.currentNode)
  texts.forEach(translateText)
  root.querySelectorAll?.('[placeholder],[title],[aria-label],[alt]').forEach(translateAttrs)
}

if (table && typeof document !== 'undefined') {
  const start = () => {
    walk(document.body)
    new MutationObserver(mutations => {
      for (const m of mutations) {
        if (m.type === 'characterData') translateText(m.target)
        else if (m.type === 'attributes') translateAttrs(m.target)
        else m.addedNodes.forEach(walk)
      }
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    })
  }
  if (document.body) start()
  else document.addEventListener('DOMContentLoaded', start)
}

})();
