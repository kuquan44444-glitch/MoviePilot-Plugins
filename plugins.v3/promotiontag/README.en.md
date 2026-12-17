# Promotion Tags

After selecting the "effective downloaders" and enabling the plugin, download tasks newly added by MoviePilot get free, double-upload, or discount tags based on site promotion information. The "fallback scan" can also fill in tasks added manually from the downloader.

Unfinished and finished tasks check promotion expiry by their separately configured hour counts; when the site returns times with a timezone they are compared as actual moments, and without a timezone local time is used. "Timezone offset (minutes)" can correct differences between the site and local time.

The plugin preserves other tags. When downloader reads or writes fail, original records are kept and retried on the next refresh. When reverse-looking-up site torrents by size, multiple candidates of the same size are skipped to avoid wrong promotion tags.
