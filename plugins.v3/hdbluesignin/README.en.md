# HDBlue Forum Check-in

Uses a dedicated HDBlue forum check-in key to check in automatically in MoviePilot and view actual rewards, balance, and consecutive check-in records.

## Configuration

1. Open the [HDBlue forum](https://hdblue.cc) and create a device-dedicated key under "MoviePilot Check-in" in personal settings. The key is shown only once at creation and can be revoked at any time; do not use the forum password or OAuth client secret.
2. Search for and install "HDBlue Forum Check-in" in the MoviePilot plugin marketplace. Choose 1.x for V2 and 2.x for V3; the host selects the corresponding directory automatically. If not yet listed, keep the existing repository and add `https://github.com/wzxcom/MoviePilot-Plugins` as a third-party source.
3. Enter the `hdbmp_…` check-in key, enable "Test connection after saving", and save; after the correct account appears on the details page, enable automatic check-in.
4. Default is daily 08:30 Beijing time plus a 0-30 minute random delay. Cron supports the five-field format with timezone fixed to `Asia/Shanghai`, unaffected by the MoviePilot host timezone.

Options: check in immediately, catch up today's missed task after startup, notify on failure only / all results / off, and specify an HTTP/HTTPS proxy. With proxy off, environment proxies are not read; proxy account/password and the check-in key are both entered in password fields. When connection test and immediate check-in are both selected, only the connection test runs, and both switches reset automatically after saving.

## Behavior

- Web check-in and plugin check-in reuse the same forum record and reward rules. Repeated calls do not claim rewards twice; reward amount and check-in date are decided by the server.
- Connection tests only query account and status; opening plugin details only reads the local cache. Cache is isolated by key and plugin instance, and changing the key clears old account records.
- After a connection test ends, the original same-day pending-retry task is restored without increasing check-in attempt count; it is not restored when already checked in, the key is invalid, or the retry budget is exhausted. Scheduled tasks genuinely due during testing still run, but a standalone connection test does not create a check-in task out of thin air.
- Network failures retry automatically at most twice, at 10 and 30 minute intervals; forum rate limiting waits at least `Retry-After`. Automatic tasks run at most three rounds per day, and this budget persists across restarts.
- The forum rate-limit deadline is saved independently and cannot be bypassed across days, reloads, or manual operations; after cooldown only normal same-day tasks are processed, without restoring old-day catch-up check-ins.
- When a request times out and may already have checked in, the result is queried before deciding whether to retry. 401 pauses automatic requests, resuming after re-entering the key or a successful connection test; 403 stops this round's retries, and the next normal schedule still queries, supporting automatic recovery after the forum temporarily closes check-in.
- Startup catch-up targets only tasks whose scheduled time today has arrived. It does not catch up past days or consume catch-up cards; delays or retries crossing Beijing midnight cancel that task.
- Disabling the plugin clears pending tasks; after reload old tasks are invalid. Running HTTP requests have timeout bounds, and results from old configuration are not written into the new account cache.
- When disabled with no one-time operation, no background scheduler is created. Connection tests or immediate check-ins in disabled state release scheduler and worker threads automatically after ending (including failure).
- Recent execution records keep 30 days (at most 120 entries), details show the most recent 30; forum check-in history is at most 30 entries. Notifications go through MoviePilot's configured channels; the plugin sets up no separate push service.

## API and maintenance

Fixed service address: `https://hdblue.cc/api/integrations/moviepilot/v1`. Calls `GET /me`, `GET /check-in`, and `POST /check-in` (empty JSON object) with the Bearer key. It does not follow redirects, verifies the HTTPS certificate, and does not output request headers, keys, proxies, or raw server error bodies.

Successful protocol responses are `{code: 0, message, data}` with `data.protocolVersion=1`. `alreadyCheckedIn` indicates same-day check-in status at response time; `performedCheckIn` indicates whether this call performed check-in. Account, rewards, balance, consecutive check-ins, and history are all returned by the forum.

V2 / V3 use the same `core.py`, differing only in host log imports and plugin version. V3 uses the stable `app.sdk.logging` without depending on host internal module paths, with no extra Python dependencies. The marketplace entry `release:false` uses source installation and does not trigger plugin ZIP Release distribution.

Tests live in the repository's `tests/v2/hdbluesignin` and `tests/v3/hdbluesignin` and are not installed with the plugin. Both generations import through the production namespace and run in separate processes per generation. V3 host integration tests use the official backend, real base classes, temporary SQLite, clone loaders, and APScheduler, covering configuration persistence, retry recovery, service registration, and thread cleanup; only forum responses are mocked, with no production credentials or external network access. See the repository `tests/README.md` for how to run them; V2 compatibility tests do not replace real V2 installation acceptance.

Known hardening boundaries: response-size checks happen after reading the response, with no streaming size limit yet; connect/read timeouts are not an absolute total deadline for the whole request; if the verification GET after an uncertain POST result meets 429, its `Retry-After` is not yet fully propagated to the outer cooldown logic. Rate-limit handling for regular requests has regression coverage, but not all exception paths can be considered covered on that basis.
