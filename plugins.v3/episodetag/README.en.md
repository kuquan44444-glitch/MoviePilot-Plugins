# Episode Tags (EpisodeTag)

When downloading episodes, automatically tags qBittorrent / Transmission download tasks with **episode tags**, so which episodes a torrent covers is visible and filterable at a glance.

> The V3 version is upgraded from the V2 version (v1.3) with identical features; class name and options are unchanged, and V2 users' plugin configuration and tag-format data are inherited automatically.

## Tag format

Format: `{prefix}{start episode:02d}[{separator}{end episode:02d}]`, determined by three configurable options:

| Option | Default | Description |
| --- | --- | --- |
| Tag prefix | `E` | Required; empty falls back to `E` automatically (seamlessly compatible with old versions) |
| Merge threshold | `2` | Consecutive episodes **exceeding** this value merge into one tag; `≤1` never merges |
| Merge separator | `-` | Start-end separator of merged tags; can be changed to empty or other characters |

| Scenario (default E / 2 / -) | Tags |
| --- | --- |
| Single episode | `E03` |
| 2 consecutive episodes | `E03`, `E04` |
| Whole season of 12 episodes | `E01-12` |
| Episode fill-in / cross-seed | Episodes actually included, such as `E03`, `E07-09` |

**After changing prefix / merge threshold / separator and saving, all torrents' tags refresh automatically to the new format**; historically used prefixes are recorded in plugin data, and old-format tags (v1.0 range `E01-E12`, old prefixes) are migrated and cleaned during fill-in/refresh.

> qBittorrent tags do not support commas; multiple episodes are naturally multiple independent tags.

## How it works

- **Instant tagging**: listens for the `DownloadAdded` event and tags immediately when a new download is added.
- **Episode source (priority fallback)**: event context `meta_info` (`episode_list`/`begin_episode`/`end_episode`) → download history `episodes` field → torrent title parsing → **torrent file-list parsing** (reads video file names inside the qB/Tr torrent, covering cross-seeds/manual torrents without download history).
- **File-list parsing** strictly matches `SxxExx`/`Exx` plus video-extension filtering, avoiding a whole-season `Complete` title being misjudged as one episode.
- **History fill-in**: check "Fill in/refresh now (once)" to tag existing episode torrents once and migrate old formats; torrents already in the current format are skipped automatically without duplicate writes.
- **Scheduled fill-in**: after configuring the "Scheduled fill-in period", existing torrents are scanned periodically for tagging, covering manually added and cross-seed torrents not triggered by events.
- **Movies skipped by default**: only TV shows / anime and other episodic series are processed.

## Options

- **Enable plugin**: switch.
- **Skip movies**: movie types do not get episode tags (on by default).
- **Fill in/refresh now (once)**: triggers one full fill-in/format refresh, then turns off automatically.
- **Scheduled fill-in period**: crontab format (for example `0 3 * * *` daily at 3 a.m.); empty means no scheduled run.
- **Include tags (optional)**: comma-separated; only existing torrents hitting any tag are processed; **empty processes all**.
- **Exclude tags (optional)**: comma-separated; torrents hitting any tag are skipped directly.
- **Downloader**: choose qBittorrent / Transmission instances to act on (multiple selectable).
- **Tag prefix / merge threshold / merge separator**: see tag format above.

> Include/exclude tags only affect existing-torrent scans (scheduled fill-in, immediate fill-in), not instant tagging of new download tasks.

## Coexisting with other plugins

This plugin only appends/migrates its own episode tags and does not affect other tags; it can be enabled together with tagging plugins such as "Download Task Category and Tags (DownloadSiteTag)".

- qBittorrent: `set_torrents_tag` appends missing tags, `delete_torrents_tag` removes old-format tags.
- Transmission: merged and deduplicated, then written as a whole to avoid overwriting.
