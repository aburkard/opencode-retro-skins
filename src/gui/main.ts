import type { Plugin } from "@opencode/plugin/gui";
import { RetroHostIpc, RetroWindowSurfaceIpc } from "./contract.js";

const MAIN_HANDOFF_KEY = Symbol.for("opencode.retro-skins.main-handoff.v2");
const LEGACY_MAIN_HANDOFF_KEY = Symbol.for("opencode.retro-skins.main-handoff");
const MAIN_RELOAD_GRACE_MS = 1500;

interface ElectronWindowLike {
  isDestroyed(): boolean;
  setWindowButtonVisibility?(visible: boolean): void;
  getBackgroundColor?(): string;
  setBackgroundColor?(color: string): void;
  once?(event: string, listener: () => void): void;
  webContents?: {
    on?(event: string, listener: () => void): void;
    once?(event: string, listener: () => void): void;
  };
  close(): void;
  minimize(): void;
  maximize(): void;
  unmaximize(): void;
  isMaximized(): boolean;
  isFullScreen(): boolean;
  setFullScreen(flag: boolean): void;
}

interface WindowChromeState {
  origBg: string | undefined;
  hidden: boolean;
  bgApplied: boolean;
  buttonsTimer: ReturnType<typeof setTimeout> | undefined;
  bgTimer: ReturnType<typeof setTimeout> | undefined;
  watched: boolean;
}

interface LegacyMainHandoffState {
  timer?: ReturnType<typeof setTimeout>;
  origBg?: unknown;
}

interface MainHandoffState {
  readonly version: 2;
  byWin: WeakMap<object, WindowChromeState>;
  tracked: Set<ElectronWindowLike>;
  legacyOrigBg: WeakMap<object, string> | undefined;
}

function getMainState(): MainHandoffState {
  const g = globalThis as Record<symbol, unknown>;

  // Drain any legacy v1 handoff state left in a long-lived Electron main process so
  // hot-upgrading without restarting OpenCode never crashes on a schema mismatch or lets
  // a v1 restore timer re-show native traffic lights after v2 takes ownership.
  let salvagedOrigBg: WeakMap<object, string> | undefined;
  const legacy = g[LEGACY_MAIN_HANDOFF_KEY] as
    | LegacyMainHandoffState
    | undefined;
  if (legacy && typeof legacy === "object") {
    if (legacy.timer !== undefined) {
      clearTimeout(legacy.timer);
      legacy.timer = undefined;
    }
    if (legacy.origBg instanceof WeakMap) {
      salvagedOrigBg = legacy.origBg as WeakMap<object, string>;
    }
    delete g[LEGACY_MAIN_HANDOFF_KEY];
  }

  const existing = g[MAIN_HANDOFF_KEY] as
    | Partial<MainHandoffState>
    | undefined;
  if (
    existing &&
    existing.version === 2 &&
    existing.byWin instanceof WeakMap &&
    existing.tracked instanceof Set
  ) {
    if (salvagedOrigBg && !existing.legacyOrigBg) {
      existing.legacyOrigBg = salvagedOrigBg;
    }
    return existing as MainHandoffState;
  }

  const state: MainHandoffState = {
    version: 2,
    byWin: new WeakMap(),
    tracked: new Set(),
    legacyOrigBg: salvagedOrigBg,
  };
  g[MAIN_HANDOFF_KEY] = state;
  return state;
}

function getWindowState(
  state: MainHandoffState,
  win: ElectronWindowLike,
): WindowChromeState {
  let ws = state.byWin.get(win);
  if (!ws) {
    ws = {
      origBg: undefined,
      hidden: false,
      bgApplied: false,
      buttonsTimer: undefined,
      bgTimer: undefined,
      watched: false,
    };
    state.byWin.set(win, ws);
  }
  if (!ws.watched) {
    ws.watched = true;
    const cleanupWin = () => {
      cancelButtonsRestore(ws!);
      cancelBgRestore(ws!);
      state.tracked.delete(win);
      ws!.hidden = false;
      ws!.bgApplied = false;
      ws!.origBg = undefined;
    };
    win.once?.("closed", cleanupWin);
    const onGone = () => {
      restoreWindowNow(state, win);
    };
    if (typeof win.webContents?.on === "function") {
      win.webContents.on("render-process-gone", onGone);
    } else {
      win.webContents?.once?.("render-process-gone", onGone);
    }
  }
  return ws;
}

function cancelButtonsRestore(ws: WindowChromeState): void {
  if (ws.buttonsTimer !== undefined) {
    clearTimeout(ws.buttonsTimer);
    ws.buttonsTimer = undefined;
  }
}

function cancelBgRestore(ws: WindowChromeState): void {
  if (ws.bgTimer !== undefined) {
    clearTimeout(ws.bgTimer);
    ws.bgTimer = undefined;
  }
}

function syncTracked(
  state: MainHandoffState,
  win: ElectronWindowLike,
  ws: WindowChromeState,
): void {
  if (ws.hidden || ws.bgApplied) state.tracked.add(win);
  else state.tracked.delete(win);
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
  ws: WindowChromeState,
  legacyOrigBg?: WeakMap<object, string>,
): boolean {
  if (!win || win.isDestroyed()) return false;
  if (typeof win.setBackgroundColor !== "function") return false;
  try {
    if (color !== null) {
      if (ws.origBg === undefined) {
        const salvaged = legacyOrigBg?.get(win);
        if (salvaged) {
          ws.origBg = salvaged;
          legacyOrigBg?.delete(win);
        } else if (typeof win.getBackgroundColor === "function") {
          const current = win.getBackgroundColor();
          if (current) ws.origBg = current;
        }
      }
      win.setBackgroundColor(color);
      ws.bgApplied = true;
      return true;
    }
    const saved = ws.origBg ?? legacyOrigBg?.get(win);
    if (saved !== undefined) {
      win.setBackgroundColor(saved);
      ws.origBg = undefined;
      legacyOrigBg?.delete(win);
    }
    ws.bgApplied = false;
    return true;
  } catch {
    return false;
  }
}

function restoreButtonsNow(
  state: MainHandoffState,
  win: ElectronWindowLike,
): void {
  const ws = state.byWin.get(win);
  if (!ws) {
    state.tracked.delete(win);
    return;
  }
  cancelButtonsRestore(ws);
  if (!win.isDestroyed() && ws.hidden) {
    setButtons(win, true);
  }
  ws.hidden = false;
  syncTracked(state, win, ws);
}

function restoreBgNow(
  state: MainHandoffState,
  win: ElectronWindowLike,
): void {
  const ws = state.byWin.get(win);
  if (!ws) {
    state.tracked.delete(win);
    return;
  }
  cancelBgRestore(ws);
  if (!win.isDestroyed() && ws.bgApplied) {
    applyWindowBg(win, null, ws, state.legacyOrigBg);
  }
  ws.bgApplied = false;
  ws.origBg = undefined;
  syncTracked(state, win, ws);
}

function restoreWindowNow(
  state: MainHandoffState,
  win: ElectronWindowLike,
): void {
  restoreButtonsNow(state, win);
  restoreBgNow(state, win);
}

function scheduleWindowRestore(
  state: MainHandoffState,
  win: ElectronWindowLike,
): void {
  const ws = state.byWin.get(win);
  if (!ws || (!ws.hidden && !ws.bgApplied)) {
    state.tracked.delete(win);
    return;
  }
  if (ws.hidden) {
    cancelButtonsRestore(ws);
    const timer = setTimeout(() => {
      ws.buttonsTimer = undefined;
      restoreButtonsNow(state, win);
    }, MAIN_RELOAD_GRACE_MS);
    timer.unref?.();
    ws.buttonsTimer = timer;
  }
  if (ws.bgApplied) {
    cancelBgRestore(ws);
    const timer = setTimeout(() => {
      ws.bgTimer = undefined;
      restoreBgNow(state, win);
    }, MAIN_RELOAD_GRACE_MS);
    timer.unref?.();
    ws.bgTimer = timer;
  }
}

export const main: Plugin.MainSetup = (ctx) => {
  const state = getMainState();

  ctx.provide(RetroHostIpc, {
    setNativeHidden: (hidden, caller) => {
      const win = ctx.windows.get(caller.window) as unknown as
        | ElectronWindowLike
        | undefined;
      if (!win || win.isDestroyed()) return false;
      const ws = getWindowState(state, win);
      // Only a live renderer explicitly claiming this window's controls cancels its restore timer.
      cancelButtonsRestore(ws);
      const ok = setButtons(win, !hidden);
      ws.hidden = hidden && ok;
      syncTracked(state, win, ws);
      return ok;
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
      const win = ctx.windows.get(caller.window) as unknown as
        | ElectronWindowLike
        | undefined;
      if (!win || win.isDestroyed()) return false;
      const ws = getWindowState(state, win);
      cancelBgRestore(ws);
      const ok = applyWindowBg(win, color, ws, state.legacyOrigBg);
      syncTracked(state, win, ws);
      return ok;
    },
  });

  ctx.onCleanup(() => {
    // Arm expiring per-window restore timers for buttons and background independently.
    // A replacement main does NOT cancel these timers; only a replacement renderer proving
    // it mounted on that window cancels each channel's timer.
    for (const win of Array.from(state.tracked)) {
      scheduleWindowRestore(state, win);
    }
  });
};
