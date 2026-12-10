import type { ActiveSkinId, SkinDefinition } from "./skins/index.js";

const HANDOFF_STYLE_ID = "opencode-retro-skins-handoff";
const HANDOFF_GLOBAL_KEY = Symbol.for("opencode.retro-skins.surface-handoff");
const RELOAD_GRACE_MS = 1500;

interface SharedHandoffState {
  timer: number | undefined;
  handoffObserver: MutationObserver | undefined;
  hostColorScheme: string | undefined;
  hostColorSchemeKnown: boolean;
  hostHadColorScheme: boolean;
  skinId: ActiveSkinId | undefined;
  scheme: "light" | "dark" | undefined;
}

function getSharedState(): SharedHandoffState {
  const g = globalThis as Record<symbol, SharedHandoffState | undefined>;
  let state = g[HANDOFF_GLOBAL_KEY];
  if (!state) {
    state = {
      timer: undefined,
      handoffObserver: undefined,
      hostColorScheme: undefined,
      hostColorSchemeKnown: false,
      hostHadColorScheme: false,
      skinId: undefined,
      scheme: undefined,
    };
    g[HANDOFF_GLOBAL_KEY] = state;
  }
  return state;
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

function restoreHostDocumentState(state: SharedHandoffState): void {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  delete html.dataset.retroSkin;
  if (state.hostColorSchemeKnown) {
    if (state.hostHadColorScheme && state.hostColorScheme !== undefined) {
      if (html.dataset.colorScheme !== state.hostColorScheme) {
        html.dataset.colorScheme = state.hostColorScheme;
      }
    } else {
      delete html.dataset.colorScheme;
    }
  }
  state.hostColorScheme = undefined;
  state.hostColorSchemeKnown = false;
  state.hostHadColorScheme = false;
  state.skinId = undefined;
  state.scheme = undefined;
}

export interface SkinSurfaceController {
  /** Synchronously applies or removes the active skin attributes and retires any reload handoff shield once host styles mount. */
  apply(skin: SkinDefinition | undefined, expectedStyleCount: number): void;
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
export function createSkinSurfaceController(): SkinSurfaceController {
  const state = getSharedState();
  let activeObserver: MutationObserver | undefined;
  let retireRaf: number | undefined;
  let retireFallback: number | undefined;
  let applyingScheme = false;

  const cancelRetire = () => {
    if (retireRaf !== undefined && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(retireRaf);
    }
    retireRaf = undefined;
    if (retireFallback !== undefined) {
      clearTimeout(retireFallback);
      retireFallback = undefined;
    }
  };

  const setColorScheme = (scheme: "light" | "dark") => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    if (html.dataset.colorScheme === scheme) return;
    applyingScheme = true;
    try {
      html.dataset.colorScheme = scheme;
    } finally {
      applyingScheme = false;
    }
  };

  const installSchemeGuard = (targetScheme: "light" | "dark"): MutationObserver | undefined => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") {
      return undefined;
    }
    const html = document.documentElement;
    const obs = new MutationObserver(() => {
      if (applyingScheme) return;
      const current = html.dataset.colorScheme;
      if (current && current !== targetScheme) {
        // Record the host app's updated preference (e.g. if OpenCode re-applied its base theme)
        // so turning off retro skins later restores the user's current host scheme.
        state.hostColorScheme = current;
        state.hostHadColorScheme = true;
        state.hostColorSchemeKnown = true;
        setColorScheme(targetScheme);
      }
    });
    obs.observe(html, {
      attributes: true,
      attributeFilter: ["data-color-scheme"],
    });
    return obs;
  };

  const scheduleHandoffRetire = (expectedStyleCount: number) => {
    cancelRetire();
    if (typeof document === "undefined") return;
    if (!document.getElementById(HANDOFF_STYLE_ID)) return;

    const tryRetire = (attemptsLeft: number) => {
      retireRaf = undefined;
      const mountedCount = Array.from(
        document.head.querySelectorAll('style[data-plugin="retro-skins"]'),
      ).filter((el) => (el.textContent?.length ?? 0) > 0).length;
      if (mountedCount >= expectedStyleCount || attemptsLeft <= 0) {
        cancelRetire();
        removeHandoffStyle();
        return;
      }
      if (typeof requestAnimationFrame === "function") {
        retireRaf = requestAnimationFrame(() => tryRetire(attemptsLeft - 1));
      } else {
        removeHandoffStyle();
      }
    };

    if (typeof requestAnimationFrame === "function") {
      retireRaf = requestAnimationFrame(() => tryRetire(12));
    }
    retireFallback = window.setTimeout(() => {
      cancelRetire();
      removeHandoffStyle();
    }, 350);
  };

  return {
    apply(skin, expectedStyleCount) {
      if (typeof document === "undefined") return;
      clearHandoffTimer(state);
      disconnectHandoffObserver(state);
      activeObserver?.disconnect();
      activeObserver = undefined;

      const html = document.documentElement;

      if (!skin) {
        cancelRetire();
        removeHandoffStyle();
        restoreHostDocumentState(state);
        return;
      }

      if (!state.hostColorSchemeKnown) {
        state.hostHadColorScheme = html.hasAttribute("data-color-scheme");
        state.hostColorScheme = html.dataset.colorScheme;
        state.hostColorSchemeKnown = true;
      }

      const prevSkinId = state.skinId;
      state.skinId = skin.id;
      state.scheme = skin.palette.scheme;

      if (html.dataset.retroSkin !== skin.id) {
        html.dataset.retroSkin = skin.id;
      }
      setColorScheme(skin.palette.scheme);
      activeObserver = installSchemeGuard(skin.palette.scheme);
      if (prevSkinId && prevSkinId !== skin.id) {
        cancelRetire();
        removeHandoffStyle();
      } else {
        scheduleHandoffRetire(expectedStyleCount);
      }
    },

    beginUnloadHandoff(skin, combinedCss, onExpire) {
      cancelRetire();
      activeObserver?.disconnect();
      activeObserver = undefined;
      clearHandoffTimer(state);
      disconnectHandoffObserver(state);

      if (typeof document === "undefined") return;

      if (!skin || !combinedCss) {
        removeHandoffStyle();
        restoreHostDocumentState(state);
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
        restoreHostDocumentState(state);
        onExpire?.();
      }, RELOAD_GRACE_MS);
    },
  };
}
