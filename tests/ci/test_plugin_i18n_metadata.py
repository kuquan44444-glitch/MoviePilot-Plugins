"""校验 V3 插件市场索引的多语言展示元数据完整性。

市场名称/描述/标签的英文（en-US）与越南文（vi-VN）译文存放在
package.v3.json 条目的 i18n 对象中，中文 name/description/labels 为回退值。
约定见 docs/Plugin_I18n.md；新增插件漏补译文时在此失败，避免市场页
在英文/越南文界面下回退成中文。
"""

from __future__ import annotations

import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
PACKAGE_PATH = REPO_ROOT / "package.v3.json"
LOCALES = ("en-US", "vi-VN")
HAN = re.compile(r"[\u4e00-\u9fff]")


def _load_package() -> dict:
    return json.loads(PACKAGE_PATH.read_text(encoding="utf-8"))


def test_every_v3_plugin_has_en_and_vi_marketplace_metadata() -> None:
    package = _load_package()
    assert package
    for plugin_id, metadata in package.items():
        i18n = metadata.get("i18n")
        assert isinstance(i18n, dict), f"{plugin_id} 缺少 i18n 对象"
        for locale in LOCALES:
            entry = i18n.get(locale)
            assert isinstance(entry, dict), f"{plugin_id} 缺少 i18n.{locale}"
            for field in ("name", "description"):
                value = entry.get(field)
                assert isinstance(value, str) and value.strip(), (
                    f"{plugin_id} i18n.{locale}.{field} 为空"
                )
            if "labels" in metadata:
                labels = entry.get("labels")
                assert isinstance(labels, str) and labels.strip(), (
                    f"{plugin_id} i18n.{locale}.labels 为空"
                )


def test_translated_metadata_has_no_leftover_chinese() -> None:
    """译文残留汉字通常意味着漏译；专有名词应使用拉丁字母原文。"""
    package = _load_package()
    leftovers = []
    for plugin_id, metadata in package.items():
        for locale in LOCALES:
            entry = metadata.get("i18n", {}).get(locale, {})
            for field, value in entry.items():
                if isinstance(value, str) and HAN.search(value):
                    leftovers.append(f"{plugin_id} i18n.{locale}.{field}: {value}")
    assert not leftovers, "译文残留中文：\n" + "\n".join(leftovers)
