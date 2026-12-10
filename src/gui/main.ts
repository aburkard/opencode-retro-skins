import type { Plugin } from "@opencode/plugin/gui";
import { RetroHostIpc, RetroWindowSurfaceIpc } from "./contract.js";

const MAIN_HANDOFF_KEY = Symbol.for("opencode.retro-skins.main-handoff");
const MAIN_RELOAD_GRACE_MS = 1500;

interface ElectronWindowLike {
  isDestroyed(): boolean;
  setWindowButtonVisibility?(visible: boolean): void;
  getBackgroundColor?(): string;
  setBackgroundColor?(color: string): void;
  once?(event: string, listener: () => void): void;
  webContents?: {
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
  restoreTimer: ReturnType<typeof setTimeout> | undefined;
  watched: boolean;
}

interface MainHandoffState {
  byWin: WeakMap<object, WindowChromeState>;
  tracked: Set<ElectronWindowLike>;
}

function getMainState(): MainHandoffState {
  const g = globalThis as Record<symbol, MainHandoffState | undefined>;
  let state = g[MAIN_HANDOFF_KEY];
  if (!state) {
    state = {
      byWin: new WeakMap(),
      tracked: new Set(),
    };
    g[MAIN_HANDOFF_KEY] = state;
  }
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
      restoreTimer: undefined,
      watched: false,
    };
    state.byWin.set(win, ws);
  }
  if (!ws.watched) {
    ws.watched = true;
    const cleanupWin = () => {
      cancelWindowRestore(ws!);
      state.tracked.delete(win);
      ws!.hidden = false;
      ws!.bgApplied = false;
      ws!.origBg = undefined;
    };
    win.once?.("closed", cleanupWin);
    win.webContents?.once?.("render-process-gone", () => {
      restoreWindowNow(state, win);
    });
  }
  return ws;
}

function cancelWindowRestore(ws: WindowChromeState): void {
  if (ws.restoreTimer !== undefined) {
    clearTimeout(ws.restoreTimer);
    ws.restoreTimer = undefined;
  }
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
): boolean {
  if (!win || win.isDestroyed()) return false;
  if (typeof win.setBackgroundColor !== "function") return false;
  try {
    if (color !== null) {
      if (ws.origBg === undefined && typeof win.getBackgroundColor === "function") {
        const current = win.getBackgroundColor();
        if (current) ws.origBg = current;
      }
      win.setBackgroundColor(color);
      ws.bgApplied = true;
      return true;
    }
    if (ws.origBg !== undefined) {
      win.setBackgroundColor(ws.origBg);
      ws.origBg = undefined;
    }
    ws.bgApplied = false;
    return true;
  } catch {
    return false;
  }
}

function restoreWindowNow(
  state: MainHandoffState,
  win: ElectronWindowLike,
): void {
  const ws = state.byWin.get(win);
  if (!ws) {
    state.tracked.delete(win);
    return;
  }
  cancelWindowRestore(ws);
  if (!win.isDestroyed()) {
    if (ws.hidden) setButtons(win, true);
    if (ws.bgApplied) applyWindowBg(win, null, ws);
  }
  ws.hidden = false;
  ws.bgApplied = false;
  ws.origBg = undefined;
  state.tracked.delete(win);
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
  cancelWindowRestore(ws);
  const timer = setTimeout(() => {
    ws.restoreTimer = undefined;
    restoreWindowNow(state, win);
  }, MAIN_RELOAD_GRACE_MS);
  timer.unref?.();
  ws.restoreTimer = timer;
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
      // Only a live renderer explicitly claiming this window cancels its pending restore timer.
      cancelWindowRestore(ws);
      const ok = setButtons(win, !hidden);
      ws.hidden = hidden && ok;
      if (ws.hidden || ws.bgApplied) state.tracked.add(win);
      else state.tracked.delete(win);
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
      cancelWindowRestore(ws);
      const ok = applyWindowBg(win, color, ws);
      if (ws.hidden || ws.bgApplied) state.tracked.add(win);
      else state.tracked.delete(win);
      return ok;
    },
  });

  ctx.onCleanup(() => {
    // Arm an expiring per-window restore timer. A replacement main does NOT cancel these timers;
    // only a replacement renderer proving it mounted on that window cancels its window's timer.
    for (const win of Array.from(state.tracked)) {
      scheduleWindowRestore(state, win);
    }
  });
};
