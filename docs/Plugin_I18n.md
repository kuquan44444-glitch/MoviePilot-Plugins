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
`plugin_name` / `plugin_desc`，与市场索引是两条路径；插件内文案多语言
（配置表单、通知、页面）需要宿主先提供 locale 契约，属于后续阶段，
不在本仓库单方面硬编码第二套语言。

## 字符串分类：什么不翻译

翻译前必须按用途分类，避免「翻译」破坏功能：

| 类别 | 示例 | 处理 |
| --- | --- | --- |
| 展示文案 | 市场名称/描述/标签、配置表单标题与说明、通知标题 | 翻译（本阶段仅市场元数据） |
| 日志 | `logger.info/warning/error(...)` | 不翻译，保持中文便于检索与排障 |
| 来源匹配键 | 与站点页面/接口返回比对的中文关键词、正则、枚举值、促销/分类名称 | **禁止翻译**，改动会使匹配失效 |
| 配置键与存储值 | config key、数据库中已存的枚举/标签值 | **禁止翻译**，改动会破坏存量配置兼容 |
| 注释与 docstring | 源码中文注释 | 不翻译（面向维护者） |

后续阶段翻译插件内展示文案时，逐插件按上表审计 `get_form` / `get_page` /
通知文案，匹配键与日志保持原样，并在提交说明中列明分类结果。

## 校验

`tests/ci/test_plugin_i18n_metadata.py` 守门：每个 V3 条目必须有完整的
`en-US` / `vi-VN` 名称与描述（有中文 `labels` 时译文也必须有 `labels`），
且译文不得残留汉字。新增 V3 插件时须同步补齐 `i18n`，否则 CI 失败。
