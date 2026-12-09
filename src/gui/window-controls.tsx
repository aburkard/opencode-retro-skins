import { Match, Switch } from "solid-js";
import type { ActiveSkinId } from "./skins/index.js";

export interface RetroWindowControlsProps {
  readonly skinId: ActiveSkinId;
  readonly onAction: (kind: "close" | "minimize" | "maximize") => void;
}

/** Pixel-accurate Retina Mac OS X 10.2 Jaguar / 10.3 Panther Aqua glass traffic light orb */
function OsxTrafficOrbSvg(props: { readonly kind: "close" | "min" | "max" }) {
  const cfg =
    props.kind === "close"
      ? {
          id: "rsOsxRed",
          rimTop: "#240806",
          rimMid: "#7A1B16",
          rimBot: "#91453F",
          body0: "#B82018",
          body1: "#DC342B",
          body2: "#E8564D",
          body3: "#F5867E",
          body4: "#FBB4AB",
          glow0: "#FFD0C7",
          glow1: "#F8887E",
          glyphColor: "#4D0D0A",
        }
      : props.kind === "min"
        ? {
            id: "rsOsxYel",
            rimTop: "#2E1502",
            rimMid: "#94540A",
            rimBot: "#A88A2E",
            body0: "#BE6208",
            body1: "#EC9412",
            body2: "#F8B828",
            body3: "#FDE25C",
            body4: "#FFF78A",
            glow0: "#FFFFAE",
            glow1: "#FCD854",
            glyphColor: "#5C3A04",
          }
        : {
            id: "rsOsxGrn",
            rimTop: "#0F2407",
            rimMid: "#2A6B14",
            rimBot: "#538530",
            body0: "#247610",
            body1: "#49AD1E",
            body2: "#78D23B",
            body3: "#AEF06C",
            body4: "#CFFFA0",
            glow0: "#E4FFB8",
            glow1: "#A4EC5E",
            glyphColor: "#144614",
          };

  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <defs>
        <linearGradient id={`${cfg.id}Rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color={cfg.rimTop} />
          <stop offset="52%" stop-color={cfg.rimMid} />
          <stop offset="100%" stop-color={cfg.rimBot} />
        </linearGradient>
        <linearGradient id={`${cfg.id}Body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color={cfg.body0} />
          <stop offset="30%" stop-color={cfg.body1} />
          <stop offset="58%" stop-color={cfg.body2} />
          <stop offset="84%" stop-color={cfg.body3} />
          <stop offset="100%" stop-color={cfg.body4} />
        </linearGradient>
        <radialGradient
          id={`${cfg.id}Glow`}
          cx="50%"
          cy="80%"
          r="46%"
          fx="50%"
          fy="80%"
        >
          <stop offset="0%" stop-color={cfg.glow0} stop-opacity="0.92" />
          <stop offset="54%" stop-color={cfg.glow1} stop-opacity="0.48" />
          <stop offset="100%" stop-color={cfg.glow1} stop-opacity="0" />
        </radialGradient>
        <linearGradient id={`${cfg.id}Top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96" />
          <stop offset="56%" stop-color="#FFFFFF" stop-opacity="0.54" />
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
        </linearGradient>
        <radialGradient id={`${cfg.id}Shade`} cx="50%" cy="54%" r="54%">
          <stop offset="62%" stop-color="#000000" stop-opacity="0" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0.38" />
        </radialGradient>
      </defs>
      {/* Outer machined socket ring */}
      <circle cx="7" cy="7" r="6.5" fill={`url(#${cfg.id}Rim)`} />
      {/* Translucent colored glass sphere */}
      <circle cx="7" cy="7" r="5.65" fill={`url(#${cfg.id}Body)`} />
      {/* Luminous lower caustic dome */}
      <circle cx="7" cy="7" r="5.65" fill={`url(#${cfg.id}Glow)`} />
      {/* Perimeter depth vignette so sides stay richly saturated */}
      <circle cx="7" cy="7" r="5.65" fill={`url(#${cfg.id}Shade)`} />
      {/* Signature Mac OS X curved upper glass meniscus */}
      <ellipse cx="7" cy="3.35" rx="4.0" ry="2.0" fill={`url(#${cfg.id}Top)`} />
      {/* Hover action glyph */}
      <g
        class="rs-wc-aqua-glyph"
        stroke={cfg.glyphColor}
        stroke-width="1.45"
        stroke-linecap="round"
      >
        {props.kind === "close" ? (
          <path d="M4.8 4.8L9.2 9.2M9.2 4.8L4.8 9.2" />
        ) : props.kind === "min" ? (
          <path d="M4.3 7H9.7" />
        ) : (
          <path d="M7 4.3V9.7M4.3 7H9.7" />
        )}
      </g>
    </svg>
  );
}

export function RetroWindowControls(props: RetroWindowControlsProps) {
  return (
    <div
      class={`rs-wc rs-wc--${props.skinId}`}
      role="group"
      aria-label="Window controls"
    >
      <Switch>
        {/* Windows XP Luna: Retina-crisp 21x21 vectors with exact luna.msstyles color stops */}
        <Match when={props.skinId === "xp-luna"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-xp rs-wc-xp--close"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            <svg width="19" height="19" viewBox="1 1 19 19" aria-hidden="true">
              <path
                d="M6 6L15 15M15 6L6 15"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="butt"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-xp rs-wc-xp--blue"
            title="Minimize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            <svg width="19" height="19" viewBox="1 1 19 19" aria-hidden="true">
              <rect x="5" y="13" width="7" height="2.5" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-xp rs-wc-xp--blue"
            title="Maximize"
            aria-label="Maximize window"
            onClick={() => props.onAction("maximize")}
          >
            <svg width="19" height="19" viewBox="1 1 19 19" aria-hidden="true">
              <rect x="5" y="5" width="11" height="2.5" fill="currentColor" />
              <rect x="5" y="7.5" width="1" height="8.5" fill="currentColor" />
              <rect x="15" y="7.5" width="1" height="8.5" fill="currentColor" />
              <rect x="5" y="15" width="11" height="1" fill="currentColor" />
            </svg>
          </button>
        </Match>

        {/* Mac OS X 10.2 Aqua & 10.3 Brushed Metal: pixel-accurate multi-layer Retina SVG glass orbs */}
        <Match
          when={
            props.skinId === "macos-aqua" ||
            props.skinId === "macos-brushed-metal"
          }
        >
          <button
            type="button"
            class="rs-wc-btn rs-wc-aqua"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            <OsxTrafficOrbSvg kind="close" />
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-aqua"
            title="Minimize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            <OsxTrafficOrbSvg kind="min" />
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-aqua"
            title="Zoom"
            aria-label="Zoom window"
            onClick={() => props.onAction("maximize")}
          >
            <OsxTrafficOrbSvg kind="max" />
          </button>
        </Match>

        {/* AIM Classic / Windows 2000: crisp #D4D0C8 beveled caption buttons */}
        <Match when={props.skinId === "aim-classic"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-aim"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <path
                d="M1 1H2.4L4.5 3.1L6.6 1H8V2.4L5.9 4.5L8 6.6V8H6.6L4.5 5.9L2.4 8H1V6.6L3.1 4.5L1 2.4Z"
                fill="#000000"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-aim"
            title="Minimize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="1" y="6" width="6" height="2" fill="#000000" />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-aim"
            title="Maximize"
            aria-label="Maximize window"
            onClick={() => props.onAction("maximize")}
          >
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="9" height="2" fill="#000000" />
              <rect x="0" y="2" width="1" height="7" fill="#000000" />
              <rect x="8" y="2" width="1" height="7" fill="#000000" />
              <rect x="0" y="8" width="9" height="1" fill="#000000" />
            </svg>
          </button>
        </Match>

        {/* Windows 95: pixel-exact 18x16px #C0C0C0 double-beveled caption controls */}
        <Match when={props.skinId === "win95-classic"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-w95"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <path
                d="M1 1H2.4L4.5 3.1L6.6 1H8V2.4L5.9 4.5L8 6.6V8H6.6L4.5 5.9L2.4 8H1V6.6L3.1 4.5L1 2.4Z"
                fill="#000000"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-w95"
            title="Minimize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="1" y="6" width="6" height="2" fill="#000000" />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-w95"
            title="Maximize"
            aria-label="Maximize window"
            onClick={() => props.onAction("maximize")}
          >
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="9" height="2" fill="#000000" />
              <rect x="0" y="2" width="1" height="7" fill="#000000" />
              <rect x="8" y="2" width="1" height="7" fill="#000000" />
              <rect x="0" y="8" width="9" height="1" fill="#000000" />
            </svg>
          </button>
        </Match>

        {/* Mac OS 9 Platinum: Close Box, WindowShade Collapse Box, Zoom Box */}
        <Match when={props.skinId === "macos9-platinum"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-os9"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="8"
                height="8"
                fill="#CCCCCC"
                stroke="#777777"
                stroke-width="1"
              />
              <line
                x1="2"
                y1="2"
                x2="8"
                y2="2"
                stroke="#FFFFFF"
                stroke-width="1"
              />
              <line
                x1="2"
                y1="2"
                x2="2"
                y2="8"
                stroke="#FFFFFF"
                stroke-width="1"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-os9"
            title="Minimize (WindowShade)"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="0" y="3" width="10" height="4" fill="#DDDDDD" />
              <line
                x1="0"
                y1="3"
                x2="10"
                y2="3"
                stroke="#000000"
                stroke-width="1"
              />
              <line
                x1="0"
                y1="4"
                x2="10"
                y2="4"
                stroke="#FFFFFF"
                stroke-width="1"
              />
              <line
                x1="0"
                y1="6"
                x2="10"
                y2="6"
                stroke="#000000"
                stroke-width="1"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-os9"
            title="Zoom"
            aria-label="Zoom window"
            onClick={() => props.onAction("maximize")}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect
                x="0"
                y="0"
                width="6"
                height="6"
                fill="#CCCCCC"
                stroke="#000000"
                stroke-width="1"
              />
              <line
                x1="1"
                y1="1"
                x2="5"
                y2="1"
                stroke="#FFFFFF"
                stroke-width="1"
              />
              <line
                x1="1"
                y1="1"
                x2="1"
                y2="5"
                stroke="#FFFFFF"
                stroke-width="1"
              />
            </svg>
          </button>
        </Match>

        {/* Winamp 2.x: tiny beveled metallic squares */}
        <Match when={props.skinId === "winamp-classic"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-wa"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            ×
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-wa"
            title="Minimize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            _
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-wa"
            title="Maximize"
            aria-label="Maximize window"
            onClick={() => props.onAction("maximize")}
          >
            ■
          </button>
        </Match>

        {/* NeXTSTEP 3.3: authentic broken-X Close & nested-window Miniaturize controls */}
        <Match when={props.skinId === "nextstep"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-next"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path
                d="M1.5 1.5L3.8 3.8M8.5 1.5L6.2 3.8M1.5 8.5L3.8 6.2M8.5 8.5L6.2 6.2"
                stroke="#000000"
                stroke-width="1.35"
                stroke-linecap="square"
              />
              <rect
                x="4"
                y="4"
                width="2"
                height="2"
                fill="none"
                stroke="#555555"
                stroke-width="0.8"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-next"
            title="Miniaturize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="8"
                height="8"
                fill="#FFFFFF"
                stroke="#000000"
                stroke-width="1"
              />
              <rect x="1" y="1" width="8" height="2" fill="#000000" />
              <rect
                x="3"
                y="4"
                width="4"
                height="3"
                fill="#AAAAAA"
                stroke="#000000"
                stroke-width="1"
              />
            </svg>
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-next"
            title="Maximize"
            aria-label="Maximize window"
            onClick={() => props.onAction("maximize")}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              shape-rendering="crispEdges"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="8"
                height="8"
                fill="#FFFFFF"
                stroke="#000000"
                stroke-width="1"
              />
              <rect x="1" y="1" width="8" height="2" fill="#000000" />
            </svg>
          </button>
        </Match>

        {/* VT220 Amber CRT: phosphor wireframe brackets */}
        <Match when={props.skinId === "amber-crt"}>
          <button
            type="button"
            class="rs-wc-btn rs-wc-crt"
            title="Close"
            aria-label="Close window"
            onClick={() => props.onAction("close")}
          >
            [×]
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-crt"
            title="Minimize"
            aria-label="Minimize window"
            onClick={() => props.onAction("minimize")}
          >
            [-]
          </button>
          <button
            type="button"
            class="rs-wc-btn rs-wc-crt"
            title="Maximize"
            aria-label="Maximize window"
            onClick={() => props.onAction("maximize")}
          >
            [+]
          </button>
        </Match>
      </Switch>
    </div>
  );
}
