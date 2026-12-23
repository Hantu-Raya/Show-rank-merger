import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { MERGED_LAYOUTS, MERGED_LAYOUT_PATHS } from "../src/mergedLayouts.js";
import { TOPBAR_PLUS_LAYOUTS } from "../src/topbarPlusUpdate.js";
import { assertSubsequence, covers, lines } from "./helpers/layoutLines.js";

const FIXTURES = new URL("./fixtures/layouts/", import.meta.url);
const LAYOUT_NAMES = {
  "panorama/layout/citadel_hud_top_bar.vxml_c": "citadel_hud_top_bar.xml",
  "panorama/layout/citadel_hud_top_bar_player.vxml_c": "citadel_hud_top_bar_player.xml"
};

function fixture(folder, name) {
  return readFileSync(new URL(`${folder}/${name}`, FIXTURES), "utf8");
}

for (const editionId of ["alert", "no_missing"]) {
  for (const path of MERGED_LAYOUT_PATHS) {
    const name = LAYOUT_NAMES[path];
    const merged = lines(MERGED_LAYOUTS[editionId][path]);
    const topbar = lines(TOPBAR_PLUS_LAYOUTS[path]);
    const showrank = lines(fixture(`showrank_v1_1_0_${editionId}`, name));
    const stock = lines(fixture("stock_6905", name));

    test(`${editionId} ${name} keeps every updated Top Bar Plus line in order`, () => {
      assertSubsequence(merged, topbar, "Top Bar Plus v5.0xmas2 (build 6905 update)");
    });

    test(`${editionId} ${name} keeps every ShowRank v1.1.0 line in order`, () => {
      assertSubsequence(merged, showrank, "ShowRank v1.1.0");
    });

    test(`${editionId} ${name} adds nothing that neither mod has, and nothing twice`, () => {
      for (const line of merged) {
        const mergedCount = merged.filter((other) => other.text === line.text && other.depth === line.depth).length;
        const topbarCount = topbar.filter((source) => covers(line, source)).length;
        const showrankCount = showrank.filter((source) => covers(line, source)).length;
        assert.ok(topbarCount + showrankCount > 0, `unexpected merged line: ${line.text}`);
        if (line.text === "</Panel>") {
          // Both mods can add panels at the same depth, so their closing tags add up: each mod's own plus the shared stock ones.
          const stockCount = stock.filter((source) => covers(line, source)).length;
          assert.equal(mergedCount, topbarCount + showrankCount - stockCount, `wrong number of ${line.text} at depth ${line.depth}`);
        } else {
          assert.ok(mergedCount <= Math.max(topbarCount, showrankCount), `merged layout repeats: ${line.text}`);
        }
      }
    });
  }
}

test("the 6905 mod_christmas_broker top bar panel is in the merged player layout exactly once", () => {
  for (const editionId of ["alert", "no_missing"]) {
    const player = MERGED_LAYOUTS[editionId]["panorama/layout/citadel_hud_top_bar_player.vxml_c"];
    assert.equal(player.match(/id="mod_christmas_broker"/g)?.length, 1, editionId);
  }
});

test("the merged root loads both scripts, and a player card runs only its ShowRank onload", () => {
  for (const editionId of ["alert", "no_missing"]) {
    const root = MERGED_LAYOUTS[editionId]["panorama/layout/citadel_hud_top_bar.vxml_c"];
    const player = MERGED_LAYOUTS[editionId]["panorama/layout/citadel_hud_top_bar_player.vxml_c"];
    assert.equal(root.match(/onload=/g)?.length, 1);
    assert.match(root, /\$\.TopbarRankHudRootLoaded\(&apos;topbar_root_onload&apos;\)/);
    assert.equal(root.match(/topbar_rank_hud\.vjs_c/g)?.length, 1);
    assert.equal(root.match(/showrank_barebones\.vjs_c/g)?.length, 1);
    assert.equal(root.match(/id="ShowRankBarebonesSettingsPage"/g)?.length, 1, "the top bar rank switch needs its settings page");
    assert.equal(root.match(/id="ShowRankBarebonesMatchSensor"/g)?.length, 1);
    assert.doesNotMatch(player, /<scripts>|\.vjs_c/);
    assert.equal(player.match(/onload=/g)?.length, 1);
    assert.match(player, /<CitadelHudTopBarPlayer [^>]*onload="[^"]*ShowRankBarebonesCardAdded\(card\);"/);
  }
});

test("only the alert edition carries the missing-enemy layout", () => {
  const alertPlayer = MERGED_LAYOUTS.alert["panorama/layout/citadel_hud_top_bar_player.vxml_c"];
  assert.match(alertPlayer, /ShowRankBarebonesMissingIndicator/);
  for (const path of MERGED_LAYOUT_PATHS) {
    assert.doesNotMatch(MERGED_LAYOUTS.no_missing[path], /MISSING|ShowRankBarebonesMissing|citadel_hud_game_announcements/);
  }
});
