## Build 4 Experimental (0.1.0.4)

Automatic advancement defaults on; stop/repeat/reshuffle settings persist. Attempts YouTube internal player loadVideoById through Firefox wrappedJSObject, preserving existing fullscreen and playback settings where possible. If internal switching fails while fullscreen, stops rather than intentionally reloading. Outside fullscreen normal navigation is fallback. Visible player errors can skip forward after five seconds. Internal player API, ad detection, URL synchronization and end-of-queue behavior require live testing; no guarantee of fullscreen preservation.

# Roadmap
- Live-test channel discovery, autoplay and end-of-queue behavior.
- Improve Shorts/live detection and cross-tab discovery.
- Add cancellation, per-tab queues and timestamp resume.
- Add toolbar integration, automated DOM fixture tests and Mozilla signing.
- Mark stable only after live validation.
