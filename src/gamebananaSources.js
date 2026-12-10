// The ShowRank v1.0.3 uploads have no file IDs yet. Replace each PENDING_UPLOAD below with the numeric
// GameBanana file ID once uploaded (the two SHOWRANK_*_FILE_ID constants); every `fileId`, `modUrl` and `downloadUrl`
// derives from them. If the uploads go to a different GameBanana mod page, change the *_MOD_ID constants as well.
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
    label: "ShowRank v1.0.3",
    fileId: SHOWRANK_FILE_ID,
    ...gamebananaLinks(SHOWRANK_MOD_ID, SHOWRANK_FILE_ID),
    fileName: "showrank_barebones_v103.7z",
    size: 51366,
    md5: "5b5094646bc2f4e2983af7a2c505a6f6",
    sha256: "d3ea5c4f4946e19b0bf368adba0b7b1806c231fbfefa393f5a72230f07127d0e",
    vpkSha256: "1d57ace0e6cd1c86bceffe250cc50db2db7738734eed8c3a76240b50c5def9e4",
    archiveMember: "showrank_barebones_dir.vpk",
    outputFileName: "topbar_rank_barebones_dir.vpk"
  }),
  no_missing: Object.freeze({
    label: "ShowRank v1.0.3 No Missing",
    fileId: SHOWRANK_NO_MISSING_FILE_ID,
    ...gamebananaLinks(SHOWRANK_MOD_ID, SHOWRANK_NO_MISSING_FILE_ID),
    fileName: "showrank_barebones_no_missing_v103.7z",
    size: 47550,
    md5: "fe1cf56ed1da85fa4e837ea2244f792c",
    sha256: "c128946045f344e679d80f8531f22e3d34f0e5d4901249199091c017e5de43b5",
    vpkSha256: "d2d6e808f61f2d5250fb51a7b439b698133ecd1cf2c8c97ccfb4fd74be30e839",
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
