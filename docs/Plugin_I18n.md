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

源码中文原文不改动：日志、来源匹配键、配置键、存储枚举值（如
`items` 纯字符串列表、`value` 字段）都不在提取与替换范围内，旧宿主
忽略 `i18n.json` 不受影响。少数译文必须保留中文原文（用户需原样
输入的 `#电视剧/#电影` 后缀、聊天命令、被引用插件名），在 CI 白名单
中逐条列明。

尚未覆盖：

- 运行时 f-string 拼出的动态文案（全仓约 96 处展示键表达式，如
  `f"共 {n} 条"`）无法精确匹配，需宿主支持模板占位符或插件侧 locale
  后再处理。
- Vue 联邦插件前端文案的译文资源已在 checkpoint 4 补齐（见下），
  但运行时接入（前端读 locale 并替换）与重新构建 `dist/` 尚未做，
  界面在接入前仍显示中文原文。
- 发布时需同步提升各插件 `plugin_version` 与 `package.v3.json`
  版本，否则已安装副本不会通过插件更新拿到 `i18n.json`
  （checkpoint 4 已提升 11 个联邦插件的 patch 版本）。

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
中文原文的条目在 CI 白名单中逐条列明。源码与 `dist/` 原文均未
改动，配置键、存储枚举值与匹配逻辑不受影响。

尚未覆盖（运行时接入）：联邦组件的文案在前端包内，后端表单/页面
JSON 遍历够不到。接入方式：插件前端在构建时把 `i18n.json` 打入
包内，运行时读宿主写入 `localStorage` 的 `MP_LOCALE`，以中文原文
精确匹配（`{}` 占位符按序填充）替换展示文案，中文 locale 或未
命中保留原文；接入后须重新构建并提交 `dist/`。hrblocker 与
subtitleassistant 没有前端源码，接入前需先补回源码或由上游提供。

## 宿主接入设计

本仓库只提供译文资源，不改宿主。宿主后端已实现下述第 2、3 项
（`app/runtime/extensions/plugin/i18n.py` 按插件目录 `i18n.json`
精确匹配，只替换展示键，locale 取请求上下文）；插件市场
`package.v3.json` 的 `i18n` 字段与联邦前端文案的运行时接入
仍待宿主/插件前端实现。接入点如下：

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
