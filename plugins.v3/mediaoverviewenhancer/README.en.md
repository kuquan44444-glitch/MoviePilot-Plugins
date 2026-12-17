# Media Overview Enhancer (MediaOverviewEnhancer)

A MoviePilot V3 plugin: writes more detailed movie overviews, gives every TV episode its own overview, and supports generating Chinese overviews for MVs (music videos); results are written back to Emby with fields locked, avoiding overwrite by later metadata scraping.

## Features

- **Movie overview expansion**: TMDB Chinese overview first; when material is insufficient, translates the English overview per configuration or has AI expand it to the target length from context.
- **Independent episode overviews**: each episode generates separately from its own episode information (episode title / air date / TMDB episode overview), no longer sharing one overview across a season; specials can be skipped.
- **MV overviews** (from v1.2.0): MVs have no TMDB / IMDb entries, so artist / song title / year / version markers parsed from file names serve as material for AI to generate Chinese overviews; prompts carry hard constraints, and technical descriptions such as quality and codec mixed into copy are removed sentence by sentence.
- **Three reach methods**: automatic completion after library organization (delay configurable), manual trial run / batch execution on the plugin details page, and scheduled gap-fill scanning.
- **Notification push** (from v1.3.0): task end can notify success / skip / failure statistics; failed entries get separate reminders; a daily fixed-time (such as 21:00) summary of the day's successful count can be enabled.
- **MV actor information** (from v1.4.0): MVs are video entries in Emby without TMDB cast data, so the plugin writes artists parsed from file names into the entry's "Actors" (People) area with customizable role name (default "Vocals"), locking Emby's `Cast` field together to avoid later scraping overwrite; existing actor entries are kept without duplicate appending. MVs whose overviews already meet standards but lack actors also get actors filled without rewriting overviews.
- **NFO metadata files** (from v1.7.0): MV overviews and actors can also write to **same-named `.nfo` files**, for Kodi / Jellyfin / Emby / Infuse and other NFO-reading clients; only text files are added without touching video bodies (hard links and seeding unaffected). Path mapping defaults to `/media/:/medias/media/` and can be changed in configuration.
- **Actor avatars** (from v1.8.0): automatically queries actor avatars (**TMDB → Wikidata → Wikipedia**), writes them into Emby person avatars, and writes `<actor><thumb>` into NFO (can point to locally downloaded images); query results are persistently cached without repeated external API requests.
- **Collaboration artist splitting** (from v1.9.1): collaboration credits such as `A & B`, `A feat. B`, and `A、B` split into individual artists, each credited with separate avatars (whole-string combined names are not natural persons and have no person images); stage names inherently containing separators (such as `AC/DC`, `Earth, Wind & Fire`) stay as-is without splitting.
- **Gap-fill self-check** (from v1.9.0): missing NFO / inconsistent overviews / missing actors / missing avatars, and actors already written in Emby but lacking person avatars, are all recognized as pending; a new "fill NFO/avatar only" mode repairs only derived artifacts without rewriting overviews.
- **Traceable, retryable failures** (from v1.9.0): large-model call failures no longer count as "skipped" but enter a failure list (with reasons and counts), supporting configured exponential-backoff retries and one-click retry of all failures.
- **Old overview backup and rollback** (from v1.9.0): old overviews and lock states are saved before writing (kept 30 days by default); the details page can roll back single entries or the latest round, recovering when AI copy drifts.
- **Quality gate** (from v1.9.0): overviews with too-low Chinese proportion (suspected untranslated), still describing quality/codec, or overly templated are judged failures and never written to the media library.
- **Movie title fallback** (from v1.9.0): movies lacking TMDB identifiers can also strictly match TMDB by "title + year" (previously this switch applied only to TV).
- **Trial-run enhancements** (from v1.9.0): generates 1-5 sample copies (without writing), filters by source, and force-redoes single entries.
- **Member data sources and name modes** (from v1.6.0): member data source can be **MusicBrainz / Wikidata / union of both** (Wikidata includes Chinese member names, MusicBrainz covers more broadly); member name display can be **Chinese translation / original name / Chinese + original** (such as a Chinese name followed by (CL)).
- **MV group members** (from v1.5.0): group member lists come from **MusicBrainz** and can be written as actors together with the group name; member role name defaults to "Member"; query results are persistently cached, avoiding repeated external API requests.
- **Safe writing**: writes back whole entries with automatic read-back verification (never clearing names / episode numbers); after overview writing it merges into `LockedFields`, so later Emby scraping does not overwrite.
- **Visible progress**: the details page shows pending lists, success / skip / failure statistics, and processing records, clearable in one click.
- **Quality trio** (from v1.13.0): AI-flavor scoring (sentence-start clichés, connective density, sentence-length uniformity, repeated fragments, summary endings), hallucinated-name verification (suspected names outside cast lists in overviews judge failure), and cross-episode similarity threshold (same season default 0.85 judges duplication and rewrites).
- **Name false-positive fixes and automatic downgrade rewriting** (from v1.14.0): Chinese name detection changed to triple insurance of "must carry acting context + common surname start + cast-name similarity tolerance", names appearing in source material pass directly, and ordinary phrases are no longer treated as fabricated names; after quality-gate failure, a conservative prompt of "no names / no spoilers / no clichés" automatically rewrites once and re-verifies, entering the failure list only if still failing (can be disabled).
- **Existing overview health check** (from v1.14.0): read-only scanning of **existing overviews** in the media library (covering old-version writes, manual edits, and other plugins' content), detecting missing/too-short overviews, technical words, templated openings, heavy AI flavor, and same-season duplication, listing low-quality entries on the details page; checked entries rewrite in batches through the quality gate and failure retries. Scanning itself calls no large model and writes no media library.
- **Failure classification and cost statistics** (from v1.13.0): failures classify as "material missing / large-model rate limit / empty return / call exception / quality gate / write failure / NFO"; the page shows the day's large-model call count, average duration, success rate, and empty-return rate.
- **Adaptive pacing** (from v1.13.0): minimum interval between calls can be set; when the previous round hit rate limits, this round's concurrency drops one level automatically.
- **Episode title beautification** (from v1.13.0): rewrites placeholder titles such as "Episode 3" into short titles summarizing the episode, writing Emby `Name` and NFO together, limitable to "placeholder titles only" or "rewrite all".
- **Fill episode titles only** (from v1.13.1): the details page "Processing target" adds this mode, collecting only placeholder-title episodes and writing only Emby `Name` (and optional NFO), **completely without reading or rewriting overviews**; trial runs preview titles to be rewritten directly. This fixes "wanting to beautify titles but forced to rewrite whole overviews".
- **Whole-series / whole-season overviews** (from v1.13.0): beyond movies and episodes, Series and Season Overviews can also be completed, supporting "expand TMDB original" and "fully AI-generated" modes.
- **Cast overviews** (from v1.13.0): fills TMDB biography overviews for movie / TV actors and directors into Emby person entries.
- **Style templates** (from v1.13.0): four styles of objective reference / plot narration / review / promotional, plus a spoiler switch.
- **Sample direct write** (from v1.13.0): trial-run samples can be picked and written directly without rerunning the whole batch.
- **NFO extension** (from v1.13.0): movies and episodes can also write same-named NFO; existing NFO merges in place, updating only overview / title / season-episode numbers and keeping original fields.
- **Conservative avatars** (from v1.13.0): existing person avatars are not overwritten by default; incremental scanning can limit to "unlocked only" and "placeholder overviews only".
- **Jellyfin support** (from v1.13.0): Emby and Jellyfin APIs are isomorphic, and Jellyfin servers in configuration are equally readable/writable.

## How it works

1. Connects to Emby through MoviePilot's media server service, reading entries by your selected servers and media libraries.
2. Fetches metadata by entry identifiers (TMDB / IMDb), with generation priority: **TMDB Chinese overview → English translation → AI generation** (modes adjustable per type in configuration).
3. Writing uses full DTO write-back: completing `ProviderIds`, removing `UserData`, merging `Overview` into `LockedFields`, with automatic read-back verification after writing.
4. Duplicate detection: entries whose existing overviews reach the character count skip by default; only checking "Force rewrite" redoes them; same-season episode overview duplication (insufficient material) can switch to AI generation automatically.
5. **Cost protection**: processing target "All" **excludes MVs**, avoiding large one-time large-model call volumes; processing MVs requires explicitly selecting "MV only".

## Use

1. Enable the plugin on the "Settings" page and check media servers to process (empty means all configured Emby);
2. Open the plugin details page, set "Processing target" to `All / Movies only / TV only / MV only`, first click "**Trial run (no writing)**" to verify the entry list to process, and click "**Generate 2 samples**" when needed to confirm copy quality;
3. After confirming, click "**Execute now**"; stop anytime while running and view statistics on the page after finishing; for MV NFO / avatar gap-fill select "**Fill NFO/avatar only**" without rewriting overviews;
4. For long-term gap-fill, fill "Scheduled gap-fill (hours)" in settings, or use "Auto-complete after ingest" to trigger at organization completion (delay seconds configurable, waiting for Emby scraping to finish before writing).

## Options

| Group | Option | Description |
| --- | --- | --- |
| General | Enable plugin | Master switch |
| General | Media servers / media libraries | Processing scope; empty means all |
| General | Auto-complete after ingest / delay (seconds) | Organization-completion event trigger, delay waiting for Emby scraping |
| General | Scheduled gap-fill (hours) | 0 disables; above 0 scans for gaps at intervals |
| General | Incremental scan days | 0 means whole library; above 0 processes only movies/TV ingested in the last N days |
| Movies | Switch / mode / minimum length / target length | Modes: expand (TMDB Chinese → translation → AI) / translation only / AI only |
| TV | Switch / mode / minimum length / target length | Modes: automatic (TMDB episode overview first) / TMDB only / AI only |
| TV | Always rewrite / skip specials | Whether episode overviews rewrite unconditionally and skip SP |
| MV | Switch / media library / length / write actors / role name / collaboration splitting / group members / member role / member name mode / member data source / NFO / self-check | Default library name `mv`, effective only in "MV only"; actors write Emby `People` (locking `Cast`), optionally same-named `.nfo`; collaboration splitting splits `A & B` into individual artists with separate avatars; self-check fills missing NFO and avatars |
| MV | NFO root element / path mapping | `movie` is compatible with Emby/Kodi video libraries, `musicvideo` for Kodi music video libraries; mapping supports semicolon-separated groups |
| Data sources | Translate foreign overviews / AI-generate when missing / switch to AI when material insufficient / title search without TMDB identifier (movies + TV) | Determines fallback chains |
| Quality | Quality gate / Chinese proportion floor / large-model retries / backup retention days / backup count cap | Intercepts untranslated or empty copy; failures retryable, old overviews rollbackable |
| Writing | Duplicate detection / lock overview / force rewrite | Locking writes Emby `LockedFields` |
| Runtime | Concurrency / per-run cap / sidebar entry | Concurrency default 2, per-run default at most 200 entries |
| Notifications | Task completion notification / failure reminder / daily summary + time | Notifications use MP configured message channels; daily summary counts results from midnight that day |
| Quality enhancement | AI-flavor gate / minimum score / name verification / similarity threshold | AI flavor below threshold, suspected fabricated names, or same-season similarity over threshold judge failure without writing |
| Style | Style template / allow spoilers | Objective reference, plot narration, review, promotional; ending spoilers forbidden by default |
| Episode titles | Switch / mode / maximum length | Placeholder titles only or rewrite all; titles write Emby Name and NFO together; details page can select "Fill episode titles only" changing titles without touching overviews |
| Whole series/season | Series switch / season switch / mode / minimum length / target length | Completes Series and Season Overviews |
| Cast | Overview switch / length cap | Fills TMDB biography overviews for actors and directors |
| NFO extension | Movie NFO / episode NFO | Existing NFO merges in place, keeping other fields |
| Runtime | Write avatars only when missing / unlocked only / placeholder overviews only / minimum call interval / rate-limit adaptation | Conservative writing and pacing control |

## Prerequisites

- MoviePilot **V3 (≥ 3.0.0)**
- Configured **Emby** media server (write-back target; confirm media library paths under that server are readable by MoviePilot)
- Using "Translation" or "AI generation" requires usable MoviePilot **LLM configuration**

## Installation

Add this repository address in MoviePilot "Settings → Plugin marketplace address":

```
https://github.com/jxxghp/MoviePilot-Plugins
```

Then refresh the marketplace on the "Plugins" page and search "Media Overview Enhancer" to install.

## Versions

- v1.14.0: fixed Chinese-name hallucination false positives (acting context + common surname start + cast-name similarity tolerance + source-material whitelist), and added automatic conservative rewriting after quality-gate failure (no names / no spoilers / no clichés, entering the failure list only if still failing, can be disabled).
- v1.13.1: added "Fill episode titles only" maintenance mode: rewrites only placeholder titles (Emby `Name` + optional NFO) without reading or rewriting overviews; details page "Processing target" adds the option, with trial-run title preview.
- v1.13.0: quality and feature expansion: quality trio (AI-flavor scoring gate, hallucinated-name verification, cross-episode similarity threshold), failure-reason classification and daily large-model call statistics (count / duration / empty returns / rate limits), minimum call interval and rate-limit adaptive concurrency reduction, episode title beautification (writing Emby Name and NFO), whole-series / whole-season overviews, cast biography overviews, style templates and spoiler switch, trial-sample single direct write, NFO writing extended to movies and episodes (in-place merge keeping original fields), person avatars written only when missing by default, incremental filters adding "unlocked only" and "placeholder overviews only", and Jellyfin support.
- v1.11.0: overview quality reinforcement:
  **Too-short translation auto-completion** — when English overviews have only one or two sentences, direct translation often falls far below target length; the `translate` path completes once when translation is shorter than 60% of target (following expansion prompts, still quality-gated, keeping the original translation if completion fails or is shorter); episode translation likewise completes below the "process below this length" threshold.
  **Episode processing threshold default 40 → 80 characters** (existing configuration unaffected, adjustable on the plugin page), bringing "40-80 character short overviews" into processing scope.
  **Actionable prompts for entries lacking TMDB identifiers**: skip summary logs include the first few entry names for adding identifiers in Emby and rerunning, instead of only a number.
  **Empty text no longer counts as updates**: plans giving only "will translate / will expand" prompts count as skipped for more accurate success-rate statistics. **Separate alerts when the large model returns empty content**, distinguished from call exceptions.
- v1.10.0: concurrency and performance governance: state files changed to **independent temporary files + IO-lock atomic persistence**, no longer truncating each other and corrupting `state.json` under concurrent execution; actor avatar completion changed to **throttled persistence** without rewriting the whole state file per avatar; each task round **reuses the Emby client** (no per-entry server-config re-reads, client rebuilds, and repeated user queries); TMDB details gain 30-minute caching so multi-episode seasons no longer repeatedly fetch the same series; status endpoints lock snapshots so frontend polling during batches no longer risks 500; entries failing 3 times consecutively skip in automatic scanning (manual "retry failures" and force rewrite unrestricted), avoiding scheduled tasks repeatedly consuming AI quota.
- v1.9.2: state and cache governance: state files changed to **atomic writing** (temporary file + atomic replacement), renaming and keeping corrupted files on parse failure instead of overwriting them next write; processing records capped at 5000 with time trimming, hot paths such as avatars / title queries changed to throttled persistence (at most once per 5 seconds), large state files no longer rewritten whole every time; added **TMDB title-match cache** (positive/negative results kept 30 days), avoiding repeated requests each round for the same entries without TMDB identifiers; entries lacking Chinese material are recorded in an **abandon list counted as skipped** (retried only on overview change or force rewrite), no longer repeatedly calling AI translation each round; details-page status adds state-file size, abandon count, and latest error.
- v1.9.1: collaboration artist splitting: `A & B` / `feat.` and similar collaboration credits split into individual artists with separate credits and avatars, cleaning old whole-string combined actors; also fixed quality/codec run-together parsing (`1080PX264`), bracketed artist-song forms, and trailing release-group parsing residue.
- v1.9.0: gap-fill self-check (NFO / avatars), failure list and retries, old overview backup and rollback, movie title fallback, quality gate, NFO root element and multi-path mapping, trial samples and source filtering, single redo, notification details; fixed non-MV entries wrongly using member-role cleanup.
- v1.8.0: actor avatar automation: writing MVs automatically queries and sets Emby person avatars (TMDB → Wikidata → Wikipedia), NFO `<actor>` adds `thumb` / `order` (local image paths supported); added "Auto-fill actor avatars" switch.
- v1.7.0: MV overviews and actors can also write same-named `.nfo` metadata files (for Kodi / Jellyfin / Emby / Infuse), adding only text files without touching video bodies; media-server-to-local path mapping configurable.
- v1.6.0: MV members support multiple data sources (MusicBrainz + Wikidata, single or union) and member name modes (Chinese translation / original name / Chinese + original); Wikidata includes Chinese member names, with AI translation filling gaps.
- v1.5.0: MV actors support group members: member lists from MusicBrainz (queried only for group types), writable as actors together with groups; foreign member names can AI-translate to Chinese; query and translation results persistently cached, and MVs with groups written but members missing also fill automatically without rewriting overviews.
- v1.4.0: MV actor information writing added: artists parsed from file names write into Emby entries' "Actors" (People) area with configurable role name (default "Vocals"), locked together with overviews and read-back verifiable; existing actors are neither overwritten nor duplicate-appended.
- v1.3.0: notification push added: task completion notifications, separate failed-entry reminders, daily fixed-time success summaries (such as 21:00); configuration page adds "Notification push" group and today's processing statistics, details-page status bar shows today's success / failure counts.
- v1.2.1: adapted V3 formal import paths; fixed title queries exceeding media library scope, overview braces failing model calls, movie expansion ignoring translation switches, disabling locks not releasing existing field locks, runtime caps overridden by requests, and continued writing after reload/cancel; ingest delay waits fully per configuration with queue kept while busy; MV supports explicitly selecting home video libraries and MusicVideo / Video entries.
- v1.2.0: MV (music video) overviews added; "MV only" processing target and "MV overview" configuration group added; prompts gain hard constraints and technical-word whole-sentence filtering (copy no longer shows quality / codec descriptions); "All" excludes MVs.
- v1.1.0: fixed Emby writing clearing names / episode numbers (whole-entry write-back + post-write read-back verification); added "switch to AI generation when material insufficient or same-season duplicated" and "title-search fallback when TV lacks TMDB identifiers" switches; candidate collection changed to cover whole libraries, fixing large-library tail entries missed in scanning.
- v1.0.0: initial version, movie expansion + independent episode overviews written back to Emby, federation UI.

## Notes

- The plugin **modifies overview fields in Emby** (and locks them). First confirm effects with "Trial run" on a small amount of media before deciding on batch execution.
- AI-generated content is based on metadata and file-name clues; the model cannot see visuals, so MV overviews are mostly "track + release + style" level descriptions.
- Batch processing consumes large-model call quota: mind "Concurrency", "Per-run cap", and explicit "MV only" selection.
