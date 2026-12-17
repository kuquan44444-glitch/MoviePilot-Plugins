# Dynamic WeCom Trusted IP

Periodically takes the public IPv4 of MoviePilot's egress network and writes it into the "Trusted IP" whitelist of WeCom self-built applications; when login state expires it reminds administrators to scan again, without daily manual admin-console edits. Only ordinary HTTP requests are sent throughout, without starting any browser engine.

Requires **MoviePilot v3.2.9 or later** (login QR codes use the host's unified raw-image protocol).
This implementation provides V3 only; the `plugins.v2` one is the unmaintained 1.x historical version.

## What it solves

Self-built application trusted-IP whitelists reject server calls from unregistered addresses. After home broadband, lines, or container egress change IP, APIs go from usable to reporting `60020` unsafe access IP, while admin-console edits need manual watching. The plugin automates this: first comparing whether each application's current whitelist already contains this round's IP, submitting only when missing.

Writing submits only this one current IP, without reading other existing admin-console entries back for resubmission. If you also manually maintain other trusted addresses on the same application, first confirm the WeCom admin console's retention policy for such submissions before deciding whether to share that application.

## Resource usage

No browser: Playwright / Selenium are not loaded, Chromium-like engines are not started, and no headless processes or page caches are produced.
Only the host's built-in network SDK is used, with no extra dependency files in the plugin directory and nothing extra to install.

Normal overhead is one cron schedule plus one reused HTTP session. Default one round per 10 minutes; the table counts only **HTTP request counts**: public IP queried once per round, notifications one summary per round, details-page records merged into one group per round.

| Action | HTTP requests per round | Timeout |
| --- | --- | --- |
| Judge login state (fetch enterprise information once) | 1 | 10 seconds |
| Query current public IPv4 | 1 (stop on hit, next candidate only on failure) | 3 seconds |
| Read each application's trusted-IP list | Application count (WeCom reads per `app_id`) | 10 seconds |
| Write trusted IP | Applications missing the current IP (likewise submitted per `app_id`) | 15 seconds |

Reads and writes both submit per `app_id`, so counts follow application count; within one round public IP is queried once and shared by multiple applications.
When whitelists already contain the current IP, the round has only read requests (judge login state, query IP, read lists per application), without writing or notifications.

Memory keeps only a little state: the latest QR code image for delivery (not persisted, not in cache directories), this login's image access token (180-second expiry), and runtime data keeping only the latest 5 write results and one failure count. QR-scan waiting sits in a separate worker thread without blocking host event threads, exiting on login completion or timeout. Disabling the plugin cancels timers and closes sessions.

Logs likewise do not amplify: IP-fetch network jitter logs one entry, multi-application per-item verification details downgrade to debug, and multiple writes in one detection round merge into one details-page group.

## Implementation: admin HTTP APIs only

The plugin requests WeCom admin-console APIs through the host `app.sdk.network.RequestUtils`, with headers disguised as admin-page AJAX
(browser UA, `sec-ch-ua`, `x-requested-with: XMLHttpRequest`, `referer`), so traffic looks "browser-like" with no browser engine actually participating (overhead in the previous section).

Trusted IP is an admin-console application configuration item. This plugin does not take the CorpID / CorpSecret exchange for `access_token` open-API route, so the configuration page has only "Application ID" and "Detection period" required, without a Secret input;
instead one administrator QR scan exchanges a session Cookie (`wwrtx.sid`), written by the plugin into its own configuration after login.

APIs actually called are all under `https://work.weixin.qq.com/wework_admin/`:

- `wwqrlogin/mng/get_key` gets this login's `qrcode_key`; `wwqrlogin/mng/qrcode` gets the QR code image;
  `wwqrlogin/mng/check` polls mobile confirmation (unconfirmed within 30 seconds invalidates this attempt).
- `loginpage_wx` completes login with the QR-scan returned code; `redirect_uri` only points to the admin home `frame`.
- `mobile_confirm/confirm_captcha` submits 6-digit SMS verification codes; multi-enterprise accounts then choose enterprises through `login/choose_corp`.
- `contacts/party/cache` fetches enterprise information once to judge login state, the first step of each detection round.
- `apps/getCorpAppV2` reads applications' current trusted-IP lists; `apps/saveIpConfig` writes trusted IPs.

Costs stated clearly together: these are APIs admin pages use, and WeCom redesigns may break them as read/write errors requiring plugin updates; Cookies also expire, and the plugin reminds re-scanning by the "Login expiry and reminder rhythm" rules below without silently ignoring.

## First use

1. Turn on "Enable plugin" and fill **Application IDs** (multiple separated by English commas). Application IDs are the `app_id=` parameter at the end of application page URLs in the WeCom admin console.
2. Keep **Detection period** default `*/10 * * * *`, or change to your own 5-field cron as needed.
3. After saving, send `/update_wechat_ip` and scan the received QR code with a **WeCom account with administrator permission**.
4. After scanning, enter the 6-digit SMS verification code as prompted: numeric buttons, replying `/update_wechat_ip <code>`, or pressing "Direct input" then sending the code all work.
5. After successful login, the Cookie writes into plugin configuration automatically; later detection rounds maintain whitelists automatically without further attention.

"Check once immediately" is effective only this round: one detection executes about 3 seconds after saving, with the switch resetting automatically afterwards.

## Configuration

| Option | Required | Description |
| --- | --- | --- |
| Enable plugin | - | Disabling stops scheduling and cleans background sessions; not-logged-in reminders stop together |
| Detection period | Yes | 5-field cron, default `*/10 * * * *`; each round checks login state first, then IP |
| Application IDs | Yes | Comma-separated, processed in filled order with automatic deduplication; empty skips whitelist verification |
| IPv4 query APIs | No | Comma-separated, tried in order; empty or all invalid uses the built-in list |
| Check once immediately | No | Single execution after saving, without affecting cron period |

Built-in IPv4 query addresses: `myip.ipip.net`, `ddns.oray.com/checkip`, `ip.3322.net`,
`ipv4.ddnspod.com`, `ipv4.ip.mir6.com`. All failing logs one warning and returns to the built-in list.

The login Cookie (`wwrtx.sid`) is not shown on the configuration page and is written/updated by the QR-scan flow; do not manually edit that field in configuration files.

## What each detection round does

1. In login-expiry frequency-reduction periods, skip this round directly.
2. Verify login state: not logged in records one failure, reminding by the rhythm below after reaching the threshold.
3. Take current public IPv4; if unobtainable skip this round without writing empty values into whitelists.
4. Read whitelists per application, comparing whether this round's IP is already included.
5. Call write APIs per application only for applications missing that IP, summarizing results into **one** notification with success, partial-failure, and all-failure wording, listing application IDs on failure; when all already include it, no notification is produced, only one debug log.

Records keep at most the latest 5 write results (by application), shown on the details page by "Status / Application ID / Updated IP / Result / Update time";
multiple applications written in one detection share one timestamp and merge into one display group without per-second row splitting.

## Login expiry and reminder rhythm

After 3 consecutive login-expiry detections, frequency reduction begins: retry and remind only every 30 minutes, with counts clearing after login recovery.
Reminder delivery rules:

- First expiry specifies no channel, handed to the host for distribution by configured notification channels; in-app messages and aggregating notification plugins can all receive it.
- Later repeat reminders send individually to enabled notification channels; in-app (`Web` / `WebAgent`) appears only first, avoiding message-center accumulation of the same expiry prompt.
- Reminder wording is fixed as "WeCom login state expired; send /update_wechat_ip to get a QR code and log in again".

## QR code display across channels

- In-app pages (`Web` / `WebAgent`) render images directly with same-origin relative addresses, needing no extra configuration.
- Other channels have raw images uploaded uniformly by the host; when channels do not support image delivery, messages attach image links if externally accessible addresses are configured; with neither, prompts say "Open this plugin on the MoviePilot page to get the QR code".
- QR code image addresses look like `GET /api/v1/plugin/UpdateWeChatIp/img/{number}?t={token}`. Tokens issue at this login with 180-second validity; re-obtaining QR codes immediately invalidates old tokens, previous pending QR codes void together, and messages state "The previous pending QR code has expired; use this one".

## Commands and buttons

| Usage | Effect |
| --- | --- |
| `/update_wechat_ip` | Get login QR code |
| `/update_wechat_ip 扫码完成` (literal: scan complete) | When buttons are unavailable, declares scanning done and enters verification-code stage |
| `/update_wechat_ip 123456` | Directly submits 6-digit SMS verification code |
| Numeric buttons + backspace / clear / direct input / input done | Enter verification codes digit by digit in chat |

Text-input sessions time out in 120 seconds; when the host provides no text-input session API, the plugin prompts using numeric buttons or commands instead.

## External API

To correct whitelists immediately (such as in DDNS IP-change scripts), call the plugin API directly with the same authentication as main-program APIs:

```
POST /api/v1/plugin/UpdateWeChatIp/UpdateIP?ip=1.2.3.4
```

Only legal IPv4 is accepted, otherwise 400 returns. Responses give written application counts and `failed_app_ids`,
with write results entering details-page update records together.

## Common error reference

| WeCom return | Meaning and handling |
| --- | --- |
| `-3` / `-4` / `outsession` | Login expired; scan again |
| `60020` / `invalid ip` | Current egress IP untrusted, exactly the problem this plugin solves; repeated occurrence means Cookie expired or writes ineffective |
| `-80037` | Application ID nonexistent; check filled `app_id` |
| `-30001` | Parameter error, mostly abnormal application ID format |
| `-1` / `-80013` | WeCom-side busy or abnormal; wait for next-round retry |
| HTML page (N characters) | Redirected to login page, equivalent to login expiry |

## Common questions

- **IP changed but not updated**: first confirm logged in — without login nothing writes; then check application IDs filled and logs for missing application ID or public-IP fetch failure messages.
- **Fetched IP is not the expected egress**: query APIs reflect addresses containers actually connect out with. Multi-NIC, independent-egress containers, or proxy chains may differ; customize IPv4 query APIs pointing to services returning target addresses.
- **Multiple applications missed updates**: application IDs must all fill in the same option; write-failed applications appear in notifications and API `failed_app_ids` without reporting "success".
- **Can only some applications update**: yes, fill "Application IDs" with only those needing maintenance; other applications are unaffected.
- **Will the plugin change other admin settings**: only calls `saveIpConfig` submitting trusted IPs, without changing other application options.

## Permissions and data

The marketplace index sets this plugin's visibility level to super administrator; configuration pages, details pages, and commands are invisible to ordinary users.
Cookies and update records save in this plugin's own configuration and runtime data; QR code images keep only the latest in memory for delivery, without persisting, entering cache directories, or leaving browser/page cache residue.

## Version history

See "Version history" on the plugin details page.
