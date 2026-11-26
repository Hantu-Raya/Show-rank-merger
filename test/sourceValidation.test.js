import test from "node:test";
import assert from "node:assert/strict";

import { SHOWRANK_RELEASES, SHOWRANK_VPK_PATHS, TOPBAR_SOURCE, TOPBAR_VPK_PATHS } from "../src/gamebananaSources.js";
import { detectShowrankEditionBySha256, findPathProblems, validateShowrankArchive, validateTopbarArchive } from "../src/sourceValidation.js";

test("Top Bar Plus is pinned to the GameBanana v5 file", () => {
  assert.deepEqual(
    [TOPBAR_SOURCE.fileId, TOPBAR_SOURCE.fileName, TOPBAR_SOURCE.size, TOPBAR_SOURCE.md5, TOPBAR_SOURCE.sha256, TOPBAR_SOURCE.vpkSha256, TOPBAR_SOURCE.archiveMember],
    ["1834013", "v5_top_bar_plus.zip", 170896, "06d9aabeee4ca8a5f2f53917671916c7", "9aeb1d73474640a0ef476ec82152dfc1622c94b842396d8c660ba40c539885f8", "5ee2c41f9ec1b1664d8858e84c0506c445d25a7bc7d1932b75cef2cf5a05ae67", "pak01_dir.vpk"]
  );
  assert.equal(TOPBAR_VPK_PATHS.length, 14);
});

test("ShowRank is pinned to the GameBanana v1.0.2 files", () => {
  assert.deepEqual(
    Object.entries(SHOWRANK_RELEASES).map(([editionId, release]) => [editionId, release.fileId, release.fileName, release.size, release.md5, release.sha256, release.vpkSha256, release.archiveMember]),
    [
      ["alert", "1905715", "showrank_barebones_v102.7z", 50345, "0489e27525b711d3dda678d37dd1a9a8", "8ea0cc8120aa240f8a2664d8d433cb79164466c49890e6e482a79e64f9de9848", "c2c4f12e78e8fd9c0c3a350649d3307064413afcbf61580b799ee2f078032751", "showrank_barebones_dir.vpk"],
      ["no_missing", "1905716", "showrank_barebones_no_missing_v102.7z", 46557, "7e7f2e06b61573c380daaa5e2f41b1b0", "1b929575f4e951b69d4c6f3220584bc3a52950357de785b4033d5f9c15406ee6", "253b45d11a13274a383665d7130b3f76d82adfbc25c049497a7f53829a555d26", "showrank_barebones_no_missing_dir.vpk"]
    ]
  );
  assert.equal(SHOWRANK_VPK_PATHS.length, 10);
});

test("the ShowRank archive hash decides the edition", () => {
  assert.equal(detectShowrankEditionBySha256(SHOWRANK_RELEASES.alert.sha256), "alert");
  assert.equal(detectShowrankEditionBySha256(SHOWRANK_RELEASES.no_missing.sha256), "no_missing");
  assert.equal(detectShowrankEditionBySha256("0".repeat(64)), "");
});

test("an unknown ShowRank archive is rejected before extraction with the expected file names", async () => {
  await assert.rejects(
    () => validateShowrankArchive({ name: "showrank_barebones_10_11.7z" }, new Uint8Array(16)),
    /not ShowRank v1\.0\.2.*showrank_barebones_v102\.7z.*showrank_barebones_no_missing_v102\.7z/
  );
});

test("a wrong Top Bar Plus archive is rejected before extraction with the expected file name", async () => {
  await assert.rejects(
    () => validateTopbarArchive({ name: "v40d_top_bar_plus.zip" }, new Uint8Array(TOPBAR_SOURCE.size)),
    /not Top Bar Plus v5.*v5_top_bar_plus\.zip/
  );
});

test("findPathProblems reports missing and unexpected paths after normalizing", () => {
  const files = [...TOPBAR_VPK_PATHS.slice(1), "panorama/scripts/extra.vjs_c"]
    .map((path) => ({ path: path.toUpperCase().replaceAll("/", "\\"), bytes: new Uint8Array() }));
  assert.deepEqual(findPathProblems(files, TOPBAR_VPK_PATHS), {
    missing: [TOPBAR_VPK_PATHS[0]],
    unexpected: ["panorama/scripts/extra.vjs_c"]
  });
  assert.deepEqual(
    findPathProblems(TOPBAR_VPK_PATHS.map((path) => ({ path, bytes: new Uint8Array() })), TOPBAR_VPK_PATHS),
    { missing: [], unexpected: [] }
  );
});
