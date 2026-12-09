import type { Plugin } from "@opencode/plugin/gui";
import { RetroHostIpc } from "./contract.js";

interface ElectronWindowLike {
  isDestroyed(): boolean;
  setWindowButtonVisibility?(visible: boolean): void;
  close(): void;
  minimize(): void;
  maximize(): void;
  unmaximize(): void;
  isMaximized(): boolean;
  isFullScreen(): boolean;
  setFullScreen(flag: boolean): void;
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

export const main: Plugin.MainSetup = (ctx) => {
  let lastHidden = false;

  const unsubOpen = ctx.windows.on("open", (win) => {
    const w = win as unknown as ElectronWindowLike;
    if (lastHidden) setButtons(w, false);
  });

  ctx.provide(RetroHostIpc, {
    setNativeHidden: (hidden, caller) => {
      lastHidden = hidden;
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

  ctx.onCleanup(() => {
    unsubOpen();
    for (const win of ctx.windows.list()) {
      setButtons(win as unknown as ElectronWindowLike, true);
    }
  });
};
