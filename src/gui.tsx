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
import { RetroHostIpc, type SoundKind } from "./gui/contract.js";
import { definition } from "./gui/definition.js";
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

export default Plugin.define({
  ...definition,
  main,
  setup(ctx) {
    const prefs = () => ctx.stores.prefs.value;
    const host =
      ctx.app.platform === "desktop" ? ctx.main(RetroHostIpc) : undefined;
    const isMacDesktop =
      ctx.app.platform === "desktop" && ctx.desktop?.os === "macos";
    const [nativeHidden, setNativeHidden] = createSignal(false);

    const sounds = createRetroSoundPlayer();

    // Replace OpenCode's built-in chimes (turn done, permissions, questions, errors)
    // in-place with authentic historical OS sounds for the active skin.
    onCleanup(
      sounds.installInterceptor(() => ({
        enabled: prefs().playSounds,
        skin: prefs().skin,
      })),
    );

    // Hide native macOS traffic lights when custom skin-matched window controls are active,
    // and always restore native traffic lights when turned off or unloaded.
    createEffect(() => {
      const wantCustom =
        isMacDesktop && prefs().customWindowControls && prefs().skin !== "none";
      if (!host || !isMacDesktop) {
        setNativeHidden(false);
        return;
      }
      let cancelled = false;
      void host
        .setNativeHidden(wantCustom, { signal: ctx.signal })
        .then((ok) => {
          if (!cancelled) setNativeHidden(wantCustom && ok);
        })
        .catch(() => {
          if (!cancelled) setNativeHidden(false);
        });
      onCleanup(() => {
        cancelled = true;
      });
    });
    onCleanup(() => {
      if (host && isMacDesktop) {
        void host.setNativeHidden(false).catch(() => {});
      }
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

    // Tag <html data-retro-skin="..."> reactively and clean up cleanly when off or unloaded.
    createEffect(() => {
      const id = prefs().skin;
      if (id === "none") {
        delete document.documentElement.dataset.retroSkin;
      } else {
        document.documentElement.dataset.retroSkin = id;
      }
    });
    onCleanup(() => {
      delete document.documentElement.dataset.retroSkin;
    });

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
          onTestSound={(kind: SoundKind) => sounds.play(prefs().skin, kind)}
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
