# ChatGPT Recognition Enhancement

Uses the model configuration provided by the system AI assistant or the Agent Tokens management plugin to help recognize movie, TV, and music titles.

Each assisted recognition has a 180-second total budget, including model initialization, waiting for the response, and provider retries. On timeout the model request is cancelled; after the connection is reclaimed it returns a recognition failure without caching the failed result, and the host can continue with subsequent resources. This budget also applies to endpoints that keep responding slowly; an already-stuck legacy synchronous call requires upgrading the plugin and restarting MoviePilot to recover.

Before sending, known `[LoliHouse]` release-group tags and bracketed site cast/crew suffixes are removed; title, aliases, year, season/episode numbers, and audio/video and subtitle information are kept, and the original file name and cache key are not modified.

When the model returns empty candidates or empty text, the message notes it may be a safety-review refusal or an abnormal upstream response; a model refusal is only reported when the response explicitly contains a refusal or safety-block marker. These failures keep logs and call usage, are not written to the recognition result cache, and can be retried later.

With error notifications enabled, empty responses or refusals of the same kind send only one notification within five minutes, shared between movie/TV and music recognition. Other errors send notifications per the original configuration. Saving the plugin configuration resets the notification timer.
