# Custom Subscription

Periodically reads custom RSS, recognizes media and adds subscriptions, or downloads directly by entry.

## Download deduplication

From v3.1.1, single-season resources with explicit episode numbers merge the following scopes before downloading:

- Episodes already in the media library.
- Submitted episodes corresponding to not-yet-organized tasks in the current downloader, including downloading, paused, and completed-pending-organization tasks.
- Episodes successfully submitted in this RSS refresh round, shared across multiple RSS addresses.

Different subtitle or file-format versions of the same episode of the same media and season are submitted only once. Processing still follows RSS entry order; with "Use subscription priority rules" enabled, the original rule filtering runs first, and deduplication does not reorder candidates.
Failed download submissions do not occupy episode numbers, and later versions can still be attempted.

When a collection is missing only some episodes, only the missing episodes go to the host download chain to select corresponding files; magnet links and other resources that cannot select episodes follow the host download chain's result and do not fall back to duplicate whole-package download.

Download history must match media source, media ID, season number, episode group, and the current downloader task simultaneously.
Tasks deleted from the downloader or marked "organized" do not block episode fill-in because of old download history.
Resources without explicit episode numbers or spanning multiple seasons keep the original direct-download behavior, and subscription actions keep the original subscription chain.
