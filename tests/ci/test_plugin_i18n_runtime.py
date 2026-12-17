"""校验 V3 插件运行时展示文案（通知/服务/命令/提示）的多语言资源完整性。

checkpoint 5 在表单/页面（test_plugin_i18n_form.py）与 Vue 联邦前端
（test_plugin_i18n_frontend.py）之外补齐运行时下发给用户的文案：
``post_message`` 通知标题/正文、通知类型名称/说明、``get_service`` /
``get_command`` / ``get_sidebar_nav`` / ``get_dashboard`` 返回的
name/category/title/desc 等展示字段、API ``Response(message=)`` /
``HTTPException(detail=)`` 与 ``message`` / ``error`` 字典值（前端 toast）。
动态文案以 ``{}`` 占位符模板收录，译文占位符数量必须一致。

同时守门：package.v3.json 最新 history（changelog）条目必须在插件
i18n.json 中有 en-US / vi-VN 译文；vi-VN 术语不得回退到「cào dữ liệu /
lịch chiếu / trình tải（缺 xuống）」；无前端源码的 hrblocker 与
subtitleassistant 的 dist remoteEntry 必须携带与 i18n.json 一致的
[i18n-runtime] 打包译文表（补回源码重新构建后改由 src/i18n.js 提供，
届时同步更新本测试）。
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
# 译文中必须保留中文原文的聊天命令，用户需原样输入。
HAN_LITERAL_SOURCES = {
    "回复下述指令唤起一次登录\n#登录企业微信",
    "如需再次登录，请回复\n#登录企业微信",
    "确认待上传文件（传=[全部编号]），例：/emos_confirm 传 1 2 / 不传 1",
    "登录态失效后，向 MoviePilot 应用回复 #登录企业微信 重新扫码；若需手机验证，按 #123456 格式回复验证码。",
    "联动删除种子需安装插件[下载器助手]并打开监听源文件事件。清理刮削文件功能会删除相关的.nfo、.jpg等元数据文件，请谨慎开启。",
    "⏳ {} 个文件待确认上传，可用 /emos_confirm 传 确认",
}
DIST_RUNTIME_PLUGINS = {
    "hrblocker": "dist/assets/remoteEntry.js",
    "subtitleassistant": "frontend/dist/assets/remoteEntry.js",
}


def _collect(node: ast.AST, out: set[str]) -> None:
    """收集表达式中的中文常量与 f-string {} 模板（与 form 测试同规则）。"""
    if isinstance(node, ast.Constant):
        if isinstance(node.value, str) and HAN.search(node.value):
            out.add(node.value)
    elif isinstance(node, ast.JoinedStr):
        s = "".join(
            str(v.value) if isinstance(v, ast.Constant) else "{}"
            for v in node.values
        )
        if HAN.search(s):
            out.add(s)
    elif isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        def as_template(n: ast.AST) -> str | None:
            if isinstance(n, ast.Constant) and isinstance(n.value, str):
                return n.value
            if isinstance(n, ast.JoinedStr):
                return "".join(
                    str(v.value) if isinstance(v, ast.Constant) else "{}"
                    for v in n.values
                )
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


def _runtime_strings(plugin_dir: Path) -> set[str]:
    found: set[str] = set()
    for py in sorted(plugin_dir.rglob("*.py")):
        if "dist" in py.parts or "test" in py.name:
            continue
        try:
            tree = ast.parse(py.read_text(encoding="utf-8", errors="ignore"))
        except SyntaxError:
            continue
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                fname = (
                    node.func.attr
                    if isinstance(node.func, ast.Attribute)
                    else node.func.id
                    if isinstance(node.func, ast.Name)
                    else ""
                )
                for kw in node.keywords:
                    if (
                        (fname == "post_message" and kw.arg in ("title", "text"))
                        or (
                            fname == "PluginNotificationType"
                            and kw.arg in ("name", "description")
                        )
                        or (fname == "Response" and kw.arg == "message")
                        or (fname == "HTTPException" and kw.arg == "detail")
                    ):
                        _collect(kw.value, found)
            if isinstance(
                node, (ast.FunctionDef, ast.AsyncFunctionDef)
            ) and node.name in (
                "get_service", "get_command", "get_sidebar_nav", "get_dashboard",
            ):
                for sub in ast.walk(node):
                    if isinstance(sub, ast.Dict):
                        for key_node, value_node in zip(sub.keys, sub.values):
                            if isinstance(key_node, ast.Constant) and (
                                key_node.value
                                in (
                                    "name", "category", "title", "desc",
                                    "text", "label", "subtitle",
                                )
                            ):
                                _collect(value_node, found)
            if isinstance(node, ast.Dict):
                for key_node, value_node in zip(node.keys, node.values):
                    if isinstance(key_node, ast.Constant) and key_node.value in (
                        "message", "error",
                    ):
                        _collect(value_node, found)
    return found


def _load_i18n(plugin_dir: Path) -> dict:
    return json.loads((plugin_dir / "i18n.json").read_text(encoding="utf-8"))


def test_runtime_strings_have_en_and_vi() -> None:
    for plugin_dir in sorted(p for p in PLUGINS_DIR.iterdir() if p.is_dir()):
        i18n = _load_i18n(plugin_dir)
        missing = _runtime_strings(plugin_dir) - set(i18n["en-US"])
        assert not missing, (
            f"{plugin_dir.name} 运行时文案缺少译文：{sorted(missing)[:5]}"
        )
        for source in _runtime_strings(plugin_dir):
            for locale in LOCALES:
                translated = i18n[locale][source]
                assert translated.count("{}") == source.count("{}"), (
                    f"{plugin_dir.name} i18n.{locale} 占位符数量不一致："
                    f"{source!r}"
                )
                if source not in HAN_LITERAL_SOURCES:
                    assert not HAN.search(translated), (
                        f"{plugin_dir.name} i18n.{locale} 译文残留中文："
                        f"{source!r} -> {translated!r}"
                    )


def test_latest_changelog_entry_is_translated() -> None:
    package = json.loads(
        (REPO_ROOT / "package.v3.json").read_text(encoding="utf-8")
    )
    for plugin_id, meta in package.items():
        latest = next(iter(meta["history"].values()))
        i18n = _load_i18n(PLUGINS_DIR / plugin_id.lower())
        for locale in LOCALES:
            assert latest in i18n[locale], (
                f"{plugin_id} 最新 changelog 缺少 {locale} 译文：{latest!r}"
            )
            assert not HAN.search(i18n[locale][latest]), (
                f"{plugin_id} changelog {locale} 译文残留中文"
            )


def test_vi_terminology_does_not_regress() -> None:
    bad = []
    pattern = re.compile(r"cào|lịch chiếu|[Tt]rình tải(?! xuống)", re.I)
    for plugin_dir in sorted(p for p in PLUGINS_DIR.iterdir() if p.is_dir()):
        i18n = _load_i18n(plugin_dir)
        for source, translated in i18n["vi-VN"].items():
            if pattern.search(translated):
                bad.append(f"{plugin_dir.name}: {source!r} -> {translated!r}")
    package = json.loads(
        (REPO_ROOT / "package.v3.json").read_text(encoding="utf-8")
    )
    for plugin_id, meta in package.items():
        vi = meta.get("i18n", {}).get("vi-VN", {})
        for field in ("name", "description", "labels"):
            if vi.get(field) and pattern.search(vi[field]):
                bad.append(f"package {plugin_id}.{field}: {vi[field]!r}")
    assert not bad, "vi-VN 术语回退：\n" + "\n".join(bad)


def test_dist_runtime_bundle_matches_i18n() -> None:
    for plugin, remote in DIST_RUNTIME_PLUGINS.items():
        text = (PLUGINS_DIR / plugin / remote).read_text(encoding="utf-8")
        assert "[i18n-runtime]" in text, f"{plugin} dist 缺少 i18n 运行时"
        match = re.search(r"const messages = (\{.*?\});\n", text, re.DOTALL)
        assert match, f"{plugin} dist 缺少打包译文表"
        bundled = json.loads(match.group(1))
        assert bundled == _load_i18n(PLUGINS_DIR / plugin), (
            f"{plugin} dist 打包译文表与 i18n.json 不一致，请重新打包"
        )
