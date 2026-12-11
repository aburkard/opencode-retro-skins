import {
  buildSquareRadiusCss,
  SCROLLBAR_TARGETS,
  TEXT_DESC,
} from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const W95_RAISED =
  "inset -1px -1px 0 #0A0A0A, inset 1px 1px 0 #FFFFFF, inset -2px -2px 0 #808080, inset 2px 2px 0 #DFDFDF";
const W95_PRESSED =
  "inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #0A0A0A, inset -2px -2px 0 #DFDFDF, inset 2px 2px 0 #808080";
const W95_SUNKEN =
  "inset -1px -1px 0 #FFFFFF, inset 1px 1px 0 #808080, inset -2px -2px 0 #DFDFDF, inset 2px 2px 0 #0A0A0A";
const W95_CHECKER =
  "conic-gradient(#C0C0C0 90deg, #FFFFFF 90deg 180deg, #C0C0C0 180deg 270deg, #FFFFFF 270deg) 0 0 / 2px 2px";

export const win95ClassicSkin: SkinDefinition = {
  id: "win95-classic",
  name: "Windows 95 — Classic 3D",
  shortName: "Win 95",
  era: "1995",
  group: "Classic Desktop",
  description:
    "Pixel-exact #C0C0C0 double bevels, solid #000080 Navy titlebars, #008080 Teal desktop & checkered scrollbars.",
  aliases: ["win95", "95", "win98", "98", "windows95", "classic"],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#DFDFDF",
      200: "#C0C0C0",
      300: "#B0B0B0",
      400: "#969696",
      500: "#808080",
      600: "#606060",
      700: "#404040",
      800: "#2A2A2A",
      900: "#1C1C1C",
      1000: "#101010",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#008080",
    bgBase: "#FFFFFF",
    bgLayer1: "#C0C0C0",
    bgLayer2: "#DFDFDF",
    bgLayer3: "#B4B4B4",
    bgLayer4: "#9A9A9A",
    bgButtonNeutral: "#C0C0C0",
    bgContrast: "#000080",
    bgIconContrast: "#000080",
    bgInverse: "#000080",
    bgAccent: "#000080",
    bgCodePath: "#E8F4F4",

    textBase: "#000000",
    textMuted: "#3A3A3A",
    textFaint: "#5E5E5E",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#000080",
    textAccentHover: "#0000CC",
    textCodeAccent: "#000080",
    textCodePath: "#005555",

    iconBase: "#000000",
    iconMuted: "#404040",
    iconFaint: "#787878",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFFFFF",
    iconAccent: "#000080",
    iconAccentHover: "#008080",

    borderMuted: "#A0A0A0",
    borderBase: "#808080",
    borderStrong: "#0A0A0A",
    borderInverse: "#000080",
    borderFocus: "#000080",

    overlayHover: "rgba(0, 0, 128, 0.10)",
    overlayPressed: "rgba(0, 0, 128, 0.22)",
    overlayContrastHover: "rgba(255, 255, 255, 0.16)",
    overlayContrastPressed: "rgba(0, 0, 0, 0.25)",
    overlayScrim: "rgba(0, 0, 0, 0.36)",

    stateSuccessBg: "#E2F4E2",
    stateSuccessFg: "#006600",
    stateSuccessBorder: "#008000",
    stateWarningBg: "#FFFFD0",
    stateWarningFg: "#804000",
    stateWarningBorder: "#808000",
    stateDangerBg: "#FDE2E2",
    stateDangerFg: "#AA0000",
    stateDangerBorder: "#C00000",
    stateInfoBg: "#E0F2F2",
    stateInfoFg: "#005555",
    stateInfoBorder: "#008080",

    selectionBg: "#000080",
    selectionFg: "#FFFFFF",

    elevationRaised: W95_RAISED,
    elevationFloating: `${W95_RAISED}, 2px 2px 0 rgba(0, 0, 0, 0.30)`,
    elevationOverlay: `${W95_RAISED}, 4px 4px 0 rgba(0, 0, 0, 0.35)`,
    elevationInput: W95_SUNKEN,
    elevationButtonNeutral: W95_RAISED,
    elevationButtonContrast: W95_RAISED,
    elevationElements: W95_RAISED,

    diff: {
      addBase: "#E0F4E0",
      addWeak: "#EFFAEF",
      addStrong: "#B8E6B8",
      delBase: "#FBE0E0",
      delWeak: "#FFF0F0",
      delStrong: "#F4B8B8",
      addText: "#006600",
      delText: "#990000",
    },
    syntax: {
      comment: "#008000",
      keyword: "#000080",
      string: "#800000",
      primitive: "#0000CC",
      variable: "#000000",
      property: "#006060",
      type: "#008080",
      constant: "#804000",
      operator: "#000000",
      punctuation: "#404040",
      object: "#000080",
      critical: "#C00000",
      info: "#008080",
    },
    markdown: {
      heading: "#000080",
      link: "#0000EE",
      linkText: "#0000EE",
      code: "#800000",
      codeBg: "#F2F2F2",
      blockQuote: "#404040",
      emph: "#006060",
      strong: "#000000",
      hr: "#808080",
      listItem: "#000080",
      listEnum: "#008080",
      image: "#800080",
    },
    fonts: {
      sans: '"Microsoft Sans Serif", "Tahoma", "Arial", sans-serif',
      title: '"Microsoft Sans Serif", "Tahoma", sans-serif',
      mono: '"Courier New", "Monaco", monospace',
    },
  },
  preview: {
    chromeBg: "#008080",
    titlebarBg: "#000080",
    titlebarFg: "#FFFFFF",
    canvasBg: "#FFFFFF",
    sidebarBg: "#C0C0C0",
    accentBg: "#C0C0C0",
    accentFg: "#000000",
    borderColor: "#000000",
    radius: "0px",
  },
  buildChromeCss: (r) => `
/* ===== WINDOWS 95 CLASSIC 3D BEVEL (1995) ===== */
${r} #root {
  background: #008080 !important;
}

${buildSquareRadiusCss(r)}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic solid Win95 #000080 Navy */
${r} [data-slot=titlebar-v2] {
  background: #000080 !important;
  border-bottom: 2px solid #C0C0C0 !important;
  color: #FFFFFF !important;
}
${r} [data-slot=titlebar-v2] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: ${W95_CHECKER} !important;
  box-shadow: ${W95_PRESSED} !important;
  font-weight: 700 !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: authentic #C0C0C0 silver Explorer pane with pure white sunken tree well! */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: #C0C0C0 !important;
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
  background: #000080 !important;
  border-bottom: 2px solid #C0C0C0 !important;
  color: #FFFFFF !important;
}
${r} [data-slot=automations-header] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-slot=sidebar-header] {
  background: #000080 !important;
  color: #FFFFFF !important;
  border-bottom: 2px solid #C0C0C0 !important;
  padding-inline: 8px !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF !important;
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
  background: #DFDFDF !important;
  box-shadow: ${W95_RAISED} !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  margin: 6px !important;
  box-shadow: ${W95_SUNKEN} !important;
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
  background: #E8E8F8 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #000080 !important;
  background: #000080 !important;
  color: #FFFFFF !important;
  outline: 1px dotted #FFFF00 !important;
  outline-offset: -1px !important;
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
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #000000 !important;
}

/* Main windows: flush inside seamless Win95 application frame */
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

/* Panel tab strip: authentic Win95 #C0C0C0 folder-tab bar sitting BELOW the navy titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #C0C0C0 !important;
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
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border: none !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px 0 0 #0A0A0A, inset 2px 2px 0 #DFDFDF, inset -2px 0 0 #808080 !important;
  font-weight: 700 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${r} [data-component=browser-address] {
  background: #FFFFFF !important;
  box-shadow: ${W95_SUNKEN} !important;
  border: none !important;
  color: #000000 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border: none !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:active {
  box-shadow: ${W95_PRESSED} !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: solid #000080 Win95 window caption bar */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background: #000080 !important;
  color: #FFFFFF !important;
  font-weight: 700 !important;
  border-bottom: 2px solid #C0C0C0 !important;
}
${r} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
}

/* Composer: sunken Win95 multiline edit control + #C0C0C0 beveled control strip */
${r} [data-component=composer] {
  background: #FFFFFF !important;
  box-shadow: ${W95_SUNKEN} !important;
  border: 2px solid #C0C0C0 !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #C0C0C0 !important;
  border-top: 1px solid #808080 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  box-shadow: ${W95_PRESSED} !important;
}

/* Inspector / Tree panel: Win95 3D buttons & solid #000080 Navy selection */
${r} .sd-seg {
  background: #C0C0C0 !important;
  box-shadow: ${W95_SUNKEN} !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  color: #000000 !important;
}
${r} .sd-seg-active {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} .sd-filter-pill {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border: none !important;
  color: #000000 !important;
}
${r} .sd-filter-on {
  background: ${W95_CHECKER} !important;
  box-shadow: ${W95_PRESSED} !important;
  color: #000080 !important;
  font-weight: 700 !important;
}
${r} .sd-rowline.sd-current {
  background: #000080 !important;
  color: #FFFFFF !important;
  outline: 1px dotted #FFFF00 !important;
  outline-offset: -1px !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${r} .sd-ctx-menu {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED}, 2px 2px 0 rgba(0, 0, 0, 0.3) !important;
  border: none !important;
}

/* User message: classic raised silver note box + Win95 activity chips & pale yellow tooltips */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: #ECECEC !important;
  box-shadow: ${W95_RAISED} !important;
  color: #000000 !important;
}
${r} [data-component=session-activity-chips] button {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border: none !important;
  color: #000000 !important;
}
${r} [data-component=hover-card-content] {
  background: #FFFFE1 !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  background: #F5F5F5 !important;
  box-shadow: ${W95_SUNKEN} !important;
  border: none !important;
}
${r} [data-component=markdown-code] :is(pre, [data-slot=markdown-code-content]) {
  background: #F5F5F5 !important;
}

/* Pixel-exact Win95 Buttons + 1px dotted focus rectangle */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  box-shadow: ${W95_PRESSED} !important;
  transform: translate(1px, 1px);
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: #C0C0C0 !important;
  color: #000000 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
  border: 1px solid #000000 !important;
  box-shadow: ${W95_RAISED} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):active:not(:disabled) {
  box-shadow: ${W95_PRESSED} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):focus-visible {
  outline: 1px dotted #000000 !important;
  outline-offset: -4px !important;
}

/* Inputs & Selects */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #FFFFFF !important;
  box-shadow: ${W95_SUNKEN} !important;
}

/* Win95 Dialogs */
${r} [data-component=dialog-v2] [data-slot=dialog-container] {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED}, 4px 4px 0 rgba(0, 0, 0, 0.35) !important;
  padding: 3px !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: #000080 !important;
  padding: 5px 8px !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-close-button] {
  background: #C0C0C0 !important;
  color: #000000 !important;
  box-shadow: ${W95_RAISED} !important;
}

/* Menus, Popovers, Tooltips */
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=theme-picker-popover] {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  padding: 3px !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #000080 !important;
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
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Settings screen on #C0C0C0 dialog sheet + Search Dialog headers */
${r} .settings-screen {
  background: #C0C0C0 !important;
  border: none !important;
  box-shadow: none !important;
}
${r} .settings-tab-header {
  background: #C0C0C0 !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #000080 !important;
  color: #FFFFFF !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=settings-list] {
  background: #DFDFDF !important;
  box-shadow: ${W95_SUNKEN} !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #C0C0C0 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #C0C0C0 !important;
  color: #000080 !important;
  font-weight: 700 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Switch -> classic Win95 recessed box */
${r} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 32px !important;
  height: 18px !important;
  padding: 2px !important;
  border: none !important;
  border-radius: 0 !important;
  background: #FFFFFF !important;
  box-shadow: ${W95_SUNKEN} !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-control],
${r} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: #008080 !important;
}
${r} [data-component=switch] [data-slot=switch-thumb],
${r} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 0 !important;
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border: none !important;
  transform: translateX(0) !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-thumb],
${r} [data-component=switch] [data-slot=switch-thumb][data-checked],
${r} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 0 !important;
  transform: translateX(14px) !important;
}
${r} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${r} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-14px) !important;
}

/* Authentic 2x2 pixel checkered Win95 Scrollbar */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: ${W95_CHECKER} !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border-radius: 0 !important;
  border: none !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 16px !important;
  background: ${W95_CHECKER} !important;
  border-left: 1px solid #808080 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 14px !important;
  background: #C0C0C0 !important;
  box-shadow: ${W95_RAISED} !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`,
};
