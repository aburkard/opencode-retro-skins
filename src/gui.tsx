import {
  createEffect,
  createMemo,
  createSignal,
  onCleanup,
  Show,
} from "solid-js";
import {
  Command,
  Plugin,
  SettingsPage,
  Slot,
  Style,
  TitlebarItem,
} from "@opencode/plugin/gui";
import {
  RetroHostIpc,
  RetroWindowSurfaceIpc,
  type SoundKind,
} from "./gui/contract.js";
import { definition } from "./gui/definition.js";
import { createSkinSurfaceController } from "./gui/handoff.js";
import { main } from "./gui/main.js";
import { RetroSkinsSettings } from "./gui/settings.js";
import {
  buildSkinCss,
  getSkin,
  nextSkinId,
  resolveSkinQuery,
  SKINS,
  type ActiveSkinId,
  type SkinId,
} from "./gui/skins/index.js";
import uiCss from "./gui/skins/ui.css?inline";
import { createRetroSoundPlayer } from "./gui/sounds.js";
import { RetroTaskbar } from "./gui/taskbar.js";
import { RetroWindowControls } from "./gui/window-controls.js";

const NATIVE_HIDDEN_KEY = Symbol.for("opencode.retro-skins.native-hidden");

function getRememberedNativeHidden(): boolean {
  return Boolean(
    (globalThis as Record<symbol, boolean | undefined>)[NATIVE_HIDDEN_KEY],
  );
}

function setRememberedNativeHidden(hidden: boolean): void {
  (globalThis as Record<symbol, boolean | undefined>)[NATIVE_HIDDEN_KEY] =
    hidden;
}

export default Plugin.define({
  ...definition,
  main,
  setup(ctx) {
    const prefs = () => ctx.stores.prefs.value;
    const host =
      ctx.app.platform === "desktop" ? ctx.main(RetroHostIpc) : undefined;
    const windowSurface =
      ctx.app.platform === "desktop"
        ? ctx.main(RetroWindowSurfaceIpc)
        : undefined;
    const isMacDesktop =
      ctx.app.platform === "desktop" && ctx.desktop?.os === "macos";
    const initialWantCustom =
      isMacDesktop && prefs().customWindowControls && prefs().skin !== "none";
    const [nativeHidden, setNativeHidden] = createSignal(
      initialWantCustom && getRememberedNativeHidden(),
    );

    const sounds = createRetroSoundPlayer();
    const surface = createSkinSurfaceController({
      getHostMode: () => ctx.appearance.mode(),
    });

    // Replace OpenCode's built-in chimes (turn done, permissions, questions, errors)
    // in-place with authentic historical OS sounds for the active skin.
    onCleanup(
      sounds.installInterceptor(() => ({
        enabled: prefs().playSounds,
        skin: prefs().skin,
      })),
    );

    // Hide native macOS traffic lights when custom skin-matched window controls are active,
    // and restore native traffic lights when turned off or when the plugin stays unloaded.
    createEffect(() => {
      const wantCustom =
        isMacDesktop && prefs().customWindowControls && prefs().skin !== "none";
      if (!host || !isMacDesktop) {
        setNativeHidden(false);
        setRememberedNativeHidden(false);
        return;
      }
      let cancelled = false;
      let retryTimer: ReturnType<typeof setTimeout> | undefined;
      const syncNativeControls = (attempt: number) => {
        void host
          .setNativeHidden(wantCustom, { signal: ctx.signal })
          .then((ok) => {
            const next = wantCustom && ok;
            if (!cancelled) {
              setNativeHidden(next);
              setRememberedNativeHidden(next);
            }
          })
          .catch(() => {
            if (cancelled || ctx.signal.aborted) return;
            if (attempt < 1) {
              retryTimer = setTimeout(() => {
                retryTimer = undefined;
                if (!cancelled && !ctx.signal.aborted) {
                  syncNativeControls(attempt + 1);
                }
              }, 250);
              return;
            }
            setNativeHidden(false);
            setRememberedNativeHidden(false);
          });
      };
      syncNativeControls(0);
      onCleanup(() => {
        cancelled = true;
        if (retryTimer !== undefined) {
          clearTimeout(retryTimer);
          retryTimer = undefined;
        }
      });
    });

    // Keep Electron's native BrowserWindow background color aligned with the active skin so
    // dark host themes never bleed through during compositor swaps, browser panes, or resizes.
    createEffect(() => {
      if (!windowSurface) return;
      const skin = getSkin(prefs().skin);
      void windowSurface
        .setBackgroundColor(skin ? skin.palette.bgDeep : null, {
          signal: ctx.signal,
        })
        .catch(() => {});
    });

    const applySkin = (next: SkinId, notify = true) => {
      ctx.stores.prefs.update((draft) => {
        draft.skin = next;
      });
      if (!notify) return;
      const skin = getSkin(next);
      ctx.toast.show({
        title: skin
          ? ctx.t("toast.switched", { name: skin.name })
          : ctx.t("toast.off"),
        duration: 2400,
      });
    };

    const openSkinPicker = async () => {
      const picked = await ctx.dialogs.select<SkinId>({
        title: ctx.t("picker.title"),
        placeholder: ctx.t("picker.placeholder"),
        current: prefs().skin,
        options: [
          ...SKINS.map((s) => ({
            title: `${s.name} (${s.era})`,
            description: s.description,
            group: s.group,
            value: s.id as SkinId,
          })),
          {
            title: "Off — Native OpenCode",
            description:
              "Disable retro skin and return to OpenCode's default UI.",
            group: "Reset",
            value: "none" as SkinId,
          },
        ],
      });
      if (picked !== undefined) applySkin(picked);
    };

    const cycleSkin = (dir: 1 | -1) => {
      applySkin(nextSkinId(prefs().skin, dir));
    };

    const runWindowAction = (kind: "close" | "minimize" | "maximize") => {
      if (!host) return;
      void host.windowAction(kind).catch(() => {});
    };

    // Gallery, taskbar & custom window controls CSS.
    ctx.add(Style, uiCss);

    // Active skin CSS — memoized so toggling sounds/taskbar/window-controls never rebuilds CSS.
    const activeSkinCss = createMemo(() =>
      buildSkinCss(prefs().skin, {
        useRetroFonts: prefs().useRetroFonts,
        crtScanlines: prefs().crtScanlines,
      }),
    );
    ctx.add(Style, activeSkinCss);

    // Apply <html data-retro-skin> and <html data-color-scheme> synchronously before first paint
    // and hold a short handoff stylesheet across plugin reloads so reloads never flash dark.
    let lastSkin = getSkin(prefs().skin);
    let lastSkinCss = activeSkinCss();
    const syncSurface = () => {
      lastSkin = getSkin(prefs().skin);
      lastSkinCss = activeSkinCss();
      const combinedCss =
        lastSkin && lastSkinCss ? `${uiCss}\n${lastSkinCss}` : undefined;
      surface.apply(lastSkin, combinedCss);
    };
    syncSurface();
    createEffect(syncSurface);
    onCleanup(() => {
      const combinedCss =
        lastSkin && lastSkinCss ? `${uiCss}\n${lastSkinCss}` : undefined;
      // Native macOS traffic lights and BrowserWindow background restoration are owned by main.ts's
      // per-window expiry timers (ctx.main() IPC rejects once ctx.signal aborts on dispose).
      surface.beginUnloadHandoff(lastSkin, combinedCss, () => {
        setRememberedNativeHidden(false);
      });
    });

    // Authentic bottom taskbar / status bar + fixed top-left custom window controls.
    ctx.add(Slot, {
      at: "window.bottom",
      order: 100,
      render: () => (
        <>
          <Show
            when={
              nativeHidden() &&
              prefs().customWindowControls &&
              prefs().skin !== "none"
                ? (prefs().skin as ActiveSkinId)
                : undefined
            }
          >
            {(activeId) => (
              <RetroWindowControls
                skinId={activeId()}
                onAction={runWindowAction}
              />
            )}
          </Show>
          <Show
            when={
              prefs().showTaskbar && prefs().skin !== "none"
                ? (prefs().skin as ActiveSkinId)
                : undefined
            }
          >
            {(activeId) => (
              <RetroTaskbar
                skinId={activeId()}
                onPickSkin={() => void openSkinPicker()}
                onCycleSkin={cycleSkin}
                onOpenSettings={() => ctx.layout.settings("retro-skins")}
              />
            )}
          </Show>
        </>
      ),
    });

    // Compact titlebar / sidebar footer switcher pill — hidden when the bottom taskbar
    // is already visible so we never leave a lonely duplicate icon above the Start bar.
    ctx.add(TitlebarItem, (): TitlebarItem | undefined => {
      if (!prefs().showTitlebarButton) return undefined;
      if (prefs().showTaskbar && prefs().skin !== "none") return undefined;
      const skin = getSkin(prefs().skin);
      return {
        id: "skin",
        icon: ctx.icons.retro,
        label: skin ? skin.shortName : "Skins",
        title: skin
          ? `Retro Skin: ${skin.name} (click to switch)`
          : "Switch Retro Skin",
        run: () => void openSkinPicker(),
      };
    });

    // Settings → Retro Skins page.
    ctx.add(SettingsPage, {
      id: "retro-skins",
      icon: ctx.icons.retro,
      get title() {
        return ctx.t("plugin.title");
      },
      get entries() {
        return [
          {
            id: "retro-skins",
            title: ctx.t("plugin.title"),
            description: ctx.t("plugin.description"),
            keywords:
              "skin theme xp aqua metal brushed itunes aim win95 macos9 platinum winamp nextstep crt retro",
          },
          {
            id: "windowControls",
            title: ctx.t("settings.windowControls.title"),
            description: ctx.t("settings.windowControls.description"),
            keywords:
              "stoplights traffic lights close minimize maximize window buttons macos",
          },
          {
            id: "taskbar",
            title: ctx.t("settings.taskbar.title"),
            description: ctx.t("settings.taskbar.description"),
            keywords: "taskbar start bar status bar retro",
          },
          {
            id: "titlebar",
            title: ctx.t("settings.titlebar.title"),
            description: ctx.t("settings.titlebar.description"),
            keywords: "titlebar switcher pill retro",
          },
          {
            id: "fonts",
            title: ctx.t("settings.fonts.title"),
            description: ctx.t("settings.fonts.description"),
            keywords: "tahoma lucida grande geneva helvetica monaco retro font",
          },
          {
            id: "sounds",
            title: ctx.t("settings.sounds.title"),
            description: ctx.t("settings.sounds.description"),
            keywords:
              "sound chime audio aim xp aqua win95 sosumi glass ding retro",
          },
          {
            id: "scanlines",
            title: ctx.t("settings.scanlines.title"),
            description: ctx.t("settings.scanlines.description"),
            keywords: "crt scanlines amber vt220",
          },
        ];
      },
      render: () => (
        <RetroSkinsSettings
          onTestSound={(kind: SoundKind) =>
            void sounds.play(prefs().skin, kind).catch(() => undefined)
          }
        />
      ),
    });

    // Command Palette + /skin slash command.
    ctx.add(
      Command,
      (): Command => ({
        id: "pick",
        title: ctx.t("command.pick"),
        description: ctx.t("command.slash.desc"),
        keywords:
          "skin theme retro xp aqua metal brushed itunes aim win95 macos9 winamp nextstep crt",
        group: ctx.t("group.title"),
        featured: true,
        slash: { name: "skin", arguments: true },
        run: (input?: string) => {
          const trimmed = input?.trim() ?? "";
          if (!trimmed) {
            void openSkinPicker();
            return;
          }
          const resolved = resolveSkinQuery(trimmed);
          if (!resolved) {
            ctx.toast.show({
              variant: "error",
              title: ctx.t("toast.unknown", { query: trimmed }),
            });
            return;
          }
          applySkin(resolved);
        },
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "next",
        title: ctx.t("command.next"),
        keywords: "cycle switch skin retro next",
        group: ctx.t("group.title"),
        run: () => cycleSkin(1),
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "off",
        title: ctx.t("command.off"),
        keywords: "disable reset default skin retro off",
        group: ctx.t("group.title"),
        enabled: prefs().skin !== "none",
        run: () => applySkin("none"),
      }),
    );

    ctx.add(
      Command,
      (): Command => ({
        id: "settings",
        title: ctx.t("command.settings"),
        keywords: "retro skins gallery preferences settings",
        group: ctx.t("group.title"),
        run: () => ctx.layout.settings("retro-skins"),
      }),
    );

    // Direct palette command for every skin.
    for (const skin of SKINS) {
      ctx.add(
        Command,
        (): Command => ({
          id: `use-${skin.id}`,
          title: `Skin: ${skin.name}`,
          description: skin.description,
          keywords: `retro skin ${skin.era} ${skin.aliases.join(" ")}`,
          group: ctx.t("group.title"),
          run: () => applySkin(skin.id),
        }),
      );
    }
  },
});
