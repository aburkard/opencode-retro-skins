import type { ActiveSkinId, SkinDefinition } from "./skins/index.js";

const HANDOFF_STYLE_ID = "opencode-retro-skins-handoff";
const HANDOFF_GLOBAL_KEY = Symbol.for("opencode.retro-skins.surface-handoff");
const RELOAD_GRACE_MS = 1500;
const UI_CSS_MARKER = ".rs-bar";

interface SharedHandoffState {
  timer: number | undefined;
  handoffObserver: MutationObserver | undefined;
  fallbackHostMode: "light" | "dark";
  skinId: ActiveSkinId | undefined;
  scheme: "light" | "dark" | undefined;
}

function getSharedState(): SharedHandoffState {
  const g = globalThis as Record<symbol, unknown>;
  const existing = g[HANDOFF_GLOBAL_KEY] as
    | (Partial<SharedHandoffState> & { hostColorScheme?: unknown })
    | undefined;
  const fallbackFromDom: "light" | "dark" =
    typeof document !== "undefined" &&
    document.documentElement.dataset.colorScheme === "light"
      ? "light"
      : "dark";

  if (!existing || typeof existing !== "object") {
    const fresh: SharedHandoffState = {
      timer: undefined,
      handoffObserver: undefined,
      fallbackHostMode: fallbackFromDom,
      skinId: undefined,
      scheme: undefined,
    };
    g[HANDOFF_GLOBAL_KEY] = fresh;
    return fresh;
  }

  // Normalize state created by older plugin revisions in-place so active handoff timers
  // and observers from the outgoing bundle are still cancelled cleanly on reload.
  if (
    existing.fallbackHostMode !== "light" &&
    existing.fallbackHostMode !== "dark"
  ) {
    existing.fallbackHostMode =
      existing.hostColorScheme === "light" ||
      existing.hostColorScheme === "dark"
        ? existing.hostColorScheme
        : fallbackFromDom;
  }
  return existing as SharedHandoffState;
}

function clearHandoffTimer(state: SharedHandoffState): void {
  if (state.timer !== undefined) {
    clearTimeout(state.timer);
    state.timer = undefined;
  }
}

function disconnectHandoffObserver(state: SharedHandoffState): void {
  if (state.handoffObserver) {
    state.handoffObserver.disconnect();
    state.handoffObserver = undefined;
  }
}

function removeHandoffStyle(): void {
  if (typeof document === "undefined") return;
  document.getElementById(HANDOFF_STYLE_ID)?.remove();
}

function ensureHandoffStyle(css: string): void {
  if (typeof document === "undefined" || !document.head) return;
  let el = document.getElementById(HANDOFF_STYLE_ID);
  if (!(el instanceof HTMLStyleElement)) {
    el?.remove();
    el = document.createElement("style");
    el.id = HANDOFF_STYLE_ID;
    document.head.appendChild(el);
  }
  if (el.textContent !== css) {
    el.textContent = css;
  }
}

/** True only when OpenCode's plugin host has mounted both our UI stylesheet and the active skin's stylesheet. */
function areHostStylesMounted(skinId: ActiveSkinId): boolean {
  if (typeof document === "undefined" || !document.head) return false;
  const styles = document.head.querySelectorAll(
    'style[data-plugin="retro-skins"]',
  );
  const skinMarker = `[data-retro-skin="${skinId}"]`;
  let hasUi = false;
  let hasSkin = false;
  for (const el of styles) {
    const text = el.textContent;
    if (!text) continue;
    if (!hasUi && text.includes(UI_CSS_MARKER)) hasUi = true;
    if (!hasSkin && text.includes(skinMarker)) hasSkin = true;
    if (hasUi && hasSkin) return true;
  }
  return false;
}

function restoreHostDocumentState(
  state: SharedHandoffState,
  hostMode: "light" | "dark",
): void {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  delete html.dataset.retroSkin;
  if (html.dataset.colorScheme !== hostMode) {
    html.dataset.colorScheme = hostMode;
  }
  state.skinId = undefined;
  state.scheme = undefined;
}

export interface SkinSurfaceControllerOptions {
  /** Authoritative live host color scheme from OpenCode's appearance API. */
  readonly getHostMode: () => "light" | "dark";
}

export interface SkinSurfaceController {
  /** Synchronously applies or removes the active skin attributes and retires any reload handoff shield once replacement styles mount. */
  apply(skin: SkinDefinition | undefined, combinedCss: string | undefined): void;
  /** Preserves the rendered skin seamlessly across plugin reloads, cleaning up after a short grace period if the plugin stays unloaded. */
  beginUnloadHandoff(
    skin: SkinDefinition | undefined,
    combinedCss: string | undefined,
    onExpire?: () => void,
  ): void;
}

/**
 * Coordinates `<html data-retro-skin>`, `<html data-color-scheme>`, and a short-lived handoff
 * stylesheet so OpenCode Desktop plugin reloads (e.g. after server location eviction on chat switch)
 * never expose a dark unskinned frame, while disabling a skin or unloading the plugin still cleans up cleanly.
 */
export function createSkinSurfaceController(
  options: SkinSurfaceControllerOptions,
): SkinSurfaceController {
  const state = getSharedState();
  let activeSchemeObserver: MutationObserver | undefined;
  let retireObserver: MutationObserver | undefined;
  let retireRaf: number | undefined;

  const readHostMode = (): "light" | "dark" => {
    try {
      const m = options.getHostMode();
      if (m === "light" || m === "dark") {
        state.fallbackHostMode = m;
        return m;
      }
    } catch {
      // Fall back to last known host mode if plugin context is already disposed.
    }
    return state.fallbackHostMode;
  };

  const cancelRetire = () => {
    if (retireRaf !== undefined && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(retireRaf);
    }
    retireRaf = undefined;
    if (retireObserver) {
      retireObserver.disconnect();
      retireObserver = undefined;
    }
  };

  const setColorScheme = (scheme: "light" | "dark") => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    if (html.dataset.colorScheme !== scheme) {
      html.dataset.colorScheme = scheme;
    }
  };

  const installSchemeGuard = (
    targetScheme: "light" | "dark",
  ): MutationObserver | undefined => {
    if (
      typeof document === "undefined" ||
      typeof MutationObserver === "undefined"
    ) {
      return undefined;
    }
    const html = document.documentElement;
    const obs = new MutationObserver(() => {
      // Only write when host actually clobbered data-color-scheme to a different value;
      // the equality guard prevents any feedback loop across async observer deliveries.
      if (html.dataset.colorScheme !== targetScheme) {
        html.dataset.colorScheme = targetScheme;
      }
    });
    obs.observe(html, {
      attributes: true,
      attributeFilter: ["data-color-scheme"],
    });
    return obs;
  };

  const watchAndRetireHandoff = (skinId: ActiveSkinId) => {
    cancelRetire();
    if (typeof document === "undefined" || !document.head) return;
    if (!document.getElementById(HANDOFF_STYLE_ID)) return;

    const check = (): boolean => {
      if (areHostStylesMounted(skinId)) {
        cancelRetire();
        removeHandoffStyle();
        return true;
      }
      return false;
    };

    if (check()) return;

    if (typeof MutationObserver !== "undefined") {
      retireObserver = new MutationObserver(() => {
        check();
      });
      retireObserver.observe(document.head, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }
    if (typeof requestAnimationFrame === "function") {
      retireRaf = requestAnimationFrame(() => {
        retireRaf = undefined;
        check();
      });
    }
  };

  return {
    apply(skin, combinedCss) {
      if (typeof document === "undefined") return;
      clearHandoffTimer(state);
      disconnectHandoffObserver(state);
      activeSchemeObserver?.disconnect();
      activeSchemeObserver = undefined;

      const html = document.documentElement;

      if (!skin) {
        cancelRetire();
        removeHandoffStyle();
        restoreHostDocumentState(state, readHostMode());
        return;
      }

      // Snapshot the live host mode whenever a skin applies so a post-unload restore is accurate.
      readHostMode();

      const hasHandoff = Boolean(document.getElementById(HANDOFF_STYLE_ID));
      // If a handoff shield is still active and the reloaded skin changed before host styles mounted,
      // update the shield CSS BEFORE updating data-retro-skin so there is zero unstyled frame.
      if (
        hasHandoff &&
        state.skinId !== skin.id &&
        combinedCss &&
        !areHostStylesMounted(skin.id)
      ) {
        ensureHandoffStyle(combinedCss);
      }

      state.skinId = skin.id;
      state.scheme = skin.palette.scheme;

      if (html.dataset.retroSkin !== skin.id) {
        html.dataset.retroSkin = skin.id;
      }
      setColorScheme(skin.palette.scheme);
      activeSchemeObserver = installSchemeGuard(skin.palette.scheme);
      watchAndRetireHandoff(skin.id);
    },

    beginUnloadHandoff(skin, combinedCss, onExpire) {
      cancelRetire();
      activeSchemeObserver?.disconnect();
      activeSchemeObserver = undefined;
      clearHandoffTimer(state);
      disconnectHandoffObserver(state);

      if (typeof document === "undefined") return;

      const hostMode = readHostMode();

      if (!skin || !combinedCss) {
        removeHandoffStyle();
        restoreHostDocumentState(state, hostMode);
        return;
      }

      // Hold the current skin visually steady while OpenCode reloads the plugin bundle.
      // If the plugin stays unloaded (user disabled/uninstalled it), clean up after RELOAD_GRACE_MS.
      ensureHandoffStyle(combinedCss);
      const html = document.documentElement;
      if (html.dataset.retroSkin !== skin.id) {
        html.dataset.retroSkin = skin.id;
      }
      setColorScheme(skin.palette.scheme);
      state.handoffObserver = installSchemeGuard(skin.palette.scheme);

      state.timer = window.setTimeout(() => {
        state.timer = undefined;
        disconnectHandoffObserver(state);
        removeHandoffStyle();
        restoreHostDocumentState(state, state.fallbackHostMode);
        onExpire?.();
      }, RELOAD_GRACE_MS);
    },
  };
}
