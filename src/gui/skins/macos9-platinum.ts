import { SCROLLBAR_TARGETS, TEXT_DESC } from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const PLATINUM_RIDGES =
  "repeating-linear-gradient(180deg, #FFFFFF 0px, #FFFFFF 1px, #777777 1px, #777777 2px)";
const PLATINUM_BTN_BEVEL =
  "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #888888, inset 2px 2px 0 #EEEEEE, inset -2px -2px 0 #BBBBBB";
const PLATINUM_BTN_PRESSED =
  "inset 1px 1px 0 #444444, inset -1px -1px 0 #888888, inset 2px 2px 0 #555555";
const PLATINUM_SUNKEN =
  "inset 1px 1px 0 #888888, inset -1px -1px 0 #FFFFFF, 0 0 0 1px #000000";

export const macos9PlatinumSkin: SkinDefinition = {
  id: "macos9-platinum",
  name: "Mac OS 9 — Platinum",
  shortName: "Mac OS 9",
  era: "1999",
  group: "Classic Desktop",
  description:
    "Classic Apple Appearance Manager: 1px black frames, horizontal titlebar ridges, lavender scrollbars & double-ring default buttons.",
  aliases: ["macos9", "os9", "os8", "platinum", "classic-mac", "system9"],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#EEEEEE",
      200: "#DDDDDD",
      300: "#CCCCCC",
      400: "#AAAAAA",
      500: "#888888",
      600: "#666666",
      700: "#444444",
      800: "#333333",
      900: "#222222",
      1000: "#111111",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#CCCCCC",
    bgBase: "#FFFFFF",
    bgLayer1: "#DDDDDD",
    bgLayer2: "#EEEEEE",
    bgLayer3: "#CCCCCC",
    bgLayer4: "#BBBBBB",
    bgButtonNeutral: "#DDDDDD",
    bgContrast: "#666699",
    bgIconContrast: "#666699",
    bgInverse: "#000000",
    bgAccent: "#666699",
    bgCodePath: "#ECECFF",

    textBase: "#000000",
    textMuted: "#444444",
    textFaint: "#666666",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#333377",
    textAccentHover: "#1A1A55",
    textCodeAccent: "#333377",
    textCodePath: "#333377",

    iconBase: "#000000",
    iconMuted: "#444444",
    iconFaint: "#777777",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFFFFF",
    iconAccent: "#666699",
    iconAccentHover: "#333377",

    borderMuted: "#AAAAAA",
    borderBase: "#777777",
    borderStrong: "#000000",
    borderInverse: "#000000",
    borderFocus: "#666699",

    overlayHover: "rgba(102, 102, 153, 0.14)",
    overlayPressed: "rgba(102, 102, 153, 0.26)",
    overlayContrastHover: "rgba(255, 255, 255, 0.16)",
    overlayContrastPressed: "rgba(0, 0, 0, 0.24)",
    overlayScrim: "rgba(0, 0, 0, 0.32)",

    stateSuccessBg: "#E3F2E5",
    stateSuccessFg: "#1B5E20",
    stateSuccessBorder: "#4A8C4F",
    stateWarningBg: "#FFF6CC",
    stateWarningFg: "#7A4C00",
    stateWarningBorder: "#CC9900",
    stateDangerBg: "#FBE2E2",
    stateDangerFg: "#990000",
    stateDangerBorder: "#BB3333",
    stateInfoBg: "#E6E6FA",
    stateInfoFg: "#333366",
    stateInfoBorder: "#666699",

    selectionBg: "#CCCCFF",
    selectionFg: "#000000",

    elevationRaised:
      "0 0 0 1px #000000, inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #999999",
    elevationFloating: "2px 2px 0 rgba(0, 0, 0, 0.35), 0 0 0 1px #000000",
    elevationOverlay: "3px 3px 0 rgba(0, 0, 0, 0.42), 0 0 0 1px #000000",
    elevationInput: PLATINUM_SUNKEN,
    elevationButtonNeutral: PLATINUM_BTN_BEVEL,
    elevationButtonContrast: `${PLATINUM_BTN_BEVEL}, 0 0 0 1px #DDDDDD, 0 0 0 2px #777777, 0 0 0 3px #000000`,
    elevationElements: "1px 1px 0 rgba(0, 0, 0, 0.25)",

    diff: {
      addBase: "#E3F4E4",
      addWeak: "#EFFAEF",
      addStrong: "#C0E4C2",
      delBase: "#FBE3E3",
      delWeak: "#FFF1F1",
      delStrong: "#F4BFBF",
      addText: "#165C1A",
      delText: "#991111",
    },
    syntax: {
      comment: "#556655",
      keyword: "#333399",
      string: "#991111",
      primitive: "#114488",
      variable: "#000000",
      property: "#444477",
      type: "#663377",
      constant: "#774400",
      operator: "#222222",
      punctuation: "#444444",
      object: "#222255",
      critical: "#AA0000",
      info: "#333377",
    },
    markdown: {
      heading: "#222266",
      link: "#2233AA",
      linkText: "#2233AA",
      code: "#663366",
      codeBg: "#F2F2F8",
      blockQuote: "#444444",
      emph: "#444488",
      strong: "#000000",
      hr: "#888888",
      listItem: "#333377",
      listEnum: "#666699",
      image: "#663377",
    },
    fonts: {
      sans: '"Geneva", "Helvetica", "Lucida Grande", sans-serif',
      title: '"Charcoal", "Chicago", "Geneva", "Helvetica", sans-serif',
      mono: '"Monaco", "Courier", monospace',
    },
  },
  preview: {
    chromeBg: "#DDDDDD",
    titlebarBg: PLATINUM_RIDGES,
    titlebarFg: "#000000",
    canvasBg: "#FFFFFF",
    sidebarBg: "#DDDDDD",
    accentBg: "#666699",
    accentFg: "#FFFFFF",
    borderColor: "#000000",
    radius: "2px",
    platinumStripes: true,
  },
  buildChromeCss: (r) => `
/* ===== CLASSIC MAC OS 8 / 9 — PLATINUM (1999) ===== */
${r} #root {
  background: #CCCCCC !important;
}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic 6-stripe Platinum ridges */
${r} [data-slot=titlebar-v2] {
  background:
    linear-gradient(180deg, #DDDDDD 0 5px, transparent 5px calc(100% - 5px), #DDDDDD calc(100% - 5px) 100%),
    ${PLATINUM_RIDGES} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  border-radius: 3px 3px 0 0 !important;
  box-shadow: inset 1px 1px 0 #EEEEEE, inset -1px 0 0 #999999 !important;
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #EEEEEE !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset 0 2px 0 #666699 !important;
  font-weight: 700 !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: Platinum Finder panel */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: #DDDDDD !important;
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${r} [data-slot=vertical-tabs-mount]::after,
${r} #review-panel::before {
  background: #000000 !important;
}
${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} #review-panel::after,
${r} [data-slot=automations-header] {
  background:
    linear-gradient(180deg, #DDDDDD 0 calc(50% - 6px), transparent calc(50% - 6px) calc(50% + 6px), #DDDDDD calc(50% + 6px) 100%),
    ${PLATINUM_RIDGES} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
}
${r} [data-slot=automations-header] > :is(div, span, h1, h2, button) {
  background: #DDDDDD !important;
  padding-inline: 6px !important;
}
${r} [data-slot=sidebar-header] {
  background:
    linear-gradient(180deg, #DDDDDD 0 calc(50% - 6px), transparent calc(50% - 6px) calc(50% + 6px), #DDDDDD calc(50% + 6px) 100%),
    ${PLATINUM_RIDGES} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
  padding-inline: 8px !important;
}
${r} [data-slot=sidebar-header] button,
${r} [data-slot=collapsed-sidebar-toggle] button,
${r} #review-panel [data-slot=session-review-panel-toggle] button {
  width: 22px !important;
  height: 22px !important;
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  border-radius: 2px !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #888888 !important;
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
  border-radius: 0 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #EEEEEE !important;
  box-shadow: inset 0 0 0 1px #888888 !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  margin: 6px !important;
  box-shadow: inset 1px 1px 0 #999999 !important;
  padding: 4px 3px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 0 !important;
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #ECECFF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #666699 !important;
  background: #666699 !important;
  color: #FFFFFF !important;
  border-radius: 0 !important;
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
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  border-radius: 3px !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #000000 !important;
}

/* Main window panes: flush inside seamless Platinum window */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  border-left: none !important;
  border-right: none !important;
  background: #FFFFFF !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 1px solid #000000 !important;
}

/* Panel tab strip: classic Mac OS 9 #DDDDDD Platinum tab bar sitting BELOW the 6-line titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #DDDDDD !important;
  border-bottom: 1px solid #000000 !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  border-radius: 2px !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  border-radius: 3px 3px 0 0 !important;
  box-shadow: inset 1px 1px 0 #EEEEEE, inset -1px 0 0 #999999 !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset 0 2px 0 #666699 !important;
  font-weight: 700 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${r} [data-component=browser-address] {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #999999 !important;
  color: #000000 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  background: #ECECFF !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: authentic 6-line Mac OS 9 Platinum ridges with solid #DDDDDD cutout plates */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background:
    linear-gradient(180deg, #DDDDDD 0 calc(50% - 6px), transparent calc(50% - 6px) calc(50% + 6px), #DDDDDD calc(50% + 6px) 100%),
    ${PLATINUM_RIDGES} !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #999999 !important;
}
${r} [data-session-title] .session-header-location,
${r} [data-session-title] .session-header-actions {
  background: #DDDDDD !important;
  padding-inline: 8px !important;
  height: 24px !important;
}
${r} [data-session-title] .session-title-rename,
${r} [data-session-title] [data-slot=session-title-child],
${r} [data-session-title] .session-header-title > button {
  background: #DDDDDD !important;
  padding-inline: 5px !important;
  color: #000000 !important;
}

/* Composer: crisp black-framed Platinum text area + #DDDDDD bottom toolbar */
${r} [data-component=composer] {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #AAAAAA, 0 0 0 2px #DDDDDD !important;
}
${r} [data-component=composer]:focus-within {
  box-shadow: 0 0 0 2px #666699 !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #DDDDDD !important;
  border-top: 1px solid #888888 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}

/* Inspector / Tree panel: Mac OS 9 Platinum controls & #666699 lavender selection */
${r} .sd-seg {
  border-radius: 2px !important;
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  border-radius: 1px !important;
  color: #000000 !important;
}
${r} .sd-seg-active {
  background: #EEEEEE !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} .sd-filter-pill {
  border-radius: 2px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
  color: #000000 !important;
}
${r} .sd-filter-on {
  background: #CCCCFF !important;
  color: #222255 !important;
  font-weight: 700 !important;
}
${r} .sd-rowline {
  border-radius: 0 !important;
}
${r} .sd-rowline.sd-current {
  background: #666699 !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${r} .sd-ctx-menu {
  border-radius: 2px !important;
  background: #DDDDDD !important;
  border: 1px solid #000000 !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35) !important;
}

/* User message: pale Platinum card with lavender left accent (reserves solid lavender for selection) */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: #F6F6FA !important;
  border: 1px solid #888888 !important;
  border-left: 3px solid #666699 !important;
  border-radius: 2px !important;
  box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.16) !important;
  color: #000000 !important;
}
${r} [data-component=session-activity-chips] button {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
  color: #000000 !important;
}
${r} [data-component=hover-card-content] {
  background: #FFFFEE !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  border-radius: 4px !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  border: 1px solid #000000 !important;
  border-radius: 0 !important;
  background: #F4F4F8 !important;
}

/* Authentic Mac OS 9 Platinum Push Buttons */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: ${PLATINUM_BTN_BEVEL} !important;
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: #666666 !important;
  color: #FFFFFF !important;
  box-shadow: ${PLATINUM_BTN_PRESSED} !important;
}

/* Default / Submit button: iconic Mac OS 9 double black default-action ring */
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 3px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  color: #000000 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
  box-shadow: ${PLATINUM_BTN_BEVEL}, 0 0 0 1px #DDDDDD, 0 0 0 2px #777777, 0 0 0 3px #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: #E8E8F4 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):active:not(:disabled) {
  background: #666699 !important;
  color: #FFFFFF !important;
  box-shadow: ${PLATINUM_BTN_PRESSED}, 0 0 0 1px #DDDDDD, 0 0 0 2px #777777, 0 0 0 3px #000000 !important;
}

/* Inputs & Selects */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #999999 !important;
}
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  box-shadow: 0 0 0 2px #666699 !important;
}

/* Platinum Dialogs */
${r} [data-component=dialog-v2] [data-slot=dialog-container] {
  border-radius: 2px !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #999999, 3px 3px 0 rgba(0, 0, 0, 0.38) !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background:
    linear-gradient(180deg, #DDDDDD 0 5px, transparent 5px calc(100% - 5px), #DDDDDD calc(100% - 5px) 100%),
    ${PLATINUM_RIDGES} !important;
  border-bottom: 1px solid #000000 !important;
  padding: 6px 12px !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  background: #DDDDDD !important;
  padding-inline: 8px !important;
  color: #000000 !important;
  font-weight: 700 !important;
}

/* Menus & Tooltips */
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=theme-picker-popover] {
  border-radius: 0 !important;
  border: 1px solid #000000 !important;
  background: #DDDDDD !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35), inset 1px 1px 0 #FFFFFF !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #666699 !important;
  color: #FFFFFF !important;
  border-radius: 0 !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=tooltip-v2],
${r} .toast-v2 {
  background: #FFFFCC !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  border-radius: 4px !important;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.28) !important;
}

/* Settings & Search Dialog Headers */
${r} .settings-screen {
  background: #DDDDDD !important;
  border: none !important;
  border-radius: 0 !important;
}
${r} .settings-tab-header {
  background: #DDDDDD !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #666699 !important;
  border-radius: 0 !important;
  color: #FFFFFF !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=settings-list] {
  background: #EEEEEE !important;
  border: 1px solid #777777 !important;
  border-radius: 2px !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #DDDDDD !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #DDDDDD !important;
  color: #333366 !important;
  font-weight: 700 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Iconic Platinum Lavender-Blue Scrollbars with embossed 3-line thumb grip */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 15px !important;
  height: 15px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: #AAAAAA !important;
  border-left: 1px solid #000000 !important;
  box-shadow: inset 1px 0 0 #888888 !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #666699 calc(50% - 4px), #CCCCFF calc(50% - 3px), transparent calc(50% - 2px), #666699 calc(50% - 1px), #CCCCFF 50%, transparent calc(50% + 1px), #666699 calc(50% + 2px), #CCCCFF calc(50% + 3px), transparent calc(50% + 4px)),
    #9999CC !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #CCCCFF, inset -1px -1px 0 #666699 !important;
  border-radius: 0 !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 15px !important;
  background: #AAAAAA !important;
  border-left: 1px solid #000000 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 13px !important;
  background:
    linear-gradient(180deg, transparent calc(50% - 4px), #666699 calc(50% - 4px), #CCCCFF calc(50% - 3px), transparent calc(50% - 2px), #666699 calc(50% - 1px), #CCCCFF 50%, transparent calc(50% + 1px), #666699 calc(50% + 2px), #CCCCFF calc(50% + 3px), transparent calc(50% + 4px)),
    #9999CC !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #CCCCFF, inset -1px -1px 0 #666699 !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`,
};
