export const TOPBAR_SOURCE = Object.freeze({
  label: "Top Bar Plus v5",
  fileId: "1834013",
  modUrl: "https://gamebanana.com/mods/download/623518#FileInfo_1834013",
  downloadUrl: "https://gamebanana.com/dl/1834013",
  fileName: "v5_top_bar_plus.zip",
  size: 170896,
  md5: "06d9aabeee4ca8a5f2f53917671916c7",
  sha256: "9aeb1d73474640a0ef476ec82152dfc1622c94b842396d8c660ba40c539885f8",
  vpkSha256: "5ee2c41f9ec1b1664d8858e84c0506c445d25a7bc7d1932b75cef2cf5a05ae67",
  archiveMember: "pak01_dir.vpk"
});

// "alert" shows the MISSING tags and ENEMY MISSING alert for enemies hidden early in a match.
// It never refers to missing rank or API data.
export const SHOWRANK_RELEASES = Object.freeze({
  alert: Object.freeze({
    label: "ShowRank v1.0.2",
    fileId: "1905715",
    modUrl: "https://gamebanana.com/mods/download/681028#FileInfo_1905715",
    downloadUrl: "https://gamebanana.com/dl/1905715",
    fileName: "showrank_barebones_v102.7z",
    size: 50345,
    md5: "0489e27525b711d3dda678d37dd1a9a8",
    sha256: "8ea0cc8120aa240f8a2664d8d433cb79164466c49890e6e482a79e64f9de9848",
    vpkSha256: "c2c4f12e78e8fd9c0c3a350649d3307064413afcbf61580b799ee2f078032751",
    archiveMember: "showrank_barebones_dir.vpk",
    outputFileName: "topbar_rank_barebones_dir.vpk"
  }),
  no_missing: Object.freeze({
    label: "ShowRank v1.0.2 No Missing",
    fileId: "1905716",
    modUrl: "https://gamebanana.com/mods/download/681028#FileInfo_1905716",
    downloadUrl: "https://gamebanana.com/dl/1905716",
    fileName: "showrank_barebones_no_missing_v102.7z",
    size: 46557,
    md5: "7e7f2e06b61573c380daaa5e2f41b1b0",
    sha256: "1b929575f4e951b69d4c6f3220584bc3a52950357de785b4033d5f9c15406ee6",
    vpkSha256: "253b45d11a13274a383665d7130b3f76d82adfbc25c049497a7f53829a555d26",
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
  "panorama/styles/base/citadel_hud_top_bar.vcss_c",
  "panorama/styles/base/hud.vcss_c",
  "panorama/styles/base/hud_paused.vcss_c",
  "panorama/styles/citadel_hud_top_bar.vcss_c",
  "panorama/styles/hud.vcss_c",
  "panorama/styles/hud_paused.vcss_c",
  "readme.txt"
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
