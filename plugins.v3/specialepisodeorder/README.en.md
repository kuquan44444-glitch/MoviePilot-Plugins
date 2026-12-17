# Special Episode Playback Order

A MoviePilot V3 plugin requiring MP ≥ 3.2.6. Through TMDb episode external IDs it precisely associates TVDB and writes Season 0 special playback positions into NFO for Jellyfin and other media servers supporting these tags to read.

## Installation

Search for and install "Special Episode Playback Order" in the MoviePilot plugin marketplace. It follows MP's TMDb API, TVDB V4 API Key, TVDB PIN, and proxy configuration, with no keys to re-enter in the plugin. The plugin declares no extra Python dependencies.

## Use and configuration

| Option | Default | Description |
| --- | --- | --- |
| Enable plugin | Off | When enabled, automatically syncs playback positions for newly scraped TMDb-default-numbered Season 0 episodes |
| Scan directories (one per line) | Empty | Local directories accessible inside MP; scan scope must contain the series' tvshow.nfo; empty does not scan |
| Manual mapping corrections | Empty | Each line starts with a TMDb episode ID, followed by `,ignore`, `,tvdb=episode ID`, or comma-separated playback-position fields. `#` comments supported |
| Preview only (do not modify NFO) | On | Existing-file scans only show expected changes |
| Run once immediately | Off | Runs one existing-file scan after saving configuration; resets automatically before task submission, never scans periodically |
| Clear cache | Off | Executes once on save and resets. If "Run once immediately" is also checked, clears first then scans |

Repairing existing files: first enable the plugin, fill in the **whole series directory or a higher-level directory**, keep "Preview only" on, check "Run once immediately", and save. On the plugin details page, verify per-episode mappings, results, and before/after values of the three playback-position fields.
After confirming, turn off "Preview only", check "Run once immediately" again, and save. Re-enabling "Preview only" afterwards is recommended.
Unchanged values in "Playback position" show only once. Changed old values have red backgrounds and new values green, following light/dark themes. The summary shows scan end time, with the directory including trailing separator in small text above file names. The table shows all scan details and scrolls. Clicking a TMDb or TVDB episode ID in the "Mapping" column selects the number for copying into manual correction rules.
Entries lacking mappings or with unverifiable TVDB episodes show as "needs correction" and count separately in the summary.

The details page shows only the current plugin instance's latest scan result; after reload, preview can run again. Formal repair updates NFO directly; the plugin generates no backups or persistent reports. Enabling MP DEBUG logs shows each completed file or episode, mapping source, and field changes.

Complete TMDb mappings and valid TVDB playback positions are saved in MP plugin storage, reusable after restart with no automatic expiry.
Empty or incomplete query results are kept in-process for only 5 minutes; network and service errors retry on later queries.
When a TVDB episode returns 404, the plugin skips caching that response and removes the corresponding TMDb automatic-mapping cache. The next run queries that mapping again.
When upstream data is suspected changed, check "Clear cache" and save; the next scan queries again.
Later scans also skip NFO confirmed not Season 0 episodes with unchanged state; that recognition cache stays in-process.

## Mapping and safety behavior

- After successful mapping, `airsafter_season`, `airsbefore_season`, and `airsbefore_episode` update per this result. Valueless fields are cleared, with corresponding Jellyfin aliases handled together.
- Using `,ignore` keeps that episode's original NFO, skipping query and writing directly.
- Precise matching by episode identity does not require TMDb and TVDB special episode numbers to match; no automatic guessing by title.
- Querying TVDB verifies TMDb default season/episode identity and the TVDB episode's series ownership. Manual corrections enter **episode IDs**; format errors or rule conflicts pause plugin processing.
- When API queries lack keys, have no mapping, return 404, or fail, the plugin reports the reason and keeps the base NFO.
- Existing-file repair using APIs verifies default numbering. Direct position specification uses the consistent TMDb episode ID and Season 0 numbering inside NFO as authority.
- Videos, subtitles, series titles, and season/episode numbering are not modified; symlinks are not scanned; files updated by other programs skip writing.
- Automatic completion runs through the host NFO extension point. Used together with other plugins taking over NFO generation, results are affected by host plugin priority without guaranteed multi-plugin chaining; use this plugin's existing-file preview to verify final files.
- Automatic scraping results are saved by MP through the original flow and work with its supported storage; existing-file repair supports local directories only.

## Manual correction examples

Configure one episode per line, one rule per episode. Text after `#` is a comment. Position fields accept non-negative integers.

```text
# Query the specified TVDB episode's playback position
938553,tvdb=8636540
# Specify position directly, clear other existing positions, skip TMDb and TVDB queries
938554,airsafter_season=1
# Based on TVDB results, specified fields take priority. Empty values clear corresponding positions
938555,tvdb=8636542,airsbefore_season=2,airsbefore_episode=
# Keep this episode's original playback position
1174618,ignore
```

The three position fields combine as needed. With `tvdb=` set, manual values take priority and fields not in the rule use TVDB return values. Empty values clear corresponding positions. `ignore` should be used alone.

Some TMDb external mappings for Oreimo (TMDb series 56353) point to dead TVDB episodes.
The following three were verified by series identity, Japanese titles, and air dates, verification date 2026-11-18:

```text
938553,tvdb=8636540
938554,tvdb=8636541
938555,tvdb=8636542
```

Its E01-E04 should play after season 1 and E21-E23 after season 2. These examples are not written into default configuration automatically; fill other works by their actual episode identities.

## Jellyfin verification

After NFO updates, Jellyfin must re-read the work's local metadata. This plugin does not refresh the whole library automatically or modify Jellyfin settings. After targeted refresh, check episode `AirsAfterSeasonNumber`, `AirsBeforeSeasonNumber`, and `AirsBeforeEpisodeNumber`. Whether clients show specials in season lists also depends on Jellyfin display settings.
Episode-list responses may omit position fields; read episode details with user context, and also check whether per-season episode sequences include specials at correct positions.

Measured: on 2026-11-18, installed and enabled in MP v3.2.8, seven-episode existing preview, repair, and repeat execution all passed; two-season specials and regular episodes verified through the normal scraping entry. After Jellyfin targeted refresh, episode detail position fields were correct, with E01-E04 returned after season 1's 12 main episodes and E21-E23 after season 2's 13 main episodes.

## Versions

- v3.2.0: supports per-episode ignore rules keeping NFO. After successful mapping, updates the three playback positions per this result and clears valueless fields.
- v3.1.1: manual positions can overwrite or clear existing NFO fields. Result table shows TMDb and TVDB episode IDs and adapts playback-position differences to light/dark themes.
- v3.1.0: manual corrections support directly specifying playback positions or overriding TVDB query results. Scan details show "needs correction" and selectable/copyable TMDb episode IDs.
- v3.0.1: when a TVDB episode returns 404, removes the corresponding TMDb automatic-mapping cache; the next run queries automatically again.
- v3.0.0: first version supporting automatic Season 0 special playback-position completion, existing NFO preview and repair, manual mapping, and persistent cache.
