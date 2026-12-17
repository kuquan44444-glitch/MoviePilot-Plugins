# 插件市场多语言元数据（Plugin i18n metadata）

## 背景与审计结论

V3 插件目前没有 locale 机制：插件类属性 `plugin_name` / `plugin_desc` 以及
`get_form` 配置表单文案均为硬编码中文，仓库内不存在 gettext / locale 资源文件。
插件市场（宿主前端）展示的名称、描述与标签来自根目录索引 `package.v3.json`
的 `name` / `description` / `labels` 字段。

因此第一阶段（checkpoint 1）只翻译**市场展示元数据**：在 `package.v3.json`
每个条目中新增 `i18n` 对象，提供 `en-US` 与 `vi-VN` 两种语言的
`name` / `description` / `labels`。原有中文 `name` / `description` / `labels`
保持不变，作为 `zh-CN` / `zh-TW` 与未知 locale 的回退值，旧宿主忽略未知字段
不受影响。

## 字段约定

```json
{
  "ExamplePlugin": {
    "name": "中文名",
    "description": "中文描述",
    "labels": "标签一,标签二",
    "i18n": {
      "en-US": { "name": "English name", "description": "English description", "labels": "Tag one,Tag two" },
      "vi-VN": { "name": "Tên tiếng Việt", "description": "Mô tả tiếng Việt", "labels": "Nhãn một,Nhãn hai" }
    }
  }
}
```

- locale 代码与宿主前端一致（`en-US`、`zh-CN`、`zh-TW`，新增 `vi-VN`）。
- `labels` 仍为逗号分隔字符串，与中文 `labels` 同格式；中文条目没有
  `labels` 时，`i18n` 中也不写 `labels`。
- 同义重复标签（如「企业微信,企微」）在译文中可合并为一个，不强制数量一致。
- 专有名词（站点名、产品名、协议名，如 Douban、TMDB、qBittorrent、H&R）
  保留原文，不意译。

## 宿主接入方式（待宿主仓库实现）

宿主按当前界面 locale 读取 `i18n[locale]`，缺失字段逐项回退到条目顶层的
中文 `name` / `description` / `labels`。已安装插件的名称/描述来自插件类
`plugin_name` / `plugin_desc`，与市场索引是两条路径；插件内文案
（配置表单、通知、页面）译文见下文 checkpoint 3 的插件内 `i18n.json`，
宿主接入设计见文末。

## 字符串分类：什么不翻译

翻译前必须按用途分类，避免「翻译」破坏功能：

| 类别 | 示例 | 处理 |
| --- | --- | --- |
| 展示文案 | 市场名称/描述/标签、配置表单标题与说明、通知标题 | 翻译（市场元数据 + 插件内 `i18n.json`，见下） |
| 日志 | `logger.info/warning/error(...)` | 不翻译，保持中文便于检索与排障 |
| 来源匹配键 | 与站点页面/接口返回比对的中文关键词、正则、枚举值、促销/分类名称 | **禁止翻译**，改动会使匹配失效 |
| 配置键与存储值 | config key、数据库中已存的枚举/标签值 | **禁止翻译**，改动会破坏存量配置兼容 |
| 注释与 docstring | 源码中文注释 | 不翻译（面向维护者） |

后续阶段翻译插件内展示文案时，逐插件按上表审计 `get_form` / `get_page` /
通知文案，匹配键与日志保持原样，并在提交说明中列明分类结果。

## 插件内展示文案（checkpoint 3）

61 个 V3 插件目录各新增 `i18n.json`，以中文原文为键提供 `en-US` /
`vi-VN` 译文，共 1,210 条/语言（全局去重 1,044 条原文）。覆盖范围按
AST 静态提取：插件类 `plugin_name` / `plugin_desc`，以及源码中展示键
（`label`、`hint`、`placeholder`、`title`、`text`、`subtitle`、
`description`、`desc`、`caption`、`header`、`tooltip`、`aria-label`、
`innerHTML`、`alt`、`suffix`、`labels`）下的中文字符串常量（含常量
拼接与三元表达式分支），即 `get_form` 配置表单、`get_page` 详情页、
仪表板与侧栏导航实际下发的展示文案。`plugin_name` / `plugin_desc`
译文与市场索引 `package.v3.json` 的 `i18n` 保持一致。

源码中文原文不改动：日志、来源匹配键、配置键、存储枚举值
（`value` 字段）都不在提取与替换范围内，旧宿主忽略 `i18n.json`
不受影响。`items` 选项的展示名在 `title` 键下，已随展示键提取
翻译；`value` 存储值不译，宿主替换 `title` 不影响已保存配置。
仓库内无 `items` 纯字符串列表（纯字符串即存储值本身，如出现也不
得替换）。少数译文必须保留中文原文（用户需原样
输入的 `#电视剧/#电影` 后缀、聊天命令、被引用插件名），在 CI 白名单
中逐条列明。

动态文案：展示键下的 f-string、常量拼接与 `or`/三元 fallback
已静态提取为 `{}` 占位符模板写入 `i18n.json`（79 条/语言，
71 条原文，25 个插件），译文占位符数量与原文一致。宿主精确匹配
够不到运行时拼出的文本，需按模板模式匹配并按序填充捕获组
（前端联邦包内已实现同一规则，见下；后端表单/页面遍历的模板
支持属宿主仓库任务）。

checkpoint 5 已补齐运行时文案与无源码插件的 dist 运行时，并提升
全部 61 个插件的 patch 版本（见下节）。

## Vue 联邦插件前端文案（checkpoint 4）

11 个带自有界面的插件（brushflow、courseorganizer、
fullscreenposterwall、hrblocker、lunatvsource、mediaoverviewenhancer、
mediaservernotifyplus、musiclibrarymanager、subtitleassistant、
torrentblacklist、zspacevideo）的前端展示文案已补齐 `en-US` /
`vi-VN` 译文，写入各自 `i18n.json`：本阶段新增 1,996 条/语言
（全局去重 1,881 条原文，其中 1,819 条新译、62 条复用 checkpoint 3
已有译文）。提取范围为前端 `src/` 的模板文本节点、属性值与脚本
字符串字面量；hrblocker 与 subtitleassistant 无前端源码，只提交了
`dist/` 构建产物，故从 `dist/` 的 JS 中提取。模板字面量的
`${...}` 插值归一化为 `{}` 占位符，译文占位符数量与原文一致，
运行时按顺序填充。注释、正则字面量（来源匹配键）、`console.*`
日志不提取；已存储的标签/角色名默认值、占位简介字面值等必须保留
中文原文的条目在 CI 白名单中逐条列明。展示原文不改动，配置键、
存储枚举值与匹配逻辑不受影响。

运行时接入（9 个有源码插件已完成并重新构建 `dist/`）：各插件
`src/i18n.js` 把 `i18n.json` 打入联邦包，运行时读宿主写入
`localStorage` 的 `MP_LOCALE`，对渲染出的文本节点与
placeholder/title/aria-label/alt 属性以中文原文精确匹配
（`{}` 占位符按模式匹配、按序填充）替换展示文案；中文 locale
或未命中保留原文，只改展示文本，不碰输入值与存储枚举。
hrblocker 与 subtitleassistant 没有前端源码，checkpoint 5 在其
`dist` 的 `remoteEntry.js` 末尾打包同一套运行时与译文表
（`[i18n-runtime]` 段，CI 校验与 `i18n.json` 一致）；补回源码后
应改由 `src/i18n.js` 提供并移除该段。

## 运行时文案、changelog 与发布（checkpoint 5）

运行时下发给用户的文案已补齐 `en-US` / `vi-VN` 译文：`post_message`
通知标题/正文、通知类型名称/说明、`get_service` / `get_command` /
`get_sidebar_nav` / `get_dashboard` 的 name/category/title/desc 等
展示字段（服务名即工作流/定时任务列表所见名称，命令 category 为
命令菜单分组，下拉选项展示名在 `items[].title` 已于 checkpoint 3
覆盖），以及 API `Response(message=)` / `HTTPException(detail=)` 与
`message` / `error` 字典值（前端 toast）。本阶段新增 400 条/语言
（383 条原文），动态文案以 `{}` 模板收录、占位符数量一致；连同
最新 changelog 条目译文 61 条/语言，`i18n.json` 合计 3,746 条/语言，
无多余键（每条均可溯源到表单/前端/运行时提取或 changelog）。
`package.v3.json` 每个插件最新 `history` 条目即本次多语言发布说明，
其译文在插件 `i18n.json` 中，宿主展示 changelog 时按同一精确匹配
规则替换；更早的历史条目保持中文原文回退。

发布：全部 61 个插件同步提升 patch 版本（`plugin_version` 与
`package.v3.json` 的 `version` / `history` 一致），9 个有前端源码的
联邦插件重新构建 `dist/`（含新译文表，旧 hash 产物已清理，不发布
Vuetify 共享基础样式），2 个无源码插件更新 dist 运行时打包译文表，
使新装与已装副本都能通过插件更新拿到译文。vi-VN 术语统一：
Lấy thông tin media（不用 cào dữ liệu）、Lịch phát hành phim、
Đăng ký theo dõi、Trang nguồn、Số seeder、Trình tải xuống、
Thư viện media、Máy chủ media、Quy trình tự động（工作流）、
Bảng điều khiển、Trợ lý AI，CI 守门防回退。

尚未覆盖（宿主/上游任务）：插件市场 catalog 的 `i18n` 字段读取、
后端动态模板匹配、通知下发前翻译遍历、changelog 展示替换，均需
宿主仓库实现（见下节）；37 个带 `README.md` 的 V3 插件已在同目录提供
`README.en.md` / `README.vi.md` 英越版说明，根目录亦提供
`README.en.md` / `README.vi.md` 用户说明；API `summary` 与
schema `Field(description=)` 为开发者/Agent 面向文本，未纳入。

## 宿主接入设计

本仓库只提供译文资源，不改宿主。宿主后端已实现下述第 2、3 项
（`app/runtime/extensions/plugin/i18n.py` 按插件目录 `i18n.json`
精确匹配，只替换展示键，locale 取请求上下文）；插件市场
`package.v3.json` 的 `i18n` 字段（插件市场 catalog）与后端
动态模板匹配仍待宿主实现。接入点如下：

1. 插件市场：读取 `package.v3.json` 时按当前界面 locale 取
   `i18n[locale].name/description/labels`，缺失字段逐项回退顶层中文。
2. 已安装插件列表：用插件目录 `i18n.json` 精确匹配翻译
   `plugin_name` / `plugin_desc`，未命中保留原文。
3. 配置表单/详情页/仪表板/侧栏：后端
   `app/api/endpoints/plugin.py` 的 `plugin_form`、`plugin_page`、
   dashboard 与 `plugin_sidebar_nav` 在返回前做一次翻译遍历。locale
   取 `LocaleHelper.get_current_locale()`（中间件已按 query `locale`、
   `x-moviepilot-locale` 头或 `Accept-Language` 设置，含 `vi-VN`）；
   中文 locale 直接跳过。译文表从已安装插件目录 `i18n.json` 加载并
   按文件 mtime 缓存。遍历规则：递归走 `conf` / `page` JSON，仅当
   键属于上文展示键集合且字符串值与译文表键精确相等时替换；
   `model`（配置值）、`value`、`items` 纯字符串、`onclick`、配置键
   一律不碰。未命中保留中文原文。
4. 通知卡片/命令说明中已收录的 `title` / `text` / `desc` 文案可按
   同一规则在通知下发前替换；日志不翻译。
5. 运行时提示（`Response.message` / `HTTPException.detail` /
   `message` / `error`）、服务名、命令 category 与 changelog 最新
   条目已收录译文，宿主在对应下发/展示路径按同一精确匹配（动态
   模板按占位符模式）替换；未命中保留中文原文。

## 校验

`tests/ci/test_plugin_i18n_metadata.py` 守门：每个 V3 条目必须有完整的
`en-US` / `vi-VN` 名称与描述（有中文 `labels` 时译文也必须有 `labels`），
且译文不得残留汉字。新增 V3 插件时须同步补齐 `i18n`，否则 CI 失败。

`tests/ci/test_plugin_i18n_form.py` 守门：61 个插件必须各有
`i18n.json`，`en-US` / `vi-VN` 键集合一致，AST 提取的全部展示文案
都有译文，译文除白名单字面量外不得残留汉字。新增展示文案时须同步
补齐译文，否则 CI 失败。

`tests/ci/test_plugin_i18n_frontend.py` 守门：11 个联邦插件前端
（`src/`，无源码者为 `dist/`）提取的全部中文展示文案都有
`en-US` / `vi-VN` 译文，占位符数量一致，译文除白名单字面量外
不得残留汉字。新增前端文案时须同步补齐译文，否则 CI 失败。

`tests/ci/test_plugin_i18n_runtime.py` 守门：运行时文案（通知、服务/
命令/侧栏/仪表板展示字段、API message/detail）都有译文且占位符
一致；最新 changelog 条目有译文；vi-VN 术语不回退；无源码插件
dist 打包译文表与 `i18n.json` 一致。
