# WeCom Trusted IP Helper (WeComIPGuard)

Automatically syncs dynamic public IPs to the **trusted IP whitelist** of WeCom applications, solving the `not allow to access from your ip` error when calling WeCom apps.

Public IPs on home broadband / mobile networks change from time to time, and manually updating trusted IPs in the WeCom admin console after each change is tedious. This plugin checks the IP periodically and writes it to all configured applications automatically once it changes.

## Features

- **Strict IPv4 validation**: uses only IPv4-specific endpoints and validates addresses themselves with `ipaddress`, filtering private / loopback / reserved addresses, never mistaking IPv6 or version numbers for IPs.
- **Low-CPU keepalive**: first sends one ordinary HTTP request to judge login state and merges `Set-Cookie` from the response back locally for renewal. The browser engine starts for rechecking only when the probe fails, using almost no CPU normally.
- **No missed sync**: when login state expires it does not skip silently but records a pending-sync marker; after login state recovers it backfills automatically.
- **Read-back verification after writing**: after writing each application, the configuration dialog is reopened and read back to confirm it really took effect.
- **Status dashboard**: the plugin details page directly shows current IP, login state, sync results, pending-sync state, and details.
- **Multiple Cookie sources**: CookieCloud, manual HeaderString, and built-in QR-code login (mobile verification code supported).

## Configuration

| Option | Description |
| --- | --- |
| Enable plugin | Master switch; checks IP once and syncs automatically after enabling |
| Check once immediately | Runs one check right after saving |
| Send notifications | Whether to push WeCom notifications |
| Debug logs | Outputs more detailed troubleshooting information |
| Overwrite existing IPs (append when off) | On: overwrite directly; off: append with semicolons |
| Get Cookie from CookieCloud | Pull WeCom Cookie from CookieCloud |
| WeCom application management URLs | **Required**, separate multiple with English commas |
| Auto-login after Cookie expiry | Enters QR-code login flow automatically after expiry |
| IP check period | Default `*/11 * * * *` |
| Cookie keepalive period | Default `*/5 * * * *` |
| Expiry notification period | Effective with auto-login off, default `0 * * * *` |
| HTTP timeout (seconds) | Default 15 |
| Browser timeout (seconds) | Default 180 |
| Manual Cookie (optional) | HeaderString format |
| Member ID to receive login QR code (optional) | Empty sends to all members |
| Custom IP source (optional) | Empty uses built-in sources |

Built-in IP sources:
- `https://ddns.oray.com/checkip`
- `https://ipv4.icanhazip.com`
- `https://v4.ipip.net`
- `https://ipinfo.io/ip`

## Usage tips

1. **First use**: fill in WeCom application management URLs and enable; the plugin checks once automatically, or click "Check once immediately" on the details page.
2. **Login state expired**: reply `#登录企业微信` (literal command) to the MoviePilot app to scan again.
3. **Mobile verification needed**: reply the verification code in `#123456` format.

### How to get application addresses

WeCom admin console → Application management → open any self-built application → the page address bar looks like:

```
https://work.weixin.qq.com/wework_admin/frame#/apps/modApiApp/0000000000000000
```

With multiple applications, separate them with English commas in "WeCom application management URLs".

## Dependencies

No extra Python dependencies. The browser engine `cloakbrowser` ships with the MoviePilot V3 runtime image.

## License

MIT
