# ChannelShuffle testing notes

## 2026-12-27: v0.1.0 Build 5 Experimental

The user reported that Build 5 works in Firefox. This confirms a successful user test, but does not independently verify every behavior, every YouTube layout, fullscreen persistence across automatic transitions, or compatibility with all Firefox versions.

Builds 4 and 5 were committed chronologically from the exact testing ZIPs. The binary PNG icons used by both builds were restored in a subsequent asset-sync commit to preserve a non-rewritten Git history.

GitHub Actions validation covers JavaScript syntax, manifest shape and packaging. Mozilla signing and full browser regression testing remain separate activities. Retain Experimental labeling until broader testing is complete.

## Builds 6 and 7 — December 27, 2026
Build 6: user confirmed automatic advancement, fullscreen preservation and chapter updates; surrounding metadata stale. Build 7: user reported the synchronization fix works. This is user-reported live testing, not independent comprehensive testing. Both builds remain experimental. Fullscreen metadata may remain stale until exit.
