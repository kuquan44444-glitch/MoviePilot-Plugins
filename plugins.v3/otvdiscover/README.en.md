# iQIYI/Tencent/Youku Discover (OTVDiscover)

Merges the discover data sources of **iQIYI, Tencent Video, and Youku** into one plugin, and can also inject hot charts from four sites (including Mango TV) into the **recommendation page**.

This plugin merges the earlier `IqiyiDiscover`, `TencentVideoDiscover`, `YoukuDiscover`, and `MediaRecommendBridge` plugins; installing one covers both the discover page and recommendation page.

## Features

### Discover page

- Three independent discover sources for iQIYI, Tencent Video, and Youku, each switchable in configuration
- Filter by type, region, year, and sorting
- iQIYI Cookie supports automatic retrieval (built-in CloakBrowser) and manual entry, with configurable cron periodic refresh
- Clicking an entry returns media recognition information for use with subscriptions

### Recommendation page

Hot charts are injected grouped by platform, movies before series on the same platform:

| Order | Recommendation source | Category |
| --- | --- | --- |
| 1 | iQIYI hot movies | Movie |
| 2 | iQIYI hot series | Series |
| 3 | Tencent Video hot movies | Movie |
| 4 | Tencent Video hot series | Series |
| 5 | Youku hot movies | Movie |
| 6 | Youku hot | Series |
| 7 | Mango TV hot movies | Movie |
| 8 | Mango TV hot | Series |

Each recommendation source has its own switch; with the recommendation-page master switch off, no source is injected.

## Configuration

| Option | Description |
| --- | --- |
| Enable plugin | Plugin master switch |
| Enable iQIYI / Tencent Video / Youku | Switches for the three discover-page data sources |
| iQIYI Cookie | Empty retrieves automatically; filled values take manual priority |
| iQIYI Cookie periodic refresh period | cron expression, for example `0 */2 * * *` |
| Enable recommendation page | Master switch for recommendation-page injection |
| Recommend iQIYI / Tencent Video / Youku / Mango TV | Per-platform series recommendation source switches |
| Recommend iQIYI / Tencent Video / Youku / Mango TV movies | Per-platform movie recommendation source switches |

## Known limitations

- **Youku**: currently only home-page data is retrieved stably (about 23 entries); paging is blocked by risk control, a platform-side limitation.
- **Mango TV series recommendations**: the API comes from the [ExploreServices](https://github.com/DDSRem-Dev/MoviePilot-Plugins) plugin and requires that plugin enabled; the Mango movie chart is implemented by this plugin itself without depending on it.
- The iQIYI API has risk control; when the Cookie expires the first request may return empty, the plugin renews automatically, and refreshing later recovers.

## Disclaimer

This project is only for personal learning and self-use media library management. All data comes from public page APIs of the video platforms; do not use it commercially. Any consequences of use are borne by the user.
