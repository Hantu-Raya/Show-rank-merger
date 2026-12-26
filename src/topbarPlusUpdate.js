import { compilePanoramaLayoutResource } from "./source2ResourceWriter.js";
import { TOPBAR_PLUS_STYLES_BASE64 } from "./topbarPlusStyles.js";

// Top Bar Plus v5.0xmas2 ships its own copies of stock game files. Measured against GameTracking-Deadlock build 6965:
// - panorama/styles/base/citadel_hud_top_bar.css and base/hud.css are still the build 6905 stock styles. Build 6938
//   changed both (Holliday Broker labels, minimap notice, hideout interact) and 6960 changed hud.css again (hideout status effects), so the merge replaces them with the
//   build 6965 styles in src/topbarPlusStyles.js;
// - base/citadel_hud_item_bar_graph.css equals the current stock style and passes through byte for byte;
// - citadel_hud_top_bar.xml and citadel_hud_top_bar_player.xml are still the build 6728 stock layouts plus Top Bar
//   Plus's edits (the player layout already carries the 6905 mod_christmas_broker panel). For the merge, they get
//   the lines Valve changed between builds 6728 and 6905 (rejuvenator tooltips and countdown labels, the kills row
//   without its icon, the kill streak particle). Build 6965 has the same two layouts as 6905.
// test/topbarPlusUpdate.test.js checks the layouts against the stock layouts of both builds.

export const TOPBAR_PLUS_LAYOUTS = Object.freeze({
  "panorama/layout/citadel_hud_top_bar.vxml_c": String.raw`<!-- Top Bar Plus v5.0xmas2 updated to Deadlock build 6905. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
		<include src="s2r://panorama/styles/unit_status_icons.vcss_c" />
	</styles>
	<scripts>
		<include src="s2r://panorama/scripts/topbar_rank_hud.vjs_c" />
	</scripts>
	<CitadelHudTopBar hittest="false" onload="if ($.TopbarRankHudRootLoaded) $.TopbarRankHudRootLoaded(&apos;topbar_root_onload&apos;);">
		<GlobalClassListener classes="gDetailView gShopOpen gScoreboardOpen gStreetBrawl gPVE" />
		<Panel id="GradientBacker" />
		<Panel class="GameClock">
			<Label class="GameTime" id="GameTime" text="{s:game_clock}" />
			<Label class="Overtime" text="#Citadel_Overtime" />
		</Panel>
		<Panel class="TeamNetworth">
			<Panel id="TeamScoreFriendly" class="TeamScore">
				<Panel class="ScoreBG" />
				<Panel class="ScoreContainer">
					<Label class="ScoreLabel" html="true" text="{s:team_networth}" />
					<Panel class="TeamIcon" />
				</Panel>
			</Panel>
			<Panel id="TeamScoreEnemy" class="TeamScore Right">
				<Panel class="ScoreBG" />
				<Panel class="ScoreContainer">
					<Panel class="TeamIcon" />
					<Label class="ScoreLabel" html="true" text="{s:team_networth}" />
				</Panel>
			</Panel>
			<Panel id="TopbarRankAdvantage" class="TopbarRankAdvantage TopbarRankAdvantageNeutral" hittest="false">
				<Label id="TopbarRankAdvantageLabel" class="TopbarRankAdvantageLabel" text="--" />
			</Panel>
		</Panel>
		<Panel id="StretBrawlContainer">
			<Label class="roundTitle" text="#Citadel_StreetBrawl_RoundTitle" />
			<Panel id="ScoreCounter">
				<Panel class="point pt1" />
				<Panel class="point pt2" />
				<Panel class="point pt3 matchpoint" />
				<Panel class="point pt4" />
				<Panel class="point pt5" />
			</Panel>
			<Label class="subTitle" text="#Citadel_StreetBrawl_RoundSubtitle" />
		</Panel>
		<Panel class="ChatContainer" hittest="false">
			<CitadelHudTopBarChat id="Team1Chat" team="TEAM_AMBER" />
			<CitadelHudTopBarChat id="Team2Chat" team="TEAM_SAPPHIRE" />
		</Panel>
		<Panel id="TeamsContainer" hittest="false">
			<CitadelHudTopBarTeam id="TeamFriendly" team="2" />
			<CitadelHudTopBarTeam id="TeamEnemy" team="3" />
		</Panel>
		<CitadelObjectivesMap id="ObjectivesMap" liveGame="true" />
		<Panel id="RejuvenatorCharges">
			<Panel id="RejuvenatorFriendly" onmouseout="UIHideTextTooltip()">
				<Panel class="rejuvIcon" />
				<Label class="rejuvTimerLabel" text="{s:rejuv_timer}" />
			</Panel>
			<Panel id="RejuvenatorTimer" onmouseover="CitadelUIShowTextTooltip( &apos;#citadel_rejuvenator_hud_hint&apos; )" onmouseout="CitadelUIHideTextTooltip()">
				<Panel class="rejuvTimer">
					<Panel id="StatusEffectsBorder" />
					<Panel id="StatusEffectCooldownOverlay" />
					<Panel id="StatusEffectInner" />
					<Image id="StatusEffectImage" />
					<Panel class="statusEffectImage" />
				</Panel>
				<Label id="MidbossTimerLabel" class="midbossTimerLabel" text="{s:midboss_timer}" />
				<Label id="RejuvenationTimer" class="RejuvenationTimer" text="-:--" />
			</Panel>
			<Panel id="BridgeTimer">
				<Panel class="bridgTimer">
					<Panel id="StatusEffectsBorder" />
					<Panel id="StatusEffectCooldownOverlay" />
					<Panel id="BridgeBackground" />
					<Image id="StatusEffectImage" />
					<Panel class="statusEffectImage" />
				</Panel>
				<Label id="BridgeTimerLabel" class="bridgeTimerLabel" text="..." />
			</Panel>
			<Panel id="RejuvenatorEnemy" onmouseout="UIHideTextTooltip()">
				<Panel class="rejuvIcon" />
				<Label class="rejuvTimerLabel" text="{s:rejuv_timer}" />
			</Panel>
		</Panel>
		<Panel class="KillsAndAbilityPointsContainer">
			<Panel class="ScoreRow TeamKills LeftRightFlow">
				<Panel class="ScoreNumbers">
					<Panel class="ScoreNumber">
						<Label class="FriendlyKills KillsLabel" text="{i:friendly_kills}" />
					</Panel>
					<Label class="ScoreTypeLabel" text="#Citadel_Scoreboard_TeamKills" />
					<Panel class="ScoreNumber">
						<Label class="EnemyKills KillsLabel" text="{i:enemy_kills}" />
					</Panel>
				</Panel>
			</Panel>
			<Panel class="ScoreRow TeamAbilityPoints LeftRightFlow">
				<Panel class="ScoreTypeIcon" />
				<Panel class="ScoreNumbers">
					<Panel class="ScoreNumber">
						<Label class="FriendlyAP APLabel" text="{i:friendly_ap}" />
					</Panel>
					<Label class="ScoreTypeLabel" text="#Citadel_Scoreboard_TeamAP" />
					<Panel class="ScoreNumber">
						<Label class="EnemyAP APLabel" text="{i:enemy_ap}" />
					</Panel>
				</Panel>
			</Panel>
		</Panel>
		<Citadel_Hud_Koth id="KothCashInMeter" />
	</CitadelHudTopBar>
</root>
`,
  "panorama/layout/citadel_hud_top_bar_player.vxml_c": String.raw`<!-- Top Bar Plus v5.0xmas2 updated to Deadlock build 6905. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
	</styles>
	<CitadelHudTopBarPlayer hittest="false">
		<GlobalClassListener classes="gDetailView" />
		<Panel id="PauseIndicator">
			<Panel id="PauseIcon" />
			<Label text="#Citadel_Notification_Paused_Title" />
		</Panel>
		<Panel class="VoiceBar" />
		<Panel id="PlayerDetailsContainer" onmouseover="CitadelTopDownScoreboardPlayerHovered();">
			<Panel id="KillStreakContainer" hittest="false">
				<ParticleScenePanel id="KillStreakParticlePanel" particleName="particles/ui/ui_topbar_killstreak_stylized.vpcf" fov="33" lookAt="0 0 0" squarePixels="true" renderdeferred="true" deferredalpha="true" />
				<Panel id="KillStreakText">
					<Label class="KillStreakNum" text="#kill_hype_KillStreak_count" />
					<Panel class="KillStreakLabelContainer">
						<Label class="KillStreakLabel SpreeText TopLine" html="true" text="#kill_hype_KillStreak:f" />
						<Label class="KillStreakLabel FirstBlood TopLine" html="true" text="#kill_hype_FirstBlood" />
					</Panel>
				</Panel>
			</Panel>
			<CitadelBinding id="SpectateTeammateKeybind" class="TeammateKeybind" />
			<Image class="SpectatorImage" src="s2r://panorama/images/hud/spec_icon_png.vtex" />
			<Panel id="HeroContents" class="HeroContents">
				<Panel class="SoulsValueContainer">
					<Panel class="SoulsImage" />
					<Label id="SoulsValue" class="SoulsValue" html="true" text="{s:gold}" />
				</Panel>
				<Panel id="HeroImageArea">
					<Panel class="HeroContentsCoinBackground" />
					<Panel class="HeroIconContainer">
						<CitadelHeroBadge id="HeroBadge" class="TopBar" />
						<Panel id="FrogImage" />
					</Panel>
					<Panel class="HeroContentsCoinInnerBorder" />
				</Panel>
				<Panel class="HeroInnerContent">
					<Panel class="HeroLevelBacker">
						<Label class="HeroLevelLabel" text="{i:player_level}" />
					</Panel>
					<Panel id="HealthBar">
						<Panel id="HealthBar_Contents">
							<Panel id="HealthBar_Fill" />
						</Panel>
						<Panel id="HealthBar_Border" />
					</Panel>
					<Panel class="DeathStatus">
						<Label class="DeadLabel" text="{d:hero_level}" />
						<Panel class="RespawnContainer">
							<Panel class="DeathIcon" />
							<Label class="RespawnTimer" text="{d:respawn_time}" />
						</Panel>
					</Panel>
					<Panel class="NetworkStatus">
						<Image class="NetworkIcon" />
					</Panel>
				</Panel>
			</Panel>
			<Panel id="CriticalIndicator">
				<Label text="#Citadel_Hud_Critical" />
			</Panel>
			<Panel id="StatusRow">
				<Panel id="UltimateStatus" class="UltimateStatus">
					<Panel id="UltimateStatusBG" class="UltimateStatusBG" />
					<Panel id="UltimateAbilityIconMini" />
					<Panel class="LockedOverlay">
						<Panel class="LockedIcon" />
					</Panel>
				</Panel>
				<Panel class="Rejuvenator">
					<Panel class="RejuvenatorIcon" />
					<Panel class="RebirthIcon" />
					<Panel class="RebirthAndRejuvenator" />
				</Panel>
			</Panel>
		</Panel>
		<Panel id="PlayerNameNWContainer" onmouseover="CitadelTopDownScoreboardPlayerHovered();">
			<Panel id="BackgroundStrip" />
			<Panel class="PlayerInfoContainer TopBottomFlow">
				<Label class="PlayerName" text="{s:player_name}" />
				<Label class="HeroName" text="{s:hero_name}" />
				<Label class="HeroNameHidden" text="{g:citadel_hero_name:hero_id}" />
				<Panel id="KDAContainer" class="TopBottomFlow">
					<Panel class="KDALabels LeftRightFlow">
						<Label class="StatLabel" text="#Citadel_Scoreboard_KDA_Kills" />
						<Label class="StatLabel" text="#Citadel_Scoreboard_KDA_Deaths" />
						<Label class="StatLabel" text="#Citadel_Scoreboard_KDA_Assists" />
					</Panel>
					<Panel class="KDAStats LeftRightFlow">
						<Label class="PlayerStat kills" text="{i:kills}" />
						<Label class="ForwardSlash" text="/" />
						<Label class="PlayerStat deaths" text="{i:deaths}" />
						<Label class="ForwardSlash" text="/" />
						<Label class="PlayerStat assists" text="{i:assists}" />
					</Panel>
					<Panel class="LeftRightFlow AlignHorizontalCenter objDamageContainer">
						<Label class="objDamageLabel objDamageTitle" text="#Citadel_Scoreboard_Obj_Damage" />
						<Label class="objDamageLabel" text="{i:objective_damage}" />
					</Panel>
				</Panel>
				<CitadelHudItemBarGraph class="TopBarStyle" id="ItemBarGraph" interactive_tooltip="true" tooltip_style="stats_panel" />
				<CitadelTopBarPlayerDetails id="PlayerStatDetails" />
			</Panel>
			<Panel id="PlayerAbilitiesContainer" always-cache-composition-layer="true">
				<CitadelAbilityIcon id="AbilityButton1" class="abilityButton1" read_only="true" ability_slot="1" show_upgrade_pips="true" />
				<CitadelAbilityIcon id="AbilityButton2" class="abilityButton2" read_only="true" ability_slot="2" show_upgrade_pips="true" />
				<CitadelAbilityIcon id="AbilityButton3" class="abilityButton3" read_only="true" ability_slot="3" show_upgrade_pips="true" />
				<CitadelAbilityIcon id="AbilityButton4" class="abilityButton4" read_only="true" ability_slot="4" show_upgrade_pips="true" />
			</Panel>
			<Panel id="PlayerModsContainer" class="TopBottomFlow">
				<CitadelModsPurchasedPanel id="mod_universal" class="mod_universal" mod_category="Universal" read_only="true" is_top_bar="true" />
				<CitadelModsPurchasedPanel id="mod_universal_locked" class="mod_universal_locked" mod_category="Locked Universal" read_only="true" is_top_bar="true" />
				<CitadelModsPurchasedPanel id="mod_christmas_broker" class="mod_christmas_broker" christmas_broker="true" read_only="true" is_top_bar="true" />
			</Panel>
		</Panel>
		<CitadelHudTopBarLaneSwapContainer id="LaneSwapContainer" onmouseout="UIHideTextTooltip()">
			<Panel id="LaneSwapIcon" />
		</CitadelHudTopBarLaneSwapContainer>
		<Panel id="SpectatePlayerButtonPanel" onmouseover="$.GetContextPanel().AddClass(&apos;SpectateHover&apos;)" onmouseout="$.GetContextPanel().RemoveClass(&apos;SpectateHover&apos;)" />
		<Panel class="PlayerHeroReleaseVote">
			<Panel id="BackgroundTexture" />
			<Panel id="BackgroundTexture2" />
			<CitadelHeroImage id="HeroReleaseVoteHeroImage" heroimagestyle="vote_sticker" />
			<Label class="VotedLabel" text="#Citadel_HeroReleaseVote_Voted" />
		</Panel>
	</CitadelHudTopBarPlayer>
</root>
`
});

// The stock style copy inside Top Bar Plus v5.0xmas2 that is still current in build 6965, passed through unchanged, with
// the SHA-256 of the compiled resource. scripts/verify-release.mjs checks the real download against it.
export const TOPBAR_PLUS_STOCK_STYLE_SHA256 = Object.freeze({
  "panorama/styles/base/citadel_hud_item_bar_graph.vcss_c": "8626e58dd3cc0bdff56ebbec48858f003ea2bf1a6ed32be6f1f8c27baf1e7152"
});
export const TOPBAR_PLUS_STOCK_STYLE_PATHS = Object.freeze(Object.keys(TOPBAR_PLUS_STOCK_STYLE_SHA256));

// The stock style copies replaced with the build 6965 styles.
export const TOPBAR_PLUS_UPDATED_STYLE_PATHS = Object.freeze(Object.keys(TOPBAR_PLUS_STYLES_BASE64));

function decodeBase64(text) {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function topbarPlusUpdatedResources() {
  const resources = new Map();
  for (const [path, source] of Object.entries(TOPBAR_PLUS_LAYOUTS)) resources.set(path, compilePanoramaLayoutResource(source));
  for (const [path, base64] of Object.entries(TOPBAR_PLUS_STYLES_BASE64)) resources.set(path, decodeBase64(base64));
  return resources;
}

// Replaces the updated layouts and styles in the Top Bar Plus v5.0xmas2 file list and returns every other file as is.
// Every updated path must be in Top Bar Plus;
// paths are expected in normalized form (see normalizeVpkPath).
export function updateTopbarPlusFiles(files) {
  const resources = topbarPlusUpdatedResources();
  const present = new Set(files.map((file) => file.path));
  const missing = [...resources.keys(), ...TOPBAR_PLUS_STOCK_STYLE_PATHS].filter((path) => !present.has(path));
  if (missing.length > 0) throw new Error(`Top Bar Plus is missing ${missing.join(", ")}.`);
  return files.map((file) => (resources.has(file.path) ? { path: file.path, bytes: resources.get(file.path) } : file));
}
