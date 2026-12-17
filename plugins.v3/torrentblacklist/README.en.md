# Torrent Blacklist

For MoviePilot **3.2.3 and later**. Disabled by default; check enable on the configuration page and save, then manage rules from the plugin details page. Rules filter candidates at resource selection and check again before actual download; manual downloads also apply. Search lists may still show blocked resources.

## Rule scope

- **Keyword**: matches text in torrent titles or descriptions, trimming rule whitespace, applying Unicode NFC normalization, and ignoring case; not regex or wildcards. One existing site ID can be specified; empty covers all sites.
- **Site**: blocks all torrents from that site by MoviePilot site ID; after deleting and re-adding a site, the new ID needs rules set again.
- **Download history**: click "Block same-site same-name torrents" in "Download history" on the details page. The server reads the site name and full torrent title by history ID, trims whitespace, applies NFC normalization, then matches exactly and case-sensitively. Renamed sites or torrents no longer hit. History lacking necessary facts cannot be added.

Without reliable publisher identity, publishers are not guessed, and the same resource is not guessed by torrent link or infohash. History search follows host public queries, searching **media title or download path**; pages and APIs do not return download paths.

## Management and saving

Management endpoints allow only currently enabled administrator accounts. Rules are at most **1000**; duplicate additions do not consume capacity; at the limit, delete rules first. Rules persist until actively deleted; disabling the plugin does not delete rules, and deleting download history does not delete created rules. Each plugin clone uses independent data.

Plugin configuration saves only the enabled state. Rules are saved through host PluginData as one versioned, revision-numbered document, without Cookie, Passkey, download links, or other authentication data. Concurrent operations in the same process and plugin instance use one lock, read the latest data before saving, and publish an immutable snapshot only after success; distributed concurrent writes across processes or multiple same-ID instances are not promised.

On read failure or data corruption, the management page shows an error and keeps the original data. **When enabled and rules cannot be read, downloads are cancelled**, avoiding corrupted data becoming an empty blacklist. Repair plugin data then refresh/reload, or disable the plugin to restore downloads; save failure keeps original rules and shows an error.

## Development and verification

Python uses host public plugin SDK, event, security, and data-access entry points, with no extra Python dependencies. Tests live at repository root `tests/v3/torrentblacklist/` and are not shipped with the plugin:

```sh
MOVIEPILOT_BACKEND_PATH=/path/to/MoviePilot /path/to/MoviePilot/.venv/bin/python -m pytest tests/v3/torrentblacklist -q
```

The frontend in this directory uses Node.js 24 with an independent, exact-version npm lock file:

```sh
npm ci
npm test
npm run typecheck
npm run build
```

Vue tests use real Vuetify components, covering configuration saving, rule add/delete, site selection, pagination, history blocking, failure input retention, and stale responses; Python tests cannot replace component tests. Config hands local drafts to the host through the `save` event for saving. Page uses the host-provided `api` property, full response envelope, and runtime instance `pluginId`, without reading tokens itself or hard-coding clone identifiers.

The federation build exposes `./Config` and `./Page`, sharing host Vue/Vuetify; plugin styles are all scoped with Vuetify base CSS filtered. Before release, build and commit complete `dist/assets/` (including all referenced JS/CSS chunks); the release workflow does not build for you.
