# Site Seeding Statistics (SeedStats)

A MoviePilot V3 plugin: aggregates each site's seeding situation in local downloaders by tracker, merged with account information from MoviePilot "Site Data".

## Features

- **Seeding statistics by site**: reads all tasks in configured downloaders, attributes them to sites by task tracker, and counts each site's `tasks / seeding / paused / other`, plus **cross-seed (seeding)**, **cross-seed paused**, and **cross-seed total**. Cross-seed tasks carry the literal `辅种` tag.
- **Seeding size**: counts total size of seeding tasks and cross-seed size, for observing actual seeding capacity.
- **Merged account information**: reads `upload / download / ratio / level / bonus points / data time` from MoviePilot "Site Data".
- **Hourly bonus estimate**: the plugin records bonus snapshots by refresh period and estimates `hourly bonus*` with a 0.5-12 hour window; on first run without enough snapshots it falls back to site data's daily snapshots and marks "rough estimate". Bonus decreases and similar cases are marked "abnormal", and sites without bonus points are marked "no bonus". **This is not the site's official hourly bonus; for reference only.**
- **Efficiency metric**: `efficiency*` = hourly bonus ÷ seeding size (TB), for comparing seeding-for-bonus value across sites.
- **Trend chart**: saves the most recent 14 days of snapshots aggregated hourly; the details page shows seeding/cross-seed lines for the most recent 7 days.
- **Health alerts**: expired site data, zero seeding, unattributed trackers, and deleted-site residual data are prompted at the top of the page.
- **Read-only safety**: never modifies, pauses, or deletes any task; the plugin requests no extra API.

## Statistical definitions

| Metric | Definition |
| --- | --- |
| Seeding | Tasks whose downloader state is `seeding` / `seed_pending` |
| Cross-seed (seeding) | Tasks tagged `辅种` and **currently seeding** |
| Cross-seed paused | Tasks tagged `辅种` but in `stopped` / `paused` |
| Cross-seed total | Sum of the two above (seeding count excludes paused tasks, so cross-seed no longer exceeds seeding) |
| Seeding size | Sum of torrent sizes of seeding tasks |
| Site count / total | By default only currently configured MoviePilot sites are counted; deleted-site residual data is prompted separately and excluded from totals |

## Options

| Option | Description |
| --- | --- |
| Enable plugin | Master switch |
| Show home dashboard | Whether to provide a card on the home dashboard |
| Refresh interval (minutes) | Background statistics period, default 60, minimum 5 |
| Downloaders to count | Multiple selectable; empty counts all enabled downloaders |
| Site data expiry threshold (hours) | Sites not updated beyond this duration are marked "data expired", default 24 |
| Totals include deleted sites | When off, only currently configured sites are counted |
| tracker site mapping | One `domain=site name` per line, correcting unrecognized trackers (such as `bgp.technology=BGP`) |

Statistics rerun immediately after saving configuration.

## Remote commands

- `/保种统计` (literal command): pushes the current cached statistics summary (site count, task count, seeding, cross-seed, size, upload, Top5, alerts).

## How it works

- Statistics **run periodically in a background thread and are cached**; pages and dashboard only read the cache, so they open instantly without statistics time slowing MoviePilot's Web UI.
  > Tip: MoviePilot has only one API worker; doing heavy work directly in plugin page/dashboard endpoints freezes the whole Web UI.
- Reading downloader tasks prefers Transmission native API lightweight fields (faster), falling back to the generic API automatically on failure; qBittorrent and other downloaders use the generic API (slightly slower, identical features).
- Site attribution order: manual mapping → MoviePilot site indexer → configured site domains (including registered domains/prefixes) fallback → still unmatched, a separate row by tracker domain with a page prompt for manual mapping.

## Installation

Add this repository address in MoviePilot "Settings → Plugin marketplace address":

```
https://github.com/miguelito39721/MoviePilot-Plugins
```

Then refresh the marketplace on the "Plugins" page and search "Site Seeding Statistics" to install.

## Versions

- v1.6.0: compatible with qBittorrent / rTorrent state fields and queued seeding (`seed pending`), falling back to completion when state text is unrecognized; "zero seeding" is now judged by **seeding count** (all tasks paused also counts as zero seeding); background refresh failures and expired data alert explicitly on page/dashboard; invalid refresh-interval input no longer fails configuration saving; tracker attribution resolution is memoized by domain (tens of thousands of tasks no longer repeatedly query the site directory); deleted sites' bonus snapshots are cleaned instead of only growing.
- v1.5.4: "Site count" counts only currently existing sites; unmapped trackers count separately
- v1.5.3: restored data-key constants used by trend migration
- v1.5.2: trends changed to "legacy history backfill + new snapshot overwrite" merging; legacy cross-seed definition included paused tasks, so historical points do not migrate cross-seed values
- v1.5.1: fixed datetime serialization failure when writing statistics snapshots; sites without bonus points (bonus constantly 0) no longer show 0/hour; first upgrade automatically migrates legacy history snapshots to 7-day trend data
- v1.5.0: corrected cross-seed definition (cross-seed counts only seeding, paused listed separately, cross-seed no longer exceeds seeding); added seeding size and efficiency metrics; hourly bonus changed to plugin-built bonus snapshot estimation marked rough/abnormal/no-bonus; only currently configured sites counted with deleted-site residuals prompted separately; added tracker site mapping, data expiry threshold, 7-day trend chart, health alerts, and the `/保种统计` command; source moved back to the local plugin source
- v1.4.0: merged site account information (upload/download/ratio/level/bonus/hourly-bonus estimate); page changed to cards + charts + detail table
- v1.2.0: switched to downloader native lightweight field reads, greatly shortening statistics time; default refresh interval changed to 60 minutes
- v1.1.0: changed to background periodic statistics with caching; pages and dashboard open instantly, avoiding statistics blocking the Web UI
- v1.0.0: initial version
