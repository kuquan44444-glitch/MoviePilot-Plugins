# Site Auto Check-in

Choose separately which sites to check in to and which to simulate login for; "All" includes every current site on each run.

This version requires **MoviePilot v3.3.6 or later** and uses the site connection checks and structured notification templates provided by the main program.

With "Send notifications" enabled, "Optimize notification style" is on by default; turn that switch off to restore the original full plain-text style.
Rich text supports Telegram Rich Message, Feishu Markdown cards, Slack Block Kit, plus DingTalk, Discord, VoceChat, Synology Chat, WeCom smart robots, and QQ Bots with Markdown permission.
WeCom app mode and other unsupported channels keep the original plain text; insufficient QQ Markdown permission falls back automatically.
Notifications show the date and run statistics first, then group by failed, login-only, and confirmed success; sites to be executed next time carry a `↻` marker, and a retry marker does not mean check-in failed. All sites are shown, split into multiple messages automatically when a channel's single-message limit is exceeded.
The failed group is categorized by error meaning, and the success and login-only groups are merged by identical result reason; each category or reason is shown once with all corresponding sites listed below.
Failure summaries drop repeated action prefixes and merge synonymous errors and reasons attached by different entry points; the original errors are kept in full in the plugin details and plain-text notifications.
Telegram uses the main program's Rich Message summary table for statistics, with the failed group expanded directly and the login-only and success groups collapsible, and explanatory text shown as a footer. The plugin declares two notification types, `signin` and `login`, whose styles can be overridden by `notice.type` on the main program's notification template settings page.
Long names and results are shortened; full results remain in the plugin details.
Other channels and the notification center keep using the original full plain-text notification; with the style switch off, all channels return to the old style.

Results fall into three categories, counted separately in notifications:

* **Check-in succeeded**: the site returned an explicit completion state, a check-in reward, or a successful business result from its API.
* **Login succeeded, check-in unconfirmed**: login access is confirmed and can keep the account active; check-in completion is not certain and is not counted as check-in success.
* **Login or access failed**: login is not confirmed; the actual reason such as network, captcha, or expired login is kept.

Failure notification categories:

* **Cookie / Token / login-state problem**: expired credentials, login required, and unrecognized login state go in one group; an accompanying check-in entry 404 does not split into a new group. This title does not mean every site's Cookie is confirmed expired.
* **Site configuration missing**: site information, address, or Cookie / Token / API Key is not configured, and must not be mixed with configured-but-expired credentials.
* **Cloudflare protection verification failed**, **Captcha retrieval or verification failed**, **Network request timed out**, and **Network connection failed** are categorized separately, with synonymous errors merged.
* HTTP 403, 429, and 5xx map to access denied, rate limited, and site service error respectively; other HTTP errors keep their status code, and a lone 404 is not treated as a Cookie problem.
* Page or API parsing errors and unconfirmed results are categorized separately; unknown business errors stay grouped by their original reason and are not forcibly merged.

Explicit missing configuration or expired credentials take precedence over accompanying errors; "login state not recognized" alone does not override actual protection, captcha, network, non-404 HTTP, or page errors.
Categorization only affects the optimized notification summary; it does not rewrite execution results, history, Cookie auto-update events, or the basis for retry keywords.

When the check-in API returns 404, there is no login navigation, or the check-in result is unknown, the same site configuration is used to visit the home page or a dedicated login API to confirm login.
When the check-in page already has login credentials, the home page is not visited again. Sites that only offer simulated login are explicitly marked "check-in not executed".
HTTP 200, a disappearing check-in button, redirecting back to the check-in page, or text in scripts or hidden templates cannot by themselves prove check-in or login success.

For U2, the "query historical check-in information" form does not mean an answer is pending, and neither the top "checked in" navigation nor past reward records count as proof of completion today.
Success is confirmed only when the logged-in check-in page shows an explicit same-day completion message such as "Thank you, you have checked in today." with no pending answer parameters to submit.
Site announcements quoted in the discussion area containing the words "check-in failed" are not used as same-day evidence; a completion-message hit confirms success.
After a submission returns HTTP 200, the check-in page is read back to confirm regardless of any redirect script; if unconfirmed it retries every 1 second, at most two extra read-backs, without resubmitting the answer.
Answer parameters and answer buttons are read only from the actual answer form, avoiding historical-query buttons.

open.cd check-in uses the configured site address, keeps the CSRF fields and accompanying Cookie issued by the check-in page, then submits the six-digit captcha.
On submission failure the actual HTTP status and response summary or API error message are shown; "captcha not obtained" is only reported when captcha recognition fails.
Submitting again after already checking in today returns only `state=false` with no reason; this is confirmed as "already checked in today (API returned no reason)" and no longer counted as a check-in failure.

Sunny (sunnypt.top) no longer offers a web check-in entry in its new frontend; check-in is done through a separate API.
The configured site Cookie is first exchanged for a session accessToken, then today's status is queried and check-in submitted; already-checked-in and expired-token cases each get explicit results.

When no dedicated check-in handler matches and a Cookie is configured, the site's web check-in entry is still requested first; check-in is not skipped just because the main program supports API connection checks.
Only when there is no Cookie, or web check-in fails without confirmed login, are all API connection adapters provided by the main program reused to confirm login; standalone login tasks can also reuse this capability.
Current coverage includes M-Team and mTorrent-compatible sites, Zhuque and TNode-compatible sites, Yema, HD Dolby, HDArea, Rousi Pro, Qingtian, Zhuzhu, Milkie, and FluxTorrent-compatible sites.
API address, API Key / Token, UA, proxy, and timeout follow the MoviePilot site configuration; Zhuzhu is compatible with the long-lived access token in its Token.
Login verified only through the API shows "Login succeeded, check-in unconfirmed" and counts as login-only. If this round of API checks fails, the actual reason is kept directly and left for the next task to retry.
Ordinary web sites keep using Cookie; sites with a dedicated check-in API use the corresponding check-in handler.

When M-Team is configured with only an API Key, access is confirmed through the user profile API. With a browser Token configured, the check-in task keeps updating the access time.
When Yema is configured with only an API Key (AuthKey), login is confirmed through the open user API. With a Cookie configured, the original check-in API keeps being used.
Zhuque's API uses Cookie and CSRF sessions; the check-in task keeps the skill-release flow, and login fallback verifies through the current-user API.

M-Team's update-access-time API is requested at most once per round; after a failure, login can be verified independently through the configured API Key.
When ordinary sites fall back to login verification, identical errors in the original result are kept once and different failure reasons are merged in the details.
For sites selected for both check-in and login, the login task reuses this round's check-in and fallback verification results and saves login history, avoiding duplicate requests and result notifications.
Sites selected only for login still run normally and send login notifications; sites with unconfirmed check-in but confirmed login still do not count as check-in success.

Failed results without confirmed login are retried on the next task run, unrestricted by custom retry keywords.
Logged-in but check-in-unconfirmed counts as completing this round's visit, and the default "error|failed" keywords do not select it again.
Retry keywords can still additionally select other results; with no keywords entered, every selected site is re-executed each time as before.

The details page shows check-in status and login status separately: for login-only-confirmed sites, check-in shows unconfirmed and login shows success.
The two status tables use consistent column widths, with the "Today" heading and statuses left-aligned.
History saves actual returned results and login evidence and does not display "executed" as "checked in"; history keeps the most recent 14 days including today.
Old success records without saved verification results are marked as historical results unconfirmed, and old same-day records lacking an explicit result are re-executed for verification.

The check-in API's `success` still means only confirmed check-in; `data.signin_success` and `data.login_success` provide check-in and login status respectively.

haidan.cc uses a dedicated punch-in API: it first visits `signin.php` at the configured site address, then reads `index.php` with the Cookie, and confirms check-in success only when the page shows the "already punched in" button.

btschool check-in success appears only in the one-time credit message "You received X magic points for checking in today"; the plugin reads that message in the check-in response to confirm the result.

htpt.cc's "Checked in today ✓" can serve as the same-day completion state; a lone "checked in" in the calendar legend or history cannot confirm today's check-in.

PTZONE (ptzone.xyz) submits a POST check-in to `attendance.php` at the configured address, keeping Cookie, UA, proxy, and timeout configuration; it counts as success only when the returned page confirms both login and check-in completion.

AGSVPT (agsvpt.com) uses a dedicated check-in handler: it first reads `attendance.php`, submits a POST when the "Check in now" button appears, and confirms the result through check-in success or reward text.

M-Team (m-team) has no separate check-in API; it generates a signature through the frontend `updateLastBrowse` API and updates the access time to keep the account active: the browser login state must be entered in the site configuration's request headers (Authorization/Token), and after it expires you must log in to the site again to refresh it.

HDArea (hdarea.club) supports the official API from `3.0.8`: enter the site access token in the MoviePilot site **API Key** and enable the token's `user` permission to run `POST /api/v1/user/signin`. Simulated login uses `GET /api/v1/user/profile` and needs the `read` permission.
When an API Key is configured, neither check-in nor post-failure login confirmation uses Cookie; an API failure does not retry web check-in or count as check-in success.
Existing sites without an API Key keep using the original `sign_in.php` Cookie check-in.
