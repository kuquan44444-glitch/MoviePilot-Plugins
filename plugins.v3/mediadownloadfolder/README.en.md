# Media Download Folder

Before download submission, groups different resource versions of the same movie or TV show into one work folder. Requires MoviePilot V3.2.3 or later; disabled by default.

For example, with organization format:

```jinja2
{{title}} ({{year}}) {tmdb-{{tmdbid}}}/{{title}} - {{videoFormat}}{{fileExt}}
```

After selecting `/downloads`, both 1080p and 2160p resources of the same movie submit to:

```text
/downloads/Example (2026) {tmdb-123}
```

The torrent's own internal directories, file names, and downloader layout settings stay as they are.

## Configuration

1. Prepare download root directories in MoviePilot directory settings.
2. Open this plugin's configuration and select existing download roots for movies and TV shows separately. A type not selected is not processed.
3. Confirm current movie and TV organization formats already contain a work-title directory, then enable the plugin.

Only downloads with no save path specified, or explicitly specifying the selected root itself, use the plugin-selected root for grouping.
Explicitly choosing other directories, custom subdirectories, or directory aliases keeps the original path rules. The plugin does not automatically copy all host priorities, fixed category matching, and directory selection strategies. With multiple download-path-modifying plugins enabled simultaneously, results still follow the host's existing event order; let only one plugin own the same download's directory layout.

In hosts supporting storage multi-instance, roots match by stable instance identity, directory name, and path, with the account's custom name shown in configuration; legacy storage-type references match only that type's first instance. Two accounts never substitute for each other even with identical paths.
After a directory is renamed, deleted, or re-pathed, select it again; a same-named directory is not adopted automatically. New multi-account features require a multi-instance-capable host; old hosts keep original single-instance behavior.

Root type and category switches take effect per current configuration: without media-type restriction a type directory can be appended, without fixed category a category directory can be appended, then the work directory is appended.

For example, with type and category directories enabled:

```text
/downloads/Movie/Asia/Chinese/Example (2026) {tmdb-123}
```

## Supported organization formats

The plugin selects the last directory segment before the file name that uses a title variable, ignoring prefixes before it and season directories after it.
It reuses the host-cleaned naming context and supports these work-level variables:

- `title`, `en_title`, `original_title`, `title_year`
- `year`
- `tmdbid`, `imdbid`, `doubanid`, `bangumiid`, `anilistid`

Missing fields keep Jinja undefined-variable semantics; `default`, `is defined`, or in-segment `if` can be used.
Only recognized movie and TV works are selected; music or missing work names do not take over paths.

Directory segments support only these deterministic scalar and string filters:
`default`, `d`, `int`, `float`, `abs`, `round`, `string`, `format`, `lower`, `upper`,
`title`, `capitalize`, `trim`, `replace`, `length`, `count`.
Random filters, attribute access, and collection filters (such as `random`, `attr`, `map`, `selectattr`,
`groupby`, `sort`, `join`) are unsupported and cannot access objects or change grouping results for the same work through them.

`is` tests support only value judgments: `defined`, `undefined`, `none`, `boolean`, `true`, `false`,
`integer`, `float`, `number`, `string`, `lower`, `upper`, `odd`, `even`, `divisibleby`,
`eq`, `equalto`, `ne`, `gt`, `greaterthan`, `ge`, `lt`, `lessthan`, `le`, `in`.
Object-identity tests such as `sameas` are unsupported; comparing two title values can use `is equalto` or `==`,
so directories for the same work facts are unaffected by string object reuse.

Work directories cannot depend on resource variables such as season/episode, resolution, release group, or original media objects, and do not support object access, function calls, loops, cross-directory control blocks, or slashes in expressions. Rendered results must be non-empty single-level directories without path separators, control characters, drive letters, or parent traversal; directory names are at most 255 UTF-8 bytes and are never silently truncated.

The configuration page only checks template structure and does not judge template usability with example IDs or fabricated work data. At download time, rendering and final-directory validation still use real media facts; if a format directly converts a missing ID, use `default` or `is defined` to set missing behavior explicitly, otherwise that download is cancelled with the actual error shown.

Example TV format:

```jinja2
{{title}} ({{year}})/Season {{season}}/{{title}} {{season_episode}}{{fileExt}}
```

Its different seasons enter the same `{{title}} ({{year}})` download directory. If the organization format has only a file name without a title directory, add a work directory in host organization configuration first.

## Errors and existing tasks

After enabling, in-scope downloads encountering invalid root references, directory read failures, or unsupported templates are cancelled before downloader submission; the plugin details page shows the reason. Downloads already cancelled by other plugins keep their original cancellation reason. Disabling the plugin restores the host's original download behavior.

This plugin does not create directories, move files, rename torrent-internal files, or modify existing download tasks or download history.
New task history continues to be recorded by the host from actual paths returned by the downloader; existing same-hash tasks still follow the downloader's original path.

Configuration and details pages use host administrator permissions, open no extra API, and add no third-party dependencies.
