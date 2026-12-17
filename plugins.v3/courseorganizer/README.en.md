# Organize by Folder (MoviePilot V3)

The plugin maintains download folders and archive folders independently, scans complete folders in multiple download directories, and organizes them into archive folders by manual confirmation or recognition results.
By default it only generates a safe preview; with "Automatically organize eligible items" enabled, only items with reliable recognition and a clear target archive folder are processed automatically.
Folders are not read from MoviePilot system settings, and local absolute paths are not carried over to other users.

## Folder configuration

- **Download folders**: multiple folders can be added; the plugin scans each for stably completed folders.
- **Archive folders**: multiple folders can be added, each with a name, unique identifier, and local path; the default TV shows, movies, and children's courses are only examples and do not limit folder count or names.
- Both folder types can be added, edited, and deleted directly on the plugin configuration page. Before saving, make sure paths belong to the current MoviePilot container or host, and that download and archive folders do not nest inside each other.
- When sharing the plugin configuration, the recipient should delete or change the original absolute paths and enter their own download and archive folders.

## Requirements

- Keep one clear local folder rule each for TV shows, movies, and children's courses.
- The three rules use the same source folder with smart renaming enabled.
- When plugin auto-organization is enabled, turn off MoviePilot auto-monitoring for the same source folder to avoid two tasks competing for files.
- A whole folder is shown only when it contains no temporary or cache files being downloaded and its contents are stable.

## Workflow

1. On the plugin configuration page, add one or more download folders and usable archive folders.
2. Open the plugin details page to rescan, and check suggested names, TMDB associations, and target archive folders.
3. Enable auto-organization when needed; uncertain items stay in the pending-confirmation list and can also be confirmed individually or organized in batch.

Batch tasks only queue and do not run in parallel; each item is processed in order, failed items are kept and processing continues with the next.
Items already associated with media information use MoviePilot's native media organization; courses without a valid media ID are organized by the confirmed title and target library rules.

## AI assistant

First configure and enable a model (such as DeepSeek) in MoviePilot "Settings → AI Assistant". The plugin uses the system model directly and no longer provides a duplicate switch. Complex folder names first have TMDB search terms extracted by the AI assistant, and search results are then reviewed by rules and the AI assistant. When the AI assistant is unavailable or results are not acceptable, it automatically falls back to local rules and manual confirmation; files are never moved automatically because AI failed.
