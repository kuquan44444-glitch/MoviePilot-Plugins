# EMOS Upload Plugin

A MoviePilot V3 plugin that uploads media files to EMOS (Emby resource-site upload and distribution system).

## Features

- 🔄 **Auto-upload on download completion**: polls the downloader periodically and uploads source files to EMOS the moment a torrent finishes downloading
- 🎯 **Server-side recognition**: automatically recognizes files through the EMOS API and matches episode information
- 📊 **Version comparison**: checks existing resource versions before upload (resolution + file size); identical versions are skipped
- ⚡ **Chunked concurrency**: multi-chunk concurrent upload for maximum throughput
- 🚫 **Skip tags**: torrents carrying brushing/seeding and similar tags are filtered directly by torrent tag and not uploaded
- 📝 **Upload history**: records the most recent 50 uploads
- 🔔 **Notification integration**: upload results are pushed through MoviePilot notification channels

## Configuration

| Option | Description | Default |
| --- | --- | --- |
| Enable plugin | Turn the plugin on/off | Off |
| Upload mode | ask=ask for confirmation / silent=upload automatically | ask |
| Skip tags | Torrents hitting these tags are not uploaded (comma-separated) | 刷流,保种,seedbox |
| Polling interval | Downloader polling interval (seconds); newly completed torrents upload immediately | 60 |
| Notification channels | Channels for ask-mode confirmation messages (multiple selectable) | Empty = send no notifications |
| Token file path | EMOS token file path | /opt/data/creds/emos_token |
| Target chunk count | Number of chunks when uploading | 24 |
| Concurrency | Concurrent upload threads | 16 |

## Trigger method

The plugin **polls the selected downloaders periodically** (MoviePilot has no "download completed" event); when a torrent is detected as download-complete (qBittorrent `progress=1` / Transmission `percent_done=1`) upload triggers immediately, without waiting for library ingest or metadata scraping.

Therefore:

- What uploads is the **completed torrent's source files** (original files in the download directory), not media library files
- Unaffected by organization strategy (copy/hardlink/move) — at download completion the files are necessarily still in the download directory
- Whole-season/multi-file torrents automatically upload all media files one by one

## Upload modes

The plugin supports two modes, switched in "Upload mode" on the configuration page:

### ask (confirmation mode, default)

After download completion it recognizes and reports automatically, and **uploads only after user confirmation**:

1. Polling detects torrent download completion → recognition starts
2. Calls the EMOS recognition API for episode information (show name / episode number / size / resolution)
3. Checks and compares existing EMOS resource versions
4. Sends a "pending upload confirmation" report through notifications and waits for user confirmation before uploading

Multiple files from one torrent merge into **one pending-confirmation notification**, one line per show name + season, showing only total size.

Version comparison conclusions:
- No resource → prompts "will upload as the first version"
- Different version → prompts "different version, can upload as supplement"
- Same version → skips automatically and prompts "no duplication needed"

**Confirmation commands** (sent through MoviePilot remote commands; the Chinese arguments are literal):

| Command | Description |
| --- | --- |
| `/emos_confirm 传` | Upload all pending files |
| `/emos_confirm 传 2` | Upload only file number 2 |
| `/emos_confirm 不传 2` | Skip file number 2 |
| `/emos_status` | View status and pending list |

> Each pending file has its own number (such as [1], [2]) and can be confirmed individually or in batch.

### silent (silent mode)

After download completion it recognizes and compares versions automatically and **uploads directly without confirmation**, without disturbing the user.

## Version comparison rules

Only two items are compared:

| Comparison item | Rule |
| --- | --- |
| Resolution | Exact match (2160P / 1080P / 720P / 480P) |
| File size | Difference ≤ 5% counts as the same |

Both matching → judged the same version, upload skipped.

## Notification channels

Where ask-mode "pending upload confirmation" reports, upload results, and other notifications are sent:

- **Specified channels** (multiple selectable): sent only to selected channels (for example Telegram only)
- **Empty**: no notifications are sent at all

Select in "Notification channels" on the configuration page.

> ⚠️ Note: ask mode relies on notification messages for confirmation; if "Notification channels" is empty you cannot receive pending messages or confirm uploads. Use silent mode or select a notification channel.

## Skip tags

By default torrents tagged "刷流 / 保种 / seedbox" (brushing / seeding / seedbox) are skipped and do not participate in EMOS upload.

Recognition method: during polling it **reads the torrent's tags directly in the downloader** (qBittorrent `tags` / Transmission `labels`); hitting the configured "Skip tags" skips it and none of its files upload.

Edit in "Skip tags" on the configuration page (comma-separated); empty means process everything.

## Upload flow

1. Poll the downloader periodically and detect download-completed torrents
2. Read torrent tags; ignore on skip-tag hit
3. Get the media files downloaded by that torrent (source files)
4. Call the EMOS recognition API for episode information
5. Check existing EMOS resource versions
6. Version comparison: no resource/different version → can upload; same version → skip
7. Chunked concurrent upload to EMOS storage
8. Complete merging and save the record
9. Send notification

## API endpoints

| Endpoint | Description |
| --- | --- |
| `GET /api/v1/plugin/EmosUpload/status` | Get status, pending list, and upload history |
| `GET /api/v1/plugin/EmosUpload/pending` | Get the pending-upload list |

## Remote commands

- `/emos_status` - view upload status and pending list
- `/emos_confirm 传 [number]` - confirm upload
- `/emos_confirm 不传 [number]` - skip upload

## Aggregated notifications

Multiple files downloaded by one torrent (such as a whole season) merge into **one notification** instead of spamming per file:

- **Same show name + season** merges into one line showing only total size (for example `Breaking Bad S01: 45.2GB`)
- **ask mode**: one pending list; reply once to confirm all
- **silent mode**: one completion summary (success / failure / skip statistics)

## Version history

### v3.0.0
- V3 adaptation: migrated to the MoviePilot V3 stable SDK (app.sdk)
- Features identical to v2.1.0

### v2.1.0
- Added aggregated notifications: multiple files of one torrent merge into one notification
- One line per show name + season, showing only total size
- ask mode confirms all at once; silent mode sends one completion summary

### v2.0.0
- **Major change**: trigger method changed from "library-ingest completion event" to "poll the downloader and upload on download completion"
- Uploads the download directory's source files, unaffected by organization strategy (copy/hardlink/move)
- Skip tags now read downloader torrent tags directly, more reliably
- Added the "Polling interval" option

### v1.3.0
- Important fix: whole-season/multi-file ingest uploaded only the first file and missed the rest
- Now iterates all source files (TransferInfo.file_list) and uploads them one by one

### v1.2.2
- Fixed version-check API parameters: /api/upload/video/base now passes parameters via URL query

### v1.2.1
- Empty notification channels no longer broadcast; no notifications are sent instead

### v1.2.0
- Added notification channel configuration: ask-mode confirmation messages can specify send channels (multiple selectable)

### v1.1.0
- Added ask-mode confirmation flow (report pending after recognition; upload only after user confirmation)
- Added skip tags (torrents tagged brushing/seeding/seedbox do not upload automatically)
- Corrected how the source file path field is obtained

### v1.0.0
- Initial version
- TransferComplete event listening support
- Server-side recognition support
- Version comparison support (resolution + file size)
- Chunked concurrent upload support
- ask (confirmation) / silent (automatic) modes
- Upload history records
