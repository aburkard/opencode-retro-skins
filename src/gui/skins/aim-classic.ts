import {
  buildSquareRadiusCss,
  SCROLLBAR_TARGETS,
  TEXT_DESC,
} from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const AIM_RAISED =
  "inset -1px -1px 0 #404040, inset 1px 1px 0 #FFFFFF, inset -2px -2px 0 #808080, inset 2px 2px 0 #DFDFDF";
const AIM_PRESSED =
  "inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #404040, inset -2px -2px 0 #DFDFDF, inset 2px 2px 0 #808080";
const AIM_SUNKEN =
  "inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #808080, inset -2px -2px 0 #D4D0C8, inset 2px 2px 0 #404040";
const AIM_TITLEBAR =
  "linear-gradient(180deg, #16449C 0%, #0E317D 48%, #0A246A 100%)";

export const aimClassicSkin: SkinDefinition = {
  id: "aim-classic",
  name: "AIM — Classic 4.7 / 5.9",
  shortName: "AIM",
  era: "2000",
  group: "Retro Apps & Workstations",
  description:
    "Y2K AOL Instant Messenger Buddy List & IM window: Win2K #D4D0C8 bevels, #0A246A blue gradient & AIM gold.",
  aliases: ["aim", "aol", "buddy", "icq", "im", "y2k"],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#F6F5F1",
      200: "#D4D0C8",
      300: "#C4C0B8",
      400: "#A6A29A",
      500: "#808080",
      600: "#5C5C5C",
      700: "#404040",
      800: "#2A2A2A",
      900: "#1A1A1A",
      1000: "#101010",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#D4D0C8",
    bgBase: "#FFFFFF",
    bgLayer1: "#ECEAE4",
    bgLayer2: "#D4D0C8",
    bgLayer3: "#C4C0B8",
    bgLayer4: "#B0ACA4",
    bgButtonNeutral: "#D4D0C8",
    bgContrast: "#003399",
    bgIconContrast: "#003399",
    bgInverse: "#0A246A",
    bgAccent: "#0A246A",
    bgCodePath: "#FFF7CC",

    textBase: "#000000",
    textMuted: "#444444",
    textFaint: "#6E6E6E",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#0000CC",
    textAccentHover: "#CC0000",
    textCodeAccent: "#0000AA",
    textCodePath: "#0A246A",

    iconBase: "#0A246A",
    iconMuted: "#505050",
    iconFaint: "#808080",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFCC00",
    iconAccent: "#003399",
    iconAccentHover: "#CC0000",

    borderMuted: "#B8B4AC",
    borderBase: "#808080",
    borderStrong: "#404040",
    borderInverse: "#0A246A",
    borderFocus: "#0A246A",

    overlayHover: "rgba(10, 36, 106, 0.10)",
    overlayPressed: "rgba(10, 36, 106, 0.20)",
    overlayContrastHover: "rgba(255, 204, 0, 0.22)",
    overlayContrastPressed: "rgba(0, 0, 0, 0.25)",
    overlayScrim: "rgba(10, 20, 48, 0.38)",

    stateSuccessBg: "#E6F4E6",
    stateSuccessFg: "#006600",
    stateSuccessBorder: "#4A9E4A",
    stateWarningBg: "#FFF8C6",
    stateWarningFg: "#7A4D00",
    stateWarningBorder: "#D4A017",
    stateDangerBg: "#FCE4E4",
    stateDangerFg: "#CC0000",
    stateDangerBorder: "#CC4444",
    stateInfoBg: "#E5EEFB",
    stateInfoFg: "#0A246A",
    stateInfoBorder: "#5C8ECA",

    selectionBg: "#0A246A",
    selectionFg: "#FFFFFF",

    elevationRaised: AIM_RAISED,
    elevationFloating: `${AIM_RAISED}, 2px 2px 0 rgba(0, 0, 0, 0.25)`,
    elevationOverlay: `${AIM_RAISED}, 4px 4px 0 rgba(0, 0, 0, 0.30)`,
    elevationInput: AIM_SUNKEN,
    elevationButtonNeutral: AIM_RAISED,
    elevationButtonContrast: AIM_RAISED,
    elevationElements: AIM_RAISED,

    diff: {
      addBase: "#E3F6E3",
      addWeak: "#EFFBEF",
      addStrong: "#C0E8C0",
      delBase: "#FDE4E4",
      delWeak: "#FFF1F1",
      delStrong: "#F7C0C0",
      addText: "#006600",
      delText: "#CC0000",
    },
    syntax: {
      comment: "#008000",
      keyword: "#0000CC",
      string: "#AA0000",
      primitive: "#000099",
      variable: "#000000",
      property: "#0A246A",
      type: "#006666",
      constant: "#993300",
      operator: "#333333",
      punctuation: "#444444",
      object: "#003366",
      critical: "#CC0000",
      info: "#003399",
    },
    markdown: {
      heading: "#0A246A",
      link: "#0000EE",
      linkText: "#0000EE",
      code: "#CC0000",
      codeBg: "#F7F5EE",
      blockQuote: "#4A4A4A",
      emph: "#003399",
      strong: "#000000",
      hr: "#808080",
      listItem: "#003399",
      listEnum: "#CC0000",
      image: "#800080",
    },
    fonts: {
      sans: '"Tahoma", "Microsoft Sans Serif", "Arial", sans-serif',
      title: '"Tahoma", "Arial", sans-serif',
      mono: '"Courier New", "Monaco", monospace',
    },
  },
  preview: {
    chromeBg: "#D4D0C8",
    titlebarBg: AIM_TITLEBAR,
    titlebarFg: "#FFFFFF",
    canvasBg: "#FFFFFF",
    sidebarBg: "#FFFFFF",
    accentBg: "#FFCC00",
    accentFg: "#002266",
    borderColor: "#404040",
    radius: "0px",
  },
  buildChromeCss: (r) => `
/* ===== AIM CLASSIC 4.7 / 5.9 — Y2K BUDDY LIST & IM (2000) ===== */
${r} #root {
  background: #D4D0C8 !important;
}

${buildSquareRadiusCss(r)}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Top titlebar: Win2K / AIM navy gradient with AIM gold rule */
${r} [data-slot=titlebar-v2] {
  background: ${AIM_TITLEBAR} !important;
  border-bottom: 2px solid #FFCC00 !important;
  color: #FFFFFF !important;
}
${r} [data-slot=titlebar-v2] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: ${AIM_PRESSED} !important;
  border-top: 2px solid #FFCC00 !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Buddy List Sidebar: classic recessed white list framed in #D4D0C8 */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: #D4D0C8 !important;
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${r} [data-slot=vertical-tabs-mount]::after,
${r} #review-panel::before {
  background: #808080 !important;
}
${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} #review-panel::after,
${r} [data-slot=automations-header] {
  background: ${AIM_TITLEBAR} !important;
  border-bottom: 2px solid #FFCC00 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  color: #FFFFFF !important;
}
${r} [data-slot=automations-header] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-slot=sidebar-header] {
  background: ${AIM_TITLEBAR} !important;
  border-bottom: 2px solid #FFCC00 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  padding-inline: 8px !important;
  color: #FFFFFF !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFCC00 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #ECEAE4 !important;
  box-shadow: ${AIM_RAISED} !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  margin: 6px !important;
  box-shadow: ${AIM_SUNKEN} !important;
  padding: 5px 4px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #EEF4FF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #0A246A !important;
  background: #0A246A !important;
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
${r} [data-slot=tab-status-dot] {
  background: #FFCC00 !important;
  border: 1px solid #0A246A !important;
}

/* Bottom-left sidebar skin button */
${r} [data-slot=titlebar-update] {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #0A246A !important;
}

/* Main IM window frame: flush inside continuous AIM chrome */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  background: #FFFFFF !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 2px solid #808080 !important;
}

/* Panel tab strip: authentic Win2K / AIM #D4D0C8 toolbar sitting BELOW the titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #D4D0C8 !important;
  border-bottom: 1px solid #808080 !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  border: none !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: inset 1px 0 0 #FFFFFF, inset -1px 0 0 #404040, inset 2px 0 0 #DFDFDF, inset -2px 0 0 #808080, inset 0 2px 0 #FFCC00 !important;
  font-weight: 700 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${r} [data-component=browser-address] {
  background: #FFFFFF !important;
  box-shadow: ${AIM_SUNKEN} !important;
  border: none !important;
  color: #000000 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  border: none !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:active {
  box-shadow: ${AIM_PRESSED} !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: AIM IM window blue gradient bar with gold rule */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background: ${AIM_TITLEBAR} !important;
  border-bottom: 2px solid #FFCC00 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${r} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
  text-shadow: 0 1px 1px rgba(0, 12, 48, 0.7) !important;
}

/* IM Message Styling — authentic inline left-aligned AIM 5.9 transcript (Red You: + Blue OpenCode:) */
${r} [data-component=user-message] {
  align-items: flex-start !important;
}
${r} [data-component=user-message] > div {
  align-self: flex-start !important;
  margin-inline-start: 0 !important;
}
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: transparent !important;
  border: none !important;
  border-bottom: 1px dotted #DFDDD4 !important;
  padding: 4px 2px 8px !important;
  margin-inline-start: 0 !important;
  width: 100% !important;
  max-width: 100% !important;
  text-align: left !important;
  color: #000000 !important;
}
${r} [data-component=user-message] [data-slot=user-message-text]::before {
  content: "You: ";
  color: #CC0000;
  font-weight: 700;
}
${r} [data-component=text-part] [data-slot=text-part-body]::before {
  content: "OpenCode:";
  display: block;
  color: #0000CC;
  font-weight: 700;
  margin-bottom: 2px;
}
${r} [data-component=session-activity-chips] button {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  border: none !important;
  color: #0A246A !important;
}
${r} [data-component=hover-card-content] {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
}

/* IM Composer: classic sunken white IM input box + Win2K AIM formatting toolbar */
${r} [data-component=composer] {
  background: #FFFFFF !important;
  box-shadow: ${AIM_SUNKEN} !important;
  border: 2px solid #D4D0C8 !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #D4D0C8 !important;
  border-top: 1px solid #808080 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  box-shadow: ${AIM_PRESSED} !important;
}

/* Inspector / Tree panel: Win2K / AIM 3D controls & #0A246A selection */
${r} .sd-seg {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_SUNKEN} !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  color: #000000 !important;
}
${r} .sd-seg-active {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  color: #0A246A !important;
  font-weight: 700 !important;
}
${r} .sd-filter-pill {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  border: none !important;
  color: #000000 !important;
}
${r} .sd-filter-on {
  background: #ECEAE4 !important;
  box-shadow: ${AIM_PRESSED} !important;
  color: #0A246A !important;
}
${r} .sd-rowline.sd-current {
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${r} .sd-ctx-menu {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED}, 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
  border: none !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  background: #F8F7F2 !important;
  box-shadow: ${AIM_SUNKEN} !important;
  border: none !important;
}
${r} [data-component=markdown-code] :is(pre, [data-slot=markdown-code-content]) {
  background: #F8F7F2 !important;
}

/* Classic Win2K / AIM 3D Beveled Buttons */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  box-shadow: ${AIM_PRESSED} !important;
  transform: translate(1px, 1px);
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: linear-gradient(180deg, #FFE04A 0%, #FFCC00 100%) !important;
  box-shadow: ${AIM_RAISED} !important;
  color: #001B5E !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #001B5E !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):active:not(:disabled) {
  box-shadow: ${AIM_PRESSED} !important;
}

/* Inputs & Selects */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #FFFFFF !important;
  box-shadow: ${AIM_SUNKEN} !important;
}

/* Dialogs */
${r} [data-component=dialog-v2] [data-slot=dialog-container] {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED}, 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  padding: 3px !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${AIM_TITLEBAR} !important;
  padding: 6px 10px !important;
  border-bottom: 2px solid #FFCC00 !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-close-button] {
  background: #D4D0C8 !important;
  color: #000000 !important;
  box-shadow: ${AIM_RAISED} !important;
}

/* Menus, Popovers, Tooltips */
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=theme-picker-popover] {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED}, 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
  padding: 3px !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=tooltip-v2],
${r} .toast-v2 {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.25) !important;
}

/* Settings & Search Dialog Headers */
${r} .settings-screen {
  background: #D4D0C8 !important;
  border: none !important;
  box-shadow: none !important;
}
${r} .settings-tab-header {
  background: #D4D0C8 !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #0A246A !important;
  color: #FFFFFF !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=settings-list] {
  background: #ECEAE4 !important;
  box-shadow: ${AIM_SUNKEN} !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #D4D0C8 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #D4D0C8 !important;
  color: #0A246A !important;
  font-weight: 700 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Scrollbars */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: #E8E5DE !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  border-radius: 0 !important;
  border: none !important;
}
${r} .scroll-view__thumb {
  opacity: 0.94 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 15px !important;
  background: #E8E5DE !important;
  border-left: 1px solid #B8B4AC !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 13px !important;
  background: #D4D0C8 !important;
  box-shadow: ${AIM_RAISED} !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`,
};
