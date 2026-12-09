import { For, Show } from "solid-js";
import { usePlugin } from "@opencode/plugin/gui";
import type { SoundKind } from "./contract.js";
import type { definition } from "./definition.js";
import { SKINS, type SkinDefinition, type SkinId } from "./skins/index.js";

function SkinPreviewCard(props: {
  readonly skin?: SkinDefinition;
  readonly active: boolean;
  readonly onSelect: () => void;
}) {
  const isDefault = () => !props.skin;
  const p = () => props.skin?.preview;

  return (
    <button
      type="button"
      class="rs-card"
      data-active={props.active ? "true" : "false"}
      onClick={props.onSelect}
    >
      <div
        class="rs-mini"
        style={{
          background: isDefault()
            ? "var(--v2-background-bg-deep)"
            : p()!.chromeBg,
        }}
      >
        <div
          class="rs-mini-win"
          style={{
            "border-radius": isDefault() ? "6px" : p()!.radius,
            border: isDefault()
              ? "1px solid var(--v2-border-border-base)"
              : `1px solid ${p()!.borderColor}`,
          }}
        >
          <div
            class="rs-mini-title"
            style={{
              background: isDefault()
                ? "var(--v2-background-bg-layer-02)"
                : p()!.titlebarBg,
              color: isDefault() ? "var(--v2-text-text-base)" : p()!.titlebarFg,
            }}
          >
            <span
              style={{
                background: p()?.platinumStripes ? "#DDDDDD" : "transparent",
                padding: p()?.platinumStripes ? "0 4px" : "0",
              }}
            >
              {props.skin ? props.skin.shortName : "Default"}
            </span>
            <span class="rs-mini-dots">
              <Show
                when={
                  props.skin?.id === "macos-aqua" ||
                  props.skin?.id === "macos-brushed-metal"
                }
                fallback={
                  <>
                    <span
                      class="rs-mini-dot"
                      style={{
                        background: isDefault()
                          ? "var(--v2-text-text-faint)"
                          : p()!.titlebarFg,
                        opacity: "0.75",
                        "border-radius": p()?.radius === "0px" ? "0" : "9999px",
                      }}
                    />
                    <span
                      class="rs-mini-dot"
                      style={{
                        background: isDefault()
                          ? "var(--v2-text-text-faint)"
                          : p()!.titlebarFg,
                        opacity: "0.45",
                        "border-radius": p()?.radius === "0px" ? "0" : "9999px",
                      }}
                    />
                  </>
                }
              >
                <span class="rs-mini-dot" style={{ background: "#EE4B43" }} />
                <span class="rs-mini-dot" style={{ background: "#F2B524" }} />
                <span class="rs-mini-dot" style={{ background: "#39C04A" }} />
              </Show>
            </span>
          </div>
          <div class="rs-mini-body">
            <div
              class="rs-mini-side"
              style={{
                background: isDefault()
                  ? "var(--v2-background-bg-layer-01)"
                  : p()!.sidebarBg,
                "border-right": isDefault()
                  ? "1px solid var(--v2-border-border-muted)"
                  : `1px solid ${p()!.borderColor}`,
              }}
            >
              <span
                class="rs-mini-side-line"
                style={{
                  background: isDefault()
                    ? "var(--v2-text-text-base)"
                    : props.skin!.palette.textBase,
                }}
              />
              <span
                class="rs-mini-side-line"
                style={{
                  width: "62%",
                  background: isDefault()
                    ? "var(--v2-text-text-muted)"
                    : props.skin!.palette.textMuted,
                }}
              />
            </div>
            <div
              class="rs-mini-canvas"
              style={{
                background: isDefault()
                  ? "var(--v2-background-bg-base)"
                  : p()!.canvasBg,
              }}
            >
              <div class="rs-mini-lines">
                <span
                  class="rs-mini-line"
                  style={{
                    width: "85%",
                    background: isDefault()
                      ? "var(--v2-text-text-base)"
                      : props.skin!.palette.textBase,
                  }}
                />
                <span
                  class="rs-mini-line"
                  style={{
                    width: "60%",
                    background: isDefault()
                      ? "var(--v2-text-text-muted)"
                      : props.skin!.palette.textMuted,
                  }}
                />
              </div>
              <span
                class="rs-mini-cta"
                style={{
                  background: isDefault()
                    ? "var(--v2-background-bg-accent)"
                    : p()!.accentBg,
                  color: isDefault()
                    ? "var(--v2-text-text-contrast)"
                    : p()!.accentFg,
                  "border-radius":
                    props.skin?.id === "macos-aqua"
                      ? "9999px"
                      : (p()?.radius ?? "4px"),
                }}
              >
                {props.active ? "Active" : "Apply"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="rs-card-meta">
        <div class="rs-card-head">
          <span class="rs-card-name">
            {props.skin ? props.skin.name : "Off (Native OpenCode)"}
          </span>
          <span class="rs-card-era">
            {props.skin ? props.skin.era : "Stock"}
          </span>
        </div>
        <span class="rs-card-desc">
          {props.skin
            ? props.skin.description
            : "Restores OpenCode Desktop's default look and theme."}
        </span>
      </div>
    </button>
  );
}

export function RetroSkinsSettings(props: {
  readonly onTestSound: (kind: SoundKind) => void;
}) {
  const ctx = usePlugin<typeof definition>();
  const ui = ctx.ui;
  const prefs = () => ctx.stores.prefs.value;

  const setSkin = (skin: SkinId) => {
    ctx.stores.prefs.update((draft) => {
      draft.skin = skin;
    });
  };

  return (
    <ui.SettingsLayout
      title={ctx.t("plugin.title")}
      description={ctx.t("plugin.description")}
    >
      <ui.SettingsSection title={ctx.t("settings.section.skins")}>
        <div class="rs-gallery">
          <For each={SKINS}>
            {(skin) => (
              <SkinPreviewCard
                skin={skin}
                active={prefs().skin === skin.id}
                onSelect={() => setSkin(skin.id)}
              />
            )}
          </For>
          <SkinPreviewCard
            active={prefs().skin === "none"}
            onSelect={() => setSkin("none")}
          />
        </div>
      </ui.SettingsSection>

      <ui.SettingsSection title={ctx.t("settings.section.chrome")}>
        <ui.SettingsRow
          id="windowControls"
          title={ctx.t("settings.windowControls.title")}
          description={ctx.t("settings.windowControls.description")}
        >
          <ui.Switch
            label={ctx.t("settings.windowControls.title")}
            hideLabel
            checked={prefs().customWindowControls}
            onChange={(checked) =>
              ctx.stores.prefs.update((draft) => {
                draft.customWindowControls = checked;
              })
            }
          />
        </ui.SettingsRow>

        <ui.SettingsRow
          id="taskbar"
          title={ctx.t("settings.taskbar.title")}
          description={ctx.t("settings.taskbar.description")}
        >
          <ui.Switch
            label={ctx.t("settings.taskbar.title")}
            hideLabel
            checked={prefs().showTaskbar}
            onChange={(checked) =>
              ctx.stores.prefs.update((draft) => {
                draft.showTaskbar = checked;
              })
            }
          />
        </ui.SettingsRow>

        <ui.SettingsRow
          id="titlebar"
          title={ctx.t("settings.titlebar.title")}
          description={ctx.t("settings.titlebar.description")}
        >
          <ui.Switch
            label={ctx.t("settings.titlebar.title")}
            hideLabel
            checked={prefs().showTitlebarButton}
            onChange={(checked) =>
              ctx.stores.prefs.update((draft) => {
                draft.showTitlebarButton = checked;
              })
            }
          />
        </ui.SettingsRow>

        <ui.SettingsRow
          id="fonts"
          title={ctx.t("settings.fonts.title")}
          description={ctx.t("settings.fonts.description")}
        >
          <ui.Switch
            label={ctx.t("settings.fonts.title")}
            hideLabel
            checked={prefs().useRetroFonts}
            onChange={(checked) =>
              ctx.stores.prefs.update((draft) => {
                draft.useRetroFonts = checked;
              })
            }
          />
        </ui.SettingsRow>

        <ui.SettingsRow
          id="scanlines"
          title={ctx.t("settings.scanlines.title")}
          description={ctx.t("settings.scanlines.description")}
        >
          <ui.Switch
            label={ctx.t("settings.scanlines.title")}
            hideLabel
            checked={prefs().crtScanlines}
            onChange={(checked) =>
              ctx.stores.prefs.update((draft) => {
                draft.crtScanlines = checked;
              })
            }
          />
        </ui.SettingsRow>

        <ui.SettingsRow
          id="sounds"
          title={ctx.t("settings.sounds.title")}
          description={ctx.t("settings.sounds.description")}
        >
          <div
            style={{
              display: "flex",
              "align-items": "center",
              gap: "6px",
              "flex-wrap": "wrap",
            }}
          >
            <ui.Button
              variant="neutral"
              size="small"
              disabled={prefs().skin === "none"}
              onClick={() => props.onTestSound("agent")}
            >
              {ctx.t("settings.sounds.testAgent")}
            </ui.Button>
            <ui.Button
              variant="neutral"
              size="small"
              disabled={prefs().skin === "none"}
              onClick={() => props.onTestSound("permission")}
            >
              {ctx.t("settings.sounds.testPerm")}
            </ui.Button>
            <ui.Button
              variant="neutral"
              size="small"
              disabled={prefs().skin === "none"}
              onClick={() => props.onTestSound("error")}
            >
              {ctx.t("settings.sounds.testError")}
            </ui.Button>
            <ui.Switch
              label={ctx.t("settings.sounds.title")}
              hideLabel
              checked={prefs().playSounds}
              onChange={(checked) =>
                ctx.stores.prefs.update((draft) => {
                  draft.playSounds = checked;
                })
              }
            />
          </div>
        </ui.SettingsRow>
      </ui.SettingsSection>
    </ui.SettingsLayout>
  );
}
