import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { SHOWRANK_VPK_PATHS, TOPBAR_VPK_PATHS } from "../src/gamebananaSources.js";
import { extractPanoramaLayoutSource } from "../src/source2ResourceReader.js";
import {
  TOPBAR_PLUS_LAYOUTS,
  TOPBAR_PLUS_STOCK_STYLE_PATHS,
  TOPBAR_PLUS_STOCK_STYLE_SHA256,
  TOPBAR_PLUS_UPDATED_STYLE_PATHS,
  topbarPlusUpdatedResources,
  updateTopbarPlusFiles
} from "../src/topbarPlusUpdate.js";
import { assertSubsequence, covers, lines, matchedPairs } from "./helpers/layoutLines.js";

const FIXTURES = new URL("./fixtures/layouts/", import.meta.url);
// Build 6947 stock styles compiled with sr2compiler (src/topbarPlusStyles.js).
const UPDATED_STYLE_SHA256 = {
  "panorama/styles/base/citadel_hud_top_bar.vcss_c": "b6f78232589b35b4270b85aee696cd31740b6060fbe12f20fda3c3fe54fd58c8",
  "panorama/styles/base/hud.vcss_c": "d833adf3b98ebd6a2b8275fb23d7177f4308e0a4cd3470ed4a95beef79c9e82a"
};
const LAYOUT_NAMES = {
  "panorama/layout/citadel_hud_top_bar.vxml_c": "citadel_hud_top_bar.xml",
  "panorama/layout/citadel_hud_top_bar_player.vxml_c": "citadel_hud_top_bar_player.xml"
};

// GameTracking prints include sources without the compiled "_c" suffix that the decompiled mod layouts keep.
function fixture(folder, name) {
  const xml = readFileSync(new URL(`${folder}/${name}`, FIXTURES), "utf8");
  return lines(folder.startsWith("stock_") ? xml.replace(/(src="s2r:\/\/[^"]+\.(?:vcss|vjs|vxml))"/g, '$1_c"') : xml);
}

for (const [path, name] of Object.entries(LAYOUT_NAMES)) {
  const updated = lines(TOPBAR_PLUS_LAYOUTS[path]);
  const tbp = fixture("topbar_plus_v5_xmas2", name);
  const stock6728 = fixture("stock_6728", name);
  const stock6905 = fixture("stock_6905", name);
  // Stock lines Valve changed or removed between build 6728 (the stock layouts Top Bar Plus v5.0xmas2 copied)
  // and build 6905, then the Top Bar Plus lines that are those stock lines.
  const keptIn6871 = new Set(matchedPairs(stock6728, stock6905).map(([i]) => i));
  const valveChanged = new Set([...stock6728.keys()].filter((i) => !keptIn6871.has(i)));
  const dropped = new Set(matchedPairs(tbp, stock6728).filter(([, j]) => valveChanged.has(j)).map(([i]) => i));

  test(`${name}: the update keeps every Top Bar Plus v5.0xmas2 line Valve did not change, in order`, () => {
    assert.ok(dropped.size > 0 && dropped.size === valveChanged.size, "every Valve change applies to a Top Bar Plus v5.0xmas2 line");
    assertSubsequence(updated, tbp.filter((line, i) => !dropped.has(i)), "Top Bar Plus v5.0xmas2");
  });

  test(`${name}: the update keeps every build 6905 stock line in order`, () => {
    assertSubsequence(updated, stock6905, "stock build 6905");
  });

  test(`${name}: the update adds nothing that neither Top Bar Plus v5.0xmas2 nor build 6905 has`, () => {
    for (const line of updated) {
      const known = tbp.some((source) => covers(line, source)) || stock6905.some((source) => covers(line, source));
      assert.ok(known, `unexpected line: ${line.text}`);
    }
  });
}

test("the top bar gets both rejuvenator countdowns: Valve's labels and Top Bar Plus's own timer", () => {
  const root = TOPBAR_PLUS_LAYOUTS["panorama/layout/citadel_hud_top_bar.vxml_c"];
  assert.equal(root.match(/class="rejuvTimerLabel"/g)?.length, 2);
  assert.match(root, /id="RejuvenationTimer"/);
});

test("the stale stock styles are replaced with the pinned build 6947 resources", () => {
  assert.deepEqual([...TOPBAR_PLUS_UPDATED_STYLE_PATHS].sort(), Object.keys(UPDATED_STYLE_SHA256).sort());
  const resources = topbarPlusUpdatedResources();
  for (const [path, sha256] of Object.entries(UPDATED_STYLE_SHA256)) {
    const bytes = resources.get(path);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), sha256, path);
    assert.equal(new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true), bytes.byteLength, `${path} header size`);
  }
});

test("the stock style that is still current passes through unchanged", () => {
  assert.deepEqual([...TOPBAR_PLUS_STOCK_STYLE_PATHS].sort(), Object.keys(TOPBAR_PLUS_STOCK_STYLE_SHA256).sort());
  for (const sha256 of Object.values(TOPBAR_PLUS_STOCK_STYLE_SHA256)) assert.match(sha256, /^[0-9a-f]{64}$/);
  for (const path of TOPBAR_PLUS_STOCK_STYLE_PATHS) {
    assert.ok(TOPBAR_VPK_PATHS.includes(path), `${path} is in the Top Bar Plus inventory`);
    assert.ok(!topbarPlusUpdatedResources().has(path), `${path} is not replaced`);
  }
});

test("the new item bar graph styles are shipped only by Top Bar Plus and not replaced", () => {
  for (const path of ["panorama/styles/citadel_hud_item_bar_graph.vcss_c", "panorama/styles/base/citadel_hud_item_bar_graph.vcss_c"]) {
    assert.ok(TOPBAR_VPK_PATHS.includes(path), path);
    assert.ok(!SHOWRANK_VPK_PATHS.includes(path), path);
    assert.ok(!topbarPlusUpdatedResources().has(path), path);
  }
});

test("updateTopbarPlusFiles replaces only the updated layouts and styles", () => {
  const encoder = new TextEncoder();
  const files = TOPBAR_VPK_PATHS.map((path) => ({ path, bytes: encoder.encode(`topbar:${path}`) }));
  const updated = new Map(updateTopbarPlusFiles(files).map((file) => [file.path, file.bytes]));
  const replaced = [...Object.keys(TOPBAR_PLUS_LAYOUTS), ...TOPBAR_PLUS_UPDATED_STYLE_PATHS];
  assert.deepEqual([...updated.keys()], TOPBAR_VPK_PATHS);
  for (const file of files) {
    if (replaced.includes(file.path)) assert.notDeepEqual(updated.get(file.path), file.bytes, file.path);
    else assert.equal(updated.get(file.path), file.bytes, file.path);
  }
  for (const path of Object.keys(TOPBAR_PLUS_LAYOUTS)) {
    assert.equal(extractPanoramaLayoutSource(updated.get(path)), TOPBAR_PLUS_LAYOUTS[path]);
  }
});

test("updateTopbarPlusFiles stops when Top Bar Plus lacks an updated resource", () => {
  const files = TOPBAR_VPK_PATHS.filter((path) => path !== "panorama/styles/base/hud.vcss_c").map((path) => ({ path, bytes: new Uint8Array(1) }));
  assert.throws(() => updateTopbarPlusFiles(files), /panorama\/styles\/base\/hud\.vcss_c/);
});
