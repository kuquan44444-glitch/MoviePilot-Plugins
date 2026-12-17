"""校验 V3 插件配置表单/页面展示文案的多语言资源完整性。

每个插件目录下的 ``i18n.json`` 以中文原文为键，提供 ``en-US`` 与
``vi-VN`` 译文，覆盖插件类 ``plugin_name`` / ``plugin_desc`` 以及源码中
展示键（label/hint/placeholder/title/text 等）下的中文字符串常量，
以及 f-string 动态文案（插值归一化为 ``{}`` 占位符模板）。
宿主按当前 locale 对表单/页面 JSON 做精确匹配替换，动态模板按
占位符模式匹配并按序填充，约定见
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
    # 运行时通知中的字面聊天命令，用户需原样输入（checkpoint 5）。
    "回复下述指令唤起一次登录\n#登录企业微信",
    "如需再次登录，请回复\n#登录企业微信",
    # 动态模板中的字面聊天命令，用户需原样输入。
    "⏳ {} 个文件待确认上传，可用 /emos_confirm 传 确认",
}
# 与相邻片段拼成完整短语的量词片段，译文为空才不重复（如「第 N 页」）。
EMPTY_TRANSLATION_SOURCES = {"页"}
# 以插件名前缀匹配的长占位符说明（原文含字面插件名列表）。
HAN_LITERAL_PREFIXES = ("每一行一个配置，支持以下几种配置方式",)


def _template(node: ast.JoinedStr) -> str:
    """f-string 归一化为 {} 占位符模板。"""
    return "".join(
        str(val.value) if isinstance(val, ast.Constant) else "{}"
        for val in node.values
    )


def _collect(node: ast.AST, out: set[str]) -> None:
    """收集展示键表达式中的中文常量与 f-string 模板。

    常量拼接合并为一条；``or``/三元分支逐条收集；``dict.get("键")``
    的参数是数据键而非展示文案，跳过。
    """
    if isinstance(node, ast.Constant):
        if isinstance(node.value, str) and HAN.search(node.value):
            out.add(node.value)
    elif isinstance(node, ast.JoinedStr):
        s = _template(node)
        if HAN.search(s):
            out.add(s)
    elif isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        def as_template(n: ast.AST) -> str | None:
            if isinstance(n, ast.Constant) and isinstance(n.value, str):
                return n.value
            if isinstance(n, ast.JoinedStr):
                return _template(n)
            if isinstance(n, ast.BinOp) and isinstance(n.op, ast.Add):
                left, right = as_template(n.left), as_template(n.right)
                if left is not None and right is not None:
                    return left + right
            return None

        merged = as_template(node)
        if merged is not None:
            if HAN.search(merged):
                out.add(merged)
        else:
            _collect(node.left, out)
            _collect(node.right, out)
    elif isinstance(node, ast.IfExp):
        _collect(node.body, out)
        _collect(node.orelse, out)
    elif isinstance(node, ast.BoolOp):
        for val in node.values:
            _collect(val, out)
    elif isinstance(node, (ast.List, ast.Tuple)):
        for elt in node.elts:
            _collect(elt, out)
    elif isinstance(node, ast.Call):
        if isinstance(node.func, ast.Attribute) and node.func.attr in (
            "get", "pop", "setdefault",
        ):
            return
        for arg in node.args:
            _collect(arg, out)
        for kw in node.keywords:
            _collect(kw.value, out)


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
                        _collect(node.value, found)
            if isinstance(node, ast.Dict):
                for key_node, value_node in zip(node.keys, node.values):
                    key = (
                        key_node.value
                        if isinstance(key_node, ast.Constant)
                        and isinstance(key_node.value, str)
                        else None
                    )
                    if key in DISPLAY_KEYS:
                        _collect(value_node, found)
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
                assert translated.count("{}") == source.count("{}"), (
                    f"{plugin_dir.name} i18n.{locale} 占位符数量不一致："
                    f"{source!r}"
                )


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
