export const SKIN_IDS = [
  "none",
  "xp-luna",
  "macos-aqua",
  "macos-brushed-metal",
  "aim-classic",
  "win95-classic",
  "macos9-platinum",
  "winamp-classic",
  "nextstep",
  "amber-crt",
] as const;

export type SkinId = (typeof SKIN_IDS)[number];
export type ActiveSkinId = Exclude<SkinId, "none">;

export interface SkinPrefs {
  readonly skin: SkinId;
  readonly showTaskbar: boolean;
  readonly showTitlebarButton: boolean;
  readonly customWindowControls: boolean;
  readonly useRetroFonts: boolean;
  readonly playSounds: boolean;
  readonly crtScanlines: boolean;
}

export interface GreyRamp {
  readonly 50: string;
  readonly 100: string;
  readonly 200: string;
  readonly 300: string;
  readonly 400: string;
  readonly 500: string;
  readonly 600: string;
  readonly 700: string;
  readonly 800: string;
  readonly 900: string;
  readonly 1000: string;
  readonly 1100: string;
  readonly 1200: string;
}

export interface SkinTokenPalette {
  readonly scheme: "light" | "dark";
  readonly grey: GreyRamp;

  readonly bgDeep: string;
  readonly bgBase: string;
  readonly bgLayer1: string;
  readonly bgLayer2: string;
  readonly bgLayer3: string;
  readonly bgLayer4: string;
  readonly bgButtonNeutral: string;
  readonly bgContrast: string;
  readonly bgIconContrast: string;
  readonly bgInverse: string;
  readonly bgAccent: string;
  readonly bgCodePath: string;

  readonly textBase: string;
  readonly textMuted: string;
  readonly textFaint: string;
  readonly textInverse: string;
  readonly textContrast: string;
  readonly textAccent: string;
  readonly textAccentHover: string;
  readonly textCodeAccent: string;
  readonly textCodePath: string;

  readonly iconBase: string;
  readonly iconMuted: string;
  readonly iconFaint: string;
  readonly iconInverse: string;
  readonly iconContrast: string;
  readonly iconAccent: string;
  readonly iconAccentHover: string;

  readonly borderMuted: string;
  readonly borderBase: string;
  readonly borderStrong: string;
  readonly borderInverse: string;
  readonly borderFocus: string;

  readonly overlayHover: string;
  readonly overlayPressed: string;
  readonly overlayContrastHover: string;
  readonly overlayContrastPressed: string;
  readonly overlayScrim: string;

  readonly stateSuccessBg: string;
  readonly stateSuccessFg: string;
  readonly stateSuccessBorder: string;
  readonly stateWarningBg: string;
  readonly stateWarningFg: string;
  readonly stateWarningBorder: string;
  readonly stateDangerBg: string;
  readonly stateDangerFg: string;
  readonly stateDangerBorder: string;
  readonly stateInfoBg: string;
  readonly stateInfoFg: string;
  readonly stateInfoBorder: string;

  readonly selectionBg: string;
  readonly selectionFg: string;

  readonly elevationRaised: string;
  readonly elevationFloating: string;
  readonly elevationOverlay: string;
  readonly elevationInput: string;
  readonly elevationButtonNeutral: string;
  readonly elevationButtonContrast: string;
  readonly elevationElements: string;

  readonly diff: {
    readonly addBase: string;
    readonly addWeak: string;
    readonly addStrong: string;
    readonly delBase: string;
    readonly delWeak: string;
    readonly delStrong: string;
    readonly addText: string;
    readonly delText: string;
  };

  readonly syntax: {
    readonly comment: string;
    readonly keyword: string;
    readonly string: string;
    readonly primitive: string;
    readonly variable: string;
    readonly property: string;
    readonly type: string;
    readonly constant: string;
    readonly operator: string;
    readonly punctuation: string;
    readonly object: string;
    readonly critical: string;
    readonly info: string;
  };

  readonly markdown: {
    readonly heading: string;
    readonly link: string;
    readonly linkText: string;
    readonly code: string;
    readonly codeBg: string;
    readonly blockQuote: string;
    readonly emph: string;
    readonly strong: string;
    readonly hr: string;
    readonly listItem: string;
    readonly listEnum: string;
    readonly image: string;
  };

  readonly fonts: {
    readonly sans: string;
    readonly title: string;
    readonly mono: string;
  };
}

export interface SkinPreview {
  readonly chromeBg: string;
  readonly titlebarBg: string;
  readonly titlebarFg: string;
  readonly canvasBg: string;
  readonly sidebarBg: string;
  readonly accentBg: string;
  readonly accentFg: string;
  readonly borderColor: string;
  readonly radius: string;
  readonly pinstripe?: boolean;
  readonly platinumStripes?: boolean;
  readonly winampBars?: boolean;
  readonly crtGlow?: boolean;
}

export interface SkinCssOptions {
  readonly useRetroFonts: boolean;
  readonly crtScanlines: boolean;
}

export interface SkinDefinition {
  readonly id: ActiveSkinId;
  readonly name: string;
  readonly shortName: string;
  readonly era: string;
  readonly group: "Classic Desktop" | "Retro Apps & Workstations";
  readonly description: string;
  readonly aliases: readonly string[];
  readonly palette: SkinTokenPalette;
  readonly preview: SkinPreview;
  readonly buildChromeCss: (root: string, options: SkinCssOptions) => string;
}
