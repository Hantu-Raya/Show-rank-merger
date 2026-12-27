// GameBanana file IDs of the pinned version pair. Every `fileId`, `modUrl` and `downloadUrl` derives from the *_FILE_ID
// constants. When pinning files that are not uploaded yet, set their *_FILE_ID to PENDING_UPLOAD: the page then links the
// mod page and verify:release needs the local archives.
export const PENDING_UPLOAD = "PENDING_UPLOAD";
const TOPBAR_FILE_ID = "1949072";
const SHOWRANK_FILE_ID = "1958033";
const SHOWRANK_NO_MISSING_FILE_ID = "1958032";
const TOPBAR_MOD_ID = "623518";
const SHOWRANK_MOD_ID = "681028";

export function gamebananaLinks(modId, fileId) {
  if (fileId === PENDING_UPLOAD) return { modUrl: `https://gamebanana.com/mods/${modId}`, downloadUrl: "" };
  return { modUrl: `https://gamebanana.com/mods/download/${modId}#FileInfo_${fileId}`, downloadUrl: `https://gamebanana.com/dl/${fileId}` };
}

export const TOPBAR_SOURCE = Object.freeze({
  label: "Top Bar Plus v5.0xmas2",
  fileId: TOPBAR_FILE_ID,
  ...gamebananaLinks(TOPBAR_MOD_ID, TOPBAR_FILE_ID),
  fileName: "v50xmas2_top_bar_plus.zip",
  size: 181677,
  md5: "4c2bfba337689e97bbad32a93e8de03e",
  sha256: "0005e6ec5cde94c88be82cfaac71172eb110cea9edb5d23148af49cc4b8be04c",
  vpkSha256: "74830fc36b85538ed109d03f5b7329b8fc497de0e7787dc92054d52bac7a4c71",
  archiveMember: "pak01_dir.vpk"
});

// "alert" shows the MISSING tags and ENEMY MISSING alert for enemies hidden early in a match.
// It never refers to missing rank or API data.
export const SHOWRANK_RELEASES = Object.freeze({
  alert: Object.freeze({
    label: "ShowRank v1.2.1",
    fileId: SHOWRANK_FILE_ID,
    ...gamebananaLinks(SHOWRANK_MOD_ID, SHOWRANK_FILE_ID),
    fileName: "showrank_barebones_v121.7z",
    size: 54325,
    md5: "8ee22c98431e72a046b1a12f71ba0569",
    sha256: "c18658ffb15bf5faf7d6efe064ce1f9b78aa16d55d61793adb046588bb05e2de",
    vpkSha256: "b739ad0d917129b80a92033d3d6805a12b49b82f1ead5b397a8a9df5a803ed8b",
    archiveMember: "showrank_barebones_dir.vpk",
    outputFileName: "topbar_rank_barebones_dir.vpk"
  }),
  no_missing: Object.freeze({
    label: "ShowRank v1.2.1 No Missing",
    fileId: SHOWRANK_NO_MISSING_FILE_ID,
    ...gamebananaLinks(SHOWRANK_MOD_ID, SHOWRANK_NO_MISSING_FILE_ID),
    fileName: "showrank_barebones_no_missing_v121.7z",
    size: 52439,
    md5: "5b1c03f843a0b98599b05871eb9db873",
    sha256: "321deb4079f1be34d3e903e25f3ae518b3c12f3a6f74208db36b377abeddae8a",
    vpkSha256: "ccffd16acfd42ebf6699002963c97f87eaffbf500d83db1364aa5050ddde7add",
    archiveMember: "showrank_barebones_no_missing_dir.vpk",
    outputFileName: "topbar_rank_barebones_no_missing_dir.vpk"
  })
});

export const TOPBAR_VPK_PATHS = Object.freeze([
  "panorama/layout/citadel_hud_hero_shop.vxml_c",
  "panorama/layout/citadel_hud_top_bar.vxml_c",
  "panorama/layout/citadel_hud_top_bar_player.vxml_c",
  "panorama/layout/hud_paused.vxml_c",
  "panorama/scripts/recent_purchases_redux.vjs_c",
  "panorama/scripts/recent_purchases_redux_data.vjs_c",
  "panorama/scripts/topbar_rank_hud.vjs_c",
  "panorama/styles/base/citadel_hud_item_bar_graph.vcss_c",
  "panorama/styles/base/citadel_hud_top_bar.vcss_c",
  "panorama/styles/base/hud.vcss_c",
  "panorama/styles/base/hud_paused.vcss_c",
  "panorama/styles/citadel_hud_item_bar_graph.vcss_c",
  "panorama/styles/citadel_hud_top_bar.vcss_c",
  "panorama/styles/hud.vcss_c",
  "panorama/styles/hud_paused.vcss_c"
]);

export const SHOWRANK_VPK_PATHS = Object.freeze([
  "panorama/layout/citadel_db_page_profile.vxml_c",
  "panorama/layout/citadel_hud_top_bar.vxml_c",
  "panorama/layout/citadel_hud_top_bar_player.vxml_c",
  "panorama/layout/citadel_ui_context_menu_player.vxml_c",
  "panorama/layout/hud_escape_menu.vxml_c",
  "panorama/layout/players_list_entry.vxml_c",
  "panorama/layout/post_game/citadel_db_post_game_scoreboard_new.vxml_c",
  "panorama/layout/profile_card.vxml_c",
  "panorama/scripts/showrank_barebones.vjs_c",
  "panorama/styles/showrank_barebones_topbar.vcss_c"
]);
