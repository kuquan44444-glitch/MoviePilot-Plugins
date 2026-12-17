# Tunnel Online Bandwidth Yield (TunnelYield)

A MoviePilot V3 plugin. When "someone needs the network", it automatically yields upload bandwidth from downloaders; after network use ends it restores automatically.

Two trigger sources, choose either or enable both:

- **Tunnel host monitoring**: with a collector (installed on tunnel hosts such as OpenWrt routers), monitors online status of specified devices in EasyTier / WireGuard networks — when a phone/tablet joins the network, downloaders limit automatically;
- [Collector source code](https://github.com/RamenRa/MoviePilot-Plugins/tree/main/file): download the packaged collector source zip and install; if unsure how, submit its readme.md to AI and ask.
- **Jellyfin/Emby playback monitoring**: without a collector, directly reuses media servers registered in MoviePilot — when external devices start watching video, downloaders yield automatically.

**Yield action** (choose one): pause downloader tasks with upload traffic, or enable global rate limiting (customizable limit value).

**Restore**: after all sources no longer need yielding, tasks paused by this plugin restore automatically and limit original values return. Only tasks paused by the plugin itself restore; manually paused tasks are unaffected.

---

## Part 1: User guide

### 1. Which trigger source should I use?

| Your scenario | Recommendation |
| --- | --- |
| Family uses tablets/phones connecting via VPN/network home to watch video or NAS remote access | Tunnel host monitoring |
| Family watches Jellyfin/Emby video outside, filling upload bandwidth and buffering resources you want | Jellyfin/Emby playback monitoring |
| Both | Enable both; either trigger yields ("or" relationship) |

Both sources share the same yield/restore logic and downloader records without interfering.

**Minimal playback-monitoring-only configuration**: leave monitored host list empty, connection and authentication all empty, check downloaders, and turn on "Monitor Jellyfin/Emby". Tunnel-related keys, addresses, heartbeats, and other parameters left empty have short-circuit protection without errors.

### 2. How to choose yield method?

| | Pause upload tasks (default) | Global rate limit |
| --- | --- | --- |
| Effect | Upload stops completely (0 bandwidth) | Keeps upload within the limit value (such as 512 KB/s) |
| After restore | Tasks keep seeding without residue | Original limit values restore without residue |
| Overhead | Each patrol while online pulls torrent lists; more torrents means slower | Constant tiny program, independent of torrent count |
| Suitable | Torrent count < 2000, pursuing thorough yielding | Large torrent counts, or wanting to "leave a breath" |

Pause method only pauses **currently uploading** tasks; idle seeding tasks stay untouched until they start transferring, then the next patrol pauses them additionally.

### 3. Option-by-option explanation

#### Basic settings

| Option | Default | Description |
| --- | --- | --- |
| Enable plugin | Off | Disabling automatically restores plugin-paused tasks and limit values |
| Online notifications | On | Controls host-online and playback-start notifications; both types cool down independently (at most once per hour each), disabling does not affect yield actions |
| Check once immediately | Off | Runs one full check 3 seconds after saving, resetting automatically afterwards. For post-configuration verification |

#### Connection and authentication (for tunnel features; playback-monitoring-only can leave all empty)

| Option | Default | Description |
| --- | --- | --- |
| Detection method | Webhook push | Collector collects every 2 seconds and pushes on change (recommended, second-level response); polling queries the collector periodically from the plugin. **Must match collector `WORK_MODE`**; wrong choice does not corrupt data but features do not take effect |
| Communication key | Empty | Same key shared by push and query, exactly matching collector `SECRET` (leading/trailing spaces count as mismatch). Empty rejects all pushes |
| Collector API address | Empty | Required for polling, format `http://<collector host IP>:<port>/`; optional for push mode, enabling heartbeat fallback and startup sync only when filled |
| API timeout | 10 seconds | Query timeout ≠ offline; keep current state unchanged |

#### Scheduling and disconnect protection

| Option | Default | Description |
| --- | --- | --- |
| Detection/compensation period | `*/1 * * * *` | Polling mode = collector query period; push mode = patrol period; playback monitoring also uses this period for fallback scanning (see below) |
| Active heartbeat interval | 300 seconds | Effective only in push mode with API address filled. Queries the collector actively every 300 seconds preventing missed pushes; 0 disables |
| Collector disconnect release | 60 minutes | Beyond this duration without any collector message (push/keepalive/heartbeat/polling all count), the collector is judged down and **all plugin operations on downloaders are revoked**, avoiding indefinite downloader pausing. 0 disables; minimum 30 minutes (must exceed the collector's 25-minute keepalive interval). This is timeout protection, not host offline — after collector recovery, judgment re-runs by latest state |

**Playback monitoring period**: with MoviePilot Webhooks configured in Jellyfin/Emby, playback start/stop triggers detection in seconds and this parameter is only fallback, `*/5 * * * *` suffices; without Webhooks it is the only discovery method, keep `*/1`.

#### Monitoring and downloaders

| Option | Default | Description |
| --- | --- | --- |
| Downloaders | Empty | Multiple qBittorrent selectable. Unchecked downloaders with unrestored records keep yielding while online and leave management after offline restore |
| Monitored host list | Empty | Virtual IPs or hostnames of tunnel devices, one per line, `#` comments, `IP,hostname` same-line form supported. **Do not fill the collector's own node** (such as EasyTier Local rows, always online, causing permanent yielding) |

#### Jellyfin/Emby playback monitoring

| Option | Default | Description |
| --- | --- | --- |
| Monitor Jellyfin/Emby | Off | Automatically uses Jellyfin/Emby registered in MoviePilot media server settings, **no separate address/key needed**; unaffected by monitored host list |
| Unlimited address ranges | Empty | Single IPs, CIDR subnets, or `start-end` intervals, comma-separated. **Empty excludes intranet/local/link-local addresses by default** — home device playback does not trigger yielding; filling disables default exclusion, excluding only what you fill. **Note**: devices accessing through EasyTier/Tailscale may have `RemoteEndPoint` like `100.64.x.x` (default-excluded, yielding ineffective), requiring explicit rules excluding tunnel segments while leaving truly monitored device addresses out |
| Unlimited paths | Empty | Playback file paths containing any line do not yield, one per line (such as a music library path), Windows paths compatible |

Playback judgment has three elements: **video** (audio excluded), **not paused**, and **address and path not excluded**. Media server query failure ≠ no playback: if playback was previously confirmed, yielding holds at most 30 minutes, after which restore is no longer blocked.

#### Bandwidth yield strategy

| Option | Default | Description |
| --- | --- | --- |
| Yield method | Pause upload tasks | Choose one |
| Upload limit | 512 KB/s | Limit method only; 0 = unlimited upload (equal to yielding no bandwidth) |
| Download limit | 0 | Limit method only; 0 = unlimited download |

### 4. Configuration examples

**Example A: pure playback monitoring (simplest, no collector needed)**

```text
Enable plugin: on
Monitor Jellyfin/Emby: on
Downloaders: check qBittorrent
Monitored host list: (empty)
Communication key / API address / heartbeat / disconnect release: (all default or empty)
Yield method: global rate limit
Upload limit: 512
Detection/compensation period: */5 * * * * (if Jellyfin has MP Webhook configured)
```

**Example B: network device monitoring (collector needed, see Part 2)**

```text
Enable plugin: on
Detection method: Webhook push
Communication key: <SECRET in collector config.json>
Monitored host list:
  10.100.0.3
  MatePad Pro
Downloaders: check qBittorrent
Disconnect release: 60
Yield method: pause upload tasks
```

### 5. Verifying configuration effectiveness

1. Turn on "Check once immediately" and save; the details page should show status cards
2. Trigger-source test: connect a monitored device to the network / play a video on an external device
3. Observe: corresponding downloader tasks pause or limits take effect, notifications received
4. After ending: tasks restore and limits return (limit method original values verifiable in downloader UI)
5. Details page "Run phase" should show Jellyfin/Emby playing or yield maintenance in progress

### 6. Common questions

**Played but no yielding?**
- Check device IP on the details page "Jellyfin/Emby playback monitoring" card — if in default-excluded segments like 10.x / 100.64.x, fill explicit rules in "Unlimited address ranges"
- Confirm it is not audio (only video triggers)
- Confirm this Jellyfin/Emby is registered in MoviePilot media server settings (the form configuration area shows currently registered servers)

**Paused tasks never restore?**
- Check details-page run phase: collector disconnected → wait for collector recovery or confirm disconnect release triggered
- N pauses pending confirmation → records with unknown pause-request results; the plugin deliberately does not auto-restore, manual verification needed
- Tunnel host offline but family still watching video → by design; restore only after playback ends

**Want to exclude some resources (family watching cartoons without yielding)?**
Use "Unlimited paths" with media library paths.

**Pause method responds slowly?**
Newly uploading tasks wait for the next patrol period to pause; reduce "Detection/compensation period"; thousands of torrents should switch to limit method.

### 7. Performance and tuning

- Steady state (all offline and restore complete) has **zero downloader access**; collector side runs CLI every 2 seconds with constant overhead
- The only periodic load while online is patrol: **pause method about 0.25-0.7 seconds/1000 torrents** (bottleneck in qBittorrent generating APIs without disk reads; mechanical disks do not change averages, but single calls may take seconds when qBT is busy); **limit method constant 5-15 milliseconds, independent of torrent count**

| Torrent count | Recommended patrol period |
| --- | --- |
| < 1000 | `*/1 * * * *` |
| 1000-3000 | `*/2 * * * *` |
| 3000-10000 | `*/5 * * * *` |
| Limit method | Any period, constant overhead |

---

## Part 2: Collector deployment guide

Needed only for tunnel host monitoring. The collector runs on hosts able to execute tunnel commands (OpenWrt routers, NAS/VPS running EasyTier), converting node states into unified snapshots pushed to the plugin.

### Pre-deployment preparation

- EasyTier: know the absolute `easytier-cli` path; WireGuard: `wireguard-tools` installed
- MoviePilot API_TOKEN (Settings → Security → API key)
- root permission, interactive terminal; Python 3.8+; Ubuntu/Debian needs running systemd, ordinary Docker/WSL unsupported
- `tunnel_api.py` and installation scripts in the same directory; scripts download no code from the internet

### Installation

```sh
# Ubuntu / Debian
sudo sh "Tunnel API_install.sh"
# OpenWrt (root SSH)
sh "Tunnel API_install.sh"
```

The installer interactively asks: work method (webhook recommended / poll), collection driver (easytier / wireguard / jellyfin), CLI path, Webhook address, API_TOKEN, communication key (auto-generated), listen address/port (default `0.0.0.0:8080`), collection interval (default 2 seconds), keepalive interval (default 300 seconds). After installation it **outputs once in the terminal all parameters MoviePilot needs** (including current node lists for choosing monitored hosts).

Installation locations: Ubuntu/Debian `/opt/tunnel-api/`, OpenWrt `/etc/tunnel-api/`; configuration `config.json` (600) and seq state file `tunnel_api_state.json` (**do not delete**); service name `tunnel-api`.

### Management commands

```sh
# Ubuntu / Debian
sudo systemctl status tunnel-api
sudo journalctl -u tunnel-api -f
sudo systemctl restart tunnel-api
# OpenWrt
/etc/init.d/tunnel-api status
logread -e tunnel
/etc/init.d/tunnel-api restart
```

Restart the service after modifying `config.json`. Before long-term collector service stopping, disable or handle yielding on the plugin side first.

### Work method correspondence (both sides must match)

| Plugin detection method | Collector WORK_MODE | Required |
| --- | --- | --- |
| Webhook push (recommended) | `webhook` | Communication key, monitored hosts |
| Polling | `poll` | API address, monitored hosts |

### Troubleshooting

- **Push always fails**: first check MoviePilot logs for key mismatch prompts → verify SECRET consistency; then check plugin enabled and detection method Webhook push; finally curl-verify network connectivity
- **Push succeeds but no action**: search plugin logs for push-received-but-not-applied (seq rollback, mostly multiple collectors coexisting; keep only one); check downloader selection and monitored hosts; check mistaken collector own-node filling
- **Shows last detection failed, keeping current state**: tunnel service down/CLI path wrong/output format changed; check collector logs
- **WireGuard client online but shown offline**: add `PersistentKeepalive = 25` to client `[Peer]`
- **Downloaders paused without restoring**: confirm the collector still runs (disconnect release needs waiting duration); check details-page run phase

---

## Part 3: Operating principles (for AI/advanced users)

> This section describes plugin internal mechanisms. Giving this README to AI lets it accurately answer "why designed this way" and "is a phenomenon normal" questions.

### Overall architecture

```text
Tunnel host (collector) --state-change push--> Plugin core --online?--> Yield: pause upload / global limit
      |                                |
      +--keepalive resend every 300s (packet-loss fallback)--+--compensation checks: while online, additionally pause new upload tasks and retry failed operations
                                            (offline restore is not driven by it, but instantly by snapshots)
Jellyfin/Emby (MP built-in) --playback Webhook/periodic query--^  "or" relationship with tunnel judgment
```

**Keepalive**: the collector resends full state every 300 seconds, preventing push loss (plugin restart/network jitter) and serving as the plugin's collector-liveness basis.
**Compensation checks**: scans downloaders periodically only while online. Restore actions do not depend on it — host-offline pushes restore immediately on arrival; compensation only handles "additionally pausing new upload tasks while online" and "failed operation retries".
**Disconnect release**: from `max(last contact time, this round start)`, beyond `lost_release` minutes without valid snapshots → collector judged down, all yielding revoked, judgment set `lost`, re-judging by new snapshots after collector recovery. During playback yielding is kept, restoring after playback ends.
**Playback monitoring**: queries execute outside class-level locks (slow HTTP does not block tunnel detection), with "configuration generation + monotonic clock" dual gates preventing disorder; `sessions` three-state semantics — playing (any server yields), empty list (confirmed no playback), `None` (query failure ≠ no playback, yielding held at most 30 minutes).

### Protection mechanisms

1. Query failure / abnormal push format / key mismatch ≠ offline; always keep current state
2. Any host online or playback present keeps yielding; restore only when all explicitly offline with no playback
3. Only plugin-paused tasks restore: pause intent persists to `pending_hashes` first (crash-safe), ownership `paused_hashes` only after stop success; read-back confirmation after restore
4. Limits read original values and persist before modifying, clearing snapshots only after restore read-back consistency; read failure returns `None`, never treated as "unlimited"
5. Snapshot `seq` monotonic ordering: old versions rejected; same seq same content as resync; same seq different content rejected
6. Compensation-check triple authorization: this round synced + judgment-bound monitored list unchanged + judgment unexpired (max(heartbeat×2, 1800) seconds)
7. Dual authentication: host-layer `X-API-KEY` + plugin-layer `X-Tunnel-Secret` (constant-time comparison, empty-vs-empty not allowed)
8. Unconfirmable pause-request results (exceptions) → kept as "pending confirmation", **deliberately not auto-restored**, prompted once
9. State disk-write throttling: unchanged content not written; timestamp-only field changes write at most every 600 seconds
10. Multiple downloaders record independently (`downloaders[name]`), single-unit exception isolation; records bind downloader identities, continuing yielding while online after rebinding and restoring original downloaders offline

### State machine and judgment rules

Tunnel judgment `decision`: `online` / `offline` / `unknown` (unknown-state hosts exist) / `lost` (disconnect release) / `None` (unsynced).
Monitoring matching: configuration items and snapshot entries' IP (prefix length removed) or hostname **exactly equal, case-sensitive**; the first matching configuration item becomes that host's stable identity (IP changes do not reset notification cooldown).
Notifications: online edge detection + per-host independent 3600-second cooldown; offline does not notify; only successful sending consumes cooldown.

### Push protocol (third-party collectors)

- `POST /api/v1/plugin/TunnelYield/webhook`, headers `X-API-KEY` (MP API_TOKEN) + `X-Tunnel-Secret` (communication key)
- Message: `{"schema":1, "source":"easytier", "seq":<positive integer>, "timestamp":<seconds>, "peer_list":[{"ipv4":"10.100.0.2/24","hostname":"x","is_online":true}, ...]}`
- `seq` required, never rolling back on restart (number segments persistently reserved); `is_online` must be JSON boolean; `peer_list` non-empty containing all known nodes (offline as `false`; empty lists treated as failure)
- Response `{"success":true/false,"message":...}`; delivery = HTTP 200 with `success` strictly true; `success:true` only means received, not necessarily applied (seq rollback and similar cases have different messages)

### Adaptation extension

- **New tunnel types**: collectors inherit `TunnelProvider` implementing `collect()` (failure returns `None`, never impersonating "all offline"), register into `PROVIDERS`, reusing seq/keepalive/push/query common flows
- **New downloaders**: plugin side inherits `DownloaderAdapter` implementing 5 methods (`list_torrents/pause/resume/read_limits/write_limits`, failure returns `None`/throws), registering into `DOWNLOADER_ADAPTERS`

### Known limitations

- Downloader adapters built-in qBittorrent only; media monitoring Jellyfin/Emby only
- Playback monitoring does not judge session freshness (`LastPlaybackCheckIn`); zombie sessions left by client crashes may briefly false-report
- Unrecognized media types skip as "not playing" (not upgraded to query-unknown)
- Webhook push depends on MoviePilot V3 plugin dynamic APIs; old main programs should use polling mode
- poll work method and some protection strategies verified by simulated tests, without full real-environment regression
