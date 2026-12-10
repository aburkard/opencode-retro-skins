import {
  createEffect,
  createMemo,
  createSignal,
  For,
  Match,
  onCleanup,
  Show,
  Switch,
} from "solid-js";
import { usePlugin, type ShellTab } from "@opencode/plugin/gui";
import type { definition } from "./definition.js";
import type { ActiveSkinId } from "./skins/index.js";
import {
  describeShellTab,
  describeShellTabTitle,
  isTabAttention,
  isTabRunning,
  partitionTabKeys,
  RetroStartMenu,
  sameKeyPartition,
  sameSessionItem,
  TaskbarGroupMenu,
} from "./start-menu.js";

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function sameStringArray(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function TaskGroupSvg() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      class="rs-task-ico"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="1.5"
        width="10.5"
        height="9"
        rx="1"
        fill="#E8F1FF"
        stroke="#1E4B94"
        stroke-width="1.1"
      />
      <rect x="4.5" y="2" width="9.5" height="2.2" fill="#245EDC" />
      <rect
        x="1.5"
        y="5"
        width="10.5"
        height="9"
        rx="1"
        fill="#FFFFFF"
        stroke="#1E4B94"
        stroke-width="1.1"
      />
      <rect x="2" y="5.5" width="9.5" height="2.4" fill="#245EDC" />
      <path d="M3.8 10h6M3.8 12h4" stroke="#5A76A6" stroke-width="1.1" />
    </svg>
  );
}

function TaskWindowSvg(props: {
  readonly running?: boolean;
  readonly attention?: boolean;
}) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      class="rs-task-ico"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="2.5"
        width="13"
        height="11"
        rx="1"
        fill="#FFFFFF"
        stroke="#1E4B94"
        stroke-width="1.2"
      />
      <rect
        x="2"
        y="3"
        width="12"
        height="2.8"
        fill={
          props.attention ? "#E87A00" : props.running ? "#24A838" : "#245EDC"
        }
      />
      <path d="M4 8.2h8M4 10.6h5.5" stroke="#5A76A6" stroke-width="1.2" />
    </svg>
  );
}

function TrayPaletteSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <rect
        x="1.5"
        y="2"
        width="13"
        height="12"
        rx="1.5"
        fill="#FFE680"
        stroke="#7A5200"
        stroke-width="1.1"
      />
      <circle cx="5.2" cy="6.2" r="1.4" fill="#E04020" />
      <circle cx="10.4" cy="5.8" r="1.4" fill="#2468E0" />
      <circle cx="7.8" cy="10.4" r="1.5" fill="#2FA030" />
    </svg>
  );
}

function XpFlagSvg() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M1.5 2.8c2-.7 3.8-.7 5.5 0v4.5c-1.7-.7-3.5-.7-5.5 0V2.8z"
        fill="#F25022"
      />
      <path
        d="M8.5 3.4c1.8.7 3.6.7 5.5 0v4.5c-1.9.7-3.7.7-5.5 0V3.4z"
        fill="#7FBA00"
      />
      <path
        d="M1.5 8.6c2-.7 3.8-.7 5.5 0v4.5c-1.7-.7-3.5-.7-5.5 0V8.6z"
        fill="#00A4EF"
      />
      <path
        d="M8.5 9.2c1.8.7 3.6.7 5.5 0v4.5c-1.9.7-3.7.7-5.5 0V9.2z"
        fill="#FFB900"
      />
    </svg>
  );
}

function Win95FlagSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="2" width="5" height="5" fill="#D92020" />
      <rect x="8" y="3" width="5" height="5" fill="#209E20" />
      <rect x="2" y="8" width="5" height="5" fill="#2060D9" />
      <rect x="8" y="9" width="5" height="5" fill="#E6C200" />
    </svg>
  );
}

function AimRunningManSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle
        cx="9.8"
        cy="3.1"
        r="2"
        fill="#FFCC00"
        stroke="#0A246A"
        stroke-width="0.9"
      />
      <path
        d="M5.2 6.5 L9.3 5.7 L12.8 7.5 L11.5 9 L9.3 7.9 L8.4 10.6 L11.4 13.8 L9.5 14.3 L7.1 11.7 L4.6 14.2 L3.1 13 L6.2 9.9 L6.9 7.5 L4.1 8.4 Z"
        fill="#FFCC00"
        stroke="#0A246A"
        stroke-width="0.85"
        stroke-linejoin="round"
      />
    </svg>
  );
}

/** Classic Mac OS X Panther 4-line etched diagonal window resize corner grip */
function MacResizeGripSvg() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      class="rs-mac-resize-grip"
      aria-hidden="true"
    >
      <path
        d="M1.5 12L12 1.5M4.5 12L12 4.5M7.5 12L12 7.5M10.5 12L12 10.5"
        stroke="#464646"
        stroke-width="1.15"
      />
      <path
        d="M2.6 12L12 2.6M5.6 12L12 5.6M8.6 12L12 8.6"
        stroke="rgba(255,255,255,0.88)"
        stroke-width="1.05"
      />
    </svg>
  );
}

/** Authentic Mac OS 9 Platinum 15x15 bottom-right diagonal-ridge grow box */
function Os9GrowBoxSvg() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      shape-rendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="14" height="14" fill="#DDDDDD" />
      <line x1="0" y1="0" x2="0" y2="14" stroke="#888888" stroke-width="1" />
      <line x1="1" y1="1" x2="1" y2="13" stroke="#FFFFFF" stroke-width="1" />
      <line x1="1" y1="1" x2="13" y2="1" stroke="#FFFFFF" stroke-width="1" />
      <path
        d="M3.5 11.5L11.5 3.5M6.5 11.5L11.5 6.5M9.5 11.5L11.5 9.5"
        stroke="#666666"
        stroke-width="1"
      />
      <path
        d="M4.5 11.5L11.5 4.5M7.5 11.5L11.5 7.5"
        stroke="#FFFFFF"
        stroke-width="1"
      />
    </svg>
  );
}

/** Fine-grained per-tab Windows taskbar button (XP & Win95 only) */
function WindowsTaskButton(props: {
  readonly tabKey: string;
  readonly variant: "xp" | "w95";
  readonly getTab: (key: string) => ShellTab | undefined;
  readonly onFocus: (key: string) => void;
  readonly onClose: (key: string) => void;
}) {
  const item = createMemo(
    () => {
      const t = props.getTab(props.tabKey);
      return t ? describeShellTab(t) : undefined;
    },
    undefined,
    { equals: sameSessionItem },
  );

  return (
    <Show when={item()}>
      {(info) => (
        <button
          type="button"
          role="tab"
          aria-selected={info().active}
          class={
            props.variant === "xp"
              ? "rs-bar-btn rs-xp-task"
              : "rs-bar-btn rs-w95-task"
          }
          data-active={info().active ? "true" : undefined}
          data-running={info().running ? "true" : undefined}
          data-attention={
            !info().active && info().attention ? "true" : undefined
          }
          title={
            info().subtitle
              ? `${info().title} (${info().subtitle}) — Middle-click to close`
              : `${info().title} — Middle-click to close`
          }
          onClick={() => props.onFocus(props.tabKey)}
          onAuxClick={(e) => {
            if (e.button === 1) {
              e.preventDefault();
              props.onClose(props.tabKey);
            }
          }}
        >
          <TaskWindowSvg
            running={info().running}
            attention={!info().active && info().attention}
          />
          <span class="rs-bar-title">{info().title}</span>
          <Show when={info().running}>
            <span
              class={
                props.variant === "xp"
                  ? "rs-task-dot rs-task-dot--running"
                  : "rs-task-dot rs-task-dot--running-w95"
              }
            />
          </Show>
        </button>
      )}
    </Show>
  );
}

export interface RetroTaskbarProps {
  readonly skinId: ActiveSkinId;
  readonly onPickSkin: () => void;
  readonly onCycleSkin: (dir: 1 | -1) => void;
  readonly onOpenSettings: () => void;
}

export function RetroTaskbar(props: RetroTaskbarProps) {
  const ctx = usePlugin<typeof definition>();
  const [clock, setClock] = createSignal(formatClock(new Date()));
  const [startOpen, setStartOpen] = createSignal(false);
  const [groupOpen, setGroupOpen] = createSignal(false);
  const [groupAnchorRight, setGroupAnchorRight] = createSignal(96);
  const [maxTaskSlots, setMaxTaskSlots] = createSignal(5);
  let resizeObserver: ResizeObserver | undefined;

  const isWindowsTaskbar = () =>
    props.skinId === "xp-luna" || props.skinId === "win95-classic";

  const hasClock = () =>
    props.skinId === "xp-luna" ||
    props.skinId === "win95-classic" ||
    props.skinId === "aim-classic" ||
    props.skinId === "winamp-classic" ||
    props.skinId === "amber-crt";

  // Only run the 30s clock interval on skins that actually display a clock.
  createEffect(() => {
    if (!hasClock()) return;
    setClock(formatClock(new Date()));
    const timer = setInterval(() => setClock(formatClock(new Date())), 30_000);
    onCleanup(() => clearInterval(timer));
  });

  // Disconnect tasklist ResizeObserver immediately when switching away from Windows skins.
  createEffect(() => {
    if (!isWindowsTaskbar()) {
      resizeObserver?.disconnect();
      resizeObserver = undefined;
    }
  });

  onCleanup(() => {
    resizeObserver?.disconnect();
    resizeObserver = undefined;
  });

  const bindTasklistRef = (el: HTMLDivElement) => {
    resizeObserver?.disconnect();
    resizeObserver = undefined;
    const applyWidth = (width: number) => {
      const slots = Math.max(2, Math.floor(((width || 840) + 4) / 160));
      if (slots !== maxTaskSlots()) setMaxTaskSlots(slots);
    };
    applyWidth(el.clientWidth);
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect.width ?? el.clientWidth;
        applyWidth(w);
      });
      resizeObserver.observe(el);
    }
  };

  createEffect(() => {
    void props.skinId;
    setStartOpen(false);
    setGroupOpen(false);
  });

  // Only maintain per-tab partition state for Windows taskbars (XP & Win95)
  const tabMap = createMemo(() => {
    if (!isWindowsTaskbar()) return new Map<string, ShellTab>();
    const map = new Map<string, ShellTab>();
    for (const tab of ctx.tabs.list()) map.set(tab.key, tab);
    return map;
  });
  const getTab = (key: string) => tabMap().get(key);

  const partitioned = createMemo(
    () =>
      isWindowsTaskbar()
        ? partitionTabKeys(ctx.tabs.list(), maxTaskSlots())
        : { visible: [], overflow: [] },
    undefined,
    { equals: sameKeyPartition },
  );

  const overflowHasAttention = createMemo(() =>
    partitioned().overflow.some((key) => isTabAttention(getTab(key))),
  );
  const overflowHasRunning = createMemo(() =>
    partitioned().overflow.some((key) => isTabRunning(getTab(key))),
  );

  // Slice to the 6 displayed Start menu entries by stable key before reading any metadata.
  const startMenuSessionKeys = createMemo(
    () =>
      startOpen()
        ? ctx.tabs
            .list()
            .slice(0, 6)
            .map((t) => t.key)
        : [],
    [],
    { equals: sameStringArray },
  );

  createEffect(() => {
    if (partitioned().overflow.length === 0) setGroupOpen(false);
  });

  const focusTab = (key: string) => {
    setStartOpen(false);
    setGroupOpen(false);
    ctx.tabs.focus(key);
  };

  const closeTab = (key: string) => {
    ctx.tabs.close(key);
  };

  const toggleGroupMenu = (e: MouseEvent) => {
    const btn = e.currentTarget as HTMLElement | null;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      setGroupAnchorRight(
        Math.max(8, Math.round(window.innerWidth - rect.right)),
      );
    }
    setStartOpen(false);
    setGroupOpen((v) => !v);
  };

  const workspaceName = createMemo(() => {
    const cur = ctx.sessions.current();
    if (!cur) return "OpenCode";
    const dir = cur.directory.split("/").filter(Boolean).pop();
    return cur.listedProject?.name || dir || "Workspace";
  });

  const isBusy = createMemo(() => {
    const cur = ctx.sessions.current();
    if (!cur) return false;
    if ((cur.background.length ?? 0) > 0) return true;
    try {
      return cur.server.data.session.status(cur.id) === "running";
    } catch {
      return false;
    }
  });

  const activeTabTitle = createMemo(() => {
    if (props.skinId !== "winamp-classic") return "";
    const list = ctx.tabs.list();
    const active = list.find((t) => t.active) ?? list[0];
    return active ? describeShellTabTitle(active) : workspaceName();
  });

  const tabCount = createMemo(() => ctx.tabs.list().length);

  const stepSession = (dir: 1 | -1) => {
    const list = ctx.tabs.list();
    if (list.length <= 1) return;
    const idx = list.findIndex((s) => s.active);
    const nextIdx = idx === -1 ? 0 : (idx + dir + list.length) % list.length;
    ctx.tabs.focus(list[nextIdx].key);
  };

  const toggleSidebar = () => {
    ctx.commands.run("sidebar.toggle");
  };

  const toggleSidePanel = () => {
    const cur = ctx.sessions.current();
    if (cur) ctx.layout.side.toggle(cur);
    else ctx.commands.run("review.toggle");
  };

  const openHome = () => {
    ctx.commands.run("home.toggle");
  };

  const openNewSession = () => {
    ctx.commands.run("tab.new");
  };

  return (
    <Switch>
      {/* 1. Windows XP Luna: authentic Start Menu + live grouped window taskbar + tray */}
      <Match when={props.skinId === "xp-luna"}>
        <div
          class="rs-bar rs-bar--xp-luna"
          role="toolbar"
          aria-label="Windows XP Taskbar"
        >
          <Show when={startOpen()}>
            <RetroStartMenu
              variant="xp-luna"
              open={true}
              sessionKeys={startMenuSessionKeys()}
              getTab={getTab}
              workspaceName={workspaceName()}
              ctx={ctx}
              onClose={() => setStartOpen(false)}
              onPickSkin={props.onPickSkin}
              onCycleSkin={props.onCycleSkin}
              onOpenSettings={props.onOpenSettings}
            />
          </Show>
          <Show when={groupOpen()}>
            <TaskbarGroupMenu
              variant="xp-luna"
              open={true}
              tabKeys={partitioned().overflow}
              getTab={getTab}
              anchorRight={groupAnchorRight()}
              onFocus={focusTab}
              onCloseTab={closeTab}
              onDismiss={() => setGroupOpen(false)}
            />
          </Show>
          <button
            type="button"
            class="rs-bar-btn rs-xp-start"
            data-rs-start-trigger="true"
            data-open={startOpen() ? "true" : undefined}
            aria-expanded={startOpen()}
            aria-haspopup="menu"
            onClick={() => {
              setGroupOpen(false);
              setStartOpen((v) => !v);
            }}
            title="Start Menu"
          >
            <XpFlagSvg />
            <span>start</span>
          </button>
          <div
            ref={bindTasklistRef}
            class="rs-tasklist"
            role="tablist"
            aria-label="Open sessions"
          >
            <For each={partitioned().visible}>
              {(key) => (
                <WindowsTaskButton
                  tabKey={key}
                  variant="xp"
                  getTab={getTab}
                  onFocus={focusTab}
                  onClose={closeTab}
                />
              )}
            </For>
            <Show when={partitioned().overflow.length > 0}>
              <button
                type="button"
                class="rs-bar-btn rs-xp-task rs-xp-group"
                data-rs-group-trigger="true"
                data-active={groupOpen() ? "true" : undefined}
                data-attention={
                  !groupOpen() && overflowHasAttention() ? "true" : undefined
                }
                aria-expanded={groupOpen()}
                aria-haspopup="menu"
                title={`${partitioned().overflow.length} more open sessions`}
                onClick={toggleGroupMenu}
              >
                <TaskGroupSvg />
                <span class="rs-bar-title">
                  {partitioned().overflow.length} more
                </span>
                <Show when={overflowHasRunning()}>
                  <span class="rs-task-dot rs-task-dot--running" />
                </Show>
                <span class="rs-grp-caret" aria-hidden="true">
                  ▴
                </span>
              </button>
            </Show>
          </div>
          <div class="rs-xp-tray">
            <button
              type="button"
              class="rs-tray-btn"
              onClick={props.onPickSkin}
              title="Retro Skins — Click to switch skin"
              aria-label="Switch Retro Skin"
            >
              <TrayPaletteSvg />
            </button>
            <span class="rs-tray-clock">{clock()}</span>
          </div>
        </div>
      </Match>

      {/* 2. Mac OS X 10.2 Jaguar Aqua: authentic slim Finder / Safari window status bar + resize grip */}
      <Match when={props.skinId === "macos-aqua"}>
        <div
          class="rs-bar rs-bar--macos-aqua"
          role="status"
          aria-label="Mac OS X Window Status Bar"
        >
          <div class="rs-aqua-status-left" />
          <span class="rs-aqua-status-text">
            {tabCount()} {tabCount() === 1 ? "conversation" : "conversations"} ·{" "}
            {workspaceName()}
            {isBusy() ? " · Working…" : ""}
          </span>
          <div class="rs-aqua-status-right">
            <button
              type="button"
              class="rs-bar-btn rs-aqua-status-btn"
              onClick={props.onPickSkin}
              title="Switch Retro Skin"
            >
              Skins
            </button>
            <MacResizeGripSvg />
          </div>
        </div>
      </Match>

      {/* 3. Mac OS X 10.3 Panther / iTunes 4 Brushed Metal: authentic metal footer w/ olive LCD display */}
      <Match when={props.skinId === "macos-brushed-metal"}>
        <div
          class="rs-bar rs-bar--macos-brushed-metal"
          role="toolbar"
          aria-label="Brushed Metal Window Footer"
        >
          <div class="rs-metal-left">
            <button
              type="button"
              class="rs-bar-btn rs-metal-mini-btn"
              onClick={openNewSession}
              title="New Session"
              aria-label="New Session"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 11 11"
                aria-hidden="true"
              >
                <path
                  d="M5.5 1.5v8M1.5 5.5h8"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="square"
                />
              </svg>
            </button>
            <button
              type="button"
              class="rs-bar-btn rs-metal-mini-btn"
              onClick={toggleSidebar}
              title="Toggle Sidebar"
              aria-label="Toggle Sidebar"
            >
              <svg
                width="12"
                height="10"
                viewBox="0 0 12 10"
                aria-hidden="true"
              >
                <rect
                  x="0.8"
                  y="0.8"
                  width="10.4"
                  height="8.4"
                  rx="1"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.3"
                />
                <line
                  x1="4.2"
                  y1="0.8"
                  x2="4.2"
                  y2="9.2"
                  stroke="currentColor"
                  stroke-width="1.3"
                />
              </svg>
            </button>
          </div>
          <span class="rs-metal-status" role="status">
            {tabCount()} {tabCount() === 1 ? "conversation" : "conversations"},{" "}
            {workspaceName()}
            {isBusy() ? " — Working…" : ""}
          </span>
          <div class="rs-metal-right">
            <button
              type="button"
              class="rs-bar-btn rs-metal-skin-btn"
              onClick={props.onPickSkin}
              title="Switch Retro Skin"
            >
              Skins
            </button>
            <MacResizeGripSvg />
          </div>
        </div>
      </Match>

      {/* 4. AIM Classic 4.7 / 5.9: authentic Win2K recessed status bar (no chat-list duplication) */}
      <Match when={props.skinId === "aim-classic"}>
        <div
          class="rs-bar rs-bar--aim-classic"
          role="toolbar"
          aria-label="AIM Status Bar"
        >
          <button
            type="button"
            class="rs-bar-btn rs-aim-btn"
            onClick={toggleSidebar}
            title="Toggle Buddy List (Sidebar)"
          >
            <AimRunningManSvg />
            <span>Buddy List</span>
          </button>
          <button
            type="button"
            class="rs-bar-btn rs-aim-btn"
            onClick={openNewSession}
            title="New IM (New Session)"
          >
            <span>New IM</span>
          </button>
          <div class="rs-aim-pane">
            <span class="rs-aim-online-dot" />
            <strong>Online</strong>
            <span>({tabCount()})</span>
            <span>·</span>
            <span>{workspaceName()}</span>
          </div>
          <div class="rs-bar-spacer" />
          <button
            type="button"
            class="rs-bar-btn rs-aim-btn"
            onClick={props.onPickSkin}
            title="Switch Retro Skin"
          >
            Skins...
          </button>
          <div class="rs-aim-pane">{clock()}</div>
        </div>
      </Match>

      {/* 5. Windows 95 Classic: authentic Start Menu + live grouped window taskbar + tray */}
      <Match when={props.skinId === "win95-classic"}>
        <div
          class="rs-bar rs-bar--win95-classic"
          role="toolbar"
          aria-label="Windows 95 Taskbar"
        >
          <Show when={startOpen()}>
            <RetroStartMenu
              variant="win95-classic"
              open={true}
              sessionKeys={startMenuSessionKeys()}
              getTab={getTab}
              workspaceName={workspaceName()}
              ctx={ctx}
              onClose={() => setStartOpen(false)}
              onPickSkin={props.onPickSkin}
              onCycleSkin={props.onCycleSkin}
              onOpenSettings={props.onOpenSettings}
            />
          </Show>
          <Show when={groupOpen()}>
            <TaskbarGroupMenu
              variant="win95-classic"
              open={true}
              tabKeys={partitioned().overflow}
              getTab={getTab}
              anchorRight={groupAnchorRight()}
              onFocus={focusTab}
              onCloseTab={closeTab}
              onDismiss={() => setGroupOpen(false)}
            />
          </Show>
          <button
            type="button"
            class="rs-bar-btn rs-w95-start"
            data-rs-start-trigger="true"
            data-open={startOpen() ? "true" : undefined}
            aria-expanded={startOpen()}
            aria-haspopup="menu"
            onClick={() => {
              setGroupOpen(false);
              setStartOpen((v) => !v);
            }}
            title="Start Menu"
          >
            <Win95FlagSvg />
            <span>Start</span>
          </button>
          <span class="rs-w95-sep" />
          <div
            ref={bindTasklistRef}
            class="rs-tasklist"
            role="tablist"
            aria-label="Open sessions"
          >
            <For each={partitioned().visible}>
              {(key) => (
                <WindowsTaskButton
                  tabKey={key}
                  variant="w95"
                  getTab={getTab}
                  onFocus={focusTab}
                  onClose={closeTab}
                />
              )}
            </For>
            <Show when={partitioned().overflow.length > 0}>
              <button
                type="button"
                class="rs-bar-btn rs-w95-task rs-w95-group"
                data-rs-group-trigger="true"
                data-active={groupOpen() ? "true" : undefined}
                data-attention={
                  !groupOpen() && overflowHasAttention() ? "true" : undefined
                }
                aria-expanded={groupOpen()}
                aria-haspopup="menu"
                title={`${partitioned().overflow.length} more open sessions`}
                onClick={toggleGroupMenu}
              >
                <TaskGroupSvg />
                <span class="rs-bar-title">
                  {partitioned().overflow.length} more
                </span>
                <Show when={overflowHasRunning()}>
                  <span class="rs-task-dot rs-task-dot--running-w95" />
                </Show>
                <span class="rs-grp-caret" aria-hidden="true">
                  ▴
                </span>
              </button>
            </Show>
          </div>
          <div class="rs-w95-tray">
            <button
              type="button"
              class="rs-tray-btn"
              onClick={props.onPickSkin}
              title="Retro Skins — Click to switch skin"
              aria-label="Switch Retro Skin"
            >
              <TrayPaletteSvg />
            </button>
            <span class="rs-tray-clock">{clock()}</span>
          </div>
        </div>
      </Match>

      {/* 6. Mac OS 9 Platinum: authentic Finder window status strip + square grow-box corner */}
      <Match when={props.skinId === "macos9-platinum"}>
        <div
          class="rs-bar rs-bar--macos9-platinum"
          role="status"
          aria-label="Mac OS 9 Window Status Bar"
        >
          <span class="rs-os9-status-left" />
          <span class="rs-os9-status-text">
            {tabCount()} {tabCount() === 1 ? "item" : "items"} ·{" "}
            {workspaceName()}
          </span>
          <div class="rs-os9-status-right">
            <button
              type="button"
              class="rs-bar-btn rs-os9-skin-btn"
              onClick={props.onPickSkin}
              title="Switch Retro Skin"
            >
              Skins
            </button>
            <span class="rs-os9-growbox" aria-hidden="true">
              <Os9GrowBoxSvg />
            </span>
          </div>
        </div>
      </Match>

      {/* 7. Winamp 2.91: authentic metallic transport bar, EQ analyzer & PL/EQ LED toggles */}
      <Match when={props.skinId === "winamp-classic"}>
        <div
          class="rs-bar rs-bar--winamp-classic"
          role="toolbar"
          aria-label="Winamp 2.91 Transport Bar"
        >
          <div class="rs-wa-lcd">
            <div
              class="rs-wa-eq"
              data-busy={isBusy() ? "true" : "false"}
              aria-hidden="true"
            >
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "0ms", height: "11px" }}
              />
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "110ms", height: "15px" }}
              />
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "220ms", height: "9px" }}
              />
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "60ms", height: "14px" }}
              />
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "180ms", height: "11px" }}
              />
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "290ms", height: "15px" }}
              />
              <span
                class="rs-wa-eq-bar"
                style={{ "animation-delay": "140ms", height: "8px" }}
              />
            </div>
            <span class="rs-bar-title" style={{ "max-width": "220px" }}>
              {activeTabTitle().toUpperCase()}
            </span>
          </div>
          <div
            class="rs-wa-transport"
            role="group"
            aria-label="Session transport"
          >
            <button
              type="button"
              class="rs-bar-btn rs-wa-btn"
              onClick={() => stepSession(-1)}
              title="Previous Session"
            >
              |◀
            </button>
            <button
              type="button"
              class="rs-bar-btn rs-wa-btn"
              onClick={openNewSession}
              title="New Session"
            >
              ▶
            </button>
            <button
              type="button"
              class="rs-bar-btn rs-wa-btn"
              onClick={openHome}
              title="Home"
            >
              ■
            </button>
            <button
              type="button"
              class="rs-bar-btn rs-wa-btn"
              onClick={() => stepSession(1)}
              title="Next Session"
            >
              ▶|
            </button>
          </div>
          <span class="rs-wa-badge">{isBusy() ? "ACTIVE" : "READY"}</span>
          <span class="rs-wa-badge">{tabCount()} TRK</span>
          <div class="rs-bar-spacer" />
          <button
            type="button"
            class="rs-bar-btn rs-wa-led-btn"
            onClick={toggleSidebar}
            title="Toggle Playlist (Sidebar)"
          >
            PL
          </button>
          <button
            type="button"
            class="rs-bar-btn rs-wa-led-btn"
            onClick={toggleSidePanel}
            title="Toggle Side Panel"
          >
            EQ
          </button>
          <button
            type="button"
            class="rs-bar-btn rs-wa-btn"
            onClick={props.onPickSkin}
            title="Choose Retro Skin"
          >
            SKINS
          </button>
          <span class="rs-wa-clock">{clock()}</span>
        </div>
      </Match>

      {/* 8. NeXTSTEP 3.3: authentic notched window resize bar (no chat tabs / no bottom dock) */}
      <Match when={props.skinId === "nextstep"}>
        <div
          class="rs-bar rs-bar--nextstep"
          role="status"
          aria-label="NeXTSTEP Window Resize Bar"
        >
          <span
            class="rs-next-corner rs-next-corner--left"
            aria-hidden="true"
          />
          <div class="rs-next-center">
            <span class="rs-next-status">
              OpenCode.app — {workspaceName()} ({tabCount()})
            </span>
            <button
              type="button"
              class="rs-bar-btn rs-next-skin-btn"
              onClick={props.onPickSkin}
              title="Switch Retro Skin"
            >
              Skins
            </button>
          </div>
          <span
            class="rs-next-corner rs-next-corner--right"
            aria-hidden="true"
          />
        </div>
      </Match>

      {/* 9. DEC VT220 Amber CRT: authentic single-line terminal status line (no chat tab buttons) */}
      <Match when={props.skinId === "amber-crt"}>
        <div
          class="rs-bar rs-bar--amber-crt"
          role="status"
          aria-label="VT220 Terminal Status Line"
        >
          <span class="rs-crt-cursor" aria-hidden="true" />
          <span class="rs-crt-status">
            OPENCODE [{workspaceName()}] · {tabCount()} BUFS ·{" "}
            {isBusy() ? "BUSY" : "READY"}
          </span>
          <div class="rs-bar-spacer" />
          <span class="rs-crt-meta">VT220 · 9600-8N1</span>
          <button
            type="button"
            class="rs-bar-btn rs-crt-btn"
            onClick={props.onPickSkin}
          >
            [SKINS]
          </button>
          <span class="rs-crt-clock">{clock()}</span>
        </div>
      </Match>
    </Switch>
  );
}
