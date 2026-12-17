# Media Library Notifications

An Emby, Jellyfin, and Plex media server notification plugin for MoviePilot V2/V3.

## Versions

- MoviePilot V2: `2.0.11`
- MoviePilot V3: `3.0.11`
- Plugin ID: `MediaServerNotifyPlus`
- The MoviePilot notification type is fixed as "Media Server", and message channels follow MoviePilot global settings.

## Configuration UI

The configuration page uses a left-right workbench: the left side shows notification types grouped by media library, playback-related, account, and debugging, and the right side configures the current notification content directly. "Marked" belongs to playback-related. Each notification can be enabled or disabled independently:

- The right side shows fixed example cover, title, media name, and field values laid out as a real notification card; checking, renaming, and reordering update the preview in real time, and example data is never sent;
- Check the fields to display;
- Drag to adjust field order; touch devices can also use up/down move buttons;
- Only field display names can be modified, for example `IP` to `IP address`;
- Fields without real values hide the whole row automatically.

The top-right "Settings" contains global options such as plugin switch, media server selection, episode-ingest aggregation, deduplication, and test notifications. Metadata is backfilled automatically per checked fields, and IP and location merge into one optional field.

## Notification structure

Event title and media name are a fixed header and do not participate in field ordering. For example:

```text
📂 1 file added to library
兰香如故 (2026)

📺 Episode: S01E21
🗂️ Library category: TV library
⭐ Rating: 6.8/10
```

When a TMDB ID is parsed successfully, the whole notification card jumps to the corresponding TMDB movie or TV page, without separately showing TMDB ID and TMDB link.

## Media server filtering

The configuration page reads media servers enabled in MoviePilot; select the Emby, Jellyfin, or Plex instances to receive notifications.

## V2/V3 adaptation

- V2 uses `NotificationType.MediaServer`, compatible `tmdb_id`, and V2 media server helper classes.
- V3 uses the public SDK, `MessageType.MediaServer`, and unified media identity `media_source + media_id`.
- Both versions share notification fields, deduplication, aggregation, and media library filtering logic, publishing their own Vue federation configuration UIs separately.
