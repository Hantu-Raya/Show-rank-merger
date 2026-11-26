import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { TOPBAR_VPK_PATHS } from "../src/gamebananaSources.js";
import { extractPanoramaLayoutSource } from "../src/source2ResourceReader.js";
import {
  TOPBAR_PLUS_LAYOUTS,
  TOPBAR_PLUS_STYLE_PATHS,
  topbarPlusUpdatedResources,
  updateTopbarPlusFiles
} from "../src/topbarPlusUpdate.js";
import { assertSubsequence, covers, lines, matchedPairs } from "./helpers/layoutLines.js";

const FIXTURES = new URL("./fixtures/layouts/", import.meta.url);
const LAYOUT_NAMES = {
  "panorama/layout/citadel_hud_top_bar.vxml_c": "citadel_hud_top_bar.xml",
  "panorama/layout/citadel_hud_top_bar_player.vxml_c": "citadel_hud_top_bar_player.xml"
};

// sr2compiler output for the build 6871 stock styles (GameTracking-Deadlock 77b862290a).
const STYLE_SHA256 = {
  "panorama/styles/base/citadel_hud_top_bar.vcss_c": "f0811df496f165bcabda860ab1ffd2ef8b660735a9a30ab9e9fc74d4c3d115bd",
  "panorama/styles/base/hud.vcss_c": "dc40213fc509a0ea16f13095fc81c0e833dab6e0f33130c2fb47cd91aa55e4a6"
};

// GameTracking prints include sources without the compiled "_c" suffix that the decompiled mod layouts keep.
function fixture(folder, name) {
  const xml = readFileSync(new URL(`${folder}/${name}`, FIXTURES), "utf8");
  return lines(folder.startsWith("stock_") ? xml.replace(/(src="s2r:\/\/[^"]+\.(?:vcss|vjs|vxml))"/g, '$1_c"') : xml);
}

for (const [path, name] of Object.entries(LAYOUT_NAMES)) {
  const updated = lines(TOPBAR_PLUS_LAYOUTS[path]);
  const v5 = fixture("topbar_plus_v5", name);
  const stock6728 = fixture("stock_6728", name);
  const stock6871 = fixture("stock_6871", name);
  // Stock lines Valve changed or removed between the build Top Bar Plus v5 copied and build 6871,
  // then the Top Bar Plus v5 lines that are those stock lines.
  const keptIn6871 = new Set(matchedPairs(stock6728, stock6871).map(([i]) => i));
  const valveChanged = new Set([...stock6728.keys()].filter((i) => !keptIn6871.has(i)));
  const dropped = new Set(matchedPairs(v5, stock6728).filter(([, j]) => valveChanged.has(j)).map(([i]) => i));

  test(`${name}: the update keeps every Top Bar Plus v5 line Valve did not change, in order`, () => {
    assert.ok(dropped.size > 0 && dropped.size === valveChanged.size, "every Valve change applies to a Top Bar Plus v5 line");
    assertSubsequence(updated, v5.filter((line, i) => !dropped.has(i)), "Top Bar Plus v5");
  });

  test(`${name}: the update keeps every build 6871 stock line in order`, () => {
    assertSubsequence(updated, stock6871, "stock build 6871");
  });

  test(`${name}: the update adds nothing that neither Top Bar Plus v5 nor build 6871 has`, () => {
    for (const line of updated) {
      const known = v5.some((source) => covers(line, source)) || stock6871.some((source) => covers(line, source));
      assert.ok(known, `unexpected line: ${line.text}`);
    }
  });
}

test("the top bar gets both rejuvenator countdowns: Valve's labels and Top Bar Plus's own timer", () => {
  const root = TOPBAR_PLUS_LAYOUTS["panorama/layout/citadel_hud_top_bar.vxml_c"];
  assert.equal(root.match(/class="rejuvTimerLabel"/g)?.length, 2);
  assert.match(root, /id="RejuvenationTimer"/);
});

test("the updated styles are the pinned build 6871 resources", () => {
  assert.deepEqual([...TOPBAR_PLUS_STYLE_PATHS].sort(), Object.keys(STYLE_SHA256).sort());
  const resources = topbarPlusUpdatedResources();
  for (const [path, sha256] of Object.entries(STYLE_SHA256)) {
    const bytes = resources.get(path);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), sha256, path);
    assert.equal(new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true), bytes.byteLength, `${path} header size`);
  }
});

test("updateTopbarPlusFiles replaces only the updated resources", () => {
  const encoder = new TextEncoder();
  const files = TOPBAR_VPK_PATHS.map((path) => ({ path, bytes: encoder.encode(`topbar:${path}`) }));
  const updated = new Map(updateTopbarPlusFiles(files).map((file) => [file.path, file.bytes]));
  const replaced = [...Object.keys(TOPBAR_PLUS_LAYOUTS), ...TOPBAR_PLUS_STYLE_PATHS];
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
