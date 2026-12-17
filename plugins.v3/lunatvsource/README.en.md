# LunaTV Resource Subscription (MoviePilot V3)

A standalone MoviePilot V3 plugin that reads MoonTV/LunaTV `api_site` configuration and connects to standard Apple CMS V10 resource sites.

## Current scope

- Reads a configurable LunaTV JSON configuration address; by default uses a personally maintainable configuration repository.
- By default reads all resource sites in the subscription address; a single source failing does not block other sources; filtering happens only when the legacy whitelist is explicitly filled in.
- Source list and search health refresh in the background every 60 minutes by default (configurable 15-1440 minutes); opening the plugin page only reads the persistent cache and does not request sources one by one on the spot.
- New or endpoint-changed sources must first pass search-protocol health checks; unchecked sources and sources marked unsupported/polluted/no-search-results in configuration do not participate in search or subscription follow-up. Protocol response errors or live-check failures only record network status and failure counts, and the source still attempts calls; automatically disabled sources are retested periodically and re-enabled after recovery. A legal empty search list only means this keyword did not hit and is not misjudged as a fault.
- The workbench supports manually disabling sources permanently; manual disabling persists across plugin restarts and remote configuration refreshes until the user re-enables; after re-enabling, calls resume immediately, with testing on click or waiting for periodic checks as needed.
- Searches resources using active MoviePilot subscription names.
- Participates in MoviePilot native global search and resource search without registering a duplicate `LunaTV / Apple CMS` discover label; results carry a stable `lunatv` media identity and can continue to subscription creation.
- TV resources display as one native resource card per "source + season"; downloads process the whole season. Movies remain one resource item each, and multiple sources are not wrongly merged by the same playback address.
- The download queue runs 2 tasks concurrently by default, each task using 16 chunk threads; task count is configurable 1-4 and chunk threads 4-32, with their product limited to 64. The same target file is always serial, avoiding different sources contending for one `.part` or finished file.
- Supports downloading m3u8/HTTP resources to a specified directory or generating `.strm`; HLS ad removal runs only in "download locally and organize" mode, while STRM keeps the original playback direct link.
- By default calls the MoviePilot native organization chain; the plugin keeps direct-write results only when the host chain is unavailable, and completion records return uniformly to MoviePilot native history.
- After download completion, media library refresh is triggered following MoviePilot's enabled media server settings; playback is not on the plugin page and remains the existing media server pages' responsibility.
- Native download management projects plugin tasks' season/episodes, VOD progress when available, and pause/resume and delete operations; pausing or deleting a running task first safely terminates the current download process and does not forward virtual tasks to qBittorrent.
- Native whole-season deletion by default only removes the task and keeps completed files; corresponding files in the download directory are cleaned only when MoviePilot explicitly passes the "delete files" option.
- Subscription refresh also checks MoviePilot native TMDB download history; even if the organization method moved download source files, completed movies or TV seasons/episodes are not queued again.
- Active MoviePilot TV subscriptions are checked every 30 minutes by default: first filling all missing episodes, then adding only new episodes; when selecting sources, latest season/episode completeness is ensured first, then clarity compared.
- The workbench persistently shows the latest follow-up, media library sync, and subscription progress backfill results; after restart the last failure reason and completion time remain viewable.
- Automatically reuses MoviePilot "AI Assistant configuration" (DeepSeek and other OpenAI-compatible models) to clean titles before searching; unconfigured or failed calls fall back to the original name automatically.
- Search results automatically call the MoviePilot native recognition chain to associate TMDB; when TMDB provides complete season/episode counts, it helps split flat multi-season collections.
- Search results show the default TMDB association; same-named or multi-season works can re-search candidates and switch manually, and the selected work's season/episode counts participate in safe splitting.
- Plugin settings keep only one download directory, which can be left empty to reuse the MoviePilot-passed directory, subscription save directory, or per-media-type local download directory automatically; when explicitly filled, that staging directory is written first.
- Task notifications are sent through MoviePilot plugin message capability; MoviePilot media library scanning can keep taking over completed files.

## Directories and naming

The download directory can be explicitly filled as an existing writable path inside the MoviePilot container; when empty, the MoviePilot-passed directory, subscription save directory, and media-type local download directory are chosen in order. After download completion, files continue to the MoviePilot native organization chain; media library directories and organization rules need no duplicate configuration in the plugin.

```text
Movie name (year)/Movie name (year).mp4
Show name (year)/Season 01/Show name (year) - S01E01.mp4
```

Downloads first write `.part` and rename to the final file name after success, avoiding the media library scanning half-finished files. Only when the directory has no downloading cache files does the media library show the complete folder; MoviePilot/Emby auto-monitoring is recommended off temporarily before confirmation.

M3U8 VOD downloads use only [N_m3u8DL-RE](https://github.com/nilaoda/N_m3u8DL-RE). The plugin bundles the official `v0.5.1-beta` Linux x64/arm64 release packages and MIT license, verifying fixed SHA-256 of both archive and executable before installation; it downloads from the same official GitHub release only when the corresponding bundled package is missing. N_m3u8DL-RE handles downloading and muxing; FFmpeg is only its muxing dependency, not the plugin's fallback downloader. Pause, failure, and restart recovery keep the same task's dedicated cache for resume; only success or task deletion cleans the cache.

One episode enters a task only once; resubmitting after failure reuses the original task, MoviePilot restart cleans duplicate records left by old versions and restores truly interrupted tasks to pending. When the details API lacks playback addresses, the plugin automatically queries Apple CMS `ac=detail` and recognizes markers such as `S01E01`, episode 8, and season 1 in Chinese. Multi-season ranges aggregate by season only when lines or TMDB season/episode counts determine boundaries; when unconfirmable it falls back to single episodes, avoiding silent misplacement.

## Configuration

Default configuration address:

```text
https://raw.githubusercontent.com/hafrey1/LunaTV-config/main/LunaTV-config.json
```

Enable only resource sources you have confirmed usable and have the right to access first. The plugin does not bypass DRM, login protection, or paid restrictions.

Usage order: save the subscription address and download directory in the plugin card and enable the native bridge → use MoviePilot top global search to find media and enter the native details page → trigger LunaTV resource matching through "Search resources" or native subscription → resources download uniformly to the staging directory → after download completion, the MoviePilot TMDB organization chain and media library sync take over. The plugin adds no independent discover or subscription navigation. Media library directories, AI assistant, TMDB, media servers, and link permissions need no duplicate configuration in the plugin.

The plugin workbench only handles diagnostics, queueing, and status, with no built-in m3u8 player. If you already have Emby, complete mapping per MoviePilot native media server settings; the plugin follows enabled media servers and requests sync automatically. Third-party components and their copyrights remain their respective owners'; follow their licenses when using them; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Development checks

```bash
python3 -m pytest tests
python3 -m compileall plugins.v3/lunatvsource
cd plugins.v3/lunatvsource && npm ci && npm run build
git diff --check
```

## Release and rollback

- Before release, `.github/workflows/ci.yml` must pass: full tests, Python compilation, frontend production build, and `dist` committed and reproducibly generated.
- Release tags must strictly equal `LunaTVSource_v<version in package.v3.json>`; for example `0.4.61` can only use `LunaTVSource_v0.4.61`, and CI rejects tag/manifest mismatches.
- For compatibility with MoviePilot's Release installation path, the same-named release should also attach the lowercase asset `lunatvsource_v<version>.zip` (for example `lunatvsource_v0.4.61.zip`); the archive root directly contains plugin files without another `lunatvsource/` directory layer.
- After a MoviePilot update, first verify plugin version and workbench latest follow-up/sync status, then validate the full "download → native organization → subscription progress increments → visible in Emby/Jellyfin" chain with one new episode.
- Before rollback, disable the plugin and keep queue, cache, and completed files; do not delete persistent data or move/overwrite old tags.
- Rollback uses forward fixing: revert the problematic release commit, bump one patch version, pass the same CI again, and create a new higher-version tag. MoviePilot then recognizes the update normally, and historical versions and queue data remain traceable.
