var W=Object.freeze,ge=Object.defineProperty;var L=(e,a)=>W(ge(e,"raw",{value:W(a||e.slice())}));import{a as x}from"./index.UEuQJ2Tp.js";var N={exports:{}},R={};var Y;function Se(){if(Y)return R;Y=1;var e=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function t(r,l,n){var o=null;if(n!==void 0&&(o=""+n),l.key!==void 0&&(o=""+l.key),"key"in l){n={};for(var i in l)i!=="key"&&(n[i]=l[i])}else n=l;return l=n.ref,{$$typeof:e,type:r,key:o,ref:l!==void 0?l:null,props:n}}return R.Fragment=a,R.jsx=t,R.jsxs=t,R}var q;function ve(){return q||(q=1,N.exports=Se()),N.exports}var s=ve();const we="PENDING_UPLOAD",Z="1928684",J="1928840",X="1928839",xe="623518",Q="681028";function M(e,a){return a===we?{modUrl:`https://gamebanana.com/mods/${e}`,downloadUrl:""}:{modUrl:`https://gamebanana.com/mods/download/${e}#FileInfo_${a}`,downloadUrl:`https://gamebanana.com/dl/${a}`}}const T=Object.freeze({label:"Top Bar Plus v5.0xmas",fileId:Z,...M(xe,Z),fileName:"v50xmas_top_bar_plus.zip",size:181494,md5:"bbfc9e34ea582616bfbf46a9a52f6314",sha256:"30e50c03f8ffa01a4650cf76f9a69e8c586588702728210d604548811bcf7d8e",vpkSha256:"24aa8120d8bcfdb098910b994566dc392bf281065812d941be0bcb16c9f57288",archiveMember:"pak01_dir.vpk"}),f=Object.freeze({alert:Object.freeze({label:"ShowRank v1.0.3",fileId:J,...M(Q,J),fileName:"showrank_barebones_v103.7z",size:51366,md5:"5b5094646bc2f4e2983af7a2c505a6f6",sha256:"d3ea5c4f4946e19b0bf368adba0b7b1806c231fbfefa393f5a72230f07127d0e",vpkSha256:"1d57ace0e6cd1c86bceffe250cc50db2db7738734eed8c3a76240b50c5def9e4",archiveMember:"showrank_barebones_dir.vpk",outputFileName:"topbar_rank_barebones_dir.vpk"}),no_missing:Object.freeze({label:"ShowRank v1.0.3 No Missing",fileId:X,...M(Q,X),fileName:"showrank_barebones_no_missing_v103.7z",size:47550,md5:"fe1cf56ed1da85fa4e837ea2244f792c",sha256:"c128946045f344e679d80f8531f22e3d34f0e5d4901249199091c017e5de43b5",vpkSha256:"d2d6e808f61f2d5250fb51a7b439b698133ecd1cf2c8c97ccfb4fd74be30e839",archiveMember:"showrank_barebones_no_missing_dir.vpk",outputFileName:"topbar_rank_barebones_no_missing_dir.vpk"})}),Te=Object.freeze(["panorama/layout/citadel_hud_hero_shop.vxml_c","panorama/layout/citadel_hud_top_bar.vxml_c","panorama/layout/citadel_hud_top_bar_player.vxml_c","panorama/layout/hud_paused.vxml_c","panorama/scripts/recent_purchases_redux.vjs_c","panorama/scripts/recent_purchases_redux_data.vjs_c","panorama/scripts/topbar_rank_hud.vjs_c","panorama/styles/base/citadel_hud_item_bar_graph.vcss_c","panorama/styles/base/citadel_hud_top_bar.vcss_c","panorama/styles/base/hud.vcss_c","panorama/styles/base/hud_paused.vcss_c","panorama/styles/citadel_hud_item_bar_graph.vcss_c","panorama/styles/citadel_hud_top_bar.vcss_c","panorama/styles/hud.vcss_c","panorama/styles/hud_paused.vcss_c"]),ke=Object.freeze(["panorama/layout/citadel_db_page_profile.vxml_c","panorama/layout/citadel_hud_top_bar.vxml_c","panorama/layout/citadel_hud_top_bar_player.vxml_c","panorama/layout/citadel_ui_context_menu_player.vxml_c","panorama/layout/hud_escape_menu.vxml_c","panorama/layout/players_list_entry.vxml_c","panorama/layout/post_game/citadel_db_post_game_scoreboard_new.vxml_c","panorama/layout/profile_card.vxml_c","panorama/scripts/showrank_barebones.vjs_c","panorama/styles/showrank_barebones_topbar.vcss_c"]);var oe,ie,ce,de;const Le=Object.freeze({alert:Object.freeze({"panorama/layout/citadel_hud_top_bar.vxml_c":String.raw(oe||(oe=L([`<!-- ShowRank Barebones v1.0.3 + Top Bar Plus v5.0xmas (build 6905 update) merged layout. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
		<include src="s2r://panorama/styles/unit_status_icons.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_game_announcements.vcss_c" />
		<include src="s2r://panorama/styles/showrank_barebones_topbar.vcss_c" />
	</styles>
	<scripts>
		<include src="s2r://panorama/scripts/topbar_rank_hud.vjs_c" />
	<\/scripts>
	<CitadelHudTopBar hittest="false" onload="if ($.TopbarRankHudRootLoaded) $.TopbarRankHudRootLoaded(&apos;topbar_root_onload&apos;);">
		<GlobalClassListener classes="gDetailView gShopOpen gScoreboardOpen gStreetBrawl gPVE" />
		<Panel id="ShowRankBarebonesNotificationRoot" hittest="false" />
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
		<Panel id="ShowRankBarebonesTeamAverageLayer" class="ShowRankBarebonesTeamAverageLayer" hittest="false">
			<Image id="ShowRankBarebonesAverageFriendlyImage" class="ShowRankBarebonesTeamAverageRankImage ShowRankBarebonesTeamAverageFriendlyImage ShowRankBarebonesTeamAverageRankVisible" scaling="stretch-to-fit-preserve-aspect" hittest="false" />
			<Image id="ShowRankBarebonesAverageEnemyImage" class="ShowRankBarebonesTeamAverageRankImage ShowRankBarebonesTeamAverageEnemyImage ShowRankBarebonesTeamAverageRankVisible" scaling="stretch-to-fit-preserve-aspect" hittest="false" />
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
`]))),"panorama/layout/citadel_hud_top_bar_player.vxml_c":String.raw(ie||(ie=L([`<!-- ShowRank Barebones v1.0.3 + Top Bar Plus v5.0xmas (build 6905 update) merged layout. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
		<include src="s2r://panorama/styles/showrank_barebones_topbar.vcss_c" />
	</styles>
	<scripts>
		<include src="s2r://panorama/scripts/showrank_barebones.vjs_c" />
	<\/scripts>
	<CitadelHudTopBarPlayer class="ShowRankBarebonesTopbarPlayer" hittest="false">
		<GlobalClassListener classes="gDetailView" />
		<Panel id="PauseIndicator">
			<Panel id="PauseIcon" />
			<Label text="#Citadel_Notification_Paused_Title" />
		</Panel>
		<Panel class="VoiceBar" />
		<Panel id="PlayerDetailsContainer" onmouseover="CitadelTopDownScoreboardPlayerHovered();">
			<Panel id="KillStreakContainer" hittest="false">
				<ParticleScenePanel id="KillStreakParticlePanel" particleonly="false" particleName="particles/ui/ui_topbar_killstreak_stylized.vpcf" fov="33" lookAt="0 0 0" squarePixels="true" renderdeferred="true" deferredalpha="true" />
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
				<Image id="ShowRankBarebonesTopbarRankImage" visible="false" hittest="false" scaling="stretch-to-fit-preserve-aspect" />
				<Panel id="HeroImageArea">
					<Panel class="HeroContentsCoinBackground" />
					<Panel class="HeroIconContainer">
						<CitadelHeroBadge id="HeroBadge" class="TopBar" />
						<Panel id="FrogImage" />
					</Panel>
					<Panel id="ShowRankBarebonesMissingIndicator" hittest="false">
						<Label text="MISSING" hittest="false" />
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
`])))}),no_missing:Object.freeze({"panorama/layout/citadel_hud_top_bar.vxml_c":String.raw(ce||(ce=L([`<!-- ShowRank Barebones v1.0.3 + Top Bar Plus v5.0xmas (build 6905 update) merged layout. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
		<include src="s2r://panorama/styles/unit_status_icons.vcss_c" />
		<include src="s2r://panorama/styles/showrank_barebones_topbar.vcss_c" />
	</styles>
	<scripts>
		<include src="s2r://panorama/scripts/topbar_rank_hud.vjs_c" />
	<\/scripts>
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
		<Panel id="ShowRankBarebonesTeamAverageLayer" class="ShowRankBarebonesTeamAverageLayer" hittest="false">
			<Image id="ShowRankBarebonesAverageFriendlyImage" class="ShowRankBarebonesTeamAverageRankImage ShowRankBarebonesTeamAverageFriendlyImage ShowRankBarebonesTeamAverageRankVisible" scaling="stretch-to-fit-preserve-aspect" hittest="false" />
			<Image id="ShowRankBarebonesAverageEnemyImage" class="ShowRankBarebonesTeamAverageRankImage ShowRankBarebonesTeamAverageEnemyImage ShowRankBarebonesTeamAverageRankVisible" scaling="stretch-to-fit-preserve-aspect" hittest="false" />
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
`]))),"panorama/layout/citadel_hud_top_bar_player.vxml_c":String.raw(de||(de=L([`<!-- ShowRank Barebones v1.0.3 + Top Bar Plus v5.0xmas (build 6905 update) merged layout. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
		<include src="s2r://panorama/styles/showrank_barebones_topbar.vcss_c" />
	</styles>
	<scripts>
		<include src="s2r://panorama/scripts/showrank_barebones.vjs_c" />
	<\/scripts>
	<CitadelHudTopBarPlayer class="ShowRankBarebonesTopbarPlayer" hittest="false">
		<GlobalClassListener classes="gDetailView" />
		<Panel id="PauseIndicator">
			<Panel id="PauseIcon" />
			<Label text="#Citadel_Notification_Paused_Title" />
		</Panel>
		<Panel class="VoiceBar" />
		<Panel id="PlayerDetailsContainer" onmouseover="CitadelTopDownScoreboardPlayerHovered();">
			<Panel id="KillStreakContainer" hittest="false">
				<ParticleScenePanel id="KillStreakParticlePanel" particleonly="false" particleName="particles/ui/ui_topbar_killstreak_stylized.vpcf" fov="33" lookAt="0 0 0" squarePixels="true" renderdeferred="true" deferredalpha="true" />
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
				<Image id="ShowRankBarebonesTopbarRankImage" visible="false" hittest="false" scaling="stretch-to-fit-preserve-aspect" />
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
`])))})}),$=new Uint32Array(256);for(let e=0;e<$.length;e+=1){let a=e;for(let t=0;t<8;t+=1)a=a&1?3988292384^a>>>1:a>>>1;$[e]=a>>>0}function me(e){let a=4294967295;for(let t=0;t<e.length;t+=1)a=$[(a^e[t])&255]^a>>>8;return(a^4294967295)>>>0}const Ce=16,Be=12,Re=16;function Ae(e,a){return Math.ceil(e/a)*a}function Ie(e,a,t){for(let r=0;r<4;r+=1)e[a+r]=t.charCodeAt(r)}function je(e,a){const t=a+e,r=new Uint8Array(t),l=new DataView(r.buffer);return l.setUint32(0,t,!0),l.setUint16(4,12,!0),l.setUint16(6,0,!0),l.setUint32(8,8,!0),l.setUint32(12,1,!0),Ie(r,16,"DATA"),l.setUint32(20,a-20,!0),l.setUint32(24,e,!0),{bytes:r,view:l}}function pe(e){const a=new TextEncoder().encode(String(e??"")),t=6+a.byteLength,r=Ae(Ce+Be,Re),{bytes:l,view:n}=je(t,r);return n.setUint32(r,me(a),!0),n.setUint16(r+4,0,!0),l.set(a,r+6),l}function C(e){return String(e||"").trim().replaceAll("\\","/").replace(/^\/+/,"").replace(/\/+/g,"/").toLowerCase()}function ee(e,a){const t=new Map;for(const r of e||[]){const l=C(r.path);if(l){if(t.has(l))throw new Error(`${a} has a duplicate path: ${l}`);t.set(l,new Uint8Array(r.bytes))}}return t}function Ee({topbarFiles:e,showrankFiles:a,layouts:t}){const r=ee(e,"Top Bar Plus"),l=ee(a,"ShowRank"),n=Object.keys(t).map(C),o=[...l.keys()].filter(c=>r.has(c)),i=o.filter(c=>!n.includes(c));if(i.length>0)throw new Error(`Both mods replace ${i.join(", ")}; this pair is not supported.`);const d=n.filter(c=>!o.includes(c));if(d.length>0)throw new Error(`Expected both mods to replace ${d.join(", ")}.`);const m=[];for(const[c,h]of r)n.includes(c)||m.push({path:c,bytes:h});for(const[c,h]of l)n.includes(c)||m.push({path:c,bytes:h});for(const[c,h]of Object.entries(t))m.push({path:C(c),bytes:pe(h)});return{files:m,replacedPaths:n}}const He=(function(){const a=typeof document<"u"&&document.createElement("link").relList;return a&&a.supports&&a.supports("modulepreload")?"modulepreload":"preload"})(),Ne=function(e){return"/Show-rank-merger/"+e},ae={},De=function(a,t,r){let l=Promise.resolve();if(t&&t.length>0){let d=function(m){return Promise.all(m.map(c=>Promise.resolve(c).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),i=o?.nonce||o?.getAttribute("nonce");l=d(t.map(m=>{if(m=Ne(m),m in ae)return;ae[m]=!0;const c=m.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${h}`))return;const b=document.createElement("link");if(b.rel=c?"stylesheet":He,c||(b.as="script"),b.crossOrigin="",b.href=m,i&&b.setAttribute("nonce",i),document.head.appendChild(b),c)return new Promise((p,_)=>{b.addEventListener("load",p),b.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${m}`)))})}))}function n(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return l.then(o=>{for(const i of o||[])i.status==="rejected"&&n(i.reason);return a().catch(n)})};function V(e,a="Input"){if(e instanceof Uint8Array)return e;if(e instanceof ArrayBuffer)return new Uint8Array(e);if(ArrayBuffer.isView(e))return new Uint8Array(e.buffer,e.byteOffset,e.byteLength);throw new Error(`${a} must be an ArrayBuffer or Uint8Array`)}function Ue(e){const a=String(e||"archive.7z").replace(/[\\/:*?"<>|]+/g,"_");return a.toLowerCase().endsWith(".zip")||a.toLowerCase().endsWith(".7z")?a:`${a}.7z`}function Ke(){const e={print(){},printErr(){}};if(typeof window>"u")return e;const a="/Show-rank-merger/";return{...e,locateFile(t){return t.endsWith(".wasm")?`${a.replace(/\/?$/,"/")}7zz.wasm`:t}}}async function Oe(e,a,t){const{default:r}=await De(async()=>{const{default:i}=await import("./7zz.es6.r73WYLdq.js");return{default:i}},[]),l=await r(Ke()),n=Ue(a);l.FS.writeFile(n,V(e,"Archive input"));const o=l.callMain(["x","-y",n,t]);if(typeof o=="number"&&o!==0)throw new Error(`Could not extract ${t}`);try{return l.FS.readFile(t)}catch{throw new Error(`Archive member not found: ${t}`)}}function Fe(e){if(e instanceof Uint8Array)return e;if(e instanceof ArrayBuffer)return new Uint8Array(e);if(ArrayBuffer.isView(e))return new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(typeof e=="string")return new TextEncoder().encode(e);throw new Error("SHA-256 input must be an ArrayBuffer or Uint8Array")}function Me(e){return[...e].map(a=>a.toString(16).padStart(2,"0")).join("")}async function G(e){const a=Fe(e);if(globalThis.crypto?.subtle)return Me(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",a)));if(typeof process<"u"){const{createHash:t}=await Function("return import('node:crypto')")();return t("sha256").update(a).digest("hex")}throw new Error("Web Crypto SHA-256 is unavailable")}const $e=1437209140,Ve=2,te=28,Ge=32767,se=18,ze=65535;function We(e){if(e instanceof Uint8Array)return e;if(e instanceof ArrayBuffer)return new Uint8Array(e);if(ArrayBuffer.isView(e))return new Uint8Array(e.buffer,e.byteOffset,e.byteLength);throw new Error("VPK input must be a Uint8Array or ArrayBuffer")}function Ye(e){return String(e||"").trim().replaceAll("\\","/").replace(/^\/+/,"").replace(/\/+/g,"/").toLowerCase()}function D(e,a,t){let r=a;for(;r<t&&e[r]!==0;)r+=1;if(r>=t)throw new Error("Malformed VPK tree: unterminated string");return{value:new TextDecoder().decode(e.slice(a,r)),next:r+1}}function j(e,a,t){const r=`${a}.${t}`;return e===" "||e===""?r:`${e}/${r}`}function qe(e,a,t,r,l,n,o,i,d){if(t+se>r)throw new Error("Malformed VPK tree: truncated entry");const m=a.getUint32(t,!0),c=a.getUint16(t+4,!0),h=a.getUint16(t+6,!0),b=a.getUint32(t+8,!0),p=a.getUint32(t+12,!0),_=a.getUint16(t+16,!0);if(t+=se,_!==ze)throw new Error("Malformed VPK tree: invalid entry terminator");if(t+c>r)throw new Error("Malformed VPK tree: preload data exceeds tree size");if(h!==Ge)throw new Error(`VPK entry uses external archive ${h}: ${j(i,d,o)}`);if(b+p>n)throw new Error(`VPK entry file data is out of bounds: ${j(i,d,o)}`);const S=e.slice(t,t+c);t+=c;const g=l+b,k=e.slice(g,g+p),v=new Uint8Array(S.byteLength+k.byteLength);return v.set(S,0),v.set(k,S.byteLength),{cursor:t,entry:{path:j(i,d,o),crc:m,preloadBytes:c,archiveIndex:h,entryOffset:b,entryLength:p},file:{path:j(i,d,o),bytes:v}}}function Ze(e){const a=We(e);if(a.byteLength<te)throw new Error("VPK file is too small");const t=new DataView(a.buffer,a.byteOffset,a.byteLength);if(t.getUint32(0,!0)!==$e)throw new Error("Invalid VPK magic");const l=t.getUint32(4,!0);if(l!==Ve)throw new Error(`Unsupported VPK version: ${l}`);const n=t.getUint32(8,!0),o=t.getUint32(12,!0),i=te,d=i+n,m=d,c=m+o;if(d>a.byteLength||c>a.byteLength)throw new Error("Malformed VPK tree size or file data size");const h=[],b=[],p=new Map;let _=i;for(;_<d;){const S=D(a,_,d);_=S.next;const g=S.value;if(g==="")break;for(;_<d;){const k=D(a,_,d);_=k.next;const v=k.value;if(v==="")break;for(;_<d;){const w=D(a,_,d);_=w.next;const P=w.value;if(P==="")break;const u=qe(a,t,_,d,m,o,g,v,P);_=u.cursor;const y=u.file.path,A=Ye(y);if(p.has(A))throw new Error(`Duplicate VPK path: ${y}`);p.set(A,y),h.push(u.entry),b.push(u.file)}}}return{entries:h,files:b,treeSize:n,fileDataSize:o}}const Je=Object.values(f).map(e=>e.fileName).join(" or ");function Xe(e,a){const t=new Set((e||[]).map(l=>C(l.path))),r=new Set(a.map(C));return{missing:[...r].filter(l=>!t.has(l)),unexpected:[...t].filter(l=>!r.has(l))}}async function he(e,a,t,r){const l=await Oe(e,a,t.archiveMember),n=await G(l);if(n!==t.vpkSha256)throw new Error(`${r} contains a changed ${t.archiveMember}.`);return{parsed:Ze(l),vpkSha256:n}}function be(e,a,t){const{missing:r,unexpected:l}=Xe(e,a);if(r.length>0||l.length>0)throw new Error(`${t} VPK files differ (missing: ${r.join(", ")||"none"}; unexpected: ${l.join(", ")||"none"}).`)}async function Pe(e,a){const t=V(a,"Archive input"),r=await G(t);if(t.byteLength!==T.size||r!==T.sha256)throw new Error(`This is not Top Bar Plus v5.0xmas. Upload ${T.fileName} from GameBanana.`);const{parsed:l,vpkSha256:n}=await he(t,String(e?.name||T.fileName),T,"Top Bar Plus");return be(l.files,Te,"Top Bar Plus"),{sha256:r,vpkSha256:n,parsed:l}}function Qe(e){for(const[a,t]of Object.entries(f))if(t.sha256===e)return a;return""}async function _e(e,a){const t=V(a,"Archive input"),r=await G(t),l=Qe(r);if(!l||t.byteLength!==f[l].size)throw new Error(`This is not ShowRank v1.0.3. Upload ${Je} from GameBanana.`);const n=f[l],{parsed:o,vpkSha256:i}=await he(t,String(e?.name||n.fileName),n,"ShowRank");return be(o.files,ke,"ShowRank"),{editionId:l,sha256:r,vpkSha256:i,parsed:o}}var ue;const ea=Object.freeze({"panorama/layout/citadel_hud_top_bar.vxml_c":String.raw(ue||(ue=L([`<!-- Top Bar Plus v5.0xmas updated to Deadlock build 6905. Generated for Show-rank-merger; do not edit by hand. -->
<root>
	<styles>
		<include src="s2r://panorama/styles/citadel_base_styles.vcss_c" />
		<include src="s2r://panorama/styles/hud_common.vcss_c" />
		<include src="s2r://panorama/styles/citadel_hud_top_bar.vcss_c" />
		<include src="s2r://panorama/styles/unit_status_icons.vcss_c" />
	</styles>
	<scripts>
		<include src="s2r://panorama/scripts/topbar_rank_hud.vjs_c" />
	<\/scripts>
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
`]))),"panorama/layout/citadel_hud_top_bar_player.vxml_c":String.raw`<!-- Top Bar Plus v5.0xmas updated to Deadlock build 6905. Generated for Show-rank-merger; do not edit by hand. -->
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
`}),aa=Object.freeze({"panorama/styles/base/citadel_hud_item_bar_graph.vcss_c":"8626e58dd3cc0bdff56ebbec48858f003ea2bf1a6ed32be6f1f8c27baf1e7152","panorama/styles/base/citadel_hud_top_bar.vcss_c":"be02b4c1862100c91a8f5ee532ea6ef9dfe046fbaafd13adea09a5420f3eb452","panorama/styles/base/hud.vcss_c":"6d6b2df767093c4b352dabe3ff19c107ba2a75c112d7c298d4d5a8b509433f5f"}),ta=Object.freeze(Object.keys(aa));function sa(){const e=new Map;for(const[a,t]of Object.entries(ea))e.set(a,pe(t));return e}function la(e){const a=sa(),t=new Set(e.map(l=>l.path)),r=[...a.keys(),...ta].filter(l=>!t.has(l));if(r.length>0)throw new Error(`Top Bar Plus is missing ${r.join(", ")}.`);return e.map(l=>a.has(l.path)?{path:l.path,bytes:a.get(l.path)}:l)}const ra=1437209140,na=2,le=28,oa=32767,ia=65535;function ca(e){return new TextEncoder().encode(e)}function da(e,a){for(let t=0;t<a.length;t+=1)e.push(a[t])}function U(e,a){da(e,ca(a)),e.push(0)}function K(e,a){e.push(a&255,a>>>8&255)}function O(e,a){e.push(a&255,a>>>8&255,a>>>16&255,a>>>24&255)}function ua(e){const a=String(e).replaceAll("\\","/").replace(/^\/+/,""),t=a.lastIndexOf("/"),r=t>=0?a.slice(0,t):" ",l=t>=0?a.slice(t+1):a,n=l.lastIndexOf(".");if(n<=0||n===l.length-1)throw new Error(`VPK path needs extension: ${e}`);return{ext:l.slice(n+1),dir:r,name:l.slice(0,n)}}function ma(e,a){const t=new Map;e.forEach((l,n)=>{const o=ua(l.path);t.has(o.ext)||t.set(o.ext,new Map);const i=t.get(o.ext);i.has(o.dir)||i.set(o.dir,[]),i.get(o.dir).push({...o,index:n,bytes:l.bytes})});const r=[];return Array.from(t.keys()).toSorted().forEach(l=>{U(r,l);const n=t.get(l);Array.from(n.keys()).toSorted().forEach(o=>{U(r,o),n.get(o).sort((i,d)=>i.name.localeCompare(d.name)).forEach(i=>{U(r,i.name),O(r,me(i.bytes)),K(r,0),K(r,oa),O(r,a[i.index]),O(r,i.bytes.byteLength),K(r,ia)}),r.push(0)}),r.push(0)}),r.push(0),new Uint8Array(r)}function pa(e){const a=e.map(c=>({path:c.path,bytes:c.bytes instanceof Uint8Array?c.bytes:new Uint8Array(c.bytes)}));let t=0;const r=a.map(c=>{const h=t;return t+=c.bytes.byteLength,h}),l=ma(a,r),n=t,o=le+l.byteLength+n,i=new Uint8Array(o),d=new DataView(i.buffer);d.setUint32(0,ra,!0),d.setUint32(4,na,!0),d.setUint32(8,l.byteLength,!0),d.setUint32(12,n,!0),d.setUint32(16,0,!0),d.setUint32(20,0,!0),d.setUint32(24,0,!0);let m=le;return i.set(l,m),m+=l.byteLength,a.forEach(c=>{i.set(c.bytes,m),m+=c.bytes.byteLength}),i}async function ha({topbarFile:e,topbarBytes:a,showrankFile:t,showrankBytes:r}){const l=await Pe(e,a),n=await _e(t,r),{files:o,replacedPaths:i}=Ee({topbarFiles:la(l.parsed.files.map(d=>({path:C(d.path),bytes:d.bytes}))),showrankFiles:n.parsed.files,layouts:Le[n.editionId]});return{bytes:pa(o),filename:f[n.editionId].outputFileName,editionId:n.editionId,files:o,replacedPaths:i,topbar:{sha256:l.sha256,vpkSha256:l.vpkSha256},showrank:{sha256:n.sha256,vpkSha256:n.vpkSha256}}}function re(e,a,t="application/octet-stream"){const r=new Blob([a],{type:t}),l=URL.createObjectURL(r),n=document.createElement("a");n.href=l,n.download=e,document.body.appendChild(n),n.click(),n.remove(),URL.revokeObjectURL(l)}function ba(e="/",a=Date.now()){return`${String(e||"/").endsWith("/")?String(e||"/"):`${e}/`}commit-info.json?v=${encodeURIComponent(String(a))}`}function Pa(e){return!!(e&&typeof e=="object"&&!Array.isArray(e)&&typeof e.url=="string"&&e.url&&typeof e.shortHash=="string"&&e.shortHash)}const _a={alert:"Normal edition, with MISSING tags and the ENEMY MISSING alert",no_missing:"No Missing edition, without MISSING tags or the alert"},E={file:null,bytes:null,state:"empty",message:"",editionId:"",sha256:"",vpkSha256:""},F={bytes:null,filename:"",fileCount:0,error:""};function fa(e){return e<1024*1024?`${Math.round(e/1024)} KB`:`${(e/1024/1024).toFixed(1)} MB`}const H=e=>`${"/Show-rank-merger/".replace(/\/?$/,"/")}${e}`;function fe(){return s.jsx("svg",{className:"icon",viewBox:"0 0 16 16","aria-hidden":"true",children:s.jsx("path",{d:"M3.5 8.5l3 3 6-7",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}function ne({number:e,tone:a,title:t,inputId:r,accept:l,slot:n,disabled:o,onFile:i,children:d}){const[m,c]=x.useState(!1),h=`${r}-status`,b=p=>{p?.[0]&&!o&&i(p[0])};return s.jsxs("li",{className:`step tone-${a}${m?" is-dragging":""}`,"data-state":n.state,onDragOver:p=>p.preventDefault(),onDragEnter:p=>{p.preventDefault(),c(!0)},onDragLeave:p=>{p.currentTarget.contains(p.relatedTarget)||c(!1)},onDrop:p=>{p.preventDefault(),p.stopPropagation(),c(!1),b(p.dataTransfer.files)},children:[s.jsxs("div",{className:"step-head",children:[s.jsx("span",{className:"step-number","aria-hidden":"true",children:`0${e}`}),s.jsx("h3",{id:`${r}-title`,children:t})]}),s.jsxs("div",{className:"step-body",children:[s.jsx("div",{className:"step-help",children:d}),s.jsxs("div",{className:"file-row",children:[s.jsx("label",{id:`${r}-label`,className:`file-button${o?" is-disabled":""}`,htmlFor:r,children:n.file?"Replace file":"Choose file"}),s.jsx("input",{id:r,className:"visually-hidden",type:"file",accept:l,disabled:o,"aria-labelledby":`${r}-label ${r}-title`,"aria-describedby":h,"aria-invalid":n.state==="error"?"true":void 0,onChange:p=>{b(p.currentTarget.files),p.currentTarget.value=""}}),s.jsx("span",{className:"file-name",children:n.file?n.file.name:"or drop it here"})]}),s.jsxs("p",{id:h,className:`status status-${n.state}`,role:"status","aria-live":n.state==="error"?"assertive":"polite",children:[n.state==="ok"?s.jsx(fe,{}):null,n.message]})]})]})}function Sa({gitCommitInfo:e=null}){const a=x.useRef({topbar:0,showrank:0,build:0}),[t,r]=x.useState(E),[l,n]=x.useState(E),[o,i]=x.useState(F),[d,m]=x.useState(!1),[c,h]=x.useState(e);x.useEffect(()=>{let P=!1;return fetch(ba("/Show-rank-merger/"),{cache:"no-store"}).then(u=>u.ok?u.json():null).then(u=>{!P&&Pa(u)&&h(u)}).catch(()=>{}),()=>{P=!0}},[]);async function b(P,u,y,A,ye){const z=++a.current[P];a.current.build+=1,i(F),y({...E,file:u,state:"checking",message:"Checking…"});try{const B=new Uint8Array(await u.arrayBuffer()),I=await A(u,B);if(z!==a.current[P])return;y({file:u,bytes:B,state:"ok",message:ye(I),editionId:I.editionId||"",sha256:I.sha256,vpkSha256:I.vpkSha256})}catch(B){if(z!==a.current[P])return;y({...E,file:u,state:"error",message:B?.message||String(B)})}}const p=P=>b("topbar",P,r,Pe,()=>`${T.label}, verified`),_=P=>b("showrank",P,n,_e,u=>`${_a[u.editionId]}, verified`);function S(P){if(P.preventDefault(),!d)for(const u of P.dataTransfer.files){const y=u.name.toLowerCase();y.endsWith(".zip")?p(u):y.endsWith(".7z")&&_(u)}}const g=t.state==="ok"&&l.state==="ok",k=f[l.editionId]?.outputFileName||f.alert.outputFileName;async function v(){if(!g||d)return;if(o.bytes){re(o.filename,o.bytes);return}const P=++a.current.build;m(!0);try{const u=await ha({topbarFile:t.file,topbarBytes:t.bytes,showrankFile:l.file,showrankBytes:l.bytes});if(P!==a.current.build)return;re(u.filename,u.bytes),i({bytes:u.bytes,filename:u.filename,fileCount:u.files.length,error:""})}catch(u){P===a.current.build&&i({...F,error:u?.message||String(u)})}finally{m(!1)}}let w="Add both files to build.";return d?w="Building…":o.error?w=o.error:o.bytes?w=`Downloaded ${o.filename} (${fa(o.bytes.byteLength)}).`:g&&(w=`Ready. You'll get ${k}.`),s.jsxs("div",{className:"page",onDragOver:P=>P.preventDefault(),onDrop:S,children:[s.jsx("div",{className:"backdrop","aria-hidden":"true",style:{backgroundImage:`url(${H("img/backdrop.webp")})`}}),s.jsxs("header",{className:"hero",children:[s.jsxs("div",{className:"hero-copy",children:[s.jsxs("div",{className:"brand",children:[s.jsx("img",{className:"brand-badge",src:H("img/badge.webp"),alt:"",width:"72",height:"68"}),s.jsx("p",{className:"eyebrow",children:"Deadlock mod merger"})]}),s.jsxs("h1",{children:[s.jsxs("span",{className:"h1-showrank",children:["Show",s.jsx("em",{children:"Rank"})]}),s.jsxs("span",{className:"h1-plus",children:[s.jsx("span",{"aria-hidden":"true",children:"+"}),s.jsx("span",{className:"visually-hidden",children:" and "})]}),s.jsx("span",{className:"h1-topbar",children:"Top Bar Plus"})]}),s.jsx("p",{className:"lede",children:"Both mods replace the same two top bar layouts, so with both installed one of them loses its top bar. Merge ShowRank v1.0.3 and Top Bar Plus v5.0xmas into one VPK that keeps both. The merged top bar also has the game's December 10 changes. Your files stay in your browser."}),s.jsxs("ul",{className:"chips","aria-label":"What you keep",children:[s.jsx("li",{className:"chip chip-showrank",children:"Top bar ranks"}),s.jsx("li",{className:"chip chip-showrank",children:"Escape menu"}),s.jsx("li",{className:"chip chip-showrank",children:"Profiles"}),s.jsx("li",{className:"chip chip-showrank",children:"Rank history"}),s.jsx("li",{className:"chip chip-topbar",children:"Rejuv timer"}),s.jsx("li",{className:"chip chip-topbar",children:"Bridge timer"}),s.jsx("li",{className:"chip chip-topbar",children:"Recent purchases"})]})]}),s.jsxs("figure",{className:"hero-shot",children:[s.jsx("span",{className:"shot-label",children:"Escape menu"}),s.jsx("img",{src:H("img/escape.webp"),width:"390",height:"795",alt:"ShowRank's Escape menu Players tab: each player's rank badge and party stacks."})]})]}),s.jsxs("figure",{className:"strip",children:[s.jsx("span",{className:"shot-label",children:"Top bar"}),s.jsx("img",{src:H("img/topbar.webp"),width:"1265",height:"150",alt:"ShowRank rank badges on every hero portrait in the top bar."})]}),s.jsxs("section",{className:"merge","aria-labelledby":"merge-title",children:[s.jsx("h2",{id:"merge-title",className:"section-title",children:"Merge in three steps"}),s.jsxs("ol",{className:"steps",children:[s.jsx(ne,{number:"1",tone:"topbar",title:"Top Bar Plus v5.0xmas",inputId:"topbar-file",accept:".zip,application/zip",slot:t,disabled:d,onFile:p,children:s.jsxs("p",{children:["Download ",s.jsx("a",{href:T.modUrl,target:"_blank",rel:"noreferrer",children:s.jsx("code",{children:T.fileName})})," from GameBanana and add it unchanged."]})}),s.jsxs(ne,{number:"2",tone:"showrank",title:"ShowRank v1.0.3",inputId:"showrank-file",accept:".7z,application/x-7z-compressed",slot:l,disabled:d,onFile:_,children:[s.jsx("p",{children:"Add one of the two downloads. Your result matches it."}),s.jsxs("ul",{className:"choices",children:[s.jsxs("li",{children:[s.jsx("a",{href:f.alert.modUrl,target:"_blank",rel:"noreferrer",children:s.jsx("code",{children:f.alert.fileName})}),s.jsx("span",{children:"Normal, with MISSING tags and the ENEMY MISSING alert."})]}),s.jsxs("li",{children:[s.jsx("a",{href:f.no_missing.modUrl,target:"_blank",rel:"noreferrer",children:s.jsx("code",{children:f.no_missing.fileName})}),s.jsx("span",{children:"No Missing, without those alerts."})]})]})]}),s.jsxs("li",{className:"step tone-build","data-state":o.bytes?"ok":o.error?"error":"empty",children:[s.jsxs("div",{className:"step-head",children:[s.jsx("span",{className:"step-number","aria-hidden":"true",children:"03"}),s.jsx("h3",{children:"Build and install"})]}),s.jsxs("div",{className:"step-body",children:[s.jsx("div",{className:"file-row",children:s.jsx("button",{className:"primary",type:"button",disabled:!g||d,"aria-describedby":"build-status",onClick:v,children:d?"Building…":o.bytes?"Download again":"Build VPK"})}),s.jsxs("p",{id:"build-status",className:`status ${o.error?"status-error":o.bytes?"status-ok":""}`,role:"status","aria-live":"polite",children:[o.bytes?s.jsx(fe,{}):null,w]}),s.jsxs("p",{className:"step-help",children:["Remove the separate ShowRank and Top Bar Plus VPKs from ",s.jsx("code",{children:"Deadlock\\game\\citadel\\addons"}),", then put the new file there with a free pak name, for example ",s.jsx("code",{children:"pak89_dir.vpk"}),"."]})]})]})]})]}),s.jsxs("details",{className:"details",children:[s.jsx("summary",{children:"File details"}),s.jsxs("dl",{children:[s.jsx("dt",{children:"Top Bar Plus archive"}),s.jsx("dd",{children:s.jsx("code",{children:t.sha256||"not added"})}),s.jsx("dt",{children:"Top Bar Plus VPK"}),s.jsx("dd",{children:s.jsx("code",{children:t.vpkSha256||"not added"})}),s.jsx("dt",{children:"ShowRank archive"}),s.jsx("dd",{children:s.jsx("code",{children:l.sha256||"not added"})}),s.jsx("dt",{children:"ShowRank VPK"}),s.jsx("dd",{children:s.jsx("code",{children:l.vpkSha256||"not added"})}),s.jsx("dt",{children:"Output"}),s.jsx("dd",{children:s.jsx("code",{children:o.bytes?`${o.filename}, ${o.fileCount} files`:"not built"})})]}),s.jsxs("p",{children:["Every file from both mods is copied unchanged, except ",s.jsx("code",{children:"citadel_hud_top_bar"})," and"," ",s.jsx("code",{children:"citadel_hud_top_bar_player"}),", which both mods replace. Those two come from a merged layout with both mods' additions."]})]}),s.jsxs("footer",{className:"footer",children:[s.jsxs("p",{children:["Top Bar Plus by ",s.jsx("a",{href:"https://gamebanana.com/members/2408486",target:"_blank",rel:"noreferrer",children:"bonclide"}),"."," ","ShowRank and this page by ",s.jsx("a",{href:"https://github.com/Hantu-Raya",target:"_blank",rel:"noreferrer",children:"Hantu-Raya"}),"."," ","Not affiliated with Valve."]}),s.jsxs("p",{children:[s.jsx("a",{href:"https://github.com/Hantu-Raya/Show-rank-merger",target:"_blank",rel:"noreferrer",children:"Source"})," · ",s.jsx("a",{href:"https://ko-fi.com/hantuaraya",target:"_blank",rel:"noreferrer",children:"Ko-fi"}),c?.url&&c?.shortHash?s.jsxs(s.Fragment,{children:[" · ",s.jsxs("a",{href:c.url,target:"_blank",rel:"noreferrer",title:c.title||void 0,children:["Build ",s.jsx("code",{children:c.shortHash.slice(0,7)})]})]}):null]})]})]})}export{Sa as R,De as _};
