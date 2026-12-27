## Build 4 Experimental (0.1.0.4)

Automatic advancement defaults on; stop/repeat/reshuffle settings persist. Attempts YouTube internal player loadVideoById through Firefox wrappedJSObject, preserving existing fullscreen and playback settings where possible. If internal switching fails while fullscreen, stops rather than intentionally reloading. Outside fullscreen normal navigation is fallback. Visible player errors can skip forward after five seconds. Internal player API, ad detection, URL synchronization and end-of-queue behavior require live testing; no guarantee of fullscreen preservation.

## v0.1.0 Build 2 (Experimental)
- Add mandatory Mozilla no-data-collection declaration.
- Set manifest version to 0.1.0.2.
- No playback code changes.

# Changelog
## 0.1.0 Build 1 — Experimental
Initial channel discovery, random queue, visible-video filters, persistent queue, manual controls and experimental automatic advance.
