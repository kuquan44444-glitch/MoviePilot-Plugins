# Trakt Watched Cleanup

Requires MoviePilot 3.0.10 or later. Enter the Trakt Client ID and Client Secret in the configuration, open the authorization link to get a PIN, and after saving the plugin exchanges and refreshes the token.

Enable "Dry-run mode" to preview matching results first. The plugin accepts only uniquely and exactly same-named watched records with matching year and media type; for episodes it also verifies season/episode numbers of all videos in the task, skipping when unconfirmable or when unwatched episodes exist.

"Cleanup delay days" of 0 processes immediately; positive values time from the first confirmation that conditions are met. The queue is saved separately by downloader and torrent hash; old queues keep their timing when a unique downloader can be confirmed, and rescan timing when the source is ambiguous. Downloader deletion failure keeps the pending-cleanup entry for later retry.

"Clean now" on the details page actually deletes that queue entry's task and decides file deletion by "Also delete files", executing even in dry-run mode. Manual operations require logging in as a MoviePilot super administrator using POST JSON; ordinary users cannot call cleanup or queue-management endpoints, and the page contains no host API key. "Clear discovery" only removes the queue record; the next scan meeting conditions times it again.
