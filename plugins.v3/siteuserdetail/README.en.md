# Site User Detail Collection

Periodically collects two data types from each PT site's **user details page**, providing plugin details-page display and exposing plugin APIs for third-party systems to call in real time:

1. **BT client list**: `site / domain / agent / ipv4 / ipv6 / port`.
   Each site returns at least one record; sites where client information cannot be parsed return one **all-empty** record.
2. **Downloading torrent list** (downloading only, excluding seeding): `site / domain / id / hash / name / tags (promotion tags) / size`.

The backend returns only **two flat lists**; APIs do no aggregation. Grouping aggregation by site, IP, promotion tag, and other dimensions is done by the caller's frontend
(each list item contains `site` and `domain` fields for associating and aggregating the two lists).
The plugin includes a **details page**: summary statistics, client/torrent detail tables, IPv4/IPv6 cross-site aggregation (which sites one IP appears on), promotion distribution, and failed-site list.

Requires MoviePilot v3.0.0 or later.

## Prerequisites

- Sites need valid Cookie/UA configured in MoviePilot "Site Management" (Cloudflare-protected sites need browser emulation enabled);
- API-type sites such as M-Team need APIKEY (x-api-key) filled in site configuration;
- Torrent `hash` backfill depends on configured downloaders (qBittorrent / Transmission).

## How it works

- **Periodic collection**: every 6 hours by default (configurable 5-field cron expression or hour-interval number), or "run once immediately";
- **API real-time collection**: calling the `collect` endpoint triggers one collection sharing the same logic as scheduled tasks, updating the storage snapshot;
- **uid cache**: site user IDs are cached after parsing (`uid_map`); later collection prefers Cookie (`c_secure_uid`) or cache positioning, visiting the site home page to re-parse only when invalid;
- **hash backfill order**: 1. downloader torrent list exact match by torrent name → 2. torrent details page infohash parsing fallback
  (per-site per-collection request cap, default 20, skipped for browser-emulation sites) → 3. leave empty;
- **Politeness**: adjacent same-site requests default to 3-second intervals (configurable), inter-site concurrency defaults to 3 (configurable).

## Plugin API

Authentication: `apikey` parameter (value is MoviePilot's `API_TOKEN`), supported via query parameter or request header.

### 1. Real-time collection: `GET /api/v1/plugin/SiteUserDetail/collect`

| Parameter | Description |
| --- | --- |
| `apikey` | MoviePilot API_TOKEN |
| `sites` | Optional, site domain list (comma-separated, full addresses with protocol supported); empty collects all configured sites |

```bash
curl "http://localhost:3000/api/v1/plugin/SiteUserDetail/collect?apikey=<API_TOKEN>&sites=kp.m-team.cc,hdsky.me"
```

### 2. Read snapshot: `GET /api/v1/plugin/SiteUserDetail/snapshot`

Same parameters as above. Returns data stored from the latest collection (scheduled task or collect endpoint) without triggering collection.

### Return structure

```json
{
  "success": true,
  "data": {
    "update_time": 1760000000,
    "clients": [
      {"site": "M-Team", "domain": "m-team.cc", "agent": "qBittorrent v5.0.1",
       "ipv4": "1.2.3.4", "ipv6": "2408:...::1", "port": 51413},
      {"site": "HDSky", "domain": "hdsky.me", "agent": "", "ipv4": "", "ipv6": "", "port": null}
    ],
    "torrents": [
      {"site": "M-Team", "domain": "m-team.cc", "id": "123456", "hash": "<40-char infohash>",
       "name": "Some.Torrent.2026.1080p.BluRay.x264-GRP", "tags": ["Free", "2x"], "size": 10737418240}
    ],
    "errors": [
      {"site": "xxx.org", "domain": "xxx.org", "error": "Cookie expired or not logged in"}
    ]
  }
}
```

- `clients`: at least one per site; `tags` are promotion tags (`Free` / `2x` / `50%` and so on, returned only when the site supports them);
- `hash` may be empty (when downloader matching and details-page parsing both fail);
- `errors`: sites failing this collection round and reasons, without affecting other sites.

## Site adapter architecture

Sites differ in architecture (NexusPHP / M-Team API / Unit3D...), and user details pages of the same architecture may differ subtly.
The plugin uses "generic architecture collection + site adapters":

```text
adapters/
├── __init__.py     # factory: site-specific adapter (exact domain) -> architecture adapter -> empty-value fallback
├── base.py         # base class: fetching/rate limiting/Cloudflare fallback/uid parsing/details-page hash + overridable hooks
├── nexusphp.py     # NexusPHP generic adapter (default for most sites)
├── mteam.py        # M-Team API adapter (x-api-key)
└── sites/          # site-level fine-tuning adapters: adding a site = one small file + one registration line
    └── xloli.py    # xloli: UUID user identity + useruuid list parameter
```

**Adding a small site adaptation**: create a file under `adapters/sites/`, inherit the architecture adapter and override only differing hooks
(`client_table_locator` / `client_table_parse` / `parse_torrent_rows` / `promotion_tags` /
`leeching_url` and so on), then register the domain in `SITE_ADAPTERS` in `adapters/sites/__init__.py`:

```python
# adapters/sites/hdsky.py
from ..nexusphp import NexusPhpAdapter

class HdskyAdapter(NexusPhpAdapter):
    """HDSky template difference: client table in a separate div."""
    def client_table_locator(self, html):
        ...
```

```python
# adapters/sites/__init__.py
SITE_ADAPTERS["hdsky.me"] = HdskyAdapter
```

Sites matching no adapter use NexusPHP generic parsing; still failing returns all-empty entries with reasons recorded in `errors`.

## Notes and limitations

- M-Team: **client data needs Token filled in site configuration (browser login state, localStorage.auth)** —
  through `/api/torrent/peers` precisely identifying own sessions by memberId for agent/IPv4/IPv6 (API provides no port);
  expired Token falls back to empty entries with prompt recorded. The downloading list comes from `getUserTorrentList` (type=INCOMPLETE):
  that list is **historically incomplete** (including torrents deleted in clients), judged as **currently really downloading** by `myPeerStatus.leecher` and in-row `peer`
  active sessions; torrent hash can only backfill through downloader name matching (list/details APIs
  return no infohash). If the site adjusts API fields, only mapping constants in `adapters/mteam.py` need changing;
- NexusPHP client table parsing is a generic heuristic (header column positioning + cell IP/UA feature recognition);
  uncovered sites should fine-tune through site adapters;
- xloli (mua.xloli.cc): user identity is UUID (home page `userdetails.php?uuid=` link,
  list ajax `useruuid=` parameter), adapted by `adapters/sites/xloli.py`, with client tables and torrent lists using generic parsing;
- Torrent details-page fallback visits `details.php`; configure reasonable `detail_limit` and request intervals to avoid excessive requests.
