"""校验 Vue 联邦插件前端展示文案的多语言资源完整性（checkpoint 4）。

11 个带自有界面的 V3 插件（brushflow、courseorganizer、
fullscreenposterwall、hrblocker、lunatvsource、mediaoverviewenhancer、
mediaservernotifyplus、musiclibrarymanager、subtitleassistant、
torrentblacklist、zspacevideo）的界面文案在前端 ``src/``（hrblocker 与
subtitleassistant 无前端源码，只提交了 ``dist/`` 构建产物）中。本测试静态
提取其中的中文展示字符串（模板文本节点、属性值、脚本字符串字面量；模板
字面量的 ``${...}`` 插值归一化为 ``{}`` 占位符），要求每个插件的
``i18n.json`` 都有 ``en-US`` / ``vi-VN`` 译文且占位符数量一致。

不提取：注释、正则字面量（来源匹配键）、``console.*`` 日志首参。
源码原文不改动，约定与宿主接入设计见 docs/Plugin_I18n.md。
"""

from __future__ import annotations

import html
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
PLUGINS_DIR = REPO_ROOT / "plugins.v3"
LOCALES = ("en-US", "vi-VN")
HAN = re.compile(r"[\u4e00-\u9fff]")
FEDERATION_PLUGINS = (
    "brushflow", "courseorganizer", "fullscreenposterwall", "hrblocker",
    "lunatvsource", "mediaoverviewenhancer", "mediaservernotifyplus",
    "musiclibrarymanager", "subtitleassistant", "torrentblacklist",
    "zspacevideo",
)
# 译文中必须保留中文原文的条目：已存储的标签/角色名默认值、占位简介
# 字面值、示例中的中文人名与预览样张标题、回调地址示例占位符。
# 翻译掉会导致照译文操作时与后端实际值对不上。
HAN_LITERAL_SOURCES = {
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


def _decode_escapes(s: str) -> str:
    out: list[str] = []
    i = 0
    while i < len(s):
        c = s[i]
        if c == "\\" and i + 1 < len(s):
            n = s[i + 1]
            if n == "n":
                out.append("\n"); i += 2
            elif n == "t":
                out.append("\t"); i += 2
            elif n == "r":
                out.append("\r"); i += 2
            elif n == "u" and re.fullmatch(r"[0-9a-fA-F]{4}", s[i + 2:i + 6] or ""):
                out.append(chr(int(s[i + 2:i + 6], 16))); i += 6
            elif n == "x" and re.fullmatch(r"[0-9a-fA-F]{2}", s[i + 2:i + 4] or ""):
                out.append(chr(int(s[i + 2:i + 4], 16))); i += 4
            else:
                out.append(n); i += 2
        else:
            out.append(c); i += 1
    return "".join(out)


def _scan_js(t: str) -> list[str]:
    """提取 JS/TS 字符串字面量；模板字面量插值归一化为 {}。"""
    res: list[str] = []
    i, n, prev = 0, len(t), ""
    console_pending = skip_next_str = False
    while i < n:
        c = t[i]
        if c == "/" and i + 1 < n and t[i + 1] == "/":
            j = t.find("\n", i)
            i = n if j < 0 else j
            continue
        if c == "/" and i + 1 < n and t[i + 1] == "*":
            j = t.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in "'\"":
            j, buf = i + 1, []
            while j < n:
                if t[j] == "\\":
                    buf.append(t[j:j + 2]); j += 2; continue
                if t[j] == c or t[j] == "\n":
                    break
                buf.append(t[j]); j += 1
            if skip_next_str:
                skip_next_str = False
            else:
                res.append(_decode_escapes("".join(buf)))
            prev, i = "str", j + 1
            continue
        if c == "`":
            j, buf, depth = i + 1, [], 0
            while j < n:
                if t[j] == "\\":
                    buf.append(t[j:j + 2]); j += 2; continue
                if depth == 0 and t[j] == "`":
                    break
                if t[j] == "$" and j + 1 < n and t[j + 1] == "{":
                    if depth == 0:
                        buf.append("{}")
                    depth += 1; j += 2; continue
                if depth > 0:
                    if t[j] == "{":
                        depth += 1
                    elif t[j] == "}":
                        depth -= 1
                    elif t[j] in "'\"`":
                        end = j + 1
                        while end < n:
                            if t[end] == "\\":
                                end += 2; continue
                            if t[end] == t[j]:
                                break
                            end += 1
                        res.append(_decode_escapes(t[j + 1:end]))
                        j = end + 1
                        continue
                    j += 1
                    continue
                buf.append(t[j]); j += 1
            if skip_next_str:
                skip_next_str = False
            else:
                res.append(_decode_escapes("".join(buf)))
            prev, i = "str", j + 1
            continue
        if c == "/" and prev in (
            "", "(", "=", ":", "[", "!", "&", "|", "?", ",", "{", ";",
            "return", "=>", "+", "-", "*", "%", "<", ">",
        ):
            # 正则字面量（来源匹配键）：整段跳过，不提取
            j, in_class = i + 1, False
            while j < n:
                if t[j] == "\\":
                    j += 2; continue
                if t[j] == "[":
                    in_class = True
                elif t[j] == "]":
                    in_class = False
                elif t[j] == "/" and not in_class:
                    break
                elif t[j] == "\n":
                    break
                j += 1
            prev, i = "regex", j + 1
            continue
        if c.isalnum() or c in "_$":
            j = i
            while j < n and (t[j].isalnum() or t[j] in "_$"):
                j += 1
            tok = t[i:j]
            if tok == "console":
                console_pending = True
            prev, i = tok, j
            continue
        if not c.isspace():
            if c == "(" and console_pending:
                skip_next_str, console_pending = True, False
            elif c != ".":
                console_pending = False
            prev = c
        i += 1
    return res


def _scan_template(tpl: str) -> list[str]:
    res: list[str] = []
    i, n = 0, len(tpl)
    attr_re = re.compile(
        r"""([:@\w\-]+(?:\.[a-z]+)*)\s*=\s*"([^"]*)\""""
        r"""|([:@\w\-]+(?:\.[a-z]+)*)\s*=\s*'([^']*)'"""
    )
    while i < n:
        if tpl.startswith("<!--", i):
            j = tpl.find("-->", i)
            i = n if j < 0 else j + 3
            continue
        if tpl[i] == "<":
            j, quote = i + 1, None
            while j < n:
                ch = tpl[j]
                if quote:
                    if ch == quote:
                        quote = None
                elif ch in "'\"":
                    quote = ch
                elif ch == ">":
                    break
                j += 1
            for m in attr_re.finditer(tpl[i:j + 1]):
                name = m.group(1) or m.group(3)
                val = m.group(2) if m.group(2) is not None else m.group(4)
                if name.startswith((":", "@", "v-")):
                    res += _scan_js(html.unescape(val))
                elif HAN.search(val):
                    res.append(html.unescape(val))
            i = j + 1
            continue
        j = tpl.find("<", i)
        if j < 0:
            j = n
        text = tpl[i:j]
        for seg in re.split(r"\{\{.*?\}\}", text, flags=re.S):
            v = re.sub(r"\s+", " ", html.unescape(seg)).strip()
            if v and HAN.search(v):
                res.append(v)
        for m in re.finditer(r"\{\{(.*?)\}\}", text, re.S):
            res += _scan_js(html.unescape(m.group(1)))
        i = j
    return res


def _extract_file(path: Path) -> list[str]:
    t = path.read_text(encoding="utf-8", errors="ignore")
    if path.suffix == ".vue":
        tpl = ""
        m = re.search(r"<template[^>]*>", t)
        if m:
            depth = 1
            for mm in re.finditer(r"</?template[^>]*>", t[m.end():]):
                if mm.group(0).startswith("</"):
                    depth -= 1
                    if depth == 0:
                        tpl = t[m.end():m.end() + mm.start()]
                        break
                elif not mm.group(0).endswith("/>"):
                    depth += 1
        vals = _scan_template(tpl)
        for mm in re.finditer(r"<script[^>]*>(.*?)</script>", t, re.S):
            vals += _scan_js(mm.group(1))
    else:
        vals = _scan_js(t)
    return [
        re.sub(r"\$\{[^}]*\}", "{}", v) for v in vals if HAN.search(v)
    ]


def _frontend_files(plugin_dir: Path) -> list[Path]:
    src = plugin_dir / "src"
    if src.is_dir():
        return sorted(
            f for f in src.rglob("*") if f.suffix in (".vue", ".js", ".ts")
        )
    for dist in (plugin_dir / "dist", plugin_dir / "frontend" / "dist"):
        if dist.is_dir():
            return sorted(dist.rglob("*.js"))
    return []


def _frontend_strings(plugin_dir: Path) -> set[str]:
    found: set[str] = set()
    for f in _frontend_files(plugin_dir):
        found.update(_extract_file(f))
    return found


def test_federation_frontend_strings_have_en_and_vi() -> None:
    for name in FEDERATION_PLUGINS:
        plugin_dir = PLUGINS_DIR / name
        i18n = json.loads(
            (plugin_dir / "i18n.json").read_text(encoding="utf-8")
        )
        assert set(i18n) == set(LOCALES), f"{name} i18n locale 集合不对"
        assert set(i18n["en-US"]) == set(i18n["vi-VN"]), (
            f"{name} en-US/vi-VN 键集合不一致"
        )
        strings = _frontend_strings(plugin_dir)
        assert strings, f"{name} 未提取到前端展示文案"
        missing = strings - set(i18n["en-US"])
        assert not missing, (
            f"{name} 前端展示文案缺少译文：{sorted(missing)[:5]}"
        )
        for source in strings:
            for locale in LOCALES:
                translated = i18n[locale][source]
                assert isinstance(translated, str), (
                    f"{name} i18n.{locale} 译文非字符串：{source!r}"
                )
                if source not in EMPTY_TRANSLATION_SOURCES:
                    assert translated.strip(), (
                        f"{name} i18n.{locale} 译文为空：{source!r}"
                    )
                assert translated.count("{}") == source.count("{}"), (
                    f"{name} i18n.{locale} 占位符数量不一致：{source!r}"
                )
                if source not in HAN_LITERAL_SOURCES:
                    assert not HAN.search(translated), (
                        f"{name} i18n.{locale} 译文残留中文："
                        f"{source!r} -> {translated!r}"
                    )
