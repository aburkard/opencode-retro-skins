import {
  buildSquareRadiusCss,
  SCROLLBAR_TARGETS,
  TEXT_DESC,
} from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const WA_BEVEL =
  "inset 1px 1px 0 #56567C, inset -1px -1px 0 #0B0B14, inset 2px 2px 0 #3C3C5C, inset -2px -2px 0 #151524";
const WA_SUNKEN =
  "inset 1px 1px 0 #090910, inset -1px -1px 0 #4B4B6E, inset 2px 2px 0 #12121E";
const WA_HEADER_BG =
  "linear-gradient(180deg, #3C3C5E 0%, #272742 48%, #1C1C32 52%, #24243D 100%)";
const WA_GOLD_STRIPE =
  "repeating-linear-gradient(180deg, #F5C542 0px, #F5C542 1px, #23233A 1px, #23233A 3px)";

export const winampClassicSkin: SkinDefinition = {
  id: "winamp-classic",
  name: "Winamp 2.91 — Classic Steel",
  shortName: "Winamp",
  era: "2003",
  group: "Retro Apps & Workstations",
  description:
    "Dark blue-steel metallic bevels, pitch-black playlist LCD, phosphor green accents, gold ridges & live EQ bar.",
  aliases: ["winamp", "amp", "mp3", "llama", "skin"],
  palette: {
    scheme: "dark",
    grey: {
      50: "#F0F4FF",
      100: "#DCE3F2",
      200: "#B8C2D8",
      300: "#95A1BC",
      400: "#7884A2",
      500: "#5F6A88",
      600: "#4A5270",
      700: "#363A56",
      800: "#292942",
      900: "#202035",
      1000: "#171728",
      1100: "#0D0D18",
      1200: "#05050A",
    },
    bgDeep: "#1B1B2E",
    bgBase: "#0A0C10",
    bgLayer1: "#23233A",
    bgLayer2: "#19192C",
    bgLayer3: "#2E2E4A",
    bgLayer4: "#3A3A5B",
    bgButtonNeutral: "#2E2E4A",
    bgContrast: "#00C838",
    bgIconContrast: "#00C838",
    bgInverse: "#F5C542",
    bgAccent: "#00D840",
    bgCodePath: "#0A2312",

    textBase: "#E8EFFC",
    textMuted: "#B8C4DF",
    textFaint: "#8E9CBD",
    textInverse: "#080810",
    textContrast: "#041408",
    textAccent: "#22FF55",
    textAccentHover: "#7AFF99",
    textCodeAccent: "#F5C542",
    textCodePath: "#22FF55",

    iconBase: "#D0DAF0",
    iconMuted: "#A2B0D0",
    iconFaint: "#7885A8",
    iconInverse: "#080810",
    iconContrast: "#041408",
    iconAccent: "#22FF55",
    iconAccentHover: "#F5C542",

    borderMuted: "#2E2E4A",
    borderBase: "#48486B",
    borderStrong: "#686896",
    borderInverse: "#F5C542",
    borderFocus: "#22FF55",

    overlayHover: "rgba(34, 255, 85, 0.12)",
    overlayPressed: "rgba(34, 255, 85, 0.22)",
    overlayContrastHover: "rgba(255, 255, 255, 0.22)",
    overlayContrastPressed: "rgba(0, 0, 0, 0.28)",
    overlayScrim: "rgba(4, 4, 12, 0.72)",

    stateSuccessBg: "#0A2412",
    stateSuccessFg: "#22FF55",
    stateSuccessBorder: "#147A30",
    stateWarningBg: "#2B2208",
    stateWarningFg: "#F5C542",
    stateWarningBorder: "#997618",
    stateDangerBg: "#2E0C10",
    stateDangerFg: "#FF5566",
    stateDangerBorder: "#9E2230",
    stateInfoBg: "#12223C",
    stateInfoFg: "#66CCFF",
    stateInfoBorder: "#336699",

    selectionBg: "#006622",
    selectionFg: "#22FF55",

    elevationRaised: WA_BEVEL,
    elevationFloating: `${WA_BEVEL}, 0 6px 18px rgba(0, 0, 0, 0.65)`,
    elevationOverlay: `${WA_BEVEL}, 0 10px 28px rgba(0, 0, 0, 0.78)`,
    elevationInput: WA_SUNKEN,
    elevationButtonNeutral: WA_BEVEL,
    elevationButtonContrast: WA_BEVEL,
    elevationElements: WA_BEVEL,

    diff: {
      addBase: "#0B2413",
      addWeak: "#081C0E",
      addStrong: "#113D1E",
      delBase: "#2B0E14",
      delWeak: "#210B0F",
      delStrong: "#44151E",
      addText: "#33FF66",
      delText: "#FF6677",
    },
    syntax: {
      comment: "#6F7B99",
      keyword: "#F5C542",
      string: "#33FF66",
      primitive: "#66CCFF",
      variable: "#E4ECFA",
      property: "#88DDFF",
      type: "#FFBB44",
      constant: "#FF8855",
      operator: "#9BA7C4",
      punctuation: "#8490B0",
      object: "#DDE6FA",
      critical: "#FF5566",
      info: "#66CCFF",
    },
    markdown: {
      heading: "#F5C542",
      link: "#66CCFF",
      linkText: "#66CCFF",
      code: "#22FF55",
      codeBg: "#000000",
      blockQuote: "#9BA7C4",
      emph: "#F5C542",
      strong: "#FFFFFF",
      hr: "#48486B",
      listItem: "#22FF55",
      listEnum: "#F5C542",
      image: "#CC88FF",
    },
    fonts: {
      sans: '"Tahoma", "Verdana", "Arial", sans-serif',
      title: '"Verdana", "Tahoma", sans-serif',
      mono: '"Monaco", "Andale Mono", "Courier New", monospace',
    },
  },
  preview: {
    chromeBg: "#23233A",
    titlebarBg: WA_HEADER_BG,
    titlebarFg: "#F5C542",
    canvasBg: "#05070A",
    sidebarBg: "#1D1D32",
    accentBg: "#00DD44",
    accentFg: "#001A08",
    borderColor: "#56567C",
    radius: "0px",
    winampBars: true,
  },
  buildChromeCss: (r) => `
/* ===== WINAMP 2.x — CLASSIC DARK METALLIC SKIN (1999) ===== */
${r} #root {
  background: #1B1B2E !important;
}

${buildSquareRadiusCss(r)}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic brushed gunmetal with gold Winamp ridge accent */
${r} [data-slot=titlebar-v2] {
  background: ${WA_HEADER_BG} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C, inset 0 -2px 0 #F5C542 !important;
  color: #F5C542 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #23233A !important;
  box-shadow: ${WA_BEVEL} !important;
  color: #B8C2D8 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #000000 !important;
  box-shadow: ${WA_SUNKEN}, inset 0 2px 0 #22FF55 !important;
  color: #22FF55 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC} {
  color: #22FF55 !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Playlist Sidebar: recessed pitch-black playlist LCD framed in brushed gunmetal */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: #23233A !important;
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${r} [data-slot=vertical-tabs-mount]::after,
${r} #review-panel::before {
  background: #48486B !important;
}
${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} #review-panel::after,
${r} [data-slot=automations-header] {
  background:
    linear-gradient(180deg, #272742 0 calc(50% - 5px), transparent calc(50% - 5px) calc(50% + 5px), #1C1C32 calc(50% + 5px) 100%),
    ${WA_GOLD_STRIPE} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C !important;
  color: #F5C542 !important;
}
${r} [data-slot=automations-header] > :is(div, span, h1, h2, button) {
  background: #23233A !important;
  padding-inline: 6px !important;
  color: #F5C542 !important;
}
${r} [data-slot=sidebar-header] {
  background:
    linear-gradient(180deg, #272742 0 calc(50% - 5px), transparent calc(50% - 5px) calc(50% + 5px), #1C1C32 calc(50% + 5px) 100%),
    ${WA_GOLD_STRIPE} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C !important;
  padding-inline: 8px !important;
  color: #F5C542 !important;
}
${r} [data-slot=sidebar-header] button,
${r} [data-slot=collapsed-sidebar-toggle] button,
${r} #review-panel [data-slot=session-review-panel-toggle] button {
  background: #23233A !important;
  box-shadow: ${WA_BEVEL} !important;
  color: #F5C542 !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #F5C542 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #B8C2D8 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #2E2E4A !important;
  color: #F5C542 !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  background: #000000 !important;
  margin: 6px !important;
  box-shadow: ${WA_SUNKEN} !important;
  padding: 5px 4px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #00DD44 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] :is([data-slot=tab-title], [data-slot=icon-svg]) {
  color: #00DD44 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #0B2614 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #132854 !important;
  background: #132854 !important;
  box-shadow: inset 3px 0 0 #22FF55, inset 0 0 0 1px #2E5296 !important;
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
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #F5C542 !important;
}

/* Main window frames: flush inside seamless Winamp steel frame */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  background: #0A0C10 !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 1px solid #48486B !important;
}

/* Panel tab strip: dark brushed steel Winamp tab bar sitting BELOW the 4-bar gold titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: ${WA_HEADER_BG} !important;
  border-bottom: 1px solid #48486B !important;
}
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar > :not([data-slot=tabs-list]) :is(button, [data-slot=icon-svg]),
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky :is(button, [data-slot=icon-svg]) {
  color: #F5C542 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  color: #F5C542 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #23233A !important;
  box-shadow: ${WA_BEVEL} !important;
  border: none !important;
  color: #B8C4DF !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #0A0C10 !important;
  box-shadow: inset 1px 0 0 #48486B, inset -1px 0 0 #48486B, inset 0 2px 0 #22FF55 !important;
  color: #22FF55 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC},
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #22FF55 !important;
}
${r} [data-component=browser-address] {
  background: #000000 !important;
  box-shadow: ${WA_SUNKEN} !important;
  border: 1px solid #48486B !important;
  color: #22FF55 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: linear-gradient(180deg, #2C2C48 0%, #1F1F35 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  border: none !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: authentic 4-bar Winamp gold title ridges with steel cutout plates */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background:
    linear-gradient(180deg, #272742 0 calc(50% - 5px), transparent calc(50% - 5px) calc(50% + 5px), #1C1C32 calc(50% + 5px) 100%),
    ${WA_GOLD_STRIPE} !important;
  border-bottom: 1px solid #080810 !important;
  box-shadow: inset 0 1px 0 #56567C !important;
}
${r} [data-session-title] .session-header-location,
${r} [data-session-title] .session-header-actions {
  background: #23233A !important;
  padding-inline: 8px !important;
  height: 24px !important;
}
${r} [data-session-title] .session-title-rename,
${r} [data-session-title] [data-slot=session-title-child],
${r} [data-session-title] .session-header-title > button {
  background: #23233A !important;
  padding-inline: 5px !important;
  color: #F5C542 !important;
}
${r} [data-session-title] > div :is(span, button, [data-slot=icon-svg], h1, bdi) {
  color: #F5C542 !important;
}

/* Composer: recessed black LCD prompt well + brushed steel toolbar */
${r} [data-component=composer] {
  background: #000000 !important;
  box-shadow: ${WA_SUNKEN} !important;
  border: 1px solid #48486B !important;
}
${r} [data-component=composer]:focus-within {
  border-color: #22FF55 !important;
}
${r} [data-component=composer] [data-component=composer-editor]::before {
  color: #9BA8C8 !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #1C1C32 !important;
  border-top: 1px solid #48486B !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  color: #E8EFFC !important;
  padding-inline: 6px !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) ${TEXT_DESC} {
  color: #E8EFFC !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover,
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover ${TEXT_DESC} {
  color: #F5C542 !important;
}

/* Inspector / Tree panel: Winamp metallic controls & high-contrast playlist selection */
${r} .sd-seg {
  background: #0E0E1A !important;
  box-shadow: ${WA_SUNKEN} !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  color: #B8C4DF !important;
}
${r} .sd-seg-active {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  color: #F5C542 !important;
  font-weight: 700 !important;
}
${r} .sd-filter-pill {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  border: none !important;
  color: #DCE6FA !important;
}
${r} .sd-filter-on {
  background: #0A2412 !important;
  box-shadow: ${WA_SUNKEN}, inset 0 0 0 1px #22FF55 !important;
  color: #22FF55 !important;
}
${r} .sd-rowline.sd-current {
  background: #132854 !important;
  box-shadow: inset 3px 0 0 #22FF55 !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${r} .sd-footer-live,
${r} .sd-branch-running {
  color: #22FF55 !important;
}
${r} .sd-branch-badge,
${r} .sd-num {
  color: #A8B6D6 !important;
}
${r} .sd-ctx-menu {
  background: #23233A !important;
  box-shadow: ${WA_BEVEL}, 0 8px 20px rgba(0, 0, 0, 0.72) !important;
  border: none !important;
}

/* User message: dark steel card with phosphor green left bar */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: #141826 !important;
  border: 1px solid #48486B !important;
  border-left: 3px solid #22FF55 !important;
  color: #E4ECFA !important;
}

/* Code blocks: pitch-black LCD display */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  background: #000000 !important;
  box-shadow: ${WA_SUNKEN} !important;
  border: 1px solid #3A3A5B !important;
}

/* Metallic Steel Beveled Buttons */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  color: #DCE3F2 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: linear-gradient(180deg, #48486F 0%, #30304F 100%) !important;
  color: #F5C542 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: linear-gradient(180deg, #22E855 0%, #00A830 100%) !important;
  box-shadow: inset 1px 1px 0 #99FFBB, inset -1px -1px 0 #004411 !important;
  color: #031508 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #031508 !important;
}

/* Inputs */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #000000 !important;
  box-shadow: ${WA_SUNKEN} !important;
  color: #22FF55 !important;
}

/* Dialogs & Menus */
${r} [data-component=dialog-v2] [data-slot=dialog-container],
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=hover-card-content],
${r} [data-component=theme-picker-popover] {
  background: #23233A !important;
  box-shadow: ${WA_BEVEL}, 0 10px 24px rgba(0, 0, 0, 0.72) !important;
}
${r} [data-component=session-activity-chips] button {
  background: linear-gradient(180deg, #3A3A5A 0%, #26263E 100%) !important;
  box-shadow: ${WA_BEVEL} !important;
  border: none !important;
  color: #F5C542 !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${WA_HEADER_BG} !important;
  border-bottom: 2px solid #F5C542 !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #F5C542 !important;
  text-transform: uppercase;
  letter-spacing: 0.06em !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #0000AA !important;
  color: #FFFFFF !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}

/* Settings & Search Dialog Headers */
${r} .settings-screen {
  background: #1B1B2E !important;
  border: none !important;
  box-shadow: none !important;
}
${r} .settings-tab-header {
  background: #1B1B2E !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #0000AA !important;
  color: #FFFFFF !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=settings-list] {
  background: #171728 !important;
  box-shadow: ${WA_SUNKEN} !important;
  border: 1px solid #3A3A5B !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #23233A !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #23233A !important;
  color: #F5C542 !important;
  font-weight: 700 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Winamp Scrollbars — high-visibility metallic steel thumb with gold grip accent */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 14px !important;
  height: 14px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: #06060C !important;
  border-left: 1px solid #48486B !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background:
    linear-gradient(180deg, transparent calc(50% - 3px), #F5C542 calc(50% - 3px), transparent calc(50% - 2px), #F5C542 50%, transparent calc(50% + 1px), #F5C542 calc(50% + 2px), transparent calc(50% + 3px)),
    linear-gradient(90deg, #626296 0%, #444470 55%, #2E2E4E 100%) !important;
  box-shadow: inset 1px 1px 0 #8E8EC4, inset -1px -1px 0 #121222 !important;
  border-radius: 0 !important;
  border: none !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 14px !important;
  background: #06060C !important;
  border-left: 1px solid #48486B !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 12px !important;
  background:
    linear-gradient(180deg, transparent calc(50% - 3px), #F5C542 calc(50% - 3px), transparent calc(50% - 2px), #F5C542 50%, transparent calc(50% + 1px), #F5C542 calc(50% + 2px), transparent calc(50% + 3px)),
    linear-gradient(90deg, #626296 0%, #444470 55%, #2E2E4E 100%) !important;
  box-shadow: inset 1px 1px 0 #8E8EC4, inset -1px -1px 0 #121222 !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`,
};
