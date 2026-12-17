# Maoyan Chart Subscription

Fetches Maoyan data by the configured chart type, platform, and ranking count, recognizes media, and adds subscriptions.

## Error handling

- When release information is empty or unknown text, recognition continues with an unknown year; explicit release dates, days-since-release, and first-day text are parsed by their corresponding rules.
- TV shows, web series, and variety shows use the official site's current popularity API, querying today's chart in Beijing time while keeping per-platform filters. Each refresh round reuses one official-site browser session, with page scripts handling request verification.
- When browser startup or page loading fails, cookie-less requests for unprocessed charts are still attempted; the popularity API needs page verification and may still return 403 then. Failed sources are recorded explicitly without affecting other sources.
- When one source request fails, returns non-JSON, or has an abnormal response structure, the source address is recorded and other charts continue.
- Invalid entries in a chart and single-media recognition or subscription errors affect only that entry; logs mark the source ranking or media title.
- After skipping bad entries, content outside the configured ranking range is not fetched to fill in; cross-platform series deduplication is kept, and successfully subscribed entries still save history.

After partial failures, locate problems from source addresses, rankings, and media titles in logs; "Refresh complete" means this traversal round ended, not that all sources succeeded.
