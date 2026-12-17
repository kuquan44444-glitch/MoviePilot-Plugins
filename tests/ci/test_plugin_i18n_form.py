"""校验 V3 插件配置表单/页面展示文案的多语言资源完整性。

每个插件目录下的 ``i18n.json`` 以中文原文为键，提供 ``en-US`` 与
``vi-VN`` 译文，覆盖插件类 ``plugin_name`` / ``plugin_desc`` 以及源码中
展示键（label/hint/placeholder/title/text 等）下的中文字符串常量。
宿主按当前 locale 对表单/页面 JSON 做精确匹配替换，约定见
docs/Plugin_I18n.md。日志、来源匹配键、配置键与存储值不在提取范围内，
源码原文保持不变。
"""

from __future__ import annotations

import ast
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
PLUGINS_DIR = REPO_ROOT / "plugins.v3"
LOCALES = ("en-US", "vi-VN")
HAN = re.compile(r"[\u4e00-\u9fff]")
DISPLAY_KEYS = {
    "label", "hint", "placeholder", "title", "text", "subtitle",
    "description", "desc", "caption", "header", "tooltip", "aria-label",
    "innerHTML", "alt", "suffix", "labels",
}
# 译文中必须保留中文原文的条目：用户需原样输入的后缀/命令/插件名，
# 翻译掉会导致照译文操作时功能失效。
HAN_LITERAL_SOURCES = {
    "刮削路径后拼接#电视剧/电影，强制指定该媒体路径媒体类型。不加默认根据文件名自动识别媒体类型。",
    "确认待上传文件（传=[全部编号]），例：/emos_confirm 传 1 2 / 不传 1",
    "登录态失效后，向 MoviePilot 应用回复 #登录企业微信 重新扫码；若需手机验证，按 #123456 格式回复验证码。",
    "联动删除种子需安装插件[下载器助手]并打开监听源文件事件。清理刮削文件功能会删除相关的.nfo、.jpg等元数据文件，请谨慎开启。",
    # checkpoint 4 前端文案中的字面量：已存储的标签/角色名默认值、
    # 占位简介字面值、示例中文人名与预览样张标题、回调地址示例占位符，
    # 明细见 tests/ci/test_plugin_i18n_frontend.py。
    "默认：刷流-站点名",
    "下载器中的种子标签，留空自动使用「刷流-站点名」；同一站点存在多个任务时请设置为不同标签",
    "演员角色名（默认「演唱」）",
    "成员角色名（默认「成员」）",
    "演唱",
    "成员",
    "只处理占位简介（暂无简介 / 待补充 / 空文本）",
    "中文译名（如 李彩琳）",
    "中文 + 原名（如 李彩琳 (CL)）",
    "http://localhost:3000/api/v1/webhook?token=API_TOKEN&source=媒体服务器名:3001",
    "光阴之外",
    "S01E22 - 老爷子，我要筑基了",
    "陈张太康、凌振赫、常文涛、万舒心、刘思岑",
}
# 与相邻片段拼成完整短语的量词片段，译文为空才不重复（如「第 N 页」）。
EMPTY_TRANSLATION_SOURCES = {"页"}
# 以插件名前缀匹配的长占位符说明（原文含字面插件名列表）。
HAN_LITERAL_PREFIXES = ("每一行一个配置，支持以下几种配置方式",)


def _const_strings(node: ast.AST) -> list[str]:
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        return [node.value]
    if isinstance(node, (ast.List, ast.Tuple)):
        out: list[str] = []
        for elt in node.elts:
            out += _const_strings(elt)
        return out
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        left, right = _const_strings(node.left), _const_strings(node.right)
        if len(left) == 1 and len(right) == 1:
            return [left[0] + right[0]]
        return []
    if isinstance(node, ast.IfExp):
        return _const_strings(node.body) + _const_strings(node.orelse)
    return []


def _display_strings(plugin_dir: Path) -> set[str]:
    found: set[str] = set()
    for py in sorted(plugin_dir.rglob("*.py")):
        if "dist" in py.parts or "test" in py.name:
            continue
        try:
            tree = ast.parse(py.read_text(encoding="utf-8", errors="ignore"))
        except SyntaxError:
            continue
        for node in ast.walk(tree):
            if isinstance(node, ast.Assign):
                for target in node.targets:
                    if isinstance(target, ast.Name) and target.id in (
                        "plugin_name", "plugin_desc",
                    ):
                        found.update(
                            s for s in _const_strings(node.value) if HAN.search(s)
                        )
            if isinstance(node, ast.Dict):
                for key_node, value_node in zip(node.keys, node.values):
                    key = (
                        key_node.value
                        if isinstance(key_node, ast.Constant)
                        and isinstance(key_node.value, str)
                        else None
                    )
                    if key in DISPLAY_KEYS:
                        found.update(
                            s for s in _const_strings(value_node) if HAN.search(s)
                        )
    return found


def _load_i18n(plugin_dir: Path) -> dict:
    path = plugin_dir / "i18n.json"
    assert path.is_file(), f"{plugin_dir.name} 缺少 i18n.json"
    return json.loads(path.read_text(encoding="utf-8"))


def test_every_v3_plugin_form_strings_have_en_and_vi() -> None:
    plugin_dirs = sorted(p for p in PLUGINS_DIR.iterdir() if p.is_dir())
    assert len(plugin_dirs) == 61
    for plugin_dir in plugin_dirs:
        i18n = _load_i18n(plugin_dir)
        assert set(i18n) == set(LOCALES), f"{plugin_dir.name} i18n locale 集合不对"
        assert set(i18n["en-US"]) == set(i18n["vi-VN"]), (
            f"{plugin_dir.name} en-US/vi-VN 键集合不一致"
        )
        missing = _display_strings(plugin_dir) - set(i18n["en-US"])
        assert not missing, (
            f"{plugin_dir.name} 展示文案缺少译文：{sorted(missing)[:5]}"
        )
        for locale in LOCALES:
            for source, translated in i18n[locale].items():
                assert isinstance(translated, str) and (
                    translated.strip()
                    or source in EMPTY_TRANSLATION_SOURCES
                ), f"{plugin_dir.name} i18n.{locale} 译文为空：{source!r}"


def test_form_translations_have_no_leftover_chinese() -> None:
    """译文残留汉字通常意味着漏译；字面命令/后缀/插件名在白名单内。"""
    leftovers = []
    for plugin_dir in sorted(p for p in PLUGINS_DIR.iterdir() if p.is_dir()):
        i18n = _load_i18n(plugin_dir)
        for locale in LOCALES:
            for source, translated in i18n[locale].items():
                if source in HAN_LITERAL_SOURCES or source.startswith(
                    HAN_LITERAL_PREFIXES
                ):
                    continue
                if HAN.search(translated):
                    leftovers.append(
                        f"{plugin_dir.name} i18n.{locale}: {source!r} -> {translated!r}"
                    )
    assert not leftovers, "译文残留中文：\n" + "\n".join(leftovers)
