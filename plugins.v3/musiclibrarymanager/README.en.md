# Music Resource Management

A music workbench for MoviePilot V3, clearly split into three scenarios:

1. **Download artist mega-collections**: search PT mega-collections by MusicBrainz artist identity, allowing only one resource selected at a time; after parsing the torrent's internal file list, Album, EP, and Single are shown as "confirmed covered / possibly covered / not covered".
2. **Fill missing works**: compare the media library against the official MusicBrainz work catalog, listing only clearly missing works; when media library queries fail items are marked unknown and never automatically treated as missing; exactly matching resources are selected by default.
3. **Resource naming preview**: list music download tasks and preview target paths after manually entering standard names. With archive root empty, the current save location is kept; with a root filled, `main category / artist / work (year)` is previewed. This version is strictly read-only, performs no renaming/moving, and does not claim MusicBrainz automatic recognition is complete.

Minimum host version: MoviePilot 3.1.2. Artist search and catalog are read through the host's unified `MediaChain`, explicitly restricted to the MusicBrainz source. After enabling in configuration, open from the "Media Organization → Music Resource Management" sidebar entry or the plugin details page. The plugin needs no main-program or frontend modifications.

## Current scope

- MusicBrainz Album, EP, and Single work catalogs; Compilation, Live, Remix, Soundtrack, DJ-mix, and Mixtape/Street secondary types are currently excluded. Entries not in MusicBrainz cannot be inferred by this plugin.
- Collections parse at most 32 candidates, sorted by list hits, possible coverage, and seeder count, showing at most 12. Search failure or no hit does not mean the site absolutely has no resource.
- "List hit" only means subdirectory/audio file names carry identity clues for the work, not that tracks, versions, or quality are complete. Collection year ranges always count only as "possibly covered". Same name with insufficient type/year evidence is not confirmed.
- Existing means the same work was found in the music library, not that tracks are complete; existing items do not participate in missing fill. When music library counts disagree with enumeration, no music library is configured, or the provider is abnormal, unmatched entries are marked unknown.
- Download records mean the host accepted submission, not download, organization, or metadata scraping completion. Later organization and scraping follow host existing configuration and capabilities; this plugin does not repair existing erroneous history.

## Safety boundaries

- PT site Cookie, UA, proxy settings, and download tickets stay only in backend short-lived memory, are never sent to the browser, and are not written to plugin data.
- Collection probing downloads only torrent metadata and never submits tasks to the downloader.
- Downloading an artist mega-collection submits only one collection at a time, no longer mixed with per-work fill in the same button.
- Seeding files are not renamed directly through the file system; even if the host has a `rename_torrent_content` method, write unlocking is never automatic. The API layer rejects all `execute=true` requests.
- Download candidates bind backend-confirmed artist, mode, and work, are short-lived, and are consumed once. The browser cannot replace work metadata; only exact work candidates can download. Before fill submission the media library is rechecked, avoiding old pages repeatedly downloading existing works.
- All APIs require an activated account and administrator permission. Disabling the plugin clears candidates and blocks downloads. Extra requests do not bypass UI limits.

## Configuration

- `Download resource root`: optional. Empty follows MoviePilot download directory settings.
- `Classify by Artist Collection/artist`: after setting a resource root, mega-collection download directories are `resource root/Artist Collection/artist`.

## Boundaries for later small core PRs

Adding a `rename_torrent_content` primitive alone is not enough to safely unlock this plugin. The next stage first confirms the generic capability contract with main-program maintainers:

```python
rename_torrent_content(hash_string, downloader, old_name, new_name, kind)
```

1. The core only handles generic downloader root/single-file renaming, task snapshots, and final path/file-list verification; returning "request accepted" cannot equal "synced".
2. After source file changes, download history/transfer task paths sync through host public services; plugins cannot directly modify host database models.
3. The plugin handles MusicBrainz recognition, naming rules, categories, and interaction, without stuffing music-specific rules into download/organization main flows.
4. Normalization-plan persistence, concurrency locks, post-failure continued verification/recovery, and unifying the three entry points are developed and accepted separately.
5. Collection organization-history layering, whole-package re-organization scraping, and artist avatar completion belong to later stages; this version cannot be treated as a complete replacement for earlier experimental features.

This plugin PR has no mandatory dependency on those host capabilities; the first version changes no qB source files.

## Development verification

Backend tests live in repository `tests/v3/musiclibrarymanager`, imported through the `app.plugins.musiclibrarymanager` production path.
Set `MOVIEPILOT_BACKEND_PATH` to the current V3 backend, then run affected plugin tests, plugin version gates, V3 import boundaries, and Federation CSS gates.
After modifying Vue, run `npm install --ignore-scripts` and `npm run build`, committing the generated `dist` together.
Integration verification also needs checking in a real V3 host: plugin instance loading, sidebar entry, authorization errors, collection/fill separation, and the host download/organization chain after submission. Do not replace real site/qB acceptance with mock unit tests.
