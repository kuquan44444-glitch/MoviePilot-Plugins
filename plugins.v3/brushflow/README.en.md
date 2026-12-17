# Site Traffic Brushing (BrushFlow)

Current version is V6.1.6. Ratio-based torrent deletion only applies to fully downloaded torrents, so a torrent is not deleted just because the instantaneous upload/download ratio meets the target right after downloading starts; when a site returns a login page or a first-download confirmation page, the plugin reuses the main program's download chain to complete authentication and torrent-content verification, avoiding page content being mistakenly sent to the downloader. When an indirect download API returns error JSON or other invalid content, the site message is recorded and that candidate backs off until the next day, avoiding repeated consumption of the site's download quota.

BrushFlow V5 uses Vue module federation to provide a task workbench. Each task binds one site and one downloader, with its own schedule, torrent selection and deletion rules, managed records, statistics, and run diagnostics.

Global settings can limit the total seeding size, concurrent download tasks, and total upload/download bandwidth across all tasks; run limits in the task editor still constrain only the current task. A limit left empty or set to `0` means unlimited.

Global dynamic deletion aggregates the seeding size of all enabled tasks. A single-value threshold (for example `100`) deletes down to 100 GB after reaching 100 GB; a range threshold (for example `50-100`) deletes down to 50 GB after reaching 100 GB. When a task has dynamic deletion enabled, its completed non-H&R torrents join the global fallback eviction; tasks without it are handled by their own deletion conditions only after the global threshold triggers. With global mode off, participating tasks without their own dynamic-deletion threshold return to condition-based deletion.

A task can enable site-account ratio control: the plugin reads MoviePilot's latest site statistics, waits when the current ratio reaches the target, and automatically resumes adding torrents when below target. With control enabled but no usable statistics yet, the task waits for data to update.

Torrent progress and download-completion checks use the downloader's actual file completion; cumulative download traffic is counted independently, and reusing existing files or cross-seeding with 0 download can still show seeding normally. After upgrading to V6.1.3, run "Refresh torrents" once to update existing records.

## Upgrade compatibility

- The V3-only version depends on MoviePilot `v3.0.0+`; older hosts reject this version before install and update.
- On first load of V5, legacy `brushsites` are split into independent tasks by site.
- Upgrading directly from V4 migrates the original run limits and global dynamic deletion to the new global settings; users already on V5 can reset the aggregate limits in global settings.
- Legacy site-override JSON is merged into the corresponding tasks.
- Original torrents, archives, and unmanaged data migrate by site into task namespaces.
- The existing global `刷流` label keeps being recognized; V5 adds a unique per-task label so multiple tasks do not take over each other. From V6.0.1 a readable label generated from the site name is used by default (for example `刷流-聆音`); when one site has multiple tasks, set different downloader labels in the task editor.
- V5.0.2 cleans up `刷流-*` labels in qBittorrent that no torrent uses anymore, on plugin start, task checks, and after task deletion; labels still bound to torrents are not forcibly removed.
- V5.1.0 adds site-account ratio target control and limits long run-diagnostic lists to scrolling inside the module.
- V5.1.1 fixes YemaPT indirect download links returning only a token, which prevented brushing tasks from obtaining the torrent hash.
- V5.1.2 checks unfinished downloads immediately at the nearest free-promotion deadline while keeping periodic checks as fallback, and fixes cross-timezone expiry checks.
- V5.2.0 restores V4 global dynamic deletion, adapted to V5 multi-task, multi-downloader, and per-task managed switches.
- V5.2.1 fixes cross-task protection for torrents shared in one downloader and records the actual deletion reason per task.
- V5.2.2 limits details-dialog scrolling to the right workspace, fixes the top title bar and left task bar, and removes duplicate ineffective configuration-switch buttons.
- V5.2.3 is compatible with qBittorrent 5.2.3 and fixes unused-label cleanup after dynamic deletion reporting a missing `hashes` parameter.
- V6.0.1 adds torrent download label configuration: by default a readable label is generated from the site name (for example `刷流-聆音`), new torrents get only that single label and no longer stack the global `刷流` label and a random code label; with multiple tasks on one site, set different downloader labels per task. The legacy global `刷流` label is still recognized.
- From V6.1.2, a zero site ratio with empty upload and download data is treated as statistics unavailable, waiting for site data to update before judging, avoiding connectivity errors falsely triggering brushing.
- V6.1.6 fixes indirect download APIs returning error JSON with HTTP 200 being mistakenly sent to the downloader, and backs failed candidates off until the next day.

## Frontend entry points

The build output exposes these federation components:

| Component | Purpose |
| --- | --- |
| `AppPage` | Full brushing workbench in the main sidebar |
| `Page` | Plugin details dialog |
| `Config` | Plugin configuration dialog |
| `Dashboard` | Dashboard task overview |

The sidebar entry is registered by the plugin's `get_sidebar_nav()` and can be turned off in the workbench global settings.

## Plugin API

All endpoints use host Bearer authentication, with base path `/api/v1/plugin/BrushFlow`.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/status` | Get global status, task summaries, and selectable sites/downloaders |
| `POST` | `/settings` | Update plugin and sidebar-entry switches |
| `POST` | `/tasks` | Create a task |
| `GET` / `PUT` / `DELETE` | `/tasks/{task_id}` | Query, update, or delete a task |
| `POST` | `/tasks/{task_id}/state` | Enable or pause a task |
| `POST` | `/tasks/{task_id}/run` | Run a brushing refresh immediately |
| `POST` | `/tasks/{task_id}/check` | Run a torrent check immediately |
| `POST` | `/tasks/{task_id}/clear` | Clear the current task's independent data |

## Build

After installing dependencies in this directory, run `yarn build`; output is generated into `dist/assets` and loaded by the plugin backend's Vue rendering mode.
