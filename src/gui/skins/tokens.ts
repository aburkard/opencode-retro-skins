import type { SkinCssOptions, SkinTokenPalette } from "./types.js";

/**
 * Shared selector target lists & Blink RuleSet fast-bucket expansion helper.
 * Blink places selectors whose rightmost compound is a multi-argument `:is(...)` into
 * `universal_rules_`; expanding them to comma-separated selectors indexes each rule
 * into Blink's fast tag/class/attribute hash buckets.
 */
export const SCROLLBAR_TARGETS =
  ":is([data-scrollable], [data-slot=vertical-tabs-scroll], pre, textarea, .rs-sm-all-list, .rs-grp-list)";

export const TEXT_DESC =
  ":is(span, a, button, svg, [data-slot=tab-title], [data-slot=icon-svg], h1, h2, h3, p, bdi, strong, small, code, kbd)";

const SQUARE_RADIUS_TARGETS = [
  "button",
  "input",
  "select",
  "textarea",
  "pre",
  "code",
  "[data-titlebar-tab]",
  "[data-titlebar-tab-action]",
  "[data-slot=vertical-tabs-scroll]",
  "[data-slot=tabs-trigger-wrapper]",
  "[data-slot=tabs-v2-trigger-wrapper]",
  "[data-slot=tabs-trigger]",
  "[data-slot=tabs-v2-trigger]",
  "[data-slot=titlebar-update]",
  "[data-slot=dialog-container]",
  "[data-slot=dialog-close-button]",
  "[data-slot=search-list-row]",
  "[data-slot=switch-control]",
  "[data-slot=switch-thumb]",
  "[data-slot=user-message-text]",
  "[data-slot=tab-close]",
  "[data-component=composer]",
  "[data-component=button-v2]",
  "[data-component=icon-button-v2]",
  "[data-component=text-input-v2]",
  "[data-component=textarea-v2]",
  "[data-component=select-v2]",
  "[data-component=menu-v2-content]",
  "[data-component=menu-v2-item]",
  "[data-component=popover-content]",
  "[data-component=theme-picker-popover]",
  "[data-component=tooltip-v2]",
  "[data-component=hover-card-content]",
  "[data-component=markdown-code]",
  "[data-component=bash-output]",
  "[data-component=settings-list]",
  "[data-component=browser-address]",
  "[data-component=card]",
  ".toast-v2",
  ".sd-seg",
  ".sd-seg-btn",
  ".sd-filter-pill",
  ".sd-rowline",
  ".sd-ctx-menu",
  ".sd-agent",
] as const;

const DOT_RADIUS_TARGETS = [
  "[data-slot=tab-status-dot]",
  "[data-slot=tab-avatar-unread-dot]",
  "[data-slot=project-avatar-unread-dot]",
] as const;

/** Crisp 0px corners for square retro skins using fast hash-bucketed comma-separated selectors. */
export function buildSquareRadiusCss(r: string): string {
  return `${r} {
  --radius-xs: 0px !important;
  --radius-sm: 0px !important;
  --radius-md: 0px !important;
  --radius-lg: 0px !important;
  --radius-xl: 0px !important;
}
${SQUARE_RADIUS_TARGETS.map((t) => `${r} ${t}`).join(",\n")} {
  border-radius: 0 !important;
}
${DOT_RADIUS_TARGETS.map((t) => `${r} ${t}`).join(",\n")} {
  border-radius: 9999px !important;
}`;
}

/** Split a CSS selector list on top-level commas (ignoring commas inside parentheses/brackets/quotes). */
function splitTopLevelCommas(input: string): string[] {
  const parts: string[] = [];
  let paren = 0;
  let bracket = 0;
  let quote: string | null = null;
  let start = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      if (ch === "\\" && i + 1 < input.length) {
        i++;
      } else if (ch === quote) {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(") {
      paren++;
    } else if (ch === ")") {
      if (paren > 0) paren--;
    } else if (ch === "[") {
      bracket++;
    } else if (ch === "]") {
      if (bracket > 0) bracket--;
    } else if (ch === "," && paren === 0 && bracket === 0) {
      parts.push(input.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(input.slice(start));
  return parts;
}

/**
 * Expands multi-argument `:is(...)` inside the rightmost compound of each selector into
 * comma-separated selectors so Blink indexes every rule in its fast tag/class/attribute
 * hash buckets instead of `universal_rules_`.
 */
export function expandRightmostIs(css: string): string {
  const expandOnce = (sels: string[]): { out: string[]; changed: boolean } => {
    const out: string[] = [];
    let changed = false;
    for (const trimmed of sels) {
      if (!trimmed) continue;
      let lp = 0;
      let lb = 0;
      let lastComb = -1;
      for (let i = 0; i < trimmed.length; i++) {
        const c = trimmed[i];
        if (c === "(") lp++;
        else if (c === ")") lp--;
        else if (c === "[") lb++;
        else if (c === "]") lb--;
        else if (
          lp === 0 &&
          lb === 0 &&
          (c === " " || c === ">" || c === "+" || c === "~")
        ) {
          lastComb = i;
        }
      }
      const prefix = trimmed.slice(0, lastComb + 1);
      const right = trimmed.slice(lastComb + 1);
      const m = right.match(/^(.*?):is\(([^()]+)\)(.*)$/);
      if (m) {
        const [, beforeIs, inner, afterIs] = m;
        const args = splitTopLevelCommas(inner)
          .map((a) => a.trim())
          .filter(Boolean);
        if (args.length > 1) {
          changed = true;
          for (const arg of args) {
            out.push(`${prefix}${beforeIs}${arg}${afterIs}`);
          }
          continue;
        }
      }
      out.push(trimmed);
    }
    return { out, changed };
  };

  return css.replace(
    /(^|[}\n])([^{}@/\n][^{}@]*?)\{/g,
    (match, lead: string, rawSelectorList: string) => {
      if (!rawSelectorList.includes(":is(")) return match;
      let current = splitTopLevelCommas(rawSelectorList)
        .map((s) => s.trim())
        .filter(Boolean);
      let anyChanged = false;
      for (let pass = 0; pass < 3; pass++) {
        const res = expandOnce(current);
        current = res.out;
        if (!res.changed) break;
        anyChanged = true;
      }
      if (!anyChanged) return match;
      return `${lead}${current.join(",\n")} {`;
    },
  );
}

/**
 * Emits a complete override of OpenCode Desktop's v2 and legacy CSS custom properties
 * scoped under `:root:root[data-retro-skin="<id>"]` so each retro skin renders with exact
 * historical colors regardless of whether the host app is in light or dark mode.
 */
export function buildTokenCss(
  root: string,
  p: SkinTokenPalette,
  options: SkinCssOptions,
): string {
  const isDark = p.scheme === "dark";
  const mixMode = isDark ? "plus-lighter" : "multiply";
  const alphaLight = isDark
    ? {
        0: "rgba(255,255,255,0)",
        10: "rgba(255,255,255,0.10)",
        12: "rgba(255,255,255,0.12)",
        14: "rgba(255,255,255,0.14)",
        20: "rgba(255,255,255,0.20)",
        24: "rgba(255,255,255,0.24)",
        100: "rgba(255,255,255,0.9)",
      }
    : {
        0: "rgba(255,255,255,0)",
        10: "rgba(255,255,255,0.10)",
        12: "rgba(255,255,255,0.12)",
        14: "rgba(255,255,255,0.14)",
        20: "rgba(255,255,255,0.22)",
        24: "rgba(255,255,255,0.28)",
        100: "rgba(255,255,255,1)",
      };

  const fontBlock = options.useRetroFonts
    ? `
  --font-family-sans: ${p.fonts.sans} !important;
  --font-family-text: ${p.fonts.sans} !important;
  --font-sans: ${p.fonts.sans} !important;
  --v2-font-family-sans: ${p.fonts.sans} !important;
  --font-family-mono: ${p.fonts.mono} !important;
  --font-mono: ${p.fonts.mono} !important;
  --v2-font-family-mono: ${p.fonts.mono} !important;
  --v2-font-family-code: ${p.fonts.mono} !important;
  --retro-font-title: ${p.fonts.title};`
    : `
  --retro-font-title: var(--font-family-sans);`;

  return `${root} {
  color-scheme: ${p.scheme};
  --text-mix-blend-mode: ${mixMode};
  background-color: ${p.bgDeep} !important;
${fontBlock}

  /* V2 Grey Ramp */
  --v2-grey-50: ${p.grey[50]};
  --v2-grey-100: ${p.grey[100]};
  --v2-grey-200: ${p.grey[200]};
  --v2-grey-300: ${p.grey[300]};
  --v2-grey-400: ${p.grey[400]};
  --v2-grey-500: ${p.grey[500]};
  --v2-grey-600: ${p.grey[600]};
  --v2-grey-700: ${p.grey[700]};
  --v2-grey-800: ${p.grey[800]};
  --v2-grey-900: ${p.grey[900]};
  --v2-grey-1000: ${p.grey[1000]};
  --v2-grey-1100: ${p.grey[1100]};
  --v2-grey-1200: ${p.grey[1200]};

  /* V2 Alpha Light helpers */
  --v2-alpha-light-0: ${alphaLight[0]};
  --v2-alpha-light-10: ${alphaLight[10]};
  --v2-alpha-light-12: ${alphaLight[12]};
  --v2-alpha-light-14: ${alphaLight[14]};
  --v2-alpha-light-20: ${alphaLight[20]};
  --v2-alpha-light-24: ${alphaLight[24]};
  --v2-alpha-light-100: ${alphaLight[100]};

  /* V2 Backgrounds */
  --v2-background-bg-deep: ${p.bgDeep};
  --v2-background-bg-base: ${p.bgBase};
  --v2-background-bg-muted: ${p.bgLayer1};
  --v2-background-bg-elevated: ${p.bgLayer1};
  --v2-background-bg-layer-01: ${p.bgLayer1};
  --v2-background-bg-layer-02: ${p.bgLayer2};
  --v2-background-bg-layer-03: ${p.bgLayer3};
  --v2-background-bg-layer-04: ${p.bgLayer4};
  --v2-background-bg-button-neutral: ${p.bgButtonNeutral};
  --v2-background-bg-contrast: ${p.bgContrast};
  --v2-background-bg-icon-button-contrast: ${p.bgIconContrast};
  --v2-background-bg-inverse: ${p.bgInverse};
  --v2-background-bg-accent: ${p.bgAccent};
  --v2-background-bg-code-path: ${p.bgCodePath};
  --color-v2-background-bg-deep: ${p.bgDeep};
  --color-v2-background-bg-base: ${p.bgBase};
  --color-v2-background-bg-layer-01: ${p.bgLayer1};
  --color-v2-background-bg-layer-02: ${p.bgLayer2};
  --color-v2-background-bg-layer-03: ${p.bgLayer3};
  --color-v2-background-bg-layer-04: ${p.bgLayer4};
  --color-v2-background-bg-accent: ${p.bgAccent};
  --color-v2-background-bg-inverse: ${p.bgInverse};

  /* V2 Text */
  --v2-text-text-base: ${p.textBase};
  --v2-text-text-muted: ${p.textMuted};
  --v2-text-text-faint: ${p.textFaint};
  --v2-text-text-inverse: ${p.textInverse};
  --v2-text-text-contrast: ${p.textContrast};
  --v2-text-text-accent: ${p.textAccent};
  --v2-text-text-accent-hover: ${p.textAccentHover};
  --v2-text-text-code-accent: ${p.textCodeAccent};
  --v2-text-text-code-path: ${p.textCodePath};
  --color-v2-text-text-base: ${p.textBase};
  --color-v2-text-text-muted: ${p.textMuted};
  --color-v2-text-text-faint: ${p.textFaint};
  --color-v2-text-text-contrast: ${p.textContrast};
  --color-v2-text-text-accent: ${p.textAccent};
  --color-v2-text-text-accent-hover: ${p.textAccentHover};
  --color-v2-text-text-code-accent: ${p.textCodeAccent};

  /* V2 Icons */
  --v2-icon-icon-base: ${p.iconBase};
  --v2-icon-icon-muted: ${p.iconMuted};
  --v2-icon-icon-faint: ${p.iconFaint};
  --v2-icon-icon-inverse: ${p.iconInverse};
  --v2-icon-icon-contrast: ${p.iconContrast};
  --v2-icon-icon-accent: ${p.iconAccent};
  --v2-icon-icon-accent-hover: ${p.iconAccentHover};
  --color-v2-icon-icon-base: ${p.iconBase};
  --color-v2-icon-icon-muted: ${p.iconMuted};
  --color-v2-icon-icon-faint: ${p.iconFaint};
  --color-v2-icon-icon-contrast: ${p.iconContrast};
  --color-v2-icon-icon-accent: ${p.iconAccent};

  /* V2 Borders */
  --v2-border-border-muted: ${p.borderMuted};
  --v2-border-border-base: ${p.borderBase};
  --v2-border-border-strong: ${p.borderStrong};
  --v2-border-border-inverse: ${p.borderInverse};
  --v2-border-border-focus: ${p.borderFocus};
  --color-v2-border-border-muted: ${p.borderMuted};
  --color-v2-border-border-base: ${p.borderBase};
  --color-v2-border-border-strong: ${p.borderStrong};
  --color-v2-border-border-focus: ${p.borderFocus};

  /* V2 Overlays */
  --v2-overlay-simple-overlay-hover: ${p.overlayHover};
  --v2-overlay-simple-overlay-pressed: ${p.overlayPressed};
  --v2-overlay-simple-overlay-contrast-hover: ${p.overlayContrastHover};
  --v2-overlay-simple-overlay-contrast-pressed: ${p.overlayContrastPressed};
  --v2-overlay-simple-overlay-scrim: ${p.overlayScrim};
  --v2-overlay-simple-tab-active-scrim: transparent;
  --v2-overlay-simple-tab-hover-scrim: transparent;
  --v2-overlay-simple-tab-scrim: transparent;
  --color-v2-overlay-simple-overlay-hover: ${p.overlayHover};
  --color-v2-overlay-simple-overlay-pressed: ${p.overlayPressed};

  /* V2 States & Plugin Palette Hooks */
  --v2-blue-600: ${p.textAccent};
  --v2-green-600: ${p.stateSuccessFg};
  --v2-orange-600: ${p.stateWarningFg};
  --v2-red-600: ${p.stateDangerFg};
  --v2-state-bg-success: ${p.stateSuccessBg};
  --v2-state-fg-success: ${p.stateSuccessFg};
  --v2-state-border-success: ${p.stateSuccessBorder};
  --v2-state-bg-warning: ${p.stateWarningBg};
  --v2-state-fg-warning: ${p.stateWarningFg};
  --v2-state-border-warning: ${p.stateWarningBorder};
  --v2-state-bg-danger: ${p.stateDangerBg};
  --v2-state-fg-danger: ${p.stateDangerFg};
  --v2-state-border-danger: ${p.stateDangerBorder};
  --v2-state-bg-info: ${p.stateInfoBg};
  --v2-state-fg-info: ${p.stateInfoFg};
  --v2-state-border-info: ${p.stateInfoBorder};
  --color-v2-state-bg-danger: ${p.stateDangerBg};
  --color-v2-state-fg-danger: ${p.stateDangerFg};
  --color-v2-state-fg-info: ${p.stateInfoFg};
  --color-v2-state-fg-success: ${p.stateSuccessFg};
  --color-v2-state-fg-warning: ${p.stateWarningFg};

  /* V2 Elevations */
  --v2-elevation-raised: ${p.elevationRaised};
  --v2-elevation-floating: ${p.elevationFloating};
  --v2-elevation-overlay: ${p.elevationOverlay};
  --v2-elevation-input: ${p.elevationInput};
  --v2-elevation-button-neutral: ${p.elevationButtonNeutral};
  --v2-elevation-button-contrast: ${p.elevationButtonContrast};
  --v2-elevation-elements: ${p.elevationElements};

  /* Legacy / Shared Surface & Background Tokens */
  --background-base: ${p.bgBase};
  --background-weak: ${p.bgDeep};
  --background-strong: ${p.bgBase};
  --background-stronger: ${p.bgLayer1};
  --color-background-base: ${p.bgBase};
  --color-background-stronger: ${p.bgLayer1};
  --surface-base: ${p.bgLayer1};
  --surface-base-hover: ${p.overlayHover};
  --surface-base-active: ${p.overlayPressed};
  --surface-base-interactive-active: ${p.overlayPressed};
  --surface-inset-base: ${p.bgLayer2};
  --surface-inset-base-hover: ${p.bgLayer3};
  --surface-inset-strong: ${p.bgLayer3};
  --surface-raised-base: ${p.bgLayer1};
  --surface-raised-base-hover: ${p.overlayHover};
  --surface-raised-base-active: ${p.overlayPressed};
  --surface-raised-strong: ${p.bgBase};
  --surface-raised-strong-hover: ${p.bgLayer1};
  --surface-raised-stronger: ${p.bgLayer1};
  --surface-raised-stronger-non-alpha: ${p.bgLayer1};
  --surface-float-base: ${p.bgLayer1};
  --surface-float-base-hover: ${p.overlayHover};
  --surface-weak: ${p.bgLayer2};
  --surface-weaker: ${p.bgLayer3};
  --surface-strong: ${p.bgBase};
  --surface-stronger-non-alpha: ${p.bgLayer1};
  --surface-interactive-base: ${p.stateInfoBg};
  --surface-interactive-hover: ${p.overlayHover};
  --surface-interactive-weak: ${p.bgLayer2};
  --color-surface-base: ${p.bgLayer1};
  --color-surface-base-hover: ${p.overlayHover};
  --color-surface-raised-base: ${p.bgLayer1};
  --color-surface-raised-stronger-non-alpha: ${p.bgLayer1};

  /* Legacy Text & Icon & Border Tokens */
  --text-base: ${p.textBase};
  --text-strong: ${p.textBase};
  --text-weak: ${p.textMuted};
  --text-weaker: ${p.textFaint};
  --text-interactive-base: ${p.textAccent};
  --color-text-base: ${p.textBase};
  --color-text-strong: ${p.textBase};
  --color-text-weak: ${p.textMuted};
  --color-text-interactive-base: ${p.textAccent};

  --icon-base: ${p.iconBase};
  --icon-hover: ${p.iconBase};
  --icon-active: ${p.iconAccent};
  --icon-strong-base: ${p.iconBase};
  --icon-weak-base: ${p.iconMuted};
  --icon-weak-hover: ${p.iconBase};
  --icon-weaker: ${p.iconFaint};
  --icon-interactive-base: ${p.iconAccent};
  --icon-success-base: ${p.stateSuccessFg};
  --icon-warning-base: ${p.stateWarningFg};
  --icon-critical-base: ${p.stateDangerFg};
  --icon-info-base: ${p.stateInfoFg};
  --color-icon-base: ${p.iconBase};
  --color-icon-strong-base: ${p.iconBase};
  --color-icon-weak-base: ${p.iconMuted};
  --color-icon-success-base: ${p.stateSuccessFg};
  --color-icon-warning-base: ${p.stateWarningFg};
  --color-icon-critical-base: ${p.stateDangerFg};
  --color-icon-info-active: ${p.stateInfoFg};

  --border-weaker-base: ${p.borderMuted};
  --border-weak-base: ${p.borderMuted};
  --border-base: ${p.borderBase};
  --border-strong-base: ${p.borderStrong};
  --border-hover: ${p.borderStrong};
  --border-weak-hover: ${p.borderBase};
  --border-focus: ${p.borderFocus};
  --border-weak-focus: ${p.borderFocus};
  --border-selected: ${p.borderFocus};
  --border-weak-selected: ${p.borderFocus};
  --color-border-weak-base: ${p.borderMuted};

  --input-base: ${p.bgBase};
  --input-hover: ${p.bgBase};
  --input-focus: ${p.bgBase};
  --input-active: ${p.bgBase};
  --button-primary-base: ${p.bgAccent};
  --button-secondary-base: ${p.bgButtonNeutral};
  --button-secondary-hover: ${p.bgLayer2};
  --button-ghost-hover: ${p.overlayHover};

  --shadow-xs: ${p.elevationElements};
  --shadow-md: ${p.elevationFloating};
  --shadow-lg: ${p.elevationOverlay};
  --shadow-xs-border: ${p.elevationInput};
  --shadow-xs-border-base: ${p.elevationInput};
  --shadow-lg-border-base: ${p.elevationFloating};

  /* Diff Tokens */
  --surface-diff-add-base: ${p.diff.addBase};
  --surface-diff-add-weak: ${p.diff.addWeak};
  --surface-diff-add-weaker: ${p.diff.addWeak};
  --surface-diff-add-strong: ${p.diff.addStrong};
  --surface-diff-add-stronger: ${p.diff.addStrong};
  --surface-diff-delete-base: ${p.diff.delBase};
  --surface-diff-delete-weak: ${p.diff.delWeak};
  --surface-diff-delete-weaker: ${p.diff.delWeak};
  --surface-diff-delete-strong: ${p.diff.delStrong};
  --surface-diff-delete-stronger: ${p.diff.delStrong};
  --text-diff-add-base: ${p.diff.addText};
  --text-diff-add-strong: ${p.diff.addText};
  --text-diff-delete-base: ${p.diff.delText};
  --text-diff-delete-strong: ${p.diff.delText};
  --syntax-diff-add: ${p.diff.addText};
  --syntax-diff-delete: ${p.diff.delText};

  /* Syntax Highlighting */
  --syntax-comment: ${p.syntax.comment};
  --syntax-keyword: ${p.syntax.keyword};
  --syntax-string: ${p.syntax.string};
  --syntax-regexp: ${p.syntax.string};
  --syntax-primitive: ${p.syntax.primitive};
  --syntax-variable: ${p.syntax.variable};
  --syntax-property: ${p.syntax.property};
  --syntax-type: ${p.syntax.type};
  --syntax-constant: ${p.syntax.constant};
  --syntax-operator: ${p.syntax.operator};
  --syntax-punctuation: ${p.syntax.punctuation};
  --syntax-object: ${p.syntax.object};
  --syntax-critical: ${p.syntax.critical};
  --syntax-info: ${p.syntax.info};
  --syntax-success: ${p.stateSuccessFg};
  --syntax-warning: ${p.stateWarningFg};
  --color-syntax-property: ${p.syntax.property};
  --color-syntax-type: ${p.syntax.type};

  /* Markdown */
  --markdown-heading: ${p.markdown.heading};
  --markdown-text: ${p.textBase};
  --markdown-link: ${p.markdown.link};
  --markdown-link-text: ${p.markdown.linkText};
  --markdown-code: ${p.markdown.code};
  --markdown-code-background: ${p.markdown.codeBg};
  --markdown-block-quote: ${p.markdown.blockQuote};
  --markdown-emph: ${p.markdown.emph};
  --markdown-strong: ${p.markdown.strong};
  --markdown-horizontal-rule: ${p.markdown.hr};
  --markdown-list-item: ${p.markdown.listItem};
  --markdown-list-enumeration: ${p.markdown.listEnum};
  --markdown-image: ${p.markdown.image};
  --markdown-image-text: ${p.markdown.linkText};
  --markdown-code-block: ${p.textBase};
  --markdown-shell-code-background: ${p.markdown.codeBg};
  --markdown-shell-code-border: ${p.borderBase};
  --markdown-shell-code-color: ${p.textBase};
}

${root} body {
  background-color: ${p.bgDeep} !important;
  color: ${p.textBase} !important;
${options.useRetroFonts ? `  font-family: ${p.fonts.sans} !important;` : ""}
}

/* Direct :root::selection inherits via CSS Highlight Inheritance without triggering Blink's universal *::selection recalc cliff */
${root}::selection {
  background-color: ${p.selectionBg} !important;
  color: ${p.selectionFg} !important;
}`;
}
