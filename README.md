# ChannelShuffle

Shuffle videos from your favorite YouTube channels into temporary randomized playback queues.

## Install for Firefox

[**Get ChannelShuffle on Mozilla Add-ons**](https://addons.mozilla.org/en-US/firefox/addon/channelshuffle/)

Free, experimental, and local-first. No external API keys or accounts required.

## Screenshots

![ChannelShuffle on a YouTube channel page](docs/screenshots/channel-shuffle.webp)

*Start shuffling videos from a YouTube channel using ChannelShuffle.*

![ChannelShuffle queue filters and playback controls](docs/screenshots/queue-controls.webp)

*Set queue size and filters, enable automatic advancement, hide the controls in fullscreen, and manage playback.*

![ChannelShuffle randomized queue scrolled to later videos](docs/screenshots/queue-list.webp)

*Browse the randomized playback queue, including later videos, without leaving the control panel.*

## Build 7 Experimental (0.1.0.7)

Normal-mode queue advancement now uses a real watch-page navigation to refresh YouTube metadata. Fullscreen retains Build 6 player switching; on exit, the current watch page is reloaded at the current timestamp, with playback preferences restored on a best-effort basis. A brief interruption is expected on exit. Fullscreen page metadata may remain stale until exit. User confirmed the Build 7 synchronization fix works. Broader testing remains pending.

## Build 6 Experimental (0.1.0.6)

Fix attempt for automatic advancement stuck at first video. Adds tab-scoped queue token, player ID verification, direct ended listener and 500 ms watchdog, bounded internal player retries and console diagnostics. Existing queues may require Resume once. Fullscreen fallback stops and retries rather than reloading; normal mode can navigate. User confirmed automatic advancement, fullscreen preservation and updated chapters; surrounding page metadata remained stale.

## Build 4 Experimental (0.1.0.4)

Build 5 Experimental (0.1.0.5): Added persistent Hide ChannelShuffle in fullscreen setting, enabled by default. Hides the entire interface without changing playback logic; restores it on exit. Live Firefox testing pending.


Automatic advancement defaults on; stop/repeat/reshuffle settings persist. Attempts YouTube internal player loadVideoById through Firefox wrappedJSObject, preserving existing fullscreen and playback settings where possible. If internal switching fails while fullscreen, stops rather than intentionally reloading. Outside fullscreen normal navigation is fallback. Visible player errors can skip forward after five seconds. Internal player API, ad detection, URL synchronization and end-of-queue behavior require live testing; no guarantee of fullscreen preservation.

Build 2 update: manifest version 0.1.0.2; Mozilla data collection declaration added. Signing and live testing pending.

## Original Build 1 documentation

## Install temporarily
Extract ZIP, open Firefox `about:debugging#/runtime/this-firefox`, click Load Temporary Add-on, select manifest.json. Temporary installation is removed when Firefox restarts. Persistent installation requires Mozilla signing on standard Firefox.

## Use
Open a YouTube channel's Videos tab, click ChannelShuffle in the bottom right, set filters, click Shuffle channel. Discovery scrolls for up to 60 iterations, stopping after four without new results. Queue playback uses regular watch URLs and a queue token. Resume restores the saved queue position, not video timestamp. Shorts and streams can be discovered on their respective tabs, not automatically across tabs. Watch progress is a visible-page heuristic, not account history. Unknown durations are excluded when a duration filter is active. No account playlists, external service, API key or fees.

## Limitations
Experimental DOM selectors and automatic advance are not live-tested. YouTube autoplay may compete with queue playback, especially at the final item. Browser autoplay policy may require manual play. Discovery is bounded and not guaranteed exhaustive. Queue is shared across tabs; use one playback tab. Live/premiere detection is heuristic. No cancellation during discovery. Queue persists locally until cleared or replaced.

## Validation
JavaScript syntax and manifest JSON checked; Build 7 has user-confirmed live testing; broader validation remains pending.
