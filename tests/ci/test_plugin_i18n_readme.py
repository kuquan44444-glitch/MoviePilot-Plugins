"""校验 V3 插件 README 的英文/越南文版本完整性。

带中文 ``README.md`` 的 V3 插件须在同目录提供 ``README.en.md`` 与
``README.vi.md``；命令、URL、配置键等技术值在译文中保持原样。
越南文术语约定见 docs/Plugin_I18n.md，禁用译法在此守门防回退。
"""

from __future__ import annotations

from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
PLUGINS_DIR = REPO_ROOT / "plugins.v3"
FORBIDDEN_VI_TERMS = ("gieo hạt", "cào dữ liệu", "thể tích torrent")


def _readme_plugins() -> list[Path]:
    return sorted(path.parent for path in PLUGINS_DIR.glob("*/README.md"))


def test_every_v3_readme_has_en_and_vi_versions() -> None:
    plugins = _readme_plugins()
    assert plugins
    for plugin_dir in plugins:
        for lang in ("en", "vi"):
            translated = plugin_dir / f"README.{lang}.md"
            assert translated.is_file(), f"{plugin_dir.name} 缺少 README.{lang}.md"
            text = translated.read_text(encoding="utf-8")
            assert text.strip(), f"{plugin_dir.name} README.{lang}.md 为空"
            assert any(
                line.startswith("# ") for line in text.splitlines()[:5]
            ), f"{plugin_dir.name} README.{lang}.md 缺少一级标题"


def test_translated_readmes_keep_code_fence_parity() -> None:
    for plugin_dir in _readme_plugins():
        source = (plugin_dir / "README.md").read_text(encoding="utf-8")
        for lang in ("en", "vi"):
            translated = (plugin_dir / f"README.{lang}.md").read_text(
                encoding="utf-8"
            )
            assert translated.count("```") == source.count("```"), (
                f"{plugin_dir.name} README.{lang}.md 代码块数量与原文不一致"
            )


def test_vietnamese_readmes_avoid_forbidden_terms() -> None:
    leftovers = []
    for plugin_dir in _readme_plugins():
        text = (plugin_dir / "README.vi.md").read_text(encoding="utf-8").lower()
        for term in FORBIDDEN_VI_TERMS:
            if term in text:
                leftovers.append(f"{plugin_dir.name} README.vi.md: {term}")
    assert not leftovers, "越南文 README 出现禁用译法：\n" + "\n".join(leftovers)
