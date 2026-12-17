# Automatic Subtitle Download

Checks for and downloads subtitles for local videos after library organization finishes; disabled by default. See the plugin configuration page for the available options and subtitle providers.

## Storage location

"Storage location" has three options:

- **Same folder as the video**: the default; subtitles are saved next to the organized local video.
- **Video source folder**: saved to the folder the original video is in; the source file must be a local file.
- **Custom path**: uses the "Custom path template", for example `/media/subtitles/{media_type}/{title} ({year})`.

## Multiple accounts and local-file boundaries

The plugin is adapted to storage-instance identity and checks source and target separately when a file event arrives. The organization target must be a local file; targets on SMB, cloud drives, or a plugin's remote account are never handed to the local subtitle scanner, even if they share a path name with a local file.

When a second remote account organizes into a local target, "Same folder as the video" and "Custom path" can still be processed; choosing "Video source folder" skips remote sources so a remote path is never mistaken for a local one. Identical paths in two remote accounts never cause subtitles to be written into the other account or a same-named host file.

Multi-instance behavior requires a host that supports the feature. The plugin capability marker does not imply remote subtitle upload capability, and historical remote files are not converted into local files. See the [storage multi-instance development contract](../../docs/storage-instances.md).
