![ZSpace Video](https://raw.githubusercontent.com/xiaoyaner0201/MoviePilot-ZSpaceVideo/main/docs/images/banner.jpg)

# ZSpace Video (ZSpaceVideo)

Connects MoviePilot to ZSpace's video library through ZSpace's official OAuth (`zspace-cli`, no cookies). After MoviePilot organizes a title, only the categories containing that folder are rescanned. Titles you have finished are listed in one place, and you can remove them from the library or delete them together with their seeding files.

Full documentation and screenshots: <https://github.com/xiaoyaner0201/MoviePilot-ZSpaceVideo>

![Watched list](https://raw.githubusercontent.com/xiaoyaner0201/MoviePilot-ZSpaceVideo/main/docs/images/watched-list.png)

## Features

- **Official authorization**: click "Start authorization" in the plugin, sign in to ZSpace, paste the one-time code back. Credentials stay in the plugin data directory (0700); the code never reaches logs, config, command-line arguments or environment variables. `zspace-cli` is pinned by version, byte size and SHA-256 and is not run if verification fails.
- **Per-folder rescans**: transfer-complete event → ZSpace path → categories containing it → debounce (60 s quiet, 300 s cap by default) → rescan that folder and poll until done. Failures send one in-app message per kind of problem.
- **Watched list**: movies follow the "watched" flag; TV only counts whole-season marks. Every version of a title is listed (before/after upgrades, cross-seeds, library entries and seeding files grouped by hard link) with size, seeding state and sites.
- **Three deletion modes**: `Keep` (default) / `Remove from library` (delete the library link, keep seeding, frees no space) / `Delete for real` (library entry + seeding files + every related qBittorrent task including cross-seeds). A preview freezes the plan; execution re-checks every item and refuses the whole plan if anything changed.
- **Conservative defaults**: files whose season cannot be determined (such as Blu-ray discs) are skipped by real deletion unless confirmed by hand; automatic deletion is off by default and only handles titles first seen as watched after it was enabled and past the buffer period (7 days by default, at least 1 day).

## Requirements

- MoviePilot V3 3.2.8 or later, in Docker on the ZSpace NAS (Linux x64 / arm64), with internet access to download `zspace-cli`.
- Recommended: mount ZSpace's video database folder read-only: `/zspace/zsrp/sqlite/zvideo:/zvideo:ro`. The plugin only reads category-to-folder mappings from it. Without the mount, enter category folders in the settings.

## Notes

- Real deletion removes seeding files and qBittorrent tasks (cross-seeds included); the only way back is downloading again. If a task is not removed, its seeding files are kept.
- Authorizing the same ZSpace account again invalidates the previous authorization.
- LAN direct mode uses plain HTTP; the default official cloud relay uses HTTPS.
- ZSpace's rescan API reports success even for folders outside the category, so the plugin decides folder ownership from the read-only database or the manual settings.

Third-party component: zspace-nas-agent-toolkit (MIT).

This project is not made by or affiliated with ZSpace. ZSpace and the look of its products are trademarks of their respective owners.
