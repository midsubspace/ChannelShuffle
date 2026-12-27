# ChannelShuffle AI development handoff

Firefox Manifest V3 extension. Current planned Build 3 version `0.1.0.3` is experimental. The original Mozilla Build 2 was version 0.1.0.2. Preserve Firefox add-on ID `channelshuffle@local.example` for all updates. Manifest requires `browser_specific_settings.gecko.data_collection_permissions.required = ["none"]`.

`content.js` handles channel-card discovery, bounded scrolling, shuffling, filtering, browser.storage.local queue state and navigation. `style.css` styles the in-page UI. The `csq` watch URL token limits automatic progression to queue-owned pages. No runtime dependencies, paid services or external developer-operated servers.

Workflow: increment manifest version for each build, commit all changes including experimental code, update changelog, roadmap and this handoff. Verify with local validation and GitHub Actions. Do not label stable, approved, signed or live tested without evidence.

Unlisted Mozilla signing requires repository secrets `AMO_JWT_ISSUER` and `AMO_JWT_SECRET`, which must never be committed.
