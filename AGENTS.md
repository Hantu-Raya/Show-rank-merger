# Repository Guidelines

## Product contract

This static Astro + React app merges two exact GameBanana downloads into one Deadlock VPK, entirely in the browser:

- Top Bar Plus v5.0xmas2: `v50xmas2_top_bar_plus.zip` (file 1949072).
- ShowRank v1.1.0, one of `showrank_barebones_v110.7z` (normal) or `showrank_barebones_no_missing_v110.7z` (no MISSING tags or ENEMY MISSING alert): files 1948436 and 1948435.

Top Bar Plus v5.0xmas2 copies stock game files at two builds: its stock layouts (`citadel_hud_top_bar.xml`, `citadel_hud_top_bar_player.xml`) are build 6728 plus Top Bar Plus edits (the player layout already has the 6905 `mod_christmas_broker` panel), and its stock styles (`base/citadel_hud_top_bar.css`, `base/hud.css`, `base/citadel_hud_item_bar_graph.css`) are exactly build 6905. Compared with build 6965 (GameTracking-Deadlock 7710b45d09), the first two styles are out of date (Valve changed them in 6938, and `hud.css` again in 6960), and the item bar graph style and both stock layouts are unchanged since 6905. The merge updates the layouts and those two styles with `src/topbarPlusUpdate.js` and passes the item bar graph style through; the user still uploads the unchanged v5.0xmas2 zip. This project does not publish Top Bar Plus on its own.

The edition is detected from the ShowRank archive hash; there is no edition toggle. Output is `topbar_rank_barebones_dir.vpk` (normal) or `topbar_rank_barebones_no_missing_dir.vpk`. "Missing" always means missing enemies, never missing rank or API data.

## Build flow

1. `src/sourceValidation.js` checks each archive by exact size and SHA-256, extracts the pinned VPK member with 7z-wasm, checks the VPK SHA-256, and requires the exact path inventory from `src/gamebananaSources.js`.
2. `src/topbarPlusUpdate.js` replaces the two Top Bar Plus stock layouts with the bundled build 6905 update, and `base/citadel_hud_top_bar.vcss_c` and `base/hud.vcss_c` with the bundled build 6965 styles (`src/topbarPlusStyles.js`). The item bar graph stock style (`TOPBAR_PLUS_STOCK_STYLE_SHA256`) and every other Top Bar Plus file pass through unchanged.
3. `src/rankMerge.js` copies every other resource from both VPKs byte for byte. The only paths both mods may share are the two top bar layouts; any other shared path, a missing shared layout, or a duplicate path fails the merge.
4. The two shared layouts come from `src/mergedLayouts.js` (one pair per edition), compiled by `src/source2ResourceWriter.js`.
5. `src/vpkWriter.js` writes the output: 23 entries per edition (15 Top Bar Plus + 10 ShowRank − 2 shared layouts).

There is no source compilation, Closure step, or network fetch of mod source in the page. Do not add one.

## Merged layouts

`src/mergedLayouts.js` holds the updated Top Bar Plus layout (`TOPBAR_PLUS_LAYOUTS` in `src/topbarPlusUpdate.js`) plus exactly the lines ShowRank v1.1.0 adds to the stock build 6905 layout (the 6905 `mod_christmas_broker` panel is in Top Bar Plus, stock and ShowRank, and appears once). `test/fixtures/layouts/` holds the mod layouts decompiled from the pinned VPKs (VRF 19.2 for ShowRank; Top Bar Plus v5.0xmas2 needs VRF 21.2) and the stock layouts of builds 6728 (what Top Bar Plus v5.0xmas2 copied) and 6905 from GameTracking-Deadlock. `test/mergedLayouts.test.js` requires every line of both mods, in order and at the same depth, and nothing that neither mod has.

## Top Bar Plus update

`TOPBAR_PLUS_LAYOUTS` is a 3-way merge (`git merge-file`) of the v5.0xmas2 layout, stock 6728 and stock 6905: v5.0xmas2 plus Valve's changes, including Valve's rejuvenator countdown labels next to Top Bar Plus's own timer. `test/topbarPlusUpdate.test.js` requires every v5.0xmas2 line Valve did not change, every stock 6905 line, and nothing else. `src/topbarPlusStyles.js` holds the build 6965 `citadel_hud_top_bar.css` and `hud.css` compiled with the repo's sr2compiler (base64, SHA-256 pinned in the test); do not edit it by hand. The `base/citadel_hud_item_bar_graph` copy is current stock and is not rewritten; `scripts/verify-release.mjs` checks its SHA-256 (`TOPBAR_PLUS_STOCK_STYLE_SHA256`). `base/hud_paused.css` and the pause layout did not change upstream since 6728. The v5.0xmas2 hero shop layout is stock build 6965 plus Top Bar Plus's edits. The item bar graph styles (`citadel_hud_item_bar_graph`) are only in Top Bar Plus and are copied.

When Valve changes `citadel_hud_top_bar.xml`, `citadel_hud_top_bar_player.xml`, `citadel_hud_top_bar.css` or `hud.css`: add the new stock fixture, redo the 3-way merge, check whether the Top Bar Plus style copies still equal the new stock (if they do not, bundle compiled styles again with the repo's sr2compiler and replace the pass-through), update the pins, then rebuild the merged layouts.

When either mod releases a new version: pin the new file in `src/gamebananaSources.js`, refresh the fixtures from the new VPKs, rebuild the merged layouts from them, and keep the tests passing. Support one version pair at a time.

## Editing rules

- Keep processing browser-only. Do not add a server or upload.
- Never edit the decompiled fixtures by hand; regenerate them from the pinned VPKs.
- File IDs live only in the `*_FILE_ID` constants at the top of `src/gamebananaSources.js` (`fileId` and links derive from them). A file pinned before its GameBanana upload uses `PENDING_UPLOAD` until the ID exists.
- Keep output file names and pinned hashes in `src/gamebananaSources.js` in sync with the tests.
- Do not edit ignored build output (`dist/`, `tmp-smoke/`) or dependencies.

## Verification

```bash
npm test                       # contracts: pins, inventories, merge policy, merged layouts
npm run build
npm run verify:release         # E2E: builds both editions from the real downloads into tmp-smoke/
```

`verify:release` downloads from GameBanana unless `TOPBAR_ARCHIVE`, `SHOWRANK_ARCHIVE` and `SHOWRANK_NO_MISSING_ARCHIVE` point to local copies. It checks that 19 resources are byte-identical to the sources (18 copied, 1 stock style with a pinned hash), that two styles are the bundled build 6965 ones, and that the two layouts are the merged ones, then writes both VPKs and `report.json`.

For UI changes, run the built site (`npx astro preview`) and confirm both uploads, wrong-file errors, the detected edition, build, and download. Whether the game loads the merged VPK is only proven in game.
