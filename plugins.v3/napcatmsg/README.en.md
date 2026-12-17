# QQ Message Notifications (NapCat)

Through [NapCat](https://github.com/NapNeko/NapCatQQ) (OneBot11 implementation), fully takes over MoviePilot's QQ channel: pushes all MoviePilot message notifications to friend private chats or group chats, while receiving QQ messages as remote commands controlling MoviePilot, forming a two-way "notifications down + commands up" loop.

The plugin is for MoviePilot V3 (`system_version >= 3.0.0`).

## Features

| Feature | Description |
| --- | --- |
| Full notification forwarding | Takes over MoviePilot message notifications, supporting private-chat and group-chat broadcast |
| Message type filtering | Selective push by message type (subscription, download, organization, metadata scraping, and so on), private and group chats configurable separately |
| Targeted notifications | Linked with MoviePilot user notification settings; targeted push when hitting `qq_userid` / `qq_openid` (private) and `qq_group_openid` / `qq_group` (group) target keys |
| Image messages | Notifications carrying images send automatically as image message segments |
| @all members | Group broadcast can enable @all members |
| Remote commands | Receives QQ private/group messages and forwards them to the MoviePilot message chain for search, subscription, download, and other interactive commands |
| Group replies return to origin group | Commands initiated in group chats reply back to the origin group @-ing the initiator, never falling into private chat |
| @ activation mechanism | After configuring the bot QQ, group commands first need @bot activation; within session expiry no repeated @ is needed |
| Candidate list forwarding | Search/download candidate lists (media, torrents) reply as text to the initiating QQ user, supporting numeric selection |
| Report authentication | Supports OneBot11 standard `x-signature` HMAC-SHA1 signatures, Bearer/bare Token headers, and URL parameters |

## How it works

MoviePilot notification distribution has two paths; the plugin takes over each with mutually exclusive partitioning to avoid duplicate sending:

1. **Broadcast notifications**: message notifications without specified channels or QQ targeted destinations forward through the `NoticeMessage` event broadcast path to all configured private/group targets, filtered by message type.
2. **Module distribution**: the plugin declares `post_message`, `post_medias_message`, and `post_torrents_message` module methods, taking over `channel=QQ` targeted messages (interactive replies), per-user routed notifications carrying QQ target keys, and media/torrent candidate list messages.

Command recognition and execution are done by the MoviePilot message chain (`MessageChain`); the plugin only forwards messages.

## Prerequisites

- A usable MoviePilot V3 instance deployed.
- [NapCat](https://github.com/NapNeko/NapCatQQ) deployed (Docker recommended) with a bot QQ account logged in.
- Network reachability between MoviePilot and NapCat.

## Quick start

### Step 1: deploy and configure NapCat

1. Deploy NapCat and log in the bot QQ.
2. Enable the **HTTP server** in NapCat, recording the service address (such as `http://napcat:3000`) and AccessToken (optional, recommended).
3. Configure the **HTTP client** in NapCat:
   - Report address: `http://<MoviePilot address>/api/v1/plugin/NapCatMsg/report`
   - Report method: POST
   - Token: a custom value (optional, recommended), matching the plugin "Report token".

### Step 2: install the plugin

1. In MoviePilot "Settings → Plugins", add this plugin repository to the plugin marketplace:
   `https://github.com/gy520187/MoviePilot-Plugins`
2. Search "QQ Message Notifications" or "NapCat" in the plugin marketplace and install.
3. Open the plugin configuration page and enable "Enable plugin".

### Step 3: fill notification targets and test

1. In "NapCat service address", fill the NapCat HTTP service address (such as `http://napcat:3000`).
2. In "QQ numbers (private chat)" or "Group numbers (group chat)", fill notification targets, separated by English commas.
3. Enable "Test plugin (run immediately)" and save configuration.
4. The bot should receive a "QQ message notification test" message; receiving it means MoviePilot and NapCat are connected successfully.

## Configuration

### NapCat-side configuration

| Option | Description |
| --- | --- |
| HTTP server | NapCat network service; the plugin calls OneBot11 APIs through this address to send messages |
| AccessToken | NapCat HTTP service access token, matching plugin "AccessToken" |
| HTTP client | NapCat as HTTP client POSTs QQ message events to MoviePilot's plugin report endpoint |

### Plugin options

| Option | Description | Default |
| --- | --- | --- |
| Enable plugin | Master switch; when off, no messages send and no commands receive | Off |
| Test plugin (run immediately) | Sends one connectivity test message right after saving | Off |
| NapCat service address | NapCat HTTP service address, such as `http://napcat:3000` | `http://napcat:3000` |
| AccessToken (optional) | Token for calling NapCat HTTP APIs, matching the Token in NapCat network configuration; empty means no authentication | Empty |
| QQ numbers (private chat) | QQ numbers receiving notifications, separated by English commas | Empty |
| Group numbers (group chat) | Group numbers receiving notifications, separated by English commas | Empty |
| Group messages @all members | Whether group broadcast @-mentions all members | Off |
| Private-chat message types | Message type filtering for private targets; empty sends all types | All |
| Group-chat message types | Message type filtering for group targets, **empty follows private-chat settings** | Follows private chat |
| Enable two-way interaction | When on, receives QQ messages as remote commands controlling MoviePilot | Off |
| Report token (optional) | Token carried when NapCat HTTP client pushes messages, verifying report requests; matching the Token in NapCat HTTP client configuration | Empty |
| Interactive QQ numbers | Whitelist of QQ numbers allowed to send commands; empty allows all | All |
| Bot QQ number | Bot QQ number logged into NapCat; after configuring, group commands need @bot activation | Empty |
| Group session expiry seconds | Session validity after @ activation; after timeout, @bot again | 300 |

## Usage guide

### Receiving message notifications

- **Private-chat notifications**: fill notification-receiving QQ numbers in "QQ numbers (private chat)". All MoviePilot broadcast notifications send to that QQ's private session.
- **Group-chat notifications**: fill notification-receiving group numbers in "Group numbers (group chat)". Notifications send to corresponding group chats, with "Group messages @all members" available to remind everyone.
- **Message type filtering**: MoviePilot messages classify by type (such as subscription, download, organization). "Private-chat message types" and "Group-chat message types" control filtering scope for the two target types separately. Empty group-chat message types follow private-chat settings automatically.

### Remote command control

1. Enable "Enable two-way interaction".
2. (Optional) Limit command-executing QQ numbers in "Interactive QQ numbers"; empty allows all.
3. Fill "Report token" matching NapCat HTTP client configuration, and configure the HTTP client on the NapCat side with report address `http://<MoviePilot address>/api/v1/plugin/NapCatMsg/report`.
4. Send commands in private chat with the bot (such as a search command with a movie title); the MoviePilot message chain recognizes and executes commands, replying directly to the private session.

### Group interaction

After configuring "Bot QQ number", group commands need @bot session activation:

- First group command needs **@bot**, or **@all members** (treated as @bot).
- After activation, commands within "Group session expiry seconds" (default 300 seconds) need no further @.
- After timeout, @bot again to activate.
- Without "Bot QQ number" configured, pass-through compatibility remains: group commands trigger without @.

Group-initiated commands reply **back to the origin group @-ing the initiator**, never falling into private chat.

### Search/download candidate lists

After initiating search, subscription, download, and other interactions through QQ, media/torrent candidate lists returned by MoviePilot reply as text to the initiating session:

- Media candidate format: `number. Title (year) [rating]`
- Torrent candidate format: `number. Title [site] sizeGB seeders:count`

Reply with a number to select the corresponding candidate and complete the download loop.

## Security notes

- **Report token**: NapCat uses the report Token as the HMAC-SHA1 signature key (`x-signature` header); the plugin verifies per OneBot11 standards, also compatible with Bearer/bare Token headers and URL parameters. Ensure the Token in NapCat HTTP client configuration exactly matches plugin "Report token"; when unused, leave both sides empty.
- **Interactive list**: fill only your own QQ number in "Interactive QQ numbers" to avoid others sending commands to the bot.
- **AccessToken**: setting the token for calling NapCat HTTP APIs is recommended, preventing unauthorized bot API calls.
- The plugin only saves configuration values and never outputs token plaintext in logs.

## Troubleshooting

| Symptom | Possible cause and handling |
| --- | --- |
| Test message not received | Check "NapCat service address" reachability (NapCat and MoviePilot network connectivity); check "QQ numbers/group numbers" correctness; check MoviePilot logs for NapCat message send failures |
| Send failure: HTTP error code | NapCat HTTP service not enabled or AccessToken mismatch; confirm the Token in NapCat network configuration matches plugin "AccessToken" |
| Send failure: API returns error | Check OneBot11 API `retcode` and error information in logs; commonly message content risk-controlled, target QQ number nonexistent, or bot removed from group |
| Report authentication failure | Log prompts NapCat message report authentication failure: confirm NapCat HTTP client Token exactly matches plugin "Report token" (including case); or leave NapCat-side Token empty and clear the plugin report token |
| Group commands unresponsive | "Bot QQ number" configured but bot not @-mentioned; or session expired, needing @bot reactivation |
| Duplicate message sending | Check whether other QQ channel plugins (such as the official QQ bot module) are installed simultaneously causing channel competition; this plugin partitions broadcast and targeted paths mutually exclusively and normally does not duplicate |
| Cannot receive group command replies | Confirm group command messages carry group ID context; the plugin completes reply targets through active group sessions, falling back to private chat when sessions expire |

## Version history

| Version | Description |
| --- | --- |
| v1.5.0 | Separate group-chat message type configuration: new group-chat message type option; group targets filter by independent type sets, following private-chat settings when empty |
| v1.4.1 | Fixed group command replies falling into private chat: reply targets completed through active group sessions; group replies stay in origin groups @-ing initiators |
| v1.4.0 | Group @ activation and session expiry: new bot QQ number configuration; group commands first need @bot activation, no repeated @ within session expiry (default 300 seconds), @ again after timeout; @all members counts as @bot, pass-through compatibility without bot QQ configured |
| v1.3.0 | Group interaction replies return to origin groups: group message reports pass group ID as `original_chat_id` into the message chain; when host replies carry original session context, the plugin sends group messages @-ing initiators |
| v1.2.0 | Full QQ channel takeover: declares `post_message` module method, taking over `channel=QQ` targeted messages and QQ-target targeted push bound to user notification settings; event broadcast path converges to channel-less broadcast only, dual-path mutual exclusion eliminating duplicate sending |
| v1.1.5 | Candidate list forwarding: receives QQ-channel media/torrent candidate list messages, textualizes them, and private-replies to initiating users |
| v1.1.4 | Architecture adjustment: removed slash-command translation layer; the plugin only forwards messages, with command recognition and execution unified in the MoviePilot message chain |
| v1.1.3 | Slash-command compatibility: automatically maps V2-style `/search`, `/subscribe`, `/download`, `/resubscribe` to V3 interaction verbs |
| v1.1.2 | Fixed report authentication: verifies using the report Token as HMAC-SHA1 signature key (`x-signature` header) per OneBot11 standards |
| v1.1.1 | Report authentication enhancement: compatible with bare Token headers without Bearer prefix; authentication-failure logs output the authentication form carried by requests for troubleshooting |
| v1.1.0 | Two-way interaction added: receives QQ messages executing remote commands, supporting NapCat HTTP reports, report-token authentication, interactive user lists, and private targeted replies |
| v1.0.0 | First version: private/group notification sending through NapCat HTTP APIs, message type filtering, @all members, and image messages |

## Update and uninstall

- **Update**: click update when the MoviePilot plugin marketplace detects a new version; configuration is kept.
- **Uninstall**: after uninstalling, the plugin stops sending/receiving messages without affecting other MoviePilot features; the NapCat-side HTTP client report address can be cleaned up together.
