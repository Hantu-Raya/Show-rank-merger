import test from "node:test";
import assert from "node:assert/strict";

import { gamebananaLinks, PENDING_UPLOAD, SHOWRANK_RELEASES, SHOWRANK_VPK_PATHS, TOPBAR_SOURCE, TOPBAR_VPK_PATHS } from "../src/gamebananaSources.js";
import { detectShowrankEditionBySha256, findPathProblems, validateShowrankArchive, validateTopbarArchive } from "../src/sourceValidation.js";

test("Top Bar Plus is pinned to the Top Bar Plus v5.0xmas file", () => {
  assert.deepEqual(
    [TOPBAR_SOURCE.fileId, TOPBAR_SOURCE.fileName, TOPBAR_SOURCE.size, TOPBAR_SOURCE.md5, TOPBAR_SOURCE.sha256, TOPBAR_SOURCE.vpkSha256, TOPBAR_SOURCE.archiveMember],
    ["1928684", "v50xmas_top_bar_plus.zip", 181494, "bbfc9e34ea582616bfbf46a9a52f6314", "30e50c03f8ffa01a4650cf76f9a69e8c586588702728210d604548811bcf7d8e", "24aa8120d8bcfdb098910b994566dc392bf281065812d941be0bcb16c9f57288", "pak01_dir.vpk"]
  );
  assert.equal(TOPBAR_VPK_PATHS.length, 15);
});

test("ShowRank is pinned to the ShowRank v1.1.0 files", () => {
  assert.deepEqual(
    Object.entries(SHOWRANK_RELEASES).map(([editionId, release]) => [editionId, release.fileId, release.fileName, release.size, release.md5, release.sha256, release.vpkSha256, release.archiveMember]),
    [
      ["alert", PENDING_UPLOAD, "showrank_barebones_v110.7z", 52785, "4053f0b4b7bba18093dd71cd807f1de6", "8cbdb8f8c19423d84da8e84f6266d21eeacb8d3eaa6b7c7bc8e281e8aa13ba6c", "651fd47112fd0819c78eb5b2aba9a2c00f1153c4f47ddbbbd320ca64be1e17e9", "showrank_barebones_dir.vpk"],
      ["no_missing", PENDING_UPLOAD, "showrank_barebones_no_missing_v110.7z", 50982, "32add54eb13ae07c1f1fd4e5c7d5b109", "31bb09d9a93dffef8a3280fd934febdba1110ad20d008b732c773e51ece8cc46", "37cf7e3935f0555a6a7a12e735861d43754e5d9305247d828cb84c9b455e7dd1", "showrank_barebones_no_missing_dir.vpk"]
    ]
  );
  assert.equal(SHOWRANK_VPK_PATHS.length, 10);
});

test("modUrl and downloadUrl follow fileId, and a pending upload links the mod page only", () => {
  const sources = [["623518", TOPBAR_SOURCE], ["681028", SHOWRANK_RELEASES.alert], ["681028", SHOWRANK_RELEASES.no_missing]];
  for (const [modId, source] of sources) {
    if (source.fileId === PENDING_UPLOAD) {
      assert.equal(source.modUrl, `https://gamebanana.com/mods/${modId}`, source.label);
      assert.equal(source.downloadUrl, "", source.label);
    } else {
      assert.match(source.fileId, /^\d+$/, source.label);
      assert.equal(source.modUrl, `https://gamebanana.com/mods/download/${modId}#FileInfo_${source.fileId}`, source.label);
      assert.equal(source.downloadUrl, `https://gamebanana.com/dl/${source.fileId}`, source.label);
    }
  }
});

test("gamebananaLinks derives both URLs from a real file ID", () => {
  assert.deepEqual(gamebananaLinks("681028", "1905715"), {
    modUrl: "https://gamebanana.com/mods/download/681028#FileInfo_1905715",
    downloadUrl: "https://gamebanana.com/dl/1905715"
  });
});

test("the ShowRank archive hash decides the edition", () => {
  assert.equal(detectShowrankEditionBySha256(SHOWRANK_RELEASES.alert.sha256), "alert");
  assert.equal(detectShowrankEditionBySha256(SHOWRANK_RELEASES.no_missing.sha256), "no_missing");
  assert.equal(detectShowrankEditionBySha256("0".repeat(64)), "");
});

test("an unknown ShowRank archive is rejected before extraction with the expected file names", async () => {
  await assert.rejects(
    () => validateShowrankArchive({ name: "showrank_barebones_10_11.7z" }, new Uint8Array(16)),
    /not ShowRank v1\.1\.0.*showrank_barebones_v110\.7z.*showrank_barebones_no_missing_v110\.7z/
  );
});

test("a wrong Top Bar Plus archive is rejected before extraction with the expected file name", async () => {
  await assert.rejects(
    () => validateTopbarArchive({ name: "v40d_top_bar_plus.zip" }, new Uint8Array(TOPBAR_SOURCE.size)),
    /not Top Bar Plus v5\.0xmas.*v50xmas_top_bar_plus\.zip/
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
