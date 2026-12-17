# STRM Media Information Completion

After MoviePilot organizes files into the library, automatically generates same-named `.strm.nfo` files (Kodi streamdetails format) from technical tags in `.strm` file names, for Emby's STRM Probe NFO plugin to read into the library so media players show resolution / codec / HDR / audio and other media information.

**File names are only read throughout; no cloud drive is accessed and no file is downloaded.**

## How to use

1. In plugin configuration turn on **Enable plugin**, set the monitored directory to the `.strm` directory visible inside the MoviePilot container (default `/media/Link`), and save;
2. On first use turn on **Run once immediately**; 3 seconds after saving a full scan starts and completes existing `.strm` files in one pass;
3. Afterwards, each organization run automatically generates nfo for newly ingested `.strm` files; a full scan also runs every 6 hours as fallback. The `/strmnfo_scan` command can also trigger a full scan manually.

## Emby side (required, otherwise nfo has no effect)

1. Install Emby's STRM Probe NFO plugin (4.10.1.0+), and in its settings **select all media libraries containing `.strm`** and save;
2. Emby dashboard → Scheduled tasks → run **Apply pending .strm.nfo sidecars** to backfill entries ingested before installation;
3. New nfo files afterwards are handled automatically by Emby media library real-time monitoring or STRM Probe NFO's daily scheduled task. After completion, open a film in Emby and check whether media information displays normally.

## What it recognizes

Resolution (2160p/1080p and so on, also explicit `3840x2160` in file names), video codec (HEVC/H.264/AV1 and so on), HDR (DV before HDR10/HLG/SDR), multi-track audio (TrueHD/DTS-HD MA/DDP/EAC3/AC3 and so on, each track with its own channels), channels (5.1/7.1, accepting separator-less forms like `DDP5.1`), frame rate, bitrate, audio track language, and subtitles.

## Notes

- Files without any technical tags in the file name cannot be generated (for example only title + episode number) and can only stay empty or be probed later.
- Resolution is nominal (`2160p` → `3840x2160`); only real probing gives exact cropped values.
- Existing `.strm.nfo` files are not overwritten by default, so repeated runs are safe; to regenerate, turn on "Overwrite existing .strm.nfo".
- Organization events and full scans only process the "Monitored directory" scope and obey "Excluded directories". "Maximum per organization event" limits the total files of one event; remaining files are completed by scheduled full scans.
- The plugin details page shows cumulative generated / skipped / unparseable / failed statistics and the failed-file list.
