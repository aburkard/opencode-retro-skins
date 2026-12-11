import { BRUSHED_METAL_PNG } from "./metal-texture.js";
import { SCROLLBAR_TARGETS, TEXT_DESC } from "./tokens.js";
import type { SkinDefinition } from "./types.js";

// Viewport-locked continuous brushed aluminum chassis calibrated to Apple Mac OS X 10.3 Panther
// (silky low-contrast horizontal grain + gentle curved metallic reflection so broad sheen reads first)
const PANTHER_SHEEN =
  "linear-gradient(90deg, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.05) 14%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0.11) 50%, rgba(255,255,255,0.03) 66%, rgba(0,0,0,0.05) 86%, rgba(0,0,0,0.14) 100%)";
const METAL_SHEET_CSS = `
  background-color: #C7C7C7 !important;
  background-image: var(--rs-metal-bg) !important;
  background-size: 100vw 100%, 512px 128px !important;
  background-repeat: no-repeat, repeat !important;
  background-attachment: fixed, fixed !important;
  background-position: 0 0, 0 0 !important;`;
// Locally anchored brushed aluminum for independent / full-width surfaces (avoids background-attachment: fixed repaint cost)
const METAL_LOCAL_CSS = `
  background-color: #C7C7C7 !important;
  background-image: var(--rs-metal-bg) !important;
  background-size: 100% 100%, 512px 128px !important;
  background-repeat: no-repeat, repeat !important;
  background-attachment: scroll, scroll !important;
  background-position: 0 0, 0 0 !important;`;

// Unified soft pillowy Panther metallic button face (smooth top-to-bottom sheen, zero abrupt mid-face jump)
const PANTHER_METAL_BTN =
  "linear-gradient(180deg, #FFFFFF 0%, #F4F4F4 22%, #E3E3E3 64%, #D3D3D3 92%, #DFDFDF 100%)";
const PANTHER_METAL_BTN_HOVER =
  "linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 24%, #ECECEC 66%, #DCDCDC 92%, #E8E8E8 100%)";
const PANTHER_METAL_BTN_ACTIVE =
  "linear-gradient(180deg, #B2B2B2 0%, #C4C4C4 55%, #CFCFCF 100%)";
const PANTHER_METAL_BTN_SHADOW =
  "inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 -1px 1px rgba(0, 0, 0, 0.10), 0 1px 0 rgba(255, 255, 255, 0.62)";

// Active segmented button in Finder 10.3 / Address Book / iTunes 4 column headers
const PANTHER_SEG_ACTIVE =
  "linear-gradient(180deg, #CBE6FE 0%, #99CBF8 50%, #7BB9F4 55%, #B0DFFE 100%)";

// Glossy iTunes 4 / Address Book list column header bar inside top of recessed right pane
const PANTHER_COL_HEADER =
  "linear-gradient(180deg, #FCFCFC 0%, #ECECEC 48%, #DEDEDE 52%, #EAEAEA 100%)";

// Glossy Panther Aqua Blue gel pill for primary submit actions (smooth gloss cap, zero harsh band when disabled)
const PANTHER_BLUE_GEL =
  "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.22) 44%, rgba(255,255,255,0) 52%), linear-gradient(180deg, #6EB6FF 0%, #3384EB 48%, #166EE0 60%, #6AC8FF 100%)";
const PANTHER_BLUE_GEL_HOVER =
  "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.30) 44%, rgba(255,255,255,0) 52%), linear-gradient(180deg, #7EC2FF 0%, #3E90F5 48%, #1E79EB 60%, #7AD2FF 100%)";

// Exact sampled iTunes 4 / Finder 10.3 vibrant Panther blue selection bar
const PANTHER_SELECTION_BG =
  "linear-gradient(180deg, #63A0E6 0%, #4684DC 52%, #296BD4 100%)";

// Unified etched recessed-cavity border (softer machined steel groove + bright outer reflection)
const INSET_RIM_COLOR = "#6C6C6C";
const INSET_CAVITY_BORDER = `1px solid ${INSET_RIM_COLOR}`;
const INSET_CAVITY_SHADOW =
  "0 1px 0 rgba(255, 255, 255, 0.68), 1px 0 0 rgba(255, 255, 255, 0.42), inset 0 1px 1px rgba(0, 0, 0, 0.08)";

export const macosBrushedMetalSkin: SkinDefinition = {
  id: "macos-brushed-metal",
  name: "Mac OS X — Brushed Metal",
  shortName: "Brushed Metal",
  era: "2003",
  group: "Classic Desktop",
  description:
    "Panther 10.3 / iTunes 4 / Finder brushed aluminum chassis, aligned recessed white panes with splitter dimples, soft silver controls & Aqua blue highlights.",
  aliases: [
    "metal",
    "brushed",
    "brushed-metal",
    "itunes",
    "itunes4",
    "safari",
    "panther-metal",
    "aluminum",
    "aluminium",
  ],
  palette: {
    scheme: "light",
    grey: {
      50: "#FFFFFF",
      100: "#F4F4F4",
      200: "#E8E8E8",
      300: "#D6D6D6",
      400: "#B8B8B8",
      500: "#8E8E8E",
      600: "#666666",
      700: "#484848",
      800: "#303030",
      900: "#1F1F1F",
      1000: "#121212",
      1100: "#000000",
      1200: "#000000",
    },
    bgDeep: "#C4C4C4",
    bgBase: "#FFFFFF",
    bgLayer1: "#F2F2F2",
    bgLayer2: "#E5E5E5",
    bgLayer3: "#D4D4D4",
    bgLayer4: "#BDBDBD",
    bgButtonNeutral: "#E8E8E8",
    bgContrast: "#2478E6",
    bgIconContrast: "#2478E6",
    bgInverse: "#1D5AB5",
    bgAccent: "#296BD4",
    bgCodePath: "#EAF2FC",

    textBase: "#141414",
    textMuted: "#4B4B4B",
    textFaint: "#767676",
    textInverse: "#FFFFFF",
    textContrast: "#FFFFFF",
    textAccent: "#1B62C8",
    textAccentHover: "#0E4BA6",
    textCodeAccent: "#1B58B2",
    textCodePath: "#1B58B2",

    iconBase: "#2B2B2B",
    iconMuted: "#585858",
    iconFaint: "#848484",
    iconInverse: "#FFFFFF",
    iconContrast: "#FFFFFF",
    iconAccent: "#2478E6",
    iconAccentHover: "#135CC4",

    borderMuted: "#CCCCCC",
    borderBase: "#8E8E8E",
    borderStrong: "#666666",
    borderInverse: "#1A4D9B",
    borderFocus: "#4892F0",

    overlayHover: "rgba(36, 120, 230, 0.11)",
    overlayPressed: "rgba(36, 120, 230, 0.22)",
    overlayContrastHover: "rgba(255, 255, 255, 0.22)",
    overlayContrastPressed: "rgba(0, 32, 85, 0.22)",
    overlayScrim: "rgba(0, 0, 0, 0.34)",

    stateSuccessBg: "#E3F5E7",
    stateSuccessFg: "#1B682E",
    stateSuccessBorder: "#6BBC7E",
    stateWarningBg: "#FAF4DC",
    stateWarningFg: "#82540A",
    stateWarningBorder: "#D6A846",
    stateDangerBg: "#FBE7E8",
    stateDangerFg: "#AC1E24",
    stateDangerBorder: "#DC7076",
    stateInfoBg: "#E6F1FC",
    stateInfoFg: "#1B55AA",
    stateInfoBorder: "#7BB1EE",

    selectionBg: "#B5D5FF",
    selectionFg: "#000000",

    elevationRaised: "0 2px 6px rgba(0, 0, 0, 0.16), 0 0 0 1px #7A7A7A",
    elevationFloating:
      "0 10px 24px rgba(0, 0, 0, 0.26), 0 0 0 1px rgba(0, 0, 0, 0.26)",
    elevationOverlay:
      "0 16px 38px rgba(0, 0, 0, 0.36), 0 0 0 1px rgba(0, 0, 0, 0.28)",
    elevationInput: "inset 0 1px 3px rgba(0, 0, 0, 0.24), 0 0 0 1px #6E6E6E",
    elevationButtonNeutral: PANTHER_METAL_BTN_SHADOW,
    elevationButtonContrast:
      "0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.80)",
    elevationElements: "0 1px 2px rgba(0, 0, 0, 0.20)",

    diff: {
      addBase: "#E3F6E7",
      addWeak: "#EFFBF1",
      addStrong: "#C3ECCB",
      delBase: "#FCE8E8",
      delWeak: "#FFF3F3",
      delStrong: "#F5C6C6",
      addText: "#166128",
      delText: "#A31C1C",
    },
    syntax: {
      comment: "#007400",
      keyword: "#AA0D91",
      string: "#C41A16",
      primitive: "#1C00CF",
      variable: "#141414",
      property: "#3F6E74",
      type: "#5C2699",
      constant: "#1C00CF",
      operator: "#333333",
      punctuation: "#4A4A4A",
      object: "#26474B",
      critical: "#C41A16",
      info: "#1B62C8",
    },
    markdown: {
      heading: "#1A4D99",
      link: "#1B62C8",
      linkText: "#1B62C8",
      code: "#8E1B6A",
      codeBg: "#F3F5F8",
      blockQuote: "#555555",
      emph: "#5C2699",
      strong: "#000000",
      hr: "#BDBDBD",
      listItem: "#2478E6",
      listEnum: "#1B62C8",
      image: "#8E1B6A",
    },
    fonts: {
      sans: '"Lucida Grande", "Helvetica Neue", "Helvetica", sans-serif',
      title: '"Lucida Grande", "Helvetica Neue", sans-serif',
      mono: '"Monaco", "Menlo", monospace',
    },
  },
  preview: {
    chromeBg: `${PANTHER_SHEEN} 0 0 / 100% 100% no-repeat, url("${BRUSHED_METAL_PNG}") 0 0 / 256px 64px repeat`,
    titlebarBg: `${PANTHER_SHEEN} 0 0 / 100% 100% no-repeat, url("${BRUSHED_METAL_PNG}") 0 0 / 256px 64px repeat`,
    titlebarFg: "#141414",
    canvasBg: "#FFFFFF",
    sidebarBg: "#FFFFFF",
    accentBg: PANTHER_BLUE_GEL,
    accentFg: "#FFFFFF",
    borderColor: "#6C6C6C",
    radius: "5px",
  },
  buildChromeCss: (r) => `
/* ===== MAC OS X 10.3 PANTHER / iTUNES 4 / FINDER / ADDRESS BOOK BRUSHED METAL (2003) ===== */
${r} {
  --rs-metal-bg: ${PANTHER_SHEEN}, url("${BRUSHED_METAL_PNG}");
}

/* Paint the continuous brushed-aluminum chassis ONCE on viewport-sized #root (GPU-composited,
   no scrolling) and let intermediate pane wrappers stay transparent so animating panel widths never
   forces multi-layer background-attachment: fixed CPU rasterization across 5K displays. */
${r} #root {
  background-color: #C7C7C7 !important;
  background-image: var(--rs-metal-bg) !important;
  background-size: 100vw 100%, 512px 128px !important;
  background-repeat: no-repeat, repeat !important;
  background-attachment: scroll, scroll !important;
  background-position: 0 0, 0 0 !important;
}
${r} #root > div,
${r} [data-pane-row] {
  background: transparent !important;
}
/* ONE single full-window top 40px aluminum bevel + 1px top highlight across ALL panes & gutters (zero breaks!) */
${r} #root::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 39px;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.04) 26%,
    rgba(0, 0, 0, 0) 72%,
    rgba(0, 0, 0, 0.04) 100%
  );
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.82);
  pointer-events: none;
  z-index: 42;
}

${r} [data-slot=session-header-drag] {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* Continuous brushed-aluminum 40px top chassis */
${r} [data-slot=titlebar-v2] {
  ${METAL_LOCAL_CSS}
  border-bottom: none !important;
  box-shadow: none !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab] {
  background: ${PANTHER_METAL_BTN} !important;
  border: 1px solid #6E6E6E !important;
  border-radius: 4px !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
  color: #181818 !important;
}
${r} [data-slot=titlebar-v2] [data-slot=titlebar-tab-item] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) {
  background: ${PANTHER_SEG_ACTIVE} !important;
  border-color: #4E76A8 !important;
  color: #111111 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.52) !important;
}
${r} [data-slot=titlebar-tabs-fade-left],
${r} [data-slot=titlebar-tabs-fade-right] {
  display: none !important;
}

/* === UNIFIED 3-PANE MACHINED FRAME: 9px outer bezels, equal 9px splitters, centered dimples, common y=39px top & common bottom === */
${r} #vertical-tabs-sidebar,
${r} [data-slot=vertical-tabs-panel],
${r} [data-slot=vertical-tabs-mount] {
  background: transparent !important;
}
${r} [data-slot=vertical-tabs-peek-surface] {
  ${METAL_LOCAL_CSS}
}
${r} [data-slot=vertical-tabs-mount] {
  padding-top: 0 !important;
  padding-inline: 0 !important;
  padding-bottom: 0 !important;
}
/* Remove bottom footer spacing when empty so sidebar aligns pixel-for-pixel with Chat and Review bottom! */
${r} [data-slot=vertical-tabs-footer] {
  margin-top: 0 !important;
  padding: 0 !important;
}
${r} [data-slot=vertical-tabs-footer]:empty {
  display: none !important;
}

/* Dead-centered 5px Panther circular dimple dots inside BOTH equal 9px brushed-metal vertical splitters */
${r} [data-slot=vertical-tabs-mount]::after {
  top: calc(50% + 18px) !important;
  bottom: auto !important;
  right: 2px !important;
  width: 5px !important;
  height: 5px !important;
  border-radius: 9999px !important;
  background: radial-gradient(circle at 32% 32%, #4A4A4A 0%, #868686 62%, #EFEFEF 100%) !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${r} #review-panel:not([aria-hidden="true"])::before {
  display: block !important;
  top: calc(50% + 18px) !important;
  bottom: auto !important;
  left: -7px !important;
  width: 5px !important;
  height: 5px !important;
  border-radius: 9999px !important;
  background: radial-gradient(circle at 32% 32%, #4A4A4A 0%, #868686 62%, #EFEFEF 100%) !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
  z-index: 45 !important;
}
${r} #review-panel[aria-hidden="true"]::before {
  display: none !important;
}

${r} [data-slot=home-panel]::before,
${r} [data-component=new-session]::before,
${r} .settings-screen::before,
${r} [data-slot=automations-header] {
  ${METAL_LOCAL_CSS}
  border-bottom: none !important;
  box-shadow: none !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
/* Sidebar header and right-panel top cap sit directly over #root's brushed aluminum sheet with no scrolled content underneath */
${r} #review-panel::after,
${r} [data-slot=sidebar-header] {
  background: transparent !important;
  border-bottom: none !important;
  box-shadow: none !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
${r} [data-slot=sidebar-header] {
  padding-inline: 9px !important;
  margin-bottom: 0 !important;
}
${r} [data-slot=sidebar-header] :is(button, span, [data-slot=icon-svg]),
${r} [data-slot=collapsed-sidebar-toggle] :is(button, span, [data-slot=icon-svg]),
${r} #review-panel [data-slot=session-review-panel-toggle] :is(button, span, [data-slot=icon-svg]) {
  color: #202020 !important;
}

/* Pane 1 (Sidebar): unified PURE WHITE Finder 10.3 cavity starting at y=39px, ending 2px above bottom chassis */
${r} [data-slot=vertical-tabs-mount] [data-slot=sidebar-header] + div {
  position: relative !important;
  background: #FFFFFF !important;
  border-top: ${INSET_CAVITY_BORDER} !important;
  border-left: ${INSET_CAVITY_BORDER} !important;
  border-right: ${INSET_CAVITY_BORDER} !important;
  border-bottom: none !important;
  border-radius: 0px !important;
  margin: -1px 9px 0 9px !important;
  width: auto !important;
  padding: 5px 5px 7px !important;
  box-shadow: 1px 0 0 rgba(255, 255, 255, 0.42), inset 0 1px 1px rgba(0, 0, 0, 0.08) !important;
}
${r} [data-slot=vertical-tabs-mount] [data-slot=sidebar-header] + div::after {
  content: "";
  position: absolute;
  left: 9px;
  right: 9px;
  bottom: 0;
  height: 1px;
  background: #D6D6D6;
  pointer-events: none;
}
${r} [data-slot=vertical-tabs-mount] [data-slot=sidebar-header] + div + div[aria-hidden=true] {
  display: none !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action] {
  --tab-base: transparent !important;
  background: transparent !important;
  color: #141414 !important;
  font-weight: 400 !important;
  text-shadow: none !important;
  margin-inline: 0 !important;
  width: 100% !important;
  border-radius: 3px !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab-action]:hover {
  background: #EDF4FC !important;
}

/* Sidebar conversations list: crisp near-black regular weight (enabled, never gray-disabled!) */
${r} [data-slot=vertical-tabs-scroll] {
  background: #FFFFFF !important;
  border-top: none !important;
  border-left: ${INSET_CAVITY_BORDER} !important;
  border-right: ${INSET_CAVITY_BORDER} !important;
  border-bottom: ${INSET_CAVITY_BORDER} !important;
  border-radius: 0px !important;
  margin: 0 9px 2px 9px !important;
  width: auto !important;
  padding: 5px 0 !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.68), 1px 0 0 rgba(255, 255, 255, 0.42) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] {
  --tab-base: transparent !important;
  background: transparent !important;
  border-radius: 0px !important;
  color: #141414 !important;
  font-weight: 400 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab] [data-slot=tab-title] {
  color: #141414 !important;
  font-weight: 400 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:hover {
  background: #EDF4FC !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]),
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab],
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] {
  --tab-base: #4684DC !important;
  background: ${PANTHER_SELECTION_BG} !important;
  border-top: 1px solid #4A82CE !important;
  border-bottom: 1px solid #1E54B3 !important;
  border-left: none !important;
  border-right: none !important;
  border-radius: 0px !important;
  color: #FFFFFF !important;
  text-shadow: 0 1px 1px rgba(0, 22, 68, 0.42) !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:is([data-active=true], [aria-current=page], [data-selected]) ${TEXT_DESC},
${r} [data-titlebar-tab-slot][data-active=true] [data-titlebar-tab] ${TEXT_DESC},
${r} [data-slot=navigation-row]:is([data-selected], [data-active=true]) [data-titlebar-tab] ${TEXT_DESC} {
  color: #FFFFFF !important;
  font-weight: 600 !important;
}
${r} [data-slot=vertical-tabs-sidebar] [data-titlebar-tab]:not([data-active=true]) [data-slot=tab-close] {
  background: transparent !important;
}

/* Bottom-left sidebar skin button (when footer bar disabled) */
${r} [data-slot=titlebar-update] {
  background: ${PANTHER_METAL_BTN} !important;
  border: 1px solid #6E6E6E !important;
  border-radius: 4px !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
  margin-inline: 9px !important;
}
${r} [data-slot=titlebar-update] button,
${r} [data-slot=titlebar-update] [data-slot=icon-svg] {
  color: #181818 !important;
}

/* Pane 2 (Chat): unbroken 40px top aluminum bar + etched cavity rim ONLY below y=39px, zero extra right gap */
${r} [data-slot=session-chat-panel] {
  background: transparent !important;
  padding-inline: 0 !important;
  margin-inline: 0 !important;
}
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]) {
  position: relative !important;
  background: #FFFFFF !important;
  border: none !important;
  border-bottom: ${INSET_CAVITY_BORDER} !important;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.68) !important;
  margin-inline: 0 !important;
  margin-bottom: 2px !important;
  overflow: hidden !important;
}
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::before,
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::after {
  content: "";
  position: absolute;
  top: 39px;
  bottom: 0;
  width: 1px;
  background: ${INSET_RIM_COLOR};
  pointer-events: none;
  z-index: 35;
}
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::before {
  left: 0;
}
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag])::after {
  right: 0;
}
/* Consistent 9px right brushed-aluminum bezel (forms Gutter 2 when right panel is open and outer right bezel when closed) */
${r} [data-slot=session-chat-panel] > div:first-child:not([data-slot=session-header-drag]) {
  margin-right: 9px !important;
}
/* Collapse OpenCode's extra horizontal resize gutter wrapper so Gutter 2 === Gutter 1 === 9px */
${r} [data-pane-row] > [data-component=resize-handle] {
  width: 0px !important;
  margin: 0 !important;
}

/* Pane 3 (Right Panel): shared y=39px top rim, native 9px left splitter (dimple via ::before at -7px) + 8px right bezel matching OpenCode's contentWidth() */
${r} #review-panel {
  background: transparent !important;
  padding-top: 39px !important;
  padding-left: 0px !important;
  padding-right: 8px !important;
  padding-bottom: 2px !important;
  margin-left: 0 !important;
  overflow: visible !important;
}
${r} #review-panel[aria-hidden="true"] {
  padding: 0 !important;
}
${r} #review-panel::after {
  height: 39px !important;
}
${r} #review-panel > [data-slot=session-review-content] {
  background: #FFFFFF !important;
  border: ${INSET_CAVITY_BORDER} !important;
  box-shadow: ${INSET_CAVITY_SHADOW} !important;
  box-sizing: border-box !important;
  overflow: hidden !important;
}
${r} #review-panel [data-slot=tabs-content] {
  background: #FFFFFF !important;
  border: none !important;
  box-shadow: none !important;
}
${r} #bottom-panel {
  background: #FFFFFF !important;
  border-top: ${INSET_CAVITY_BORDER} !important;
  overflow: hidden !important;
}

/* Inside top of Right Pane: full-bleed iTunes 4 / Address Book glossy column-header bar (flush top-to-bottom!) */
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar {
  height: 28px !important;
  min-height: 28px !important;
  max-height: 28px !important;
  background: ${PANTHER_COL_HEADER} !important;
  border-bottom: 1px solid #A4A4A4 !important;
  box-shadow: inset 0 1px 0 #FFFFFF !important;
  padding: 0 !important;
  overflow: hidden !important;
  color: #141414 !important;
}
${r} :is(#review-panel, #bottom-panel) .session-review-v2-tabs-bar [data-slot=tabs-list] {
  background: transparent !important;
  border-bottom: none !important;
  height: 27px !important;
  min-height: 27px !important;
  align-items: stretch !important;
  gap: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky {
  height: 27px !important;
  align-self: stretch !important;
  margin: 0 !important;
  padding: 0 !important;
  background: transparent !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button {
  width: 26px !important;
  height: 27px !important;
  border-radius: 0 !important;
  border: none !important;
  border-right: 1px solid #B4B4B4 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: #262626 !important;
}
${r} #review-panel .session-review-v2-tabs-bar [data-slot=tabs-list] > .sticky button:hover {
  background: rgba(0, 0, 0, 0.06) !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper],
${r} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper] {
  height: 27px !important;
  min-height: 27px !important;
  align-self: stretch !important;
  margin: 0 !important;
  padding: 0 6px 0 10px !important;
  gap: 6px !important;
  border-radius: 0 !important;
  border: none !important;
  border-right: 1px solid #B4B4B4 !important;
  background: transparent !important;
  box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.65) !important;
  color: #202020 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:hover:not(:has(> [data-selected])) {
  background: rgba(255, 255, 255, 0.45) !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]),
${r} [data-component=tabs-v2]:not(.settings) [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: ${PANTHER_SEG_ACTIVE} !important;
  border-right: 1px solid #6E9AD0 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72) !important;
  color: #111111 !important;
  font-weight: 600 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.52) !important;
}
${r} :is(#review-panel, #bottom-panel) [data-component=tabs] [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC},
${r} :is(#review-panel, #bottom-panel) [data-slot=tabs-trigger-wrapper]:has(> [data-selected]) [data-slot=tabs-trigger] {
  color: #111111 !important;
}
${r} #review-panel [data-component=tabs] [data-slot=tabs-list] [data-slot=tabs-trigger-wrapper] [data-slot=tabs-trigger],
${r} #bottom-panel [data-component=tabs] [data-slot=tabs-list] [data-slot=tabs-trigger-wrapper] [data-slot=tabs-trigger],
${r} [data-component=tabs-v2] [data-slot=tabs-v2-trigger] {
  height: 100% !important;
  min-height: 27px !important;
  margin: 0 !important;
  padding: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) {
  background: ${PANTHER_SELECTION_BG} !important;
  border: 1px solid #1E54B3 !important;
  border-radius: 4px !important;
  box-shadow: none !important;
  color: #FFFFFF !important;
}
${r} .settings-nav-groups [data-slot=tabs-v2-trigger-wrapper]:has(> [data-selected]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}

/* Panther recessed white pill search/address bar */
${r} [data-component=browser-address] {
  border-radius: 9999px !important;
  border: 1px solid #6E6E6E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.24), 0 1px 0 rgba(255, 255, 255, 0.65) !important;
  color: #141414 !important;
}
${r} [data-component=browser-address]:focus-within {
  border-color: #367EE0 !important;
  box-shadow: 0 0 0 3px rgba(72, 146, 240, 0.45), inset 0 1px 2px rgba(0, 0, 0, 0.14) !important;
}
${r} #review-panel [data-scrollable] button[type=button].bg-v2-background-bg-layer-01 {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${PANTHER_METAL_BTN} !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
}

/* Session header: iconic iTunes 4 recessed olive-cream digital LCD pill milled directly into the brushed aluminum top bar */
${r} [data-session-title] {
  padding-bottom: 0 !important;
}
${r} [data-session-title] > div {
  ${METAL_SHEET_CSS}
  --session-header-inset-end: 14px !important;
  border-bottom: ${INSET_CAVITY_BORDER} !important;
  box-shadow: none !important;
  justify-content: center !important;
  padding-inline: 14px !important;
  color: #181818 !important;
  font-weight: 400 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.56) !important;
}
${r} [data-session-title] > div > .min-w-0 {
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
  flex: 1 1 auto !important;
  min-width: 0 !important;
}
${r} .session-header-layout {
  height: 26px !important;
  block-size: 26px !important;
  width: min(500px, calc(100% - 28px)) !important;
  inline-size: min(500px, calc(100% - 28px)) !important;
  flex: none !important;
  margin-inline: auto !important;
  padding: 0 18px !important;
  justify-content: center !important;
  border-radius: 9999px !important;
  background: linear-gradient(180deg, #D9DEC5 0%, #DEE2CB 26%, #DEE2CB 84%, #E3E7D2 100%) !important;
  border-top: 1px solid #7D8172 !important;
  border-left: 1px solid #949888 !important;
  border-right: 1px solid #949888 !important;
  border-bottom: 1px solid #CDD1BC !important;
  box-shadow:
    inset 0 2px 3px rgba(52, 56, 40, 0.32),
    inset 0 1px 1px rgba(42, 46, 32, 0.36),
    inset 0 -1px 0 rgba(255, 255, 255, 0.45),
    0 1px 0 rgba(255, 255, 255, 0.78) !important;
  color: #262A1C !important;
  text-shadow: none !important;
}
${r} .session-header-location {
  flex: 0 1 auto !important;
  opacity: 0.78 !important;
  font-size: 11.5px !important;
}
${r} .session-header-title {
  flex: 0 1 auto !important;
  justify-content: center !important;
  min-width: 0 !important;
}
${r} [data-session-title] > div :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #181818 !important;
  font-weight: 400 !important;
}
${r} .session-header-layout :is(button, span, [data-slot=icon-svg], a, h1, bdi) {
  color: #262A1C !important;
  text-shadow: none !important;
}
${r} .session-header-title bdi {
  font-weight: 600 !important;
}
${r} [data-session-title] > div [data-component=icon-button-v2]:hover,
${r} [data-session-title] > div [data-component=button-v2]:hover {
  background: rgba(255, 255, 255, 0.34) !important;
  box-shadow: inset 0 0 0 1px rgba(85, 85, 85, 0.40) !important;
}
${r} .session-header-layout :is([data-component=icon-button-v2], [data-component=button-v2]):hover {
  background: rgba(54, 60, 36, 0.11) !important;
  box-shadow: none !important;
}

/* Composer dock clears the 15px grooved scrollbar channel cleanly so the composer NEVER touches/overlaps the scrollbar! */
${r} [data-slot=session-chat-panel] [data-component=session-composer-dock] {
  padding-right: 16px !important;
}
/* Composer: recessed white well with brushed aluminum toolbar clipped cleanly inside its 4px corners */
${r} [data-component=composer] {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.18), 0 1px 0 rgba(255, 255, 255, 0.62) !important;
  overflow: hidden !important;
}
${r} [data-component=composer]:focus-within {
  border-color: #367EE0 !important;
  box-shadow: 0 0 0 3px rgba(72, 146, 240, 0.44), inset 0 1px 2px rgba(0, 0, 0, 0.14) !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) {
  ${METAL_LOCAL_CSS}
  border-top: 1px solid #888888 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65) !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]) {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${PANTHER_METAL_BTN} !important;
  color: #181818 !important;
  padding-inline: 7px !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):hover {
  background: ${PANTHER_METAL_BTN_HOVER} !important;
}
${r} [data-component=composer] > div:has(> [data-slot=composer-controls]) button:not([data-variant=submit]):not([data-variant=contrast]):active {
  background: ${PANTHER_METAL_BTN_ACTIVE} !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.24) !important;
}

/* Inspector / Tree panel: shared-bevel Panther segmented control with internal 1px divider + quiet secondary role text */
${r} .sd-seg {
  border-radius: 4px !important;
  background: ${PANTHER_METAL_BTN} !important;
  border: 1px solid #6E6E6E !important;
  padding: 0 !important;
  gap: 0 !important;
  overflow: hidden !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
}
${r} .sd-seg-btn {
  border-radius: 0 !important;
  color: #1C1C1C !important;
  padding: 3px 9px !important;
}
${r} .sd-seg-btn + .sd-seg-btn {
  border-left: 1px solid #8A8A8A !important;
}
${r} .sd-seg-active {
  background: ${PANTHER_SEG_ACTIVE} !important;
  color: #111111 !important;
  font-weight: 600 !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${r} .sd-filter-pill {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${PANTHER_METAL_BTN} !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
  color: #181818 !important;
}
${r} .sd-filter-on {
  border-color: #4E76A8 !important;
  background: ${PANTHER_SEG_ACTIVE} !important;
  color: #111111 !important;
}
/* Quiet native NSOutlineView secondary role labels instead of boxed badges */
${r} .sd-agent {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 2px !important;
  color: #7D7D7D !important;
  font-size: 10.5px !important;
  font-weight: 400 !important;
}
${r} .sd-rowline.sd-current {
  background: ${PANTHER_SELECTION_BG} !important;
  border-radius: 0 !important;
  color: #FFFFFF !important;
}
${r} .sd-rowline.sd-current :is(.sd-title, .sd-num, .sd-chevron, .sd-branch-badge, .sd-agent, svg) {
  color: #FFFFFF !important;
}

/* User messages: crisp iTunes 4 blue-tint card */
${r} [data-component=user-message] [data-slot=user-message-text] {
  background: linear-gradient(180deg, #F0F6FE 0%, #E3EEFC 100%) !important;
  border: 1px solid #96B6DF !important;
  border-radius: 6px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), inset 0 1px 0 #FFFFFF !important;
  color: #111822 !important;
}

/* Activity chips ("1 shell", "25 subagents"): aligned equal-height soft Panther silver buttons */
${r} [data-component=session-activity-chips] {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
}
${r} [data-component=session-activity-chips] button {
  height: 24px !important;
  min-height: 24px !important;
  padding: 0 9px !important;
  display: inline-flex !important;
  align-items: center !important;
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${PANTHER_METAL_BTN} !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
  color: #181818 !important;
  line-height: 1 !important;
}

/* Code blocks */
${r} [data-component=markdown-code],
${r} [data-component=bash-output] {
  border: 1px solid #A8A8A8 !important;
  border-radius: 3px !important;
  background: #F7F8FA !important;
}

/* Unified Soft Panther Silver Buttons */
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral] {
  border-radius: 4px !important;
  border: 1px solid #6E6E6E !important;
  background: ${PANTHER_METAL_BTN} !important;
  box-shadow: ${PANTHER_METAL_BTN_SHADOW} !important;
  color: #141414 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72) !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:hover:not(:disabled) {
  background: ${PANTHER_METAL_BTN_HOVER} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2])[data-variant=neutral]:active:not(:disabled) {
  background: ${PANTHER_METAL_BTN_ACTIVE} !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.24) !important;
}

/* Primary / Submit Panther Aqua Blue Gel Pill */
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) {
  border-radius: 9999px !important;
  border: 1px solid #1E54A3 !important;
  background: ${PANTHER_BLUE_GEL} !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.82) !important;
  color: #FFFFFF !important;
  text-shadow: 0 -1px 0 rgba(0, 32, 88, 0.56) !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]):hover:not(:disabled) {
  background: ${PANTHER_BLUE_GEL_HOVER} !important;
}
${r} :is([data-component=button-v2], [data-component=icon-button-v2]):is([data-variant=contrast], [data-variant=submit]) [data-slot=icon-svg] {
  color: #FFFFFF !important;
}

/* Inputs & Selects */
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field) {
  border-radius: 3px !important;
  border: 1px solid #6E6E6E !important;
  background: #FFFFFF !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.22), 0 1px 0 rgba(255, 255, 255, 0.62) !important;
}
${r} :is([data-component=text-input-v2], [data-component=textarea-v2], [data-component=select-v2]):not(.question-custom-field):focus-within {
  border-color: #367EE0 !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(72, 146, 240, 0.45), inset 0 1px 2px rgba(0, 0, 0, 0.14) !important;
}

/* Dialogs: continuous machined brushed aluminum sheet dialogs */
${r} [data-component=dialog-v2] [data-slot=dialog-container] {
  ${METAL_LOCAL_CSS}
  border: 1px solid #5E5E5E !important;
  border-radius: 7px !important;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.80) !important;
}
${r} [data-component=dialog-v2] [data-slot=dialog-header] {
  background: transparent !important;
  border-bottom: 1px solid rgba(90, 90, 90, 0.42) !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.60) !important;
}

/* Menus, Popovers, Hovercards */
${r} [data-component=menu-v2-content],
${r} [data-component=popover-content],
${r} [data-component=hover-card-content],
${r} [data-component=theme-picker-popover] {
  background: rgba(252, 252, 252, 0.96) !important;
  border: 1px solid rgba(0, 0, 0, 0.28) !important;
  border-radius: 5px !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26), inset 0 1px 0 #FFFFFF !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]),
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) {
  background: ${PANTHER_SELECTION_BG} !important;
  color: #FFFFFF !important;
  border-radius: 2px !important;
}
${r} [data-component=menu-v2-item]:is(:hover, [data-highlighted]) ${TEXT_DESC},
${r} [data-slot=search-list-row]:is([data-active=true], [data-selected], [aria-selected=true]) ${TEXT_DESC} {
  color: #FFFFFF !important;
}

/* Settings & Search Dialog on real brushed aluminum */
${r} .settings-screen {
  ${METAL_LOCAL_CSS}
  border: none !important;
  border-radius: 0 !important;
}
${r} .settings-tab-header {
  background: transparent !important;
}
${r} .settings-tab-header::before {
  display: none !important;
}
${r} [data-component=settings-list] {
  background: #FFFFFF !important;
  border: ${INSET_CAVITY_BORDER} !important;
  border-radius: 4px !important;
  box-shadow: ${INSET_CAVITY_SHADOW} !important;
}
${r} [data-component=search-list] {
  --search-list-surface: #C8C8C8 !important;
}
${r} [data-component=search-list] [data-slot=search-list-header] {
  ${METAL_LOCAL_CSS}
  color: #1A1A1A !important;
  font-weight: 600 !important;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.60) !important;
}
${r} [data-component=search-list] [data-slot=search-list-header]::after,
${r} [data-component=search-list] [data-slot=search-list-fade] {
  display: none !important;
}

/* Switch -> Panther brushed-aluminum recessed pill groove + concentric machined silver-pearl orb */
${r} [data-component=switch] [data-slot=switch-control] {
  box-sizing: border-box !important;
  width: 34px !important;
  height: 18px !important;
  padding: 1px !important;
  border-radius: 9999px !important;
  border: 1px solid #686B70 !important;
  background: linear-gradient(180deg, #A4A7AC 0%, #C2C5CA 44%, #D9DBDF 82%, #E8E9EC 100%) !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.34), inset 0 -1px 0 rgba(255, 255, 255, 0.56), 0 1px 0 rgba(255, 255, 255, 0.65) !important;
  overflow: visible !important;
}
${r} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  border-color: #585B60 !important;
  background: linear-gradient(180deg, #AEB1B6 0%, #CACDD2 44%, #E0E2E6 82%, #EFEFF2 100%) !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-control],
${r} [data-component=switch] [data-slot=switch-control][data-checked] {
  background: ${PANTHER_BLUE_GEL} !important;
  border-color: #1C509B !important;
  box-shadow: inset 0 1px 2px rgba(8, 36, 94, 0.38), inset 0 -1px 1px rgba(175, 225, 255, 0.52), 0 1px 0 rgba(255, 255, 255, 0.65) !important;
}
${r} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-control] {
  background: ${PANTHER_BLUE_GEL_HOVER} !important;
  border-color: #16468C !important;
}
${r} [data-component=switch] [data-slot=switch-thumb],
${r} [data-component=switch]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  box-sizing: border-box !important;
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(72, 76, 82, 0.56) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.38) 72%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #F2F2F2 30%, #DFDFDF 66%, #CECECE 90%, #E8E8E8 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 1px rgba(0, 0, 0, 0.16), 0 1px 2px rgba(0, 0, 0, 0.38) !important;
  transform: translateX(0) !important;
  transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 120ms ease-out !important;
}
${r} [data-component=switch][data-checked] [data-slot=switch-thumb],
${r} [data-component=switch] [data-slot=switch-thumb][data-checked],
${r} [data-component=switch][data-checked]:hover:not([data-disabled],[data-readonly]) [data-slot=switch-thumb] {
  width: 14px !important;
  height: 14px !important;
  border-radius: 9999px !important;
  border: 1px solid rgba(16, 60, 130, 0.44) !important;
  background: radial-gradient(ellipse 64% 38% at 50% 22%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.44) 72%, rgba(255, 255, 255, 0) 100%), linear-gradient(180deg, #FFFFFF 0%, #F5F7FB 30%, #E4E9F2 66%, #D4DBE6 90%, #EEF2F9 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(14, 50, 114, 0.18), 0 1px 2px rgba(8, 34, 84, 0.44) !important;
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

/* Full-height recessed Panther grooved silver scrollbar channel on the REAL thumbContainer (so thumb travels 100% top to bottom!) */
${r} [data-slot=session-chat-panel] [data-slot=session-timeline-visible] {
  top: 40px !important;
  bottom: 0px !important;
  left: auto !important;
  right: 1px !important;
  width: 15px !important;
  background: linear-gradient(90deg, #CFCFCF 0%, #E7E7E7 34%, #F4F4F4 74%, #E3E3E3 100%) !important;
  border-left: 1px solid #B0B0B0 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.14) !important;
  z-index: 31 !important;
}
${r} [data-slot=session-chat-panel] [data-slot=session-timeline-scroll] > .scroll-view__viewport {
  padding-right: 16px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar {
  width: 15px !important;
  height: 15px !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-track {
  background: linear-gradient(90deg, #CFCFCF 0%, #E7E7E7 34%, #F4F4F4 74%, #E3E3E3 100%) !important;
  border-left: 1px solid #B0B0B0 !important;
  box-shadow: inset 1px 0 2px rgba(0, 0, 0, 0.14) !important;
}
${r} ${SCROLLBAR_TARGETS}::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
}
${r} .scroll-view__thumb {
  opacity: 0.96 !important;
  z-index: 32 !important;
}
${r} .scroll-view__thumb[data-orientation=vertical] {
  width: 14px !important;
  right: 0 !important;
  background: transparent !important;
  border-left: none !important;
  box-shadow: none !important;
}
${r} .scroll-view__thumb[data-orientation=vertical]::after {
  width: 11px !important;
  background: linear-gradient(90deg, #4393EC 0%, #B4DFFF 28%, #2278E2 54%, #7CC7FF 92%, #3C88E0 100%) !important;
  border: 1px solid #205CA8 !important;
  border-radius: 9999px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(12, 55, 130, 0.35) !important;
  backdrop-filter: none !important;
}
`,
};
