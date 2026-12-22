// GameBanana file IDs of the pinned version pair. Every `fileId`, `modUrl` and `downloadUrl` derives from the *_FILE_ID
// constants. When pinning files that are not uploaded yet, set their *_FILE_ID to PENDING_UPLOAD: the page then links the
// mod page and verify:release needs the local archives.
export const PENDING_UPLOAD = "PENDING_UPLOAD";
const TOPBAR_FILE_ID = "1928684";
const SHOWRANK_FILE_ID = PENDING_UPLOAD;
const SHOWRANK_NO_MISSING_FILE_ID = PENDING_UPLOAD;
const TOPBAR_MOD_ID = "623518";
const SHOWRANK_MOD_ID = "681028";

export function gamebananaLinks(modId, fileId) {
  if (fileId === PENDING_UPLOAD) return { modUrl: `https://gamebanana.com/mods/${modId}`, downloadUrl: "" };
  return { modUrl: `https://gamebanana.com/mods/download/${modId}#FileInfo_${fileId}`, downloadUrl: `https://gamebanana.com/dl/${fileId}` };
}

export const TOPBAR_SOURCE = Object.freeze({
  label: "Top Bar Plus v5.0xmas",
  fileId: TOPBAR_FILE_ID,
  ...gamebananaLinks(TOPBAR_MOD_ID, TOPBAR_FILE_ID),
  fileName: "v50xmas_top_bar_plus.zip",
  size: 181494,
  md5: "bbfc9e34ea582616bfbf46a9a52f6314",
  sha256: "30e50c03f8ffa01a4650cf76f9a69e8c586588702728210d604548811bcf7d8e",
  vpkSha256: "24aa8120d8bcfdb098910b994566dc392bf281065812d941be0bcb16c9f57288",
  archiveMember: "pak01_dir.vpk"
});

// "alert" shows the MISSING tags and ENEMY MISSING alert for enemies hidden early in a match.
// It never refers to missing rank or API data.
export const SHOWRANK_RELEASES = Object.freeze({
  alert: Object.freeze({
    label: "ShowRank v1.1.0",
    fileId: SHOWRANK_FILE_ID,
    ...gamebananaLinks(SHOWRANK_MOD_ID, SHOWRANK_FILE_ID),
    fileName: "showrank_barebones_v110.7z",
    size: 52785,
    md5: "4053f0b4b7bba18093dd71cd807f1de6",
    sha256: "8cbdb8f8c19423d84da8e84f6266d21eeacb8d3eaa6b7c7bc8e281e8aa13ba6c",
    vpkSha256: "651fd47112fd0819c78eb5b2aba9a2c00f1153c4f47ddbbbd320ca64be1e17e9",
    archiveMember: "showrank_barebones_dir.vpk",
    outputFileName: "topbar_rank_barebones_dir.vpk"
  }),
  no_missing: Object.freeze({
    label: "ShowRank v1.1.0 No Missing",
    fileId: SHOWRANK_NO_MISSING_FILE_ID,
    ...gamebananaLinks(SHOWRANK_MOD_ID, SHOWRANK_NO_MISSING_FILE_ID),
    fileName: "showrank_barebones_no_missing_v110.7z",
    size: 50982,
    md5: "32add54eb13ae07c1f1fd4e5c7d5b109",
    sha256: "31bb09d9a93dffef8a3280fd934febdba1110ad20d008b732c773e51ece8cc46",
    vpkSha256: "37cf7e3935f0555a6a7a12e735861d43754e5d9305247d828cb84c9b455e7dd1",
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
