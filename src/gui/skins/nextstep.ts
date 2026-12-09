import {
  buildSquareRadiusCss,
  SCROLLBAR_TARGETS,
  TEXT_DESC,
} from "./tokens.js";
import type { SkinDefinition } from "./types.js";

const NEXT_RAISED = "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #555555";
const NEXT_PRESSED = "inset 1px 1px 0 #555555, inset -1px -1px 0 #FFFFFF";
const NEXT_SUNKEN =
  "inset 1px 1px 0 #555555, inset -1px -1px 0 #FFFFFF, inset 2px 2px 0 #888888";

export const nextstepSkin: SkinDefinition = {
  id: "nextstep",
  name: "NeXTSTEP 3.3 — Workstation",
  shortName: "NeXTSTEP",
  era: "1994",
  group: "Retro Apps & Workstations",
  description:
    "Strict 4-shade NeXT grayscale (#AAAAAA, #555555, #000000, #FFFFFF), razor 1px black frames & pure black titlebars.",
  aliases: ["next", "nextstep", "openstep", "jobs", "workstation"],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#EEEEEE",
      200: "#CCCCCC",
      300: "#AAAAAA",
      400: "#999999",
      500: "#777777",
      600: "#555555",
      700: "#444444",
      800: "#333333",
      900: "#222222",
      1000: "#111111",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#555555",
    bgBase: "#FFFFFF",
    bgLayer1: "#AAAAAA",
    bgLayer2: "#CCCCCC",
    bgLayer3: "#999999",
    bgLayer4: "#777777",
    bgButtonNeutral: "#AAAAAA",
    bgContrast: "#000000",
    bgIconContrast: "#000000",
    bgInverse: "#000000",
    bgAccent: "#000000",
    bgCodePath: "#E8E8E8",

    textBase: "#000000",
    textMuted: "#333333",
    textFaint: "#555555",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#000000",
    textAccentHover: "#333333",
    textCodeAccent: "#000000",
    textCodePath: "#000000",

    iconBase: "#000000",
    iconMuted: "#333333",
    iconFaint: "#555555",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFFFFF",
    iconAccent: "#000000",
    iconAccentHover: "#333333",

    borderMuted: "#777777",
    borderBase: "#555555",
    borderStrong: "#000000",
    borderInverse: "#000000",
    borderFocus: "#000000",

    overlayHover: "rgba(0, 0, 0, 0.08)",
    overlayPressed: "rgba(0, 0, 0, 0.18)",
    overlayContrastHover: "rgba(255, 255, 255, 0.16)",
    overlayContrastPressed: "rgba(255, 255, 255, 0.28)",
    overlayScrim: "rgba(0, 0, 0, 0.45)",

    stateSuccessBg: "#E6EFE6",
    stateSuccessFg: "#1B5E20",
    stateSuccessBorder: "#4A7A4D",
    stateWarningBg: "#F4EED8",
    stateWarningFg: "#6B4A00",
    stateWarningBorder: "#8A6D20",
    stateDangerBg: "#F4E2E2",
    stateDangerFg: "#8B0000",
    stateDangerBorder: "#A03333",
    stateInfoBg: "#E2E6EE",
    stateInfoFg: "#1A2E4D",
    stateInfoBorder: "#4A5E7A",

    selectionBg: "#000000",
    selectionFg: "#FFFFFF",

    elevationRaised: `0 0 0 1px #000000, ${NEXT_RAISED}`,
    elevationFloating: `0 0 0 1px #000000, 3px 3px 0 rgba(0, 0, 0, 0.35)`,
    elevationOverlay: `0 0 0 1px #000000, 5px 5px 0 rgba(0, 0, 0, 0.42)`,
    elevationInput: `0 0 0 1px #000000, ${NEXT_SUNKEN}`,
    elevationButtonNeutral: `0 0 0 1px #000000, ${NEXT_RAISED}`,
    elevationButtonContrast: `0 0 0 1px #000000, ${NEXT_RAISED}`,
    elevationElements: "0 0 0 1px #000000",

    diff: {
      addBase: "#E3EFE3",
      addWeak: "#EEF6EE",
      addStrong: "#C2DEC2",
      delBase: "#F4E0E0",
      delWeak: "#FAF0F0",
      delStrong: "#E6BCBC",
      addText: "#16521A",
      delText: "#8C1111",
    },
    syntax: {
      comment: "#555555",
      keyword: "#000000",
      string: "#333333",
      primitive: "#1A1A1A",
      variable: "#000000",
      property: "#222222",
      type: "#000000",
      constant: "#444444",
      operator: "#333333",
      punctuation: "#555555",
      object: "#000000",
      critical: "#8B0000",
      info: "#1A2E4D",
    },
    markdown: {
      heading: "#000000",
      link: "#000000",
      linkText: "#000000",
      code: "#000000",
      codeBg: "#E6E6E6",
      blockQuote: "#444444",
      emph: "#222222",
      strong: "#000000",
      hr: "#000000",
      listItem: "#000000",
      listEnum: "#000000",
      image: "#333333",
    },
    fonts: {
      sans: '"Helvetica", "Helvetica Neue", "Arial", sans-serif',
      title: '"Helvetica", "Helvetica Neue", sans-serif',
      mono: '"Courier", "Monaco", monospace',
    },
  },
  preview: {
    chromeBg: "#555555",
    titlebarBg: "#000000",
    titlebarFg: "#FFFFFF",
    canvasBg: "#FFFFFF",
    sidebarBg: "#AAAAAA",
    accentBg: "#000000",
    accentFg: "#FFFFFF",
    borderColor: "#000000",
    radius: "0px",
  },
  buildChromeCss: (r) => `
/* ===== NeXTSTEP 3.3 — INDUSTRIAL WORKSTATION (1993) ===== */
${r} #root {
  background: #555555 !important;
}

${buildSquareRadiusCss(r)}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Titlebar: iconic pure #000000 NeXT window bar */
${r} [data-slot=titlebar-v2] {
  background: #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #FFFFFF !important;
}
${r} [data-slot=titlebar-v2] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: none !important;
  font-weight: 700 !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar: authentic NeXT #AAAAAA light-gray Workspace Browser panel with crisp #000000 text */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: #AAAAAA !important;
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
  background: #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #FFFFFF !important;
}
${r} [data-slot=automations-header] ${TEXT_DESC} {
  color: #FFFFFF !important;
}
${r} [data-slot=sidebar-header] {
  background: #000000 !important;
  color: #FFFFFF !important;
  border-bottom: 1px solid #000000 !important;
  padding-inline: 8px !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFFFFF !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: #AAAAAA !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  margin: 2px 6px !important;
  width: calc(100% - 12px) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #CCCCCC !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  margin: 6px !important;
  box-shadow: ${NEXT_SUNKEN} !important;
  padding: 4px 3px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] ${TEXT_DESC} {
  color: #000000 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #DDDDDD !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #FFFFFF !important;
  background: #FFFFFF !important;
  border-top: 1px solid #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${r} [data-slot=titlebar-update] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #000000 !important;
}

/* Main window panes: flush inside seamless NeXT workspace window */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  background: #FFFFFF !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 1px solid #000000 !important;
}

/* Panel tab strip: NeXT #AAAAAA toolbar sitting BELOW the pure black titlebar */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #AAAAAA !important;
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
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  box-shadow: none !important;
  font-weight: 700 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #000000 !important;
}
${r} [data-component=browser-address] {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_SUNKEN} !important;
  color: #000000 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  background: #EEEEEE !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Session header: pure #000000 NeXT caption bar */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background: #000000 !important;
  border-bottom: 1px solid #000000 !important;
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${r} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFFFFF !important;
}
${r} [data-session-title] svg circle {
  stroke: #CCCCCC !important;
}
${r} a[href] {
  text-decoration: underline !important;
  text-underline-offset: 2px !important;
}
${r} [data-component=session-activity-chips] button {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}

/* Composer + NeXT #AAAAAA bottom toolbar */
${r} [data-component=composer] {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_SUNKEN} !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #AAAAAA !important;
  border-top: 1px solid #000000 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
  padding-inline: 6px !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  background: #FFFFFF !important;
  box-shadow: ${NEXT_PRESSED} !important;
}

/* Inspector / Tree panel: strict 4-shade NeXT controls & inverted #000000 selection */
${r} .sd-seg {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_SUNKEN} !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  color: #000000 !important;
}
${r} .sd-seg-active {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} .sd-filter-pill {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}
${r} .sd-filter-on {
  background: #FFFFFF !important;
  box-shadow: ${NEXT_PRESSED} !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} .sd-rowline.sd-current {
  background: #000000 !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #FFFFFF !important;
}
${r} .sd-ctx-menu {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED}, 3px 3px 0 rgba(0, 0, 0, 0.35) !important;
}

/* User message: crisp #E2E2E2 panel with 1px black outline */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: #E2E2E2 !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  background: #F4F4F4 !important;
  border: 1px solid #000000 !important;
}
${r} [data-component=markdown-code] :is(pre, [data-slot=markdown-code-content]) {
  background: #F4F4F4 !important;
}

/* NeXT 2px White/DarkGray Bevel Buttons */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: #FFFFFF !important;
  box-shadow: ${NEXT_PRESSED} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  color: #000000 !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #000000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: #FFFFFF !important;
}

/* Inputs */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_SUNKEN} !important;
}

/* Dialogs & Menus */
${r} [data-component=dialog-v2] [data-slot=dialog-container],
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=hover-card-content],
${r} [data-component=theme-picker-popover] {
  background: #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED}, 4px 4px 0 rgba(0, 0, 0, 0.35) !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: #000000 !important;
  padding: 6px 10px !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] :is([data-slot=dialog-title], [data-slot=dialog-header-title]) {
  color: #FFFFFF !important;
  font-weight: 700 !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #FFFFFF !important;
  color: #000000 !important;
}

/* Settings & Search Dialog Headers */
${r} .settings-screen {
  background: #AAAAAA !important;
  border: none !important;
}
${r} .settings-tab-header {
  background: #AAAAAA !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #FFFFFF !important;
  border: 1px solid #000000 !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} [data-component=settings-list] {
  background: #CCCCCC !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_SUNKEN} !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #AAAAAA !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #AAAAAA !important;
  color: #000000 !important;
  font-weight: 700 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* NeXT Dark #555555 Scrollbar Wells with #AAAAAA Beveled Thumb + iconic NeXT centered circular dimple */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 16px !important;
  height: 16px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: #555555 !important;
  border-left: 1px solid #000000 !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background:
    radial-gradient(circle at center, #555555 0 2.5px, #FFFFFF 3px 4px, transparent 4.5px),
    #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  border-radius: 0 !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 16px !important;
  background: #555555 !important;
  border-left: 1px solid #000000 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 14px !important;
  background:
    radial-gradient(circle at center, #555555 0 2.5px, #FFFFFF 3px 4px, transparent 4.5px),
    #AAAAAA !important;
  border: 1px solid #000000 !important;
  box-shadow: ${NEXT_RAISED} !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`,
};
