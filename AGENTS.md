# Repository Guidelines

## Product contract

This static Astro + React app merges two exact GameBanana downloads into one Deadlock VPK, entirely in the browser:

- Top Bar Plus v5: `v5_top_bar_plus.zip` (file 1834013).
- ShowRank v1.0.2, one of `showrank_barebones_v102.7z` (file 1905715, normal) or `showrank_barebones_no_missing_v102.7z` (file 1905716, no MISSING tags or ENEMY MISSING alert).

Top Bar Plus v5 copies stock game files from build 6728. The merge moves those copies onto the current game build (6871) with `src/topbarPlusUpdate.js`; the user still uploads the unchanged v5 zip. This project does not publish Top Bar Plus on its own.

The edition is detected from the ShowRank archive hash; there is no edition toggle. Output is `topbar_rank_barebones_dir.vpk` (normal) or `topbar_rank_barebones_no_missing_dir.vpk`. "Missing" always means missing enemies, never missing rank or API data.

## Build flow

1. `src/sourceValidation.js` checks each archive by exact size and SHA-256, extracts the pinned VPK member with 7z-wasm, checks the VPK SHA-256, and requires the exact path inventory from `src/gamebananaSources.js`.
2. `src/topbarPlusUpdate.js` replaces the two Top Bar Plus stock style copies (`panorama/styles/base/citadel_hud_top_bar.vcss_c`, `panorama/styles/base/hud.vcss_c`) with the bundled build 6871 resources in `src/topbarPlusStyles.js`.
3. `src/rankMerge.js` copies every other resource from both VPKs byte for byte. The only paths both mods may share are the two top bar layouts; any other shared path, a missing shared layout, or a duplicate path fails the merge.
4. The two shared layouts come from `src/mergedLayouts.js` (one pair per edition), compiled by `src/source2ResourceWriter.js`.
5. `src/vpkWriter.js` writes the output: 22 entries per edition.

There is no source compilation, Closure step, or network fetch of mod source in the page. Do not add one.

## Merged layouts

`src/mergedLayouts.js` holds the updated Top Bar Plus layout (`TOPBAR_PLUS_LAYOUTS` in `src/topbarPlusUpdate.js`) plus exactly the lines ShowRank v1.0.2 adds to the stock build 6871 layout. `test/fixtures/layouts/` holds the mod layouts decompiled (VRF 19.2) from the pinned VPKs and the stock layouts of builds 6728 (what Top Bar Plus v5 copied) and 6871 from GameTracking-Deadlock. `test/mergedLayouts.test.js` requires every line of both mods, in order and at the same depth, and nothing that neither mod has.

## Top Bar Plus update

`TOPBAR_PLUS_LAYOUTS` is a 3-way merge (`git merge-file`) of the v5 layout, stock 6728 and stock 6871: v5 plus Valve's changes, including Valve's rejuvenator countdown labels next to Top Bar Plus's own timer. `test/topbarPlusUpdate.test.js` requires every v5 line Valve did not change, every stock 6871 line, and nothing else. `src/topbarPlusStyles.js` holds the build 6871 `citadel_hud_top_bar.css` and `hud.css` compiled with the repo's sr2compiler (base64, pinned SHA-256 in the test); do not edit it by hand. `base/hud_paused.css` and the hero shop and pause layouts did not change upstream since 6728.

When Valve changes `citadel_hud_top_bar.xml`, `citadel_hud_top_bar_player.xml`, `citadel_hud_top_bar.css` or `hud.css`: add the new stock fixture, redo the 3-way merge, recompile the two styles, update the pins, then rebuild the merged layouts.

When either mod releases a new version: pin the new file in `src/gamebananaSources.js`, refresh the fixtures from the new VPKs, rebuild the merged layouts from them, and keep the tests passing. Support one version pair at a time.

## Editing rules

- Keep processing browser-only. Do not add a server or upload.
- Never edit the decompiled fixtures by hand; regenerate them from the pinned VPKs.
- Keep output file names and pinned hashes in `src/gamebananaSources.js` in sync with the tests.
- Do not edit ignored build output (`dist/`, `tmp-smoke/`) or dependencies.

## Verification

```bash
npm test                       # contracts: pins, inventories, merge policy, merged layouts
npm run build
npm run verify:release         # E2E: builds both editions from the real downloads into tmp-smoke/
```

`verify:release` downloads from GameBanana unless `TOPBAR_ARCHIVE`, `SHOWRANK_ARCHIVE` and `SHOWRANK_NO_MISSING_ARCHIVE` point to local copies. It checks that 18 resources are byte-identical to the sources, that the two Top Bar Plus styles are the bundled build 6871 ones, and that the two layouts are the merged ones, then writes both VPKs and `report.json`.

For UI changes, run the built site (`npx astro preview`) and confirm both uploads, wrong-file errors, the detected edition, build, and download. Whether the game loads the merged VPK is only proven in game.
