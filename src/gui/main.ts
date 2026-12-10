import type { Plugin } from "@opencode/plugin/gui";
import { RetroHostIpc, RetroWindowSurfaceIpc } from "./contract.js";

const MAIN_HANDOFF_KEY = Symbol.for("opencode.retro-skins.main-handoff");
const MAIN_RELOAD_GRACE_MS = 1500;

interface ElectronWindowLike {
  isDestroyed(): boolean;
  setWindowButtonVisibility?(visible: boolean): void;
  getBackgroundColor?(): string;
  setBackgroundColor?(color: string): void;
  close(): void;
  minimize(): void;
  maximize(): void;
  unmaximize(): void;
  isMaximized(): boolean;
  isFullScreen(): boolean;
  setFullScreen(flag: boolean): void;
}

interface MainHandoffState {
  timer: ReturnType<typeof setTimeout> | undefined;
  lastHidden: boolean;
  lastBg: string | null;
  origBg: WeakMap<object, string>;
}

function getMainState(): MainHandoffState {
  const g = globalThis as Record<symbol, MainHandoffState | undefined>;
  let state = g[MAIN_HANDOFF_KEY];
  if (!state) {
    state = {
      timer: undefined,
      lastHidden: false,
      lastBg: null,
      origBg: new WeakMap(),
    };
    g[MAIN_HANDOFF_KEY] = state;
  }
  return state;
}

function setButtons(
  win: ElectronWindowLike | undefined,
  visible: boolean,
): boolean {
  if (!win || win.isDestroyed()) return false;
  if (typeof win.setWindowButtonVisibility !== "function") return false;
  try {
    win.setWindowButtonVisibility(visible);
    return true;
  } catch {
    return false;
  }
}

function applyWindowBg(
  win: ElectronWindowLike | undefined,
  color: string | null,
  origBg: WeakMap<object, string>,
): boolean {
  if (!win || win.isDestroyed()) return false;
  if (typeof win.setBackgroundColor !== "function") return false;
  try {
    if (color !== null) {
      if (!origBg.has(win) && typeof win.getBackgroundColor === "function") {
        const current = win.getBackgroundColor();
        if (current) origBg.set(win, current);
      }
      win.setBackgroundColor(color);
      return true;
    }
    const saved = origBg.get(win);
    if (saved) {
      win.setBackgroundColor(saved);
      origBg.delete(win);
    }
    return true;
  } catch {
    return false;
  }
}

export const main: Plugin.MainSetup = (ctx) => {
  const state = getMainState();

  if (state.timer !== undefined) {
    clearTimeout(state.timer);
    state.timer = undefined;
  }

  const unsubOpen = ctx.windows.on("open", (win) => {
    const w = win as unknown as ElectronWindowLike;
    if (state.lastHidden) setButtons(w, false);
    if (state.lastBg !== null) applyWindowBg(w, state.lastBg, state.origBg);
  });

  ctx.provide(RetroHostIpc, {
    setNativeHidden: (hidden, caller) => {
      state.lastHidden = hidden;
      const win = ctx.windows.get(caller.window) as unknown as
        | ElectronWindowLike
        | undefined;
      return setButtons(win, !hidden);
    },
    windowAction: (kind, caller) => {
      const win = ctx.windows.get(caller.window) as unknown as
        | ElectronWindowLike
        | undefined;
      if (!win || win.isDestroyed()) return;
      if (kind === "close") {
        win.close();
      } else if (kind === "minimize") {
        win.minimize();
      } else if (kind === "maximize") {
        if (win.isFullScreen()) {
          win.setFullScreen(false);
        } else if (win.isMaximized()) {
          win.unmaximize();
        } else {
          win.maximize();
        }
      }
    },
  });

  ctx.provide(RetroWindowSurfaceIpc, {
    setBackgroundColor: (color, caller) => {
      state.lastBg = color;
      const win = ctx.windows.get(caller.window) as unknown as
        | ElectronWindowLike
        | undefined;
      return applyWindowBg(win, color, state.origBg);
    },
  });

  ctx.onCleanup(() => {
    unsubOpen();
    if (state.timer !== undefined) {
      clearTimeout(state.timer);
      state.timer = undefined;
    }
    const windows = ctx.windows.list();
    // Defer native chrome/background restoration briefly so hot-reloads never flash
    // the dark Electron backing store or native macOS traffic lights.
    const timer = setTimeout(() => {
      state.timer = undefined;
      state.lastHidden = false;
      state.lastBg = null;
      for (const win of windows) {
        const w = win as unknown as ElectronWindowLike;
        setButtons(w, true);
        applyWindowBg(w, null, state.origBg);
      }
    }, MAIN_RELOAD_GRACE_MS);
    timer.unref?.();
    state.timer = timer;
  });
};
