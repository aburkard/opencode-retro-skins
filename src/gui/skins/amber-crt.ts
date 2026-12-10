import {
  buildSquareRadiusCss,
  SCROLLBAR_TARGETS,
  TEXT_DESC,
} from "./tokens.js";
import type { SkinDefinition } from "./types.js";

export const amberCrtSkin: SkinDefinition = {
  id: "amber-crt",
  name: "VT220 — Amber Phosphor CRT",
  shortName: "Amber CRT",
  era: "1983",
  group: "Retro Apps & Workstations",
  description:
    "P3 amber phosphor on warm obsidian CRT glass, crisp 1px wireframe boxes, monospace everywhere & subtle scanlines.",
  aliases: ["crt", "amber", "vt220", "ibm", "terminal", "phosphor", "retro"],
  palette: {
    scheme: "dark",
    grey: {
      50: "#FFE699",
      100: "#FFCC4D",
      200: "#FFB000",
      300: "#E09600",
      400: "#B87A00",
      500: "#926000",
      600: "#704A00",
      700: "#4D3300",
      800: "#332200",
      900: "#221600",
      1000: "#170F00",
      1100: "#0E0900",
      1200: "#080500",
    },
    bgDeep: "#080500",
    bgBase: "#0E0900",
    bgLayer1: "#160F00",
    bgLayer2: "#1F1500",
    bgLayer3: "#2B1D00",
    bgLayer4: "#3B2800",
    bgButtonNeutral: "#181000",
    bgContrast: "#FFB000",
    bgIconContrast: "#FFB000",
    bgInverse: "#FFB000",
    bgAccent: "#FFB000",
    bgCodePath: "#241800",

    textBase: "#FFC438",
    textMuted: "#E0A422",
    textFaint: "#B88216",
    textInverse: "#080500",
    textContrast: "#080500",
    textAccent: "#FFE082",
    textAccentHover: "#FFF0B3",
    textCodeAccent: "#FFD566",
    textCodePath: "#FFDA66",

    iconBase: "#FFB822",
    iconMuted: "#D99A18",
    iconFaint: "#A87410",
    iconInverse: "#080500",
    iconContrast: "#080500",
    iconAccent: "#FFE082",
    iconAccentHover: "#FFF0B3",

    borderMuted: "#4D3400",
    borderBase: "#825800",
    borderStrong: "#FFB000",
    borderInverse: "#FFB000",
    borderFocus: "#FFD566",

    overlayHover: "rgba(255, 176, 0, 0.14)",
    overlayPressed: "rgba(255, 176, 0, 0.24)",
    overlayContrastHover: "rgba(255, 255, 255, 0.20)",
    overlayContrastPressed: "rgba(0, 0, 0, 0.28)",
    overlayScrim: "rgba(5, 3, 0, 0.78)",

    stateSuccessBg: "#241900",
    stateSuccessFg: "#FFD566",
    stateSuccessBorder: "#996A00",
    stateWarningBg: "#2B1E00",
    stateWarningFg: "#FFE082",
    stateWarningBorder: "#B88400",
    stateDangerBg: "#2E0F05",
    stateDangerFg: "#FF7A45",
    stateDangerBorder: "#A83B18",
    stateInfoBg: "#241900",
    stateInfoFg: "#FFE082",
    stateInfoBorder: "#996A00",

    selectionBg: "#FFB000",
    selectionFg: "#080500",

    elevationRaised: "0 0 0 1px #704B00",
    elevationFloating: "0 0 0 1px #FFB000, 0 0 14px rgba(255, 176, 0, 0.16)",
    elevationOverlay: "0 0 0 1px #FFB000, 0 0 24px rgba(255, 176, 0, 0.22)",
    elevationInput: "inset 0 0 0 1px #8A5D00",
    elevationButtonNeutral: "inset 0 0 0 1px #8A5D00",
    elevationButtonContrast: "inset 0 0 0 1px #FFD566",
    elevationElements: "0 0 0 1px #704B00",

    diff: {
      addBase: "#192408",
      addWeak: "#131C06",
      addStrong: "#27380D",
      delBase: "#2D1107",
      delWeak: "#220D05",
      delStrong: "#441A0B",
      addText: "#A8E64A",
      delText: "#FF7043",
    },
    syntax: {
      comment: "#8F6210",
      keyword: "#FFE082",
      string: "#C5E86C",
      primitive: "#FFCC55",
      variable: "#FFB822",
      property: "#FFD066",
      type: "#FF9A2E",
      constant: "#FFE699",
      operator: "#C28412",
      punctuation: "#9C6B0E",
      object: "#FFCA4B",
      critical: "#FF6B3D",
      info: "#FFD566",
    },
    markdown: {
      heading: "#FFE082",
      link: "#FFD566",
      linkText: "#FFD566",
      code: "#FFE699",
      codeBg: "#1F1500",
      blockQuote: "#C28412",
      emph: "#FFD066",
      strong: "#FFF0B3",
      hr: "#704B00",
      listItem: "#FFB000",
      listEnum: "#FFD566",
      image: "#FF9A2E",
    },
    fonts: {
      sans: '"Monaco", "Andale Mono", "Courier New", monospace',
      title: '"Monaco", "Andale Mono", monospace',
      mono: '"Monaco", "Andale Mono", "Courier New", monospace',
    },
  },
  preview: {
    chromeBg: "#080500",
    titlebarBg: "#1A1100",
    titlebarFg: "#FFB000",
    canvasBg: "#0E0900",
    sidebarBg: "#120B00",
    accentBg: "#FFB000",
    accentFg: "#080500",
    borderColor: "#8A5D00",
    radius: "0px",
    crtGlow: true,
  },
  buildChromeCss: (r, options) => `
/* ===== VT220 / IBM 3270 — AMBER PHOSPHOR CRT (1983) ===== */
${r} #root {
  background: #080500 !important;
  box-shadow: inset 0 0 56px rgba(0, 0, 0, 0.55) !important;
}
/* Strict monochrome P3 amber phosphor on avatars, favicons & color media (never on animated dots) */
${r} :is([data-slot=tab-avatar], [data-slot=session-location-project], img) {
  filter: grayscale(1) sepia(1) saturate(5) hue-rotate(4deg) brightness(1.04) !important;
}

${buildSquareRadiusCss(r)}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Scope phosphor glow to chrome & headers rather than inheriting blurred text-shadow onto every transcript glyph */
${r} [data-slot=titlebar-v2],
${r} [data-slot=sidebar-header],
${r} [data-session-title] > div,
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab],
${r} [data-slot=automations-header],
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  text-shadow: 0 0 4px rgba(255, 176, 0, 0.24);
}

${
  options.crtScanlines
    ? `/* Subtle non-blocking CRT scanlines promoted to its own static GPU layer */
${r} body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 99999;
  pointer-events: none;
  contain: strict;
  transform: translateZ(0);
  background: repeating-linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 0px,
    rgba(0, 0, 0, 0) 2px,
    rgba(0, 0, 0, 0.09) 2px,
    rgba(0, 0, 0, 0.09) 3px
  );
}`
    : ""
}

/* Titlebar */
${r} [data-slot=titlebar-v2] {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  color: #FFB000 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  border: 1px solid #4D3300 !important;
  background: #0E0900 !important;
  color: #C28412 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: #FFB000 !important;
  border-color: #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC} {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* Sidebar */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount],
${r} [data-slot=vertical-tabs-peek-surface] {
  background: #0B0700 !important;
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
}
${r} [data-slot=vertical-tabs-mount]::after,
${r} #review-panel::before {
  background: #704B00 !important;
}
${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} #review-panel::after,
${r} [data-slot=automations-header] {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  color: #FFB000 !important;
}
${r} [data-slot=sidebar-header] {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  padding-inline: 8px !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #FFB822 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #D9961A !important;
  margin-inline: 6px !important;
  width: calc(100% - 12px) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] ${TEXT_DESC} {
  color: #D9961A !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover,
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover ${TEXT_DESC} {
  color: #FFE082 !important;
}
${r} [data-slot=vertical-tabs-scroll] {
  padding: 4px 6px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #FFC438 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #FFC438 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #FFB000 !important;
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC},
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${TEXT_DESC},
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${TEXT_DESC} {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button */
${r} [data-slot=titlebar-update] {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  margin-inline: 6px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #FFB000 !important;
}

/* Main terminal windows: flush inside seamless CRT screen */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]),
${r} #review-panel,
${r} #bottom-panel {
  background: #0E0900 !important;
  border-left: none !important;
  border-right: none !important;
  overflow: hidden !important;
}
${r} #bottom-panel {
  border-top: 1px solid #704B00 !important;
}

/* Right side panel tab strip, CRT tabs, browser address bar & launcher cards */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
}
${r} #review-panel .session-review-v2-tabs-bar > :not([data-slot=tabs-list]) :is(button, [data-slot=icon-svg]),
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky :is(button, [data-slot=icon-svg]) {
  color: #FFB000 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper] {
  background: #0E0900 !important;
  border: 1px solid #704B00 !important;
  color: #C28412 !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) {
  background: #FFB000 !important;
  border-color: #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC},
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-component=browser-address] {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFB822 !important;
}
${r} [data-component=browser-address] ${TEXT_DESC} {
  color: #FFB822 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01:hover {
  background: #241700 !important;
  border-color: #FFB000 !important;
}
${r} .settings-screen {
  background: #0E0900 !important;
  border: none !important;
}
${r} .settings-tab-header {
  background: #0E0900 !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #120C00 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  background: #120C00 !important;
  color: #FFD566 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}
${r} [data-component=tabs] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 24px !important;
  height: 24px !important;
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFB822 !important;
}
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  background: #140D00 !important;
  border-bottom: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
}
${r} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #FFC438 !important;
}

/* Composer + VT220 command bar */
${r} [data-component=composer] {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  box-shadow: none !important;
}
${r} [data-component=composer]:focus-within {
  border-color: #FFB000 !important;
  box-shadow: 0 0 10px rgba(255, 176, 0, 0.22) !important;
}
${r} [data-component=composer] [data-component=composer-editor]::before {
  color: #C98E1A !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  background: #181000 !important;
  border-top: 1px solid #704B00 !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
  padding-inline: 6px !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) ${TEXT_DESC} {
  color: #FFC438 !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover {
  background: #2B1D00 !important;
  border-color: #FFB000 !important;
}

/* Inspector / Tree panel: strict monochrome amber phosphor + reverse-video selection */
${r} .sd-seg {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  padding: 2px !important;
}
${r} .sd-seg-btn {
  color: #DDA020 !important;
}
${r} .sd-seg-active {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
  font-weight: 700 !important;
}
${r} .sd-filter-pill {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
}
${r} .sd-filter-on {
  background: #FFB000 !important;
  border-color: #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
  font-weight: 700 !important;
}
${r} .sd-filter-on ${TEXT_DESC} {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} .sd-dot-running,
${r} .sd-dot-succeeded,
${r} .sd-dot-attention {
  background: #FFD566 !important;
}
${r} .sd-footer-live,
${r} .sd-branch-running {
  color: #FFE082 !important;
}
${r} .sd-rowline.sd-current {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, svg) {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} .sd-rowline.sd-current .sd-dot {
  background: #080500 !important;
}
${r} .sd-ctx-menu {
  background: #120C00 !important;
  border: 1px solid #FFB000 !important;
  box-shadow: 0 0 14px rgba(255, 176, 0, 0.22) !important;
}

/* User message: crisp high-contrast monochrome terminal prompt entry (no gray transition bleed) */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: #160F00 !important;
  border: 1px solid #8A5D00 !important;
  border-left: 3px solid #FFB000 !important;
  padding: 6px 10px !important;
  color: #FFE699 !important;
  transition: none !important;
}
${r} [data-component=user-message] [data-slot=user-message-text]::before {
  content: "> ";
  color: #FFB000;
  font-weight: 700;
}
${r} [data-component=session-activity-chips] button {
  background: #140D00 !important;
  border: 1px solid #8A5D00 !important;
  color: #FFC438 !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  background: #140D00 !important;
  border: 1px solid #704B00 !important;
}

/* Buttons */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  background: #160F00 !important;
  border: 1px solid #8A5D00 !important;
  box-shadow: none !important;
  color: #FFB822 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: #2B1D00 !important;
  border-color: #FFB000 !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  background: #FFB000 !important;
  border: 1px solid #FFD566 !important;
  color: #080500 !important;
  text-shadow: none !important;
  box-shadow: 0 0 8px rgba(255, 176, 0, 0.30) !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #080500 !important;
}

/* Inputs */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  background: #120C00 !important;
  border: 1px solid #8A5D00 !important;
  box-shadow: none !important;
}
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #FFB000 !important;
}

/* Dialogs & Menus */
${r} [data-component=dialog-v2] [data-slot=dialog-container],
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=hover-card-content],
${r} [data-component=theme-picker-popover] {
  background: #120C00 !important;
  border: 1px solid #FFB000 !important;
  box-shadow: 0 0 18px rgba(255, 176, 0, 0.22) !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] ${TEXT_DESC} {
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: #FFB000 !important;
  color: #080500 !important;
  text-shadow: none !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #080500 !important;
  text-shadow: none !important;
}

/* Scrollbars */
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 11px !important;
  height: 11px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: #0A0600 !important;
  border-left: 1px solid #4D3300 !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background: #996600 !important;
  border: 1px solid #FFB000 !important;
  border-radius: 0 !important;
}
${r} .scroll-view__thumb {
  opacity: 0.92 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 11px !important;
  background: #0A0600 !important;
  border-left: 1px solid #4D3300 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 7px !important;
  background: #FFB000 !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
}
`,
};
