## Build 7 Experimental (0.1.0.7)

Normal-mode queue advancement now uses a real watch-page navigation to refresh YouTube metadata. Fullscreen retains Build 6 player switching; on exit, the current watch page is reloaded at the current timestamp, with playback preferences restored on a best-effort basis. A brief interruption is expected on exit. Fullscreen page metadata may remain stale until exit. Live testing pending.

## Build 6 Experimental (0.1.0.6)

Fix attempt for automatic advancement stuck at first video. Adds tab-scoped queue token, player ID verification, direct ended listener and 500 ms watchdog, bounded internal player retries and console diagnostics. Existing queues may require Resume once. Fullscreen fallback stops and retries rather than reloading; normal mode can navigate. User confirmed automatic advancement, fullscreen preservation and updated chapters; surrounding page metadata remained stale.

## Build 4 Experimental (0.1.0.4)

Build 5 Experimental (0.1.0.5): Added persistent Hide ChannelShuffle in fullscreen setting, enabled by default. Hides the entire interface without changing playback logic; restores it on exit. Live Firefox testing pending.


Automatic advancement defaults on; stop/repeat/reshuffle settings persist. Attempts YouTube internal player loadVideoById through Firefox wrappedJSObject, preserving existing fullscreen and playback settings where possible. If internal switching fails while fullscreen, stops rather than intentionally reloading. Outside fullscreen normal navigation is fallback. Visible player errors can skip forward after five seconds. Internal player API, ad detection, URL synchronization and end-of-queue behavior require live testing; no guarantee of fullscreen preservation.

Build 2 update: manifest version 0.1.0.2; Mozilla data collection declaration added. Signing and live testing pending.

# Development handoff
Manifest V3 Firefox content script, no dependencies. content.js owns discovery, filtering, queue state and navigation; style.css scopes panel UI. Queue stored in browser.storage.local under channelShuffleQueue. The csq URL token restricts auto-advance to queue-owned pages. Preserve free/no-server architecture. Next priority: live Firefox testing and robust end-of-queue/autoplay handling. Do not claim stable or signed status until verified. Update changelog and build number for each release.
