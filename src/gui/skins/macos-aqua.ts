import { SCROLLBAR_TARGETS, TEXT_DESC } from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const AQUA_PINSTRIPE =
  "repeating-linear-gradient(180deg, #F5F5F5 0px, #F5F5F5 1px, #E0E0E0 1px, #E0E0E0 2px)";
const AQUA_TITLEBAR_BG =
  "linear-gradient(180deg, #FAFAFA 0%, #E7E7E7 49%, #D7D7D7 50%, #E3E3E3 100%)";
const AQUA_BLUE_GEL =
  "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.34) 45%, rgba(255,255,255,0) 48%), linear-gradient(180deg, #6EB6FF 0%, #2B84F2 48%, #156EE0 52%, #6AC8FF 100%)";
const AQUA_BLUE_GEL_HOVER =
  "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.42) 45%, rgba(255,255,255,0) 48%), linear-gradient(180deg, #7EC2FF 0%, #3790FA 48%, #1F78EB 52%, #7CD2FF 100%)";
const AQUA_WHITE_GEL =
  "linear-gradient(180deg, #FFFFFF 0%, #F1F1F1 47%, #DEDEDE 51%, #F5F5F5 100%)";
const AQUA_SELECTION_BG = "linear-gradient(180deg, #64A5F5 0%, #236EDC 100%)";

export const macosAquaSkin: SkinDefinition = {
  id: "macos-aqua",
  name: "Mac OS X — Aqua",
  shortName: "Aqua",
  era: "2002",
  group: "Classic Desktop",
  description:
    "Jaguar/Panther horizontal pinstripes, glossy pulsing blue gel pills, Panther source list & blue glass tube scrollbars.",
  aliases: ["aqua", "osx", "macos", "jaguar", "panther", "tiger", "mac"],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#F4F4F4",
      200: "#EAEAEA",
      300: "#DCDCDC",
      400: "#B8B8B8",
      500: "#8E8E8E",
      600: "#6B6B6B",
      700: "#4A4A4A",
      800: "#333333",
      900: "#222222",
      1000: "#141414",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#E8E8E8",
    bgBase: "#FFFFFF",
    bgLayer1: "#F4F4F4",
    bgLayer2: "#EAEAEA",
    bgLayer3: "#DCDCDC",
    bgLayer4: "#C9C9C9",
    bgButtonNeutral: "#F3F3F3",
    bgContrast: "#1E73E8",
    bgIconContrast: "#1E73E8",
    bgInverse: "#1C4F99",
    bgAccent: "#2A7EEB",
    bgCodePath: "#E6F1FE",

    textBase: "#111111",
    textMuted: "#4C4C4C",
    textFaint: "#787878",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#1862C9",
    textAccentHover: "#0E4CA8",
    textCodeAccent: "#185BB8",
    textCodePath: "#185BB8",

    iconBase: "#2D2D2D",
    iconMuted: "#5E5E5E",
    iconFaint: "#8A8A8A",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFFFFF",
    iconAccent: "#1E73E8",
    iconAccentHover: "#0F5CC4",

    borderMuted: "#C8C8C8",
    borderBase: "#9E9E9E",
    borderStrong: "#6D6D6D",
    borderInverse: "#1C5199",
    borderFocus: "#4694F2",

    overlayHover: "rgba(42, 126, 235, 0.12)",
    overlayPressed: "rgba(42, 126, 235, 0.22)",
    overlayContrastHover: "rgba(255, 255, 255, 0.22)",
    overlayContrastPressed: "rgba(0, 35, 95, 0.20)",
    overlayScrim: "rgba(0, 0, 0, 0.30)",

    stateSuccessBg: "#E3F6E8",
    stateSuccessFg: "#1B6B2E",
    stateSuccessBorder: "#6CC07F",
    stateWarningBg: "#FFF6DB",
    stateWarningFg: "#8C5800",
    stateWarningBorder: "#E0A834",
    stateDangerBg: "#FDE7E8",
    stateDangerFg: "#B21B22",
    stateDangerBorder: "#E06D73",
    stateInfoBg: "#E4F1FF",
    stateInfoFg: "#1856AD",
    stateInfoBorder: "#7BB4F5",

    selectionBg: "#B5D5FF",
    selectionFg: "#000000",

    elevationRaised: "0 2px 6px rgba(0, 0, 0, 0.14), 0 0 0 1px #A4A4A4",
    elevationFloating:
      "0 8px 22px rgba(0, 0, 0, 0.24), 0 0 0 1px rgba(0, 0, 0, 0.22)",
    elevationOverlay:
      "0 14px 36px rgba(0, 0, 0, 0.34), 0 0 0 1px rgba(0, 0, 0, 0.24)",
    elevationInput: "inset 0 1px 2px rgba(0, 0, 0, 0.20), 0 0 0 1px #959595",
    elevationButtonNeutral:
      "0 1px 1px rgba(0, 0, 0, 0.18), inset 0 1px 0 #FFFFFF, 0 0 0 1px #8C8C8C",
    elevationButtonContrast:
      "0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    elevationElements: "0 1px 2px rgba(0, 0, 0, 0.22)",

    diff: {
      addBase: "#E3F7E7",
      addWeak: "#EFFBF1",
      addStrong: "#C3ECCB",
      delBase: "#FDE8E8",
      delWeak: "#FFF3F3",
      delStrong: "#F6C8C8",
      addText: "#156327",
      delText: "#A61C1C",
    },
    syntax: {
      comment: "#007400",
      keyword: "#AA0D91",
      string: "#C41A16",
      primitive: "#1C00CF",
      variable: "#111111",
      property: "#3F6E74",
      type: "#5C2699",
      constant: "#1C00CF",
      operator: "#333333",
      punctuation: "#444444",
      object: "#26474B",
      critical: "#C41A16",
      info: "#1862C9",
    },
    markdown: {
      heading: "#1A4D99",
      link: "#1862C9",
      linkText: "#1862C9",
      code: "#8E1B6A",
      codeBg: "#F3F5F8",
      blockQuote: "#555555",
      emph: "#5C2699",
      strong: "#000000",
      hr: "#BDBDBD",
      listItem: "#1E73E8",
      listEnum: "#1862C9",
      image: "#8E1B6A",
    },
    fonts: {
      sans: '"Lucida Grande", "Helvetica Neue", "Helvetica", sans-serif',
      title: '"Lucida Grande", "Helvetica Neue", sans-serif',
      mono: '"Monaco", "Menlo", monospace',
    },
  },
  preview: {
    chromeBg: AQUA_PINSTRIPE,
    titlebarBg: AQUA_TITLEBAR_BG,
    titlebarFg: "#222222",
    canvasBg: "#FFFFFF",
    sidebarBg: "#DCE5F2",
    accentBg: AQUA_BLUE_GEL,
    accentFg: "#FFFFFF",
    borderColor: "#8E8E8E",
    radius: "8px",
    pinstripe: true,
  },
  buildChromeCss: (r) => `
/* ===== MAC OS X AQUA — JAGUAR / PANTHER (2002) ===== */
${r} #root {
  background: ${AQUA_PINSTRIPE} !important;
}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Top titlebar: Panther brushed metallic / Aqua gloss bar */
${r} [data-slot=titlebar-v2] {
  background: ${AQUA_TITLEBAR_BG} !important;
  border-bottom: 1px solid #8E8E8E !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
  color: #1F1F1F !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: ${AQUA_WHITE_GEL} !important;
  border: 1px solid #969696 !important;
  border-radius: 5px !important;
  box-shadow: inset 0 1px 0 #FFFFFF, 0 1px 1px rgba(0, 0, 0, 0.1) !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: ${AQUA_BLUE_GEL} !important;
  border-color: #1C5199 !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 32, 85, 0.55) !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}

/* Sidebar: authentic Panther/Tiger blue-tinted Finder source list */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: linear-gradient(180deg, #E6EDF6 0%, #D6E1EF 100%) !important;
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${r} [data-slot=vertical-tabs-mount]::after {
  background: #9DA7B6 !important;
}
${r} #review-panel::before {
  background: #A4A4A4 !important;
}
${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} #review-panel::after,
${r} [data-slot=automations-header] {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(235,235,235,0.28) 49%, rgba(205,205,205,0.36) 50%, rgba(228,228,228,0.4) 100%),
    ${AQUA_PINSTRIPE} !important;
  border-bottom: 1px solid #969696 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
}
${r} [data-slot=sidebar-header] {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(235,235,235,0.28) 49%, rgba(205,205,205,0.36) 50%, rgba(228,228,228,0.4) 100%),
    ${AQUA_PINSTRIPE} !important;
  border-bottom: 1px solid #969696 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
  padding-inline: 8px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #1D2939 !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
  border-radius: 5px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: rgba(255, 255, 255, 0.55) !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  padding: 4px 6px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 5px !important;
  color: #1C2736 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: rgba(255, 255, 255, 0.52) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #367EE2 !important;
  background: linear-gradient(180deg, #5A9AF0 0%, #276DD2 100%) !important;
  border: none !important;
  border-radius: 3px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  color: #FFFFFF !important;
  text-shadow: 0 1px 1px rgba(0, 25, 75, 0.4) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC},
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${TEXT_DESC},
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin pill */
${r} [data-slot=titlebar-update] {
  background: ${AQUA_WHITE_GEL} !important;
  border: 1px solid #8E8E8E !important;
  border-radius: 9999px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.16), inset 0 1px 0 #FFFFFF !important;
  margin-inline: 8px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #1862C9 !important;
}

/* Main workspace windows */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  border-left: none !important;
  border-right: none !important;
  background: #FFFFFF !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 1px solid #A4A4A4 !important;
}

/* Panel tab strips: brushed Aqua silver toolbar BELOW the window titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: ${AQUA_TITLEBAR_BG} !important;
  border-bottom: 1px solid #9A9A9A !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger],
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=browser-address] {
  border-radius: 9999px !important;
  border: 1px solid #8E8E8E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18) !important;
  color: #111111 !important;
}
${r} [data-component=browser-address]:focus-within {
  border-color: #3A84DF !important;
  box-shadow: 0 0 0 3px rgba(69, 146, 238, 0.50), inset 0 1px 2px rgba(0, 0, 0, 0.12) !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 6px !important;
  border: 1px solid #A4A4A4 !important;
  background: ${AQUA_WHITE_GEL} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF !important;
}

/* Session header: authentic Jaguar/Panther metallic pinstripe bar */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(235,235,235,0.28) 49%, rgba(205,205,205,0.36) 50%, rgba(228,228,228,0.4) 100%),
    ${AQUA_PINSTRIPE} !important;
  border-bottom: 1px solid #969696 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, [data-slot=icon-svg]) {
  color: #1F1F1F !important;
}

/* Composer: recessed Aqua text well with blue focus halo & brushed toolbar footer */
${r} [data-component=composer] {
  border-radius: 7px !important;
  border: 1px solid #8F8F8F !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.16) !important;
}
${r} [data-component=composer]:focus-within {
  border-color: #3A84DF !important;
  box-shadow: 0 0 0 3px rgba(69, 146, 238, 0.50), inset 0 1px 2px rgba(0, 0, 0, 0.12) !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: linear-gradient(180deg, #F6F7F9 0%, #E7E9EE 100%) !important;
  border-top: 1px solid #C6C9CF !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 9999px !important;
  border: 1px solid #A4A4A4 !important;
  background: ${AQUA_WHITE_GEL} !important;
  color: #1F1F1F !important;
  padding-inline: 8px !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08), inset 0 1px 0 #FFFFFF !important;
}

/* Inspector / Tree panel: Mac OS X Aqua segmented & Finder list styling */
${r} .sd-seg {
  border-radius: 9999px !important;
  background: #E4E7EC !important;
  border: 1px solid #A4A4A4 !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  border-radius: 9999px !important;
  color: #333333 !important;
}
${r} .sd-seg-active {
  background: ${AQUA_BLUE_GEL} !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 36, 95, 0.5) !important;
}
${r} .sd-filter-pill {
  border-radius: 9999px !important;
  border: 1px solid #969696 !important;
  background: ${AQUA_WHITE_GEL} !important;
  color: #1F1F1F !important;
}
${r} .sd-filter-on {
  border-color: #1C5199 !important;
  background: ${AQUA_BLUE_GEL} !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current {
  background: linear-gradient(180deg, #5A9AF0 0%, #276DD2 100%) !important;
  border-radius: 4px !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}

/* User messages: iconic iChat / Aqua glossy blue glass bubble */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: linear-gradient(180deg, #E8F3FF 0%, #CFE5FF 52%, #DCEEFF 100%) !important;
  border: 1px solid #7BAEE8 !important;
  border-radius: 14px !important;
  box-shadow: 0 1px 2px rgba(0, 35, 90, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
  color: #0B1F3A !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  border: 1px solid #B5BCC6 !important;
  border-radius: 5px !important;
  background: #F7F9FC !important;
}

/* Neutral Aqua White Gel Pill Buttons */
${r} [data-component=button-v2][data-variant=neutral] {
  border-radius: 9999px !important;
  border: 1px solid #8A8A8A !important;
  background: ${AQUA_WHITE_GEL} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.16), inset 0 1px 0 #FFFFFF !important;
  color: #111111 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${r} [data-component=button-v2][data-variant=neutral]:hover:not(:disabled) {
  background: linear-gradient(180deg, #FFFFFF 0%, #F7F7F7 47%, #E6E6E6 51%, #FAFAFA 100%) !important;
}
${r} [data-component=button-v2][data-variant=neutral]:active:not(:disabled) {
  background: ${AQUA_BLUE_GEL} !important;
  border-color: #1C5199 !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 32, 85, 0.5) !important;
}
${r} [data-component=icon-button-v2][data-variant=neutral] {
  border-radius: 6px !important;
  border: 1px solid #8E8E8E !important;
  background: ${AQUA_WHITE_GEL} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.14), inset 0 1px 0 #FFFFFF !important;
}

/* Lickable Aqua Blue Gel Default/Submit Buttons (static glossy glass, 0% idle GPU) */
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 9999px !important;
  border: 1px solid #1C5199 !important;
  background: ${AQUA_BLUE_GEL} !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.88), inset 0 -2px 3px rgba(130, 220, 255, 0.55) !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 36, 95, 0.6) !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: ${AQUA_BLUE_GEL_HOVER} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #FFFFFF !important;
}

/* Aqua Inputs & Focus Ring */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 5px !important;
  border: 1px solid #8E8E8E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18) !important;
}
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #3A84DF !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(69, 146, 238, 0.55), inset 0 1px 2px rgba(0, 0, 0, 0.12) !important;
}

/* Aqua Tabs — style outer wrapper as glossy gel pill, keep inner trigger clean */
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper],
${r} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper] {
  border-radius: 9999px !important;
  border: 1px solid #969696 !important;
  background: ${AQUA_WHITE_GEL} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF !important;
  color: #1F1F1F !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]),
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: ${AQUA_BLUE_GEL} !important;
  border: 1px solid #1C5199 !important;
  border-radius: 9999px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.8) !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 36, 95, 0.55) !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC},
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Aqua Sheet Dialogs — Jaguar pinstripes + deep sheet shadow */
${r} [data-component=dialog-v2] [data-slot=dialog-container] {
  background: ${AQUA_PINSTRIPE} !important;
  border: 1px solid #8B8B8B !important;
  border-radius: 8px !important;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: ${AQUA_TITLEBAR_BG} !important;
  border-bottom: 1px solid #969696 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}

/* Aqua Menus, Popovers, Hovercards, Tooltips */
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=hover-card-content],
${r} [data-component=theme-picker-popover] {
  background: rgba(252, 252, 252, 0.95) !important;
  border: 1px solid rgba(0, 0, 0, 0.24) !important;
  border-radius: 6px !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26), inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=session-activity-chips] button {
  border-radius: 9999px !important;
  border: 1px solid #969696 !important;
  background: ${AQUA_WHITE_GEL} !important;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.12), inset 0 1px 0 #FFFFFF !important;
  color: #1F1F1F !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: ${AQUA_SELECTION_BG} !important;
  color: #FFFFFF !important;
  border-radius: 4px !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}

/* Settings on Jaguar pinstripes + Search Dialog headers */
${r} .settings-screen {
  background: ${AQUA_PINSTRIPE} !important;
  border: none !important;
  border-radius: 0 !important;
}
${r} .settings-tab-header {
  background: ${AQUA_PINSTRIPE} !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} [data-component=settings-list] {
  background: rgba(255, 255, 255, 0.84) !important;
  border: 1px solid #B8B8B8 !important;
  border-radius: 8px !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08), 0 1px 0 rgba(255, 255, 255, 0.85) !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #EBEBEB !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: ${AQUA_PINSTRIPE} !important;
  color: #4A4A4A !important;
  font-weight: 600 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Switch -> authentic Mac OS X Aqua pill groove + concentric pearl glass orb */
${r} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 34px !important;
  height: 18px !important;
  padding: 1px !important;
  border-radius: 9999px !important;
  border: 1px solid #8A8E94 !important;
  background: linear-gradient(180deg, #BFC4CA 0%, #D9DCE1 44%, #ECEEF1 82%, #F7F8F9 100%) !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.26), inset 0 -1px 0 rgba(255, 255, 255, 0.72), 0 1px 0 rgba(255, 255, 255, 0.80) !important;
  overflow: visible !important;
}
${r} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  border-color: #74787F !important;
  background: linear-gradient(180deg, #C6CBD1 0%, #E0E3E7 44%, #F2F3F5 82%, #FAFAFB 100%) !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-control],
${r} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: ${AQUA_BLUE_GEL} !important;
  border-color: #1B529E !important;
  box-shadow: inset 0 1px 2px rgba(8, 36, 94, 0.34), inset 0 -1px 1px rgba(175, 228, 255, 0.58), 0 1px 0 rgba(255, 255, 255, 0.80) !important;
}
${r} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  background: ${AQUA_BLUE_GEL_HOVER} !important;
  border-color: #164890 !important;
}
${r} [data-component=switch] [data-slot=switch-thumb],
${r} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(90, 95, 102, 0.52) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.48) 70%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #EFEFEF 46%, #DCDCDC 58%, #F6F6F6 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(0, 0, 0, 0.14), 0 1px 2px rgba(0, 0, 0, 0.34) !important;
  transform: translateX(0) !important;
  transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 120ms ease-out !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-thumb],
${r} [data-component=switch] [data-slot=switch-thumb][data-checked],
${r} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(16, 62, 136, 0.42) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.52) 70%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #F2F6FC 46%, #E2E9F4 58%, #F8FBFF 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(14, 52, 118, 0.16), 0 1px 2px rgba(8, 34, 84, 0.42) !important;
  transform: translateX(16px) !important;
}
${r} [data-component=switch]:dir(rtl)[data-checked] [data-slot=switch-thumb],
${r} [data-component=switch]:dir(rtl)[data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  transform: translateX(-16px) !important;
}
${r} [data-component=switch]:not([data-readonly]) [data-slot=switch-input]:focus-visible ~ [data-slot=switch-control] {
  outline: 2px solid #4694F2 !important;
  outline-offset: 1px !important;
}

/* Iconic Mac OS X 10.2 Jaguar Aqua Blue Glass Tube Scrollbar with visible grooved trough */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 15px !important;
  height: 15px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: linear-gradient(90deg, #CECECE 0%, #E7E7E7 32%, #F3F3F3 72%, #E1E1E1 100%) !important;
  border-left: 1px solid #A8A8A8 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.12) !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 15px !important;
  background: linear-gradient(90deg, #CECECE 0%, #E7E7E7 32%, #F3F3F3 72%, #E1E1E1 100%) !important;
  border-left: 1px solid #A8A8A8 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.12) !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 12px !important;
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
  backdrop-filter: none !important;
}
`,
};
