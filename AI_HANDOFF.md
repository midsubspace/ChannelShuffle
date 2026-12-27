# ChannelShuffle AI development handoff

Repo: midsubspace/ChannelShuffle. Firefox Manifest V3. v0.1.0.3 Build 3 EXPERIMENTAL.

Stable Firefox add-on ID is `channelshuffle@local.example`: NEVER change for AMO updates. Mozilla requires `browser_specific_settings.gecko.data_collection_permissions.required=["none"]`. Runtime is free, dependency-free, local-storage-based.

Files: `content.js` handles channel scanning, shuffle, queue state and navigation. `style.css` styles the injected panel. `icons/` contains three branded PNGs. `tools/validate.mjs` checks JS syntax and manifest; `tools/package.mjs` makes unsigned ZIP with icons. `.github/workflows/validate.yml` tests/packages on push. `sign-unlisted.yml` manually submits to Mozilla using repository secrets AMO_JWT_ISSUER and AMO_JWT_SECRET. Never expose credentials or claim signing completed without evidence.

Issues: real YouTube DOM and playback not fully verified; scanning is limited; watched-state, durations, Shorts and livestreams are heuristic; YouTube autoplay can override next/last video. Queue storage index is persistent but playback time is not. Single playback tab suggested.

For each build: commit code, docs, changelog, handoff including experimental builds; verify CI and real behavior before stable status. Keep all resources free.
