# Certificate Management

Deploy certificates manually, apply for certificates automatically with automatic renewal, and reload nginx automatically.

For users unfamiliar with certificate deployment, the whole "apply → deploy → renew" chain is brought into one plugin, with no manual acme.sh commands to type.

## Features

| Feature | Description |
| --- | --- |
| Manual deployment | Paste certificate and private-key PEM text; the plugin verifies the match, writes to disk, and reloads nginx |
| Automatic application | Enter domains and DNS credentials; the plugin calls acme.sh to complete DNS-01 issuance and deployment |
| Automatic renewal | Periodically calls acme.sh to check renewal and reloads nginx after success |
| Configuration check | Verifies configuration item by item and really calls the DNS provider API to validate credentials |
| Status view | Details page and dashboard show certificate domains, issuer, validity period, and remaining days (times in Beijing time) |
| DNS plugin download | One-click download of any provider's DNS plugin script from the official acme.sh repository |
| Credential field query | Parses provider scripts and lists the credential fields actually needed, covering all 198 providers |
| acme.sh installation | One-click download and install of acme.sh from the official repository; upgrades when already installed |

## Quick start

### Scenario 1: you already have a certificate and only want to deploy it

1. Open "Settings → Plugins → Certificate Management"
2. Paste the certificate content into "Certificate content (fullchain.pem)"
3. Paste the private-key content into "Private key content (privkey.pem)"
4. Click "Deploy certificate"

The plugin verifies that certificate and private key match and are not expired, then writes to `/config/certs/latest/` and reloads nginx. Verification failure rolls back automatically without breaking the existing certificate.

### Scenario 2: no certificate, apply automatically

1. Enter the **certificate domains**, such as `example.com`; write wildcards as `*.example.com`; separate multiple domains with English commas
2. Select or type the **DNS provider** (the dropdown accepts direct input; see "Provider support scope" below)
3. Fill in the **two credential inputs** (see "Credential entry" below)
4. If the provider is not in the built-in list, click "Download DNS plugin script"
5. **Click "Check configuration" to confirm everything is correct** (recommended; see "Configuration check" below)
6. Click "**Apply for certificate**" and wait 1-3 minutes for issuance and deployment

> All operations are done on the **configuration page**. The details page only shows current certificate status.

### Scenario 3: automatic renewal only

1. Enable "Enable plugin"
2. Confirm the "acme.sh directory" and "Certificate deployment directory" are correct
3. Keep the "Renewal check period" as `0 4 * * *` (daily at 4:00)

## Security notes

### Credential storage

DNS credentials are stored in **plain text** in the `plugininstance` table of the MoviePilot database (the same way all MoviePilot plugin configuration is stored). Therefore:

- **The database file itself must be treated as sensitive data**; do not commit it to Git or share it
- Use a **sub-account key with only DNS resolution permission**, not the main account key
- If a key leaks, rotate it immediately in the DNS provider console

### Access control

| Endpoint | Authentication requirement |
| --- | --- |
| Plugin configuration page (including credential echo) | Super administrator |
| `/status`, `/deploy`, `/issue`, `/renew`, `/dnsapi`, `/verify`, `/install`, `/credentials` | Logged-in user token (`bear`) |

**Public exposure risk**: if MoviePilot is exposed directly to the public internet without HTTPS, the login token may be intercepted in transit and then used to call plugin endpoints. Recommendations:

1. Always access through HTTPS (this plugin provides certificate management for exactly that)
2. Do not use weak passwords in public environments
3. Restrict source IPs through a reverse proxy when necessary

### Log redaction

When recording external command output, returning error details, and reading acme.sh logs, the plugin **automatically redacts** common credential fields:

```
Ali_Key=***          Ali_Secret=<redacted>
CF_Token=<redacted>
AccessKeyId=***      HUAWEICLOUD_Password=<redacted>
```

This covers variable names used by acme.sh DNS plugins, keeping credentials out of log files and UI messages.

> Note: redaction only covers logs the plugin itself produces. If you run acme.sh manually on the command line with `DEBUG=1`, credentials appear in terminal output.

## Configuration check

Clicking "Check configuration" on the configuration page checks **item by item** and stops immediately when any item fails, avoiding external requests in obviously wrong configurations.

### Check items

| Order | Check item | Description |
| --- | --- | --- |
| 1 | Certificate domains | Validate format, supporting wildcards and multiple domains |
| 2 | acme.sh | Check whether it is installed |
| 3 | DNS plugin script | Check whether `dnsapi/<provider>.sh` exists |
| 4 | Credential 1 | Check whether it is filled in |
| 5 | Provider connectivity | **Really calls the DNS provider API** to verify credentials |

### How connectivity checking works

acme.sh has no standalone credential-verification command, so the plugin loads acme.sh and the DNS plugin script directly and calls their `add` / `rm` functions:

1. Write a test TXT record to `_acme-challenge-verify.<your domain>`
2. Delete that record immediately
3. Credentials are judged valid only when both steps succeed

The test record uses the fixed `_acme-challenge-verify` subdomain and **does not affect your real domain resolution**.

### Example check results

All passing (example output text follows the plugin UI language):

```
[OK] 证书域名: 共 1 个域名，格式正确
[OK] acme.sh: 已安装
[OK] DNS 插件脚本: dns_ali.sh 已就绪
[OK] 凭据 1: Ali_Key（AccessKey ID）已填写
[OK] 服务商连通性: 凭据有效，服务商连接正常
结论: 配置检测通过，可以申请证书
```

Credential errors give troubleshooting directions:

```
[FAIL] 服务商连通性: 凭据验证失败：无法确认凭据有效性。常见原因：
① 凭据填写错误或已失效；
② 该凭据没有对应域名的 DNS 解析权限；
③ 域名未托管在当前 DNS 服务商。
```

> Some providers (such as Alibaba Cloud) do not return a specific error code for wrong credentials; the plugin then gives the generic troubleshooting advice above.

## Credential entry

The plugin splits credentials into **two independent inputs**, avoiding hand-written `KEY=VALUE` format errors. Entered values are mapped automatically to the variable names acme.sh expects.

### Alibaba Cloud example

| Input | What to enter |
| --- | --- |
| Credential 1 | AccessKey ID, shaped like `LTAI5tExampleKeyId0000` |
| Credential 2 | AccessKey Secret |

The plugin converts them automatically to `Ali_Key` and `Ali_Secret` for acme.sh.

> Use a **sub-account key with only DNS resolution permission**, not the main account key.

### Querying credential fields

Different providers need different credential fields; click "**Query which credentials the current provider needs**" on the configuration page:

```
dns_cf 需要 5 个凭据字段

1. CF_Token
2. CF_Account_ID
3. CF_Zone_ID
4. CF_Key
5. CF_Email

按顺序填入下方两个输入框；
超过两个字段时，其余字段请写入脚本的 account.conf。
```

The plugin **parses the provider script directly** for accurate field names, covering all 198 acme.sh providers. Scripts not yet downloaded are downloaded automatically.

> Most providers need only 2 fields, entered in the two inputs below. Some providers (such as Cloudflare and Huawei Cloud) support multiple authentication methods and list all optional fields; fill in the ones for your method.

## Provider support scope

**acme.sh officially supports 198 DNS providers**; the plugin's built-in list is only common shortcuts, **not a capability limit**.

### Using a provider outside the built-in list

1. **Type the script name directly** in the "DNS provider" dropdown, such as `dns_xxx`
2. Click "Download DNS plugin script"; the plugin pulls it from the official acme.sh repository
3. Click "Query which credentials the current provider needs" to confirm field names
4. Fill in the credential inputs per the query result

### Manually confirming credential field names

To check yourself, open the script and search for `_readaccountconf_mutable`:

```bash
grep -E "_readaccountconf_mutable" /config/acme.sh/dnsapi/dns_xxx.sh
```

For example, the Alibaba Cloud script outputs `Ali_Key` and `Ali_Secret`, so credential 1 takes the AccessKey ID and credential 2 the AccessKey Secret.

> Unlisted providers use the generic field names `KEY1` / `KEY2`; manually confirm whether they match the variable names the script expects.

### Finding script names

See the full list in the `dnsapi` directory of the acme.sh repository:

```
https://github.com/acmesh-official/acme.sh/tree/master/dnsapi
```

## Prerequisites

The plugin depends on **acme.sh** and **openssl**. openssl usually ships with the image, and acme.sh can be **installed in one click from the plugin UI**:

> Open the plugin configuration page and click "**One-click install / upgrade acme.sh**".
> The plugin downloads the script from the official acme.sh repository and creates the needed directories; when already installed it upgrades while keeping existing account and certificate configuration.

For manual installation (for example offline environments):

```bash
# get.acme.sh direct connection may be reset; use the GitHub API instead
mkdir -p /config/acme.sh/data /config/acme.sh/dnsapi
curl -sL -H "Accept: application/vnd.github.raw" \
  "https://api.github.com/repos/acmesh-official/acme.sh/contents/acme.sh?ref=master" \
  -o /config/acme.sh/acme.sh
chmod +x /config/acme.sh/acme.sh
```

DNS plugin scripts can likewise be downloaded in one click from the plugin UI, with no manual operation.

> The plugin automatically detects whether acme.sh and DNS plugins exist and gives explicit prompts when missing.

### Installation behavior

| Scenario | Behavior |
| --- | --- |
| Not installed | Download the main script and create the `acme.sh`, `data`, `dnsapi` directory structure |
| Already installed | Back up, upgrade to the latest version, delete the backup after success |
| Downloaded content invalid | Roll back automatically to the original version without breaking the acme.sh in use |
| Network failure | Return an explicit error message; original files stay unchanged |

## Options

| Option | Default | Description |
| --- | --- | --- |
| Enable plugin | Off | The renewal scheduled task is registered only when enabled |
| Send notifications | On | Deployment/application/renewal result notifications |
| Renewal check period | `0 4 * * *` | cron expression |
| acme.sh directory | `/config/acme.sh` | acme.sh installation location |
| Certificate deployment directory | `/config/certs/latest` | Certificate file output location |
| Certificate domains | Empty | Separate multiple domains with English commas |
| DNS provider | Alibaba Cloud | Select or type a script name directly |
| Credential 1 | Empty | Key / ID / Token |
| Credential 2 | Empty | Secret / Token |
| Key type | EC 256-bit | Supports EC 256/384, RSA 2048/4096 |

## How it works

### Manual deployment flow

```
Paste PEM → normalize line endings → back up old certificate → write new certificate
  → openssl verifies certificate/private-key match → verify not expired
  → pass: reload nginx | fail: roll back old certificate
```

### Automatic application flow

```
Verify domains/credentials → check acme.sh and dnsapi script
  → map credential field names per provider (such as Ali_Key / Ali_Secret)
  → acme.sh --issue --dns <provider> --domain <domain>
  → acme.sh --install-cert outputs to the deployment directory
  → reload nginx
```

### Automatic renewal flow

```
acme.sh --cron (internally judges renewal need by ARI window)
  → read remaining certificate days
  → remaining < 20 days: alert
  → output contains Cert success/Installing: reload nginx and notify
  → otherwise: log only
```

## Notifications

| Title | Trigger |
| --- | --- |
| [Certificate Management] Deployment succeeded | Manual deployment completed |
| [Certificate Management] Application succeeded | Automatic application completed |
| [Certificate Management] Renewal succeeded | Renewal completed and nginx reloaded |
| [Certificate Management] Renewal problem | Remaining validity still < 20 days after renewal |
| [Certificate Management] Execution failed | acme.sh does not exist |
| [Certificate Management] Execution timed out | Command execution exceeds 600 seconds |
| [Certificate Management] Execution error | External command cannot be started |
| [Certificate Management] Status error | Certificate validity cannot be read |
| [Certificate Management] Reload failed | nginx verification or reload failed |

When renewal time has not arrived, **no notification is sent**, avoiding daily disturbance.

## Plugin API

| Path | Method | Description |
| --- | --- | --- |
| `/status` | GET | Query current certificate status |
| `/deploy` | POST | Deploy a certificate manually; body passes `cert` and `key` |
| `/issue` | POST | Apply for a certificate automatically; body may override `domain`, `dns_provider`, `dns_key`, `dns_secret` |
| `/renew` | POST | Run one renewal check immediately |
| `/dnsapi` | POST | Download a DNS plugin script; body passes `provider` |
| `/verify` | POST | Check configuration; body may override `domain`, `dns_provider`, `dns_key`, `dns_secret` |
| `/install` | POST | One-click install or upgrade acme.sh |
| `/credentials` | POST | Query credential fields a provider needs; body passes `provider` |

## Troubleshooting

| Symptom | Cause | Action |
| --- | --- | --- |
| Message `acme.sh 不存在` (acme.sh does not exist) | acme.sh not installed | Click "One-click install / upgrade acme.sh" on the configuration page |
| Message `缺少 DNS 插件` (DNS plugin missing) | Corresponding dnsapi script not downloaded | Click "Download DNS plugin script" |
| Message `服务商不存在` (provider does not exist) | Script name misspelled | Confirm the correct script name in the acme.sh repository |
| Check reports invalid credentials | Wrong credentials or no permission | Verify credentials and confirm DNS permission for the domain |
| Message `证书与私钥不匹配` (certificate and private key do not match) | Pasted content does not pair up | Confirm certificate and private key come from the same set |
| Message `证书已过期` (certificate expired) | The certificate itself has expired | Re-apply or replace the certificate |
| Application fails with credential error | AccessKey expired or insufficient permission | Update credentials |
| Application fails with unset variable | Credential field names do not match the provider | Check the script's `_readaccountconf_mutable` for field names |
| Remaining validity keeps decreasing | Renewal is not succeeding | Check acme.sh output in the MoviePilot log |
| Notification not received | Notification channel not configured | Check "Settings → Notifications" |
| Plugin list does not show it | Configuration snapshot not refreshed | Restart the MoviePilot process |

### Viewing logs

```bash
# Plugin execution log (search term is the literal log tag)
grep "证书管理" /config/logs/moviepilot.log | tail -20

# View certificate validity
openssl x509 -in /config/certs/latest/fullchain.pem -noout -subject -dates

# View the certificate actually in effect online
echo | openssl s_client -connect your-domain:port -servername your-domain 2>/dev/null \
  | openssl x509 -noout -subject -dates
```

## Notes

1. **DNS verification is required**: port 80 inside the container is usually taken over by an external reverse proxy, so HTTP-01 does not work.
2. **The certificate directory must match the nginx configuration**: the MoviePilot image uses `/config/certs/latest/` by default; if your nginx uses another path, update the plugin configuration to match.
3. **Do not delete `/config/acme.sh`**: it stores the ACME account and DNS credentials; deleting it requires reconfiguring.
4. **Multiple domains do not need multiple plugins**: one acme.sh instance can manage multiple certificates, and `--cron` renews them all.
5. **Credential security**: DNS credentials are stored in plugin configuration; use least-privilege sub-account keys.
6. **Unlisted providers**: generic field names `KEY1`/`KEY2` are used; confirm the variable names the script expects yourself.
