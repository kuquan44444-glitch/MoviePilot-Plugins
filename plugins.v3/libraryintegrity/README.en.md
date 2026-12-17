# Media Library Integrity Check

Checks the media library for missing episodes, inconsistent versions within a season, and multi-file problems, presenting results as a report. Data comes from Emby or local directories scanned directly by the plugin. The plugin only reads Emby, local files, NFO, and TMDB data; it does not modify or delete any file, and never subscribes or upgrades versions automatically.

## Check contents

| Category | Description |
| --- | --- |
| Missing episodes | Compared with episodes already aired on TMDB (counted only after airing exceeds the buffer days; episodes without a TMDB date but ordered before aired episodes also count); season 0 is not checked by default; when the season has a MoviePilot subscription its status is marked (subscriptions are only read, never created or modified) |
| Version deviation | Each season uses the majority version as baseline and reports episodes deviating in resolution, codec, HDR, and so on; without a majority, the distribution is reported |
| Multi-file | The same episode or movie has multiple versions, or multiple entries point to the same episode/movie; split files of one episode such as Part1/Part2 and CD1/CD2 count as one version |
| Numbering conflict | One per season: library season/episode numbers that do not exist on TMDB, missing season/episode numbers, or season/episode numbers recorded inconsistently between NFO and Emby (file name for local directories); with handling hints |
| Cannot verify | Series without a TMDB ID, with failed TMDB queries, or with failed episode reads, meaning unchecked rather than problem-free; series whose library numbering disagrees with TMDB and untitled placeholder episodes added after a finished series' TMDB season end also belong here and are not directly reported as missing |
| AI suggestions | Numbering-mapping or identity suggestions that passed rule verification and await adoption (requires AI suggestions enabled) |

## Data sources

- **Emby**: uses the Emby already configured in MoviePilot; the plugin does not store address and key separately. It reads episode TMDB IDs, media streams, and multi-version information; when reading NFO, if Emby and MoviePilot see different paths, configure path mapping.
- **Local directories**: traversed directly without a media server, suitable for directories not added to Emby. Enter only directories Emby does not cover, avoiding the same content being reported twice.
  - Series identity comes in order from `tvshow.nfo`, the `{tmdbid=…}` marker in the directory name, and MoviePilot organization records.
  - Episode files are recognized by season/episode numbers in file names. Season directories include `Season 1`, `S01`, `第一季` (season 1 in Chinese), `Specials`, directories containing `season.nfo`, and custom-named subdirectories under the series directory (such as a story-arc name); `extras`, `trailers`, and similar directories are skipped.
  - The same TMDB series spread across multiple directories (such as one copy before and after renaming) is merged for checking, with multiple files of one episode treated as multiple versions.
  - Series with `tvshow.nfo` but no episode files yet are also checked; a wholly undownloaded season reports missing episodes.
  - strm files only have the address string inside read to parse the file name; remote files are never requested.
  - Optionally reads local video media information (preferring `ffprobe`, then `mediainfo`; the official MoviePilot image includes `ffprobe`). Results are cached by file size and modification time, unchanged files are not re-read, and each round caps newly read files, leaving the rest for the next round.

## Judgment method

- **Match by episode TMDB ID**: episode NFO files scraped by MoviePilot record each episode's own TMDB ID, which Emby reads and stores in ProviderIds. The plugin compares by episode ID first, unaffected by numbering differences such as episode groups and absolute episode numbers; missing or invalid episode IDs (including series IDs mistakenly written by old NFO) fall back to season/episode-number matching with adopted numbering mappings applied.
- **Version information sources** (by reliability): Emby media streams or local media information → streamdetails in Emby-generated NFO → file name → file name in the strm address. Dimensions that cannot be obtained are recorded as unknown and excluded from comparison.

## AI suggestions

Enable the AI assistant in system settings and turn on "Enable AI suggestions" in the plugin. AI only proposes hypotheses and does not directly judge missing episodes:

- **Numbering mapping**: when a series has episodes that cannot correspond by season/episode number (such as anime numbered by absolute episode), AI proposes mappings like `library S1E13-E24 corresponds to TMDB from S2E1`. Only mappings that reduce unmatchable episodes, never collide multiple entries onto one episode, and whose mapped TMDB episode air dates broadly agree with library premiere dates recorded by Emby or NFO (at least 70% within 14 days) appear in the report; without library premiere dates, dates cannot be verified and the suggestion notes this. Mappings AI incidentally gives that involve only already-matchable episodes are dropped without affecting verification of the rest.
- **Identity selection**: when a series lacks a TMDB ID, the plugin first searches TMDB for candidates and AI can only choose among them. It appears in the report only when at least 80% of library episodes find correspondences by season/episode number in the selected series.
- **Report summary**: optional, attached to notifications and the top of the report page.

There is no call-count limit. Clicking "Adopt" on the report page writes the suggestion into "Numbering mapping" or "Identity assignment" rules, and later scans execute by rule directly without calling AI again; after clicking "Ignore", that scope no longer requests AI. Titles, file names, and other data are passed to the model as untrusted content, and model output must conform to a fixed structure and pass the verification above.

AI answers are cached by "the part of the library needing judgment": numbering mapping by unmatchable library episode numbers, identity selection by series and candidates. When that part is unchanged, no new request is made:

- Verified answers are reused directly, re-verified each scan against current TMDB data; when they no longer hold, the next scan requests again.
- Unverified answers are not requested again for 30 days, with the reason written to the plugin log, then requested once more after expiry; meanwhile each scan still rechecks by current rules, and ones that now pass are shown again.
- Failures such as request timeouts and format errors are not cached; the next scan requests as usual.

## Rules

- **Ignore rules**: one per line, format `[type@]tmdb:ID[:Sseason[Eepisode]]`, type optionally `missing`, `version`, `duplicate`, `conflict`, `unchecked`, or `suggestion`.
- **Numbering mapping**: `tmdb:ID S1E13-E24 => S2E1`.
- **Identity assignment**: `emby:server/entry ID => tmdb:ID` or `local:directory => tmdb:ID`.

```text
tmdb:1399                    # ignore all problems of the whole series
missing@tmdb:1399:S0         # ignore only season 0 missing episodes
version@tmdb:1399:S2         # ignore only season 2 version deviation
duplicate@tmdb:1399:S1E5     # ignore only S01E05 multi-file
```

## Data storage

Scan reports are saved as `report.json` in the plugin data directory; caches for TMDB seasons/episodes, local media information, and AI answers (`ai_cache.json`) are also there. Reports are overwritten each scan, and scan errors are also written to the plugin log.

The scheduled scan period is parsed as standard crontab, with weekday 0 and 7 both meaning Sunday (default `0 3 * * 0` is Sundays at 3 a.m.). Reports saved by old versions in the plugin data table migrate automatically at plugin startup.

## API and AI assistant

Endpoints all require login (`bear`) and return `{success, message, data}`:

- `POST /api/v1/plugin/LibraryIntegrity/scan`: scan once immediately.
- `POST /api/v1/plugin/LibraryIntegrity/ignore`: add an ignore rule, request body `{"key": "tmdb:1:S1", "type": "missing"}`.
- `POST /api/v1/plugin/LibraryIntegrity/adopt`: adopt a rule, request body `{"kind": "mapping", "rule": "tmdb:5 S1E13-E24 => S2E1"}`.
- `GET /api/v1/plugin/LibraryIntegrity/report`: the latest report and problems after applying ignore rules.

When enabled, the plugin registers the read-only tool `query_library_integrity` with the AI assistant, so you can ask directly "which series are missing episodes" or "are a series' versions consistent". The tool only reads the latest report and never triggers scans or modifies rules.
