# MoviePilot Source-File Linked Cleanup Plugin

A MoviePilot V3 plugin designed for **manually cleaning the download directory**: after source files (original media files in the download directory) are deleted manually, the plugin automatically cleans the corresponding **hard-link files**, **scraped files** (metadata, images, subtitles), and **transfer records** in the media library, keeping media library and download directory states consistent and avoiding leftover invalid files.

Use cases:
- Manually delete source files in the download directory and hard-link files in the media library are cleaned automatically
- Linked cleanup of same-named scraped files (.nfo, images, subtitles, and other metadata) of deleted files
- Linked deletion of corresponding transfer records, avoiding history leftovers
- Supports empty-directory cleanup, delayed deletion (preventing accidental deletion from media re-organization), and notifications

Design references the media-file cleanup plugin (removelink) in [DzAvril/MoviePilot-Plugins](https://github.com/DzAvril/MoviePilot-Plugins); this plugin is an independent implementation focused on hard-link linked cleanup.

## Features

- Monitors source and media library directories, recording each file's `(dev, inode)` to identify hard-link relationships
- After a source file is deleted, automatically deletes all hard-link files in the media library pointing to the same file entity
- Linked cleanup of same-named scraped files (.nfo/.jpg/.srt and so on, suffixes customizable)
- Linked deletion of transfer records (matched by target path or source path)
- Automatically cleans directories left with only scraped files or completely empty
- Optional linked torrent deletion (requires the Downloader Assistant plugin installed with source-file event listening enabled)
- Optional delayed deletion (default 30 seconds), preventing accidental deletion from media re-organization/renaming
- Supports excluded directories, filter keywords, and notifications

## Installation

Configure this repository as a MoviePilot V3 plugin marketplace, then install "Source-File Linked Cleanup" in the plugin marketplace.

Repository directory structure:

    plugins.v3/scrapefileclean/__init__.py
    package.v3.json
    icons/clean.png

## Configuration

- **Enable plugin**: when enabled, starts directory monitoring and builds full file state.
- **Monitored directories**: one directory per line. Both source directories (download directories) and media library directories (hard-link directories) must be added for the plugin to identify source/hard-link correspondences.
- **Do-not-delete directories**: files hitting these are not deleted. To achieve "keep source files when deleting hard links", configure the source file directory here.
- **Filter keywords**: files whose paths contain a keyword are not processed.
- **Clean scraped files**: when deleting media files, linked-cleanup same-named .nfo, image, subtitle, and other metadata files.
- **Custom scraped-file suffixes**: one per line or comma-separated, participating in cleanup together with built-in suffixes.
- **Delete transfer records**: clean corresponding transfer records when deleting files.
- **Linked torrent deletion**: requires the Downloader Assistant plugin installed with source-file event listening enabled.
- **Delayed deletion**: deletion events enter a queue and execute after re-verification following the specified wait, preventing accidental deletion; when the plugin stops or is disabled, unexpired delayed tasks are abandoned and never executed early.
- **Send notifications**: send site-message notifications after cleanup completes.

## Notes

- Cleaning scraped files deletes related .nfo, .jpg, and other metadata files; enable with caution.
- The plugin never automatically deletes files outside monitored directories; to keep source files when deleting hard links, add the source directory to "Do-not-delete directories".
