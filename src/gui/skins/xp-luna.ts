import { SCROLLBAR_TARGETS, TEXT_DESC } from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const XP_CAPTION_BG =
  "linear-gradient(180deg, #0997FF 0%, #0053EE 8%, #0050EE 40%, #0066FF 88%, #0066FF 93%, #005BFF 95%, #003DD7 96%, #003DD7 100%)";
const XP_BTN_BG =
  "linear-gradient(180deg, #FFFFFF 0%, #F4F3EE 45%, #ECE9D8 86%, #D6D0C0 100%)";
const XP_BTN_HOVER_SHADOW =
  "inset -1px 1px 0 #FFF0CF, inset 1px 2px 0 #FDD889, inset -2px 2px 0 #FBC761, inset 2px -2px 0 #E59700";
const XP_BTN_DEFAULT_SHADOW =
  "inset -1px 1px 0 #CEE7FF, inset 1px 2px 0 #98B8EA, inset -2px 2px 0 #BCD4F6, inset 2px -2px 0 #6982EE";
const XP_BTN_ACTIVE_BG =
  "linear-gradient(180deg, #D5D1C5 0%, #E5E2D7 16%, #ECE9D8 88%, #F6F4EC 100%)";

export const xpLunaSkin: SkinDefinition = {
  id: "xp-luna",
  name: "Windows XP — Luna Blue",
  shortName: "Win XP",
  era: "2001",
  group: "Classic Desktop",
  description:
    "Authentic Luna blue glossy titlebars, warm #ECE9D8 chrome, orange-glow buttons & orange-topped tabs.",
  aliases: ["xp", "winxp", "windows-xp", "luna"],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#F7F5EE",
      200: "#ECE9D8",
      300: "#DFDBC9",
      400: "#ACA899",
      500: "#8B8778",
      600: "#6B685E",
      700: "#4A4842",
      800: "#33322E",
      900: "#22211E",
      1000: "#141412",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#ECE9D8",
    bgBase: "#FFFFFF",
    bgLayer1: "#F5F4EA",
    bgLayer2: "#ECE9D8",
    bgLayer3: "#DFDBC9",
    bgLayer4: "#CEC9B4",
    bgButtonNeutral: "#F3F2EC",
    bgContrast: "#0054E3",
    bgIconContrast: "#0054E3",
    bgInverse: "#003C74",
    bgAccent: "#316AC5",
    bgCodePath: "#E5EEFB",

    textBase: "#000000",
    textMuted: "#4B4A45",
    textFaint: "#757268",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#003C74",
    textAccentHover: "#0054E3",
    textCodeAccent: "#003C74",
    textCodePath: "#003C74",

    iconBase: "#003C74",
    iconMuted: "#55544E",
    iconFaint: "#807D72",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFFFFF",
    iconAccent: "#0054E3",
    iconAccentHover: "#2268F0",

    borderMuted: "#D0CBB8",
    borderBase: "#919B9C",
    borderStrong: "#003C74",
    borderInverse: "#003C74",
    borderFocus: "#316AC5",

    overlayHover: "rgba(49, 106, 197, 0.13)",
    overlayPressed: "rgba(49, 106, 197, 0.24)",
    overlayContrastHover: "rgba(255, 255, 255, 0.18)",
    overlayContrastPressed: "rgba(0, 20, 80, 0.22)",
    overlayScrim: "rgba(0, 20, 64, 0.35)",

    stateSuccessBg: "#E6F4E2",
    stateSuccessFg: "#1F6E1F",
    stateSuccessBorder: "#6DB86D",
    stateWarningBg: "#FFF8DC",
    stateWarningFg: "#8A5300",
    stateWarningBorder: "#E68B2C",
    stateDangerBg: "#FCE5E5",
    stateDangerFg: "#A80000",
    stateDangerBorder: "#D96666",
    stateInfoBg: "#E6F0FD",
    stateInfoFg: "#003C74",
    stateInfoBorder: "#7F9DB9",

    selectionBg: "#316AC5",
    selectionFg: "#FFFFFF",

    elevationRaised: "0 0 0 1px #7F9DB9, inset 0 1px 0 #FFFFFF",
    elevationFloating: "2px 2px 3px rgba(0, 0, 0, 0.26), 0 0 0 1px #ACA899",
    elevationOverlay: "0 6px 18px rgba(0, 19, 140, 0.32), 0 0 0 1px #00138C",
    elevationInput: "inset 0 0 0 1px #7F9DB9",
    elevationButtonNeutral:
      "inset 0 0 0 1px #003C74, inset 0 -1px 2px rgba(0, 0, 0, 0.10)",
    elevationButtonContrast: `inset 0 0 0 1px #003C74, ${XP_BTN_DEFAULT_SHADOW}`,
    elevationElements: "0 1px 0 rgba(0, 0, 0, 0.18)",

    diff: {
      addBase: "#E3F6DF",
      addWeak: "#EFFAED",
      addStrong: "#C3E8BC",
      delBase: "#FDE5E5",
      delWeak: "#FFF1F1",
      delStrong: "#F7C3C3",
      addText: "#166116",
      delText: "#9E1212",
    },
    syntax: {
      comment: "#008000",
      keyword: "#0000FF",
      string: "#A31515",
      primitive: "#0000CC",
      variable: "#000000",
      property: "#003C74",
      type: "#2B91AF",
      constant: "#795E26",
      operator: "#333333",
      punctuation: "#444444",
      object: "#001080",
      critical: "#C00000",
      info: "#0054E3",
    },
    markdown: {
      heading: "#003399",
      link: "#0054E3",
      linkText: "#003C74",
      code: "#8B0000",
      codeBg: "#F4F2E8",
      blockQuote: "#555248",
      emph: "#003C74",
      strong: "#000000",
      hr: "#ACA899",
      listItem: "#0054E3",
      listEnum: "#003C74",
      image: "#7B3A96",
    },
    fonts: {
      sans: '"Tahoma", "Microsoft Sans Serif", "Verdana", sans-serif',
      title: '"Trebuchet MS", "Tahoma", sans-serif',
      mono: '"Monaco", "Courier New", monospace',
    },
  },
  preview: {
    chromeBg: "#ECE9D8",
    titlebarBg: XP_CAPTION_BG,
    titlebarFg: "#FFFFFF",
    canvasBg: "#FFFFFF",
    sidebarBg: "#D6DFF7",
    accentBg: "linear-gradient(180deg, #5BB65B 0%, #3A963A 55%, #246E24 100%)",
    accentFg: "#FFFFFF",
    borderColor: "#003C74",
    radius: "4px",
  },
  buildChromeCss: (r) => `
/* ===== WINDOWS XP LUNA BLUE (2001) ===== */
${r} #root {
  background: #ECE9D8 !important;
}

/* Keep invisible drag overlay strictly transparent */
${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Top titlebar: exact XP Luna Blue glossy caption */
${r} [data-slot=titlebar-v2] {
  background: ${XP_CAPTION_BG} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  color: #FFFFFF !important;
}
${r} [data-slot=titlebar-v2] :is(button, a, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: linear-gradient(180deg, #3C81F3 0%, #245EDC 100%) !important;
  border: 1px solid #0B3AA0 !important;
  border-radius: 3px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3) !important;
  color: #FFFFFF !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F3F2EC 100%) !important;
  border: 1px solid #00138C !important;
  box-shadow: inset 0 2px 0 #E68B2C, inset 0 3px 0 #FFC73C !important;
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: authentic Windows XP Explorer Luna Blue Task Pane */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: linear-gradient(180deg, #D9E4FA 0%, #C6D6F7 55%, #BCCEF5 100%) !important;
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${r} [data-slot=vertical-tabs-mount]::after,
${r} #review-panel::before {
  background: #7F9DB9 !important;
}
${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} #review-panel::after,
${r} [data-slot=automations-header] {
  background: ${XP_CAPTION_BG} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  color: #FFFFFF !important;
}
${r} [data-slot=automations-header] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-slot=sidebar-header] {
  background: ${XP_CAPTION_BG} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  padding-inline: 8px !important;
  color: #FFFFFF !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF !important;
}
${r} #review-panel [data-slot=session-review-panel-toggle] button:hover {
  background: rgba(255, 255, 255, 0.22) !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #0C2A6E !important;
  border-radius: 3px !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${TEXT_DESC} {
  color: #0C2A6E !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: rgba(255, 255, 255, 0.65) !important;
  box-shadow: inset 0 0 0 1px #8FB0E8 !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  background: #F4F7FE !important;
  border: 1px solid #8DA8DC !important;
  border-radius: 4px !important;
  margin: 6px !important;
  padding: 4px 3px !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 3px !important;
  border: 1px solid transparent !important;
  color: #102552 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #E2ECFD !important;
  border-color: #93B4E7 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #316AC5 !important;
  background: linear-gradient(180deg, #3D7BE0 0%, #316AC5 100%) !important;
  border: 1px solid #003C74 !important;
  color: #FFFFFF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC},
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${TEXT_DESC},
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${r} [data-slot=titlebar-update] {
  background: ${XP_BTN_BG} !important;
  border: 1px solid #003C74 !important;
  border-radius: 4px !important;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.1) !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #003C74 !important;
}

/* Main window panels: flush inside seamless XP window frame */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  border-left: none !important;
  border-right: none !important;
  background: #FFFFFF !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 1px solid #7F9DB9 !important;
}

/* Right & bottom panel tab bars: authentic XP beige #ECE9D8 tab strip sitting BELOW the blue titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: linear-gradient(180deg, #F8F7F2 0%, #ECE9D8 100%) !important;
  border-bottom: 1px solid #919B9C !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  border-radius: 3px !important;
  border: 1px solid #919B9C !important;
  background: ${XP_BTN_BG} !important;
  color: #003C74 !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button:hover {
  box-shadow: ${XP_BTN_HOVER_SHADOW} !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${r} [data-component=browser-address] {
  border-radius: 2px !important;
  border: 1px solid #7F9DB9 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 1px rgba(0, 40, 100, 0.08) !important;
  color: #000000 !important;
}
${r} [data-component=browser-address]:focus-within {
  border-color: #0054E3 !important;
  box-shadow: 0 0 0 1px #7EB4EA !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: ${XP_BTN_BG} !important;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.06) !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  box-shadow: ${XP_BTN_HOVER_SHADOW} !important;
}

/* Session header: iconic Luna Blue active window caption bar */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background: ${XP_CAPTION_BG} !important;
  border-bottom: 1px solid #00138C !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35) !important;
  color: #FFFFFF !important;
  font-family: var(--retro-font-title) !important;
  text-shadow: 1px 1px 0 #0F1089 !important;
}
${r} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
}
${r} [data-session-title] > div [data-component=icon-button-v2]:hover,
${r} [data-session-title] > div [data-component=button-v2]:hover {
  background: rgba(255, 255, 255, 0.22) !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45) !important;
}

/* Composer: crisp XP white textbox with Luna steel-blue border & warm XP bottom toolbar */
${r} [data-component=composer] {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 2px rgba(0, 40, 100, 0.08) !important;
}
${r} [data-component=composer]:focus-within {
  border-color: #0054E3 !important;
  box-shadow: 0 0 0 1px #7EB4EA, inset 1px 1px 2px rgba(0, 40, 100, 0.08) !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: linear-gradient(180deg, #F8F7F2 0%, #ECE9D8 100%) !important;
  border-top: 1px solid #D0CEBF !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 3px !important;
  border: 1px solid #B5B2A0 !important;
  background: ${XP_BTN_BG} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover {
  border-color: #003C74 !important;
  box-shadow: ${XP_BTN_HOVER_SHADOW} !important;
}

/* Inspector / Tree panel: XP Explorer controls & Luna blue selection */
${r} .sd-seg {
  border-radius: 3px !important;
  background: #E2DFCE !important;
  border: 1px solid #919B9C !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  border-radius: 2px !important;
  color: #2B2A26 !important;
}
${r} .sd-seg-active {
  background: ${XP_BTN_BG} !important;
  border: 1px solid #003C74 !important;
  color: #000000 !important;
  font-weight: 600 !important;
  box-shadow: none !important;
}
${r} .sd-filter-pill {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: ${XP_BTN_BG} !important;
  color: #000000 !important;
}
${r} .sd-filter-on {
  border-color: #003C74 !important;
  background: #DCE8FA !important;
  color: #003C74 !important;
}
${r} .sd-rowline {
  border-radius: 2px !important;
}
${r} .sd-rowline.sd-current {
  background: linear-gradient(180deg, #3D7BE0 0%, #316AC5 100%) !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${r} .sd-ctx-menu {
  border-radius: 2px !important;
  background: #FFFFFF !important;
  border: 1px solid #ACA899 !important;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.24) !important;
}

/* User message bubble: crisp XP Luna Blue message panel (reserves #FFFFE1 strictly for tooltips) */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: linear-gradient(180deg, #F0F6FF 0%, #DFEBFE 100%) !important;
  border: 1px solid #8FB2E6 !important;
  border-radius: 5px !important;
  color: #000000 !important;
  box-shadow: 0 1px 2px rgba(0, 35, 100, 0.10), inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=session-activity-chips] button {
  border-radius: 3px !important;
  border: 1px solid #7F9DB9 !important;
  background: ${XP_BTN_BG} !important;
  color: #003C74 !important;
  box-shadow: inset 0 -1px 1px rgba(0, 0, 0, 0.06) !important;
}

/* Code blocks & tool outputs */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  border: 1px solid #7F9DB9 !important;
  border-radius: 2px !important;
  background: #FAF9F4 !important;
}

/* XP Push Buttons — authentic blue border & orange hover glow */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  border-radius: 3px !important;
  border: 1px solid #003C74 !important;
  background: ${XP_BTN_BG} !important;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.08) !important;
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F7F6F0 86%, #E4DEC8 100%) !important;
  box-shadow: ${XP_BTN_HOVER_SHADOW} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: ${XP_BTN_ACTIVE_BG} !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.18) !important;
}

/* XP Default / Primary / Submit buttons — glossy Luna blue halo */
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 3px !important;
  border: 1px solid #003C74 !important;
  background: linear-gradient(180deg, #4B94F7 0%, #2468E0 52%, #1851C4 100%) !important;
  box-shadow: ${XP_BTN_DEFAULT_SHADOW} !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 20, 80, 0.5) !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: linear-gradient(180deg, #62A6FF 0%, #2E74EC 52%, #1E5CD4 100%) !important;
  box-shadow: ${XP_BTN_HOVER_SHADOW} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #FFFFFF !important;
}

/* XP Inputs & Selects */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 2px !important;
  border: 1px solid #7F9DB9 !important;
  background: #FFFFFF !important;
  box-shadow: none !important;
}
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #0054E3 !important;
  outline: none !important;
  box-shadow: 0 0 0 1px #7EB4EA !important;
}

/* XP Tabs — style the outer wrapper (holds label + close ×), keep inner trigger clean */
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper],
${r} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper] {
  border-radius: 3px 3px 0 0 !important;
  border: 1px solid #919B9C !important;
  background: linear-gradient(180deg, #FBFBF8 0%, #EAE7DC 100%) !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
  color: #2B2A26 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:hover:not(:has(> [data-selected])),
${r} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper]:hover:not(:has(> [data-selected])) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F4F2EA 100%) !important;
  box-shadow: inset 0 2px 0 #E68B2C, inset 0 3px 0 #FFC73C !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]),
${r} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  border: 1px solid #919B9C !important;
  box-shadow: inset 0 2px 0 #E68B2C, inset 0 3px 0 #FFC73C !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #316AC5 !important;
  border: 1px solid #003C74 !important;
  border-radius: 3px !important;
  box-shadow: none !important;
  color: #FFFFFF !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}

/* XP Dialogs — classic Luna blue titlebar & #ECE9D8 dialog body */
${r} [data-component=dialog-v2] [data-slot=dialog-container] {
  border-radius: 7px 7px 2px 2px !important;
  border: 2px solid #0054E3 !important;
  background: #ECE9D8 !important;
  box-shadow: 0 8px 24px rgba(0, 19, 140, 0.35), 0 0 0 1px #00138C !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${XP_CAPTION_BG} !important;
  border-bottom: 1px solid #00138C !important;
  padding: 8px 12px !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-family: var(--retro-font-title) !important;
  font-weight: 700 !important;
  text-shadow: 1px 1px 0 #0F1089 !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-close-button] {
  background: linear-gradient(180deg, #E99177 0%, #DF4B29 45%, #C92F14 100%) !important;
  border: 1px solid #FFFFFF !important;
  border-radius: 3px !important;
  color: #FFFFFF !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35) !important;
}

/* XP Menus, Popovers, Tooltips, Toasts */
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=theme-picker-popover] {
  border-radius: 2px !important;
  border: 1px solid #ACA899 !important;
  background: #FFFFFF !important;
  box-shadow: 2px 2px 3px rgba(0, 0, 0, 0.28) !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #316AC5 !important;
  color: #FFFFFF !important;
  border-radius: 0 !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=tooltip-v2],
${r} [data-component=hover-card-content] {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  border-radius: 2px !important;
  box-shadow: 2px 2px 3px rgba(0, 0, 0, 0.24) !important;
}
${r} .toast-v2 {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #003C74 !important;
  border-radius: 6px !important;
  box-shadow: 2px 3px 6px rgba(0, 0, 0, 0.26) !important;
}

/* XP Settings & Search Dialog Headers */
${r} .settings-screen {
  background: #ECE9D8 !important;
  border: none !important;
  border-radius: 0 !important;
}
${r} .settings-tab-header {
  background: #ECE9D8 !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} [data-component=settings-list] {
  border-radius: 4px !important;
  border: 1px solid #D0D0BF !important;
  background: #FAF9F4 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #ECE9D8 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #ECE9D8 !important;
  color: #003C74 !important;
  font-weight: 700 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* XP Switch */
${r} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 32px !important;
  height: 18px !important;
  padding: 1px !important;
  border-radius: 3px !important;
  border: 1px solid #1C5180 !important;
  background: linear-gradient(180deg, #DCE0E8 0%, #F6F5F0 55%, #FFFFFF 100%) !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.18) !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-control],
${r} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: linear-gradient(180deg, #5BB65B 0%, #3A963A 100%) !important;
  border-color: #1F6E1F !important;
  box-shadow: inset 0 1px 2px rgba(10, 58, 10, 0.28) !important;
}
${r} [data-component=switch] [data-slot=switch-thumb],
${r} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 2px !important;
  border: 1px solid #7F9DB9 !important;
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F4EE 55%, #E3DFD3 100%) !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #D6D0C4, 0 1px 1px rgba(0, 0, 0, 0.16) !important;
  transform: translateX(0) !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-thumb],
${r} [data-component=switch] [data-slot=switch-thumb][data-checked],
${r} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 2px !important;
  border: 1px solid #2A752A !important;
  transform: translateX(14px) !important;
}
${r} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${r} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-14px) !important;
}

/* XP Scrollbars — chunky periwinkle-blue Luna thumb with iconic 3-bar embossed grip */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: linear-gradient(90deg, #EDEADF 0%, #F7F5EE 50%, #F2EFE5 100%) !important;
  border-left: 1px solid #E2DED0 !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #7B9ED9 calc(50% - 4px), #FFFFFF calc(50% - 3px), transparent calc(50% - 2px), #7B9ED9 calc(50% - 1px), #FFFFFF 50%, transparent calc(50% + 1px), #7B9ED9 calc(50% + 2px), #FFFFFF calc(50% + 3px), transparent calc(50% + 4px)),
    linear-gradient(90deg, #C9DCFD 0%, #B4CCF7 48%, #A2BEF4 52%, #BFD4F9 100%) !important;
  border: 1px solid #8BA6DC !important;
  border-radius: 2px !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 16px !important;
  background: linear-gradient(90deg, #EDEADF 0%, #F7F5EE 50%, #F2EFE5 100%) !important;
  border-left: 1px solid #DFDBC9 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 12px !important;
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #7B9ED9 calc(50% - 4px), #FFFFFF calc(50% - 3px), transparent calc(50% - 2px), #7B9ED9 calc(50% - 1px), #FFFFFF 50%, transparent calc(50% + 1px), #7B9ED9 calc(50% + 2px), #FFFFFF calc(50% + 3px), transparent calc(50% + 4px)),
    linear-gradient(90deg, #C9DCFD 0%, #B4CCF7 48%, #A2BEF4 52%, #BFD4F9 100%) !important;
  border: 1px solid #7E9DD8 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
  border-radius: 2px !important;
  backdrop-filter: none !important;
}
`,
};
