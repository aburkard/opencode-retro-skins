import { createEffect, createMemo, For, onCleanup, Show } from "solid-js";
import type { Context, ShellTab } from "@opencode/plugin/gui";

export interface TaskbarSessionItem {
  readonly key: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly active: boolean;
  readonly running: boolean;
  readonly attention: boolean;
  readonly isDraft: boolean;
}

export function sameSessionItem(
  a: TaskbarSessionItem | undefined,
  b: TaskbarSessionItem | undefined,
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    a.key === b.key &&
    a.title === b.title &&
    a.subtitle === b.subtitle &&
    a.active === b.active &&
    a.running === b.running &&
    a.attention === b.attention &&
    a.isDraft === b.isDraft
  );
}

/** Read only the display title of a shell tab without subscribing to permission/form stores. */
export function describeShellTabTitle(tab: ShellTab): string {
  const ref = tab.session;
  if (!ref) return "New Session";
  try {
    const title = ref.server.data.session.get(ref.id)?.title?.trim();
    if (title) return title;
  } catch {
    // Session store may still be hydrating.
  }
  return ref.location?.directory.split("/").filter(Boolean).pop() || "Session";
}

export interface TaskbarKeyPartition {
  readonly visible: readonly string[];
  readonly overflow: readonly string[];
}

export function sameKeyPartition(
  a: TaskbarKeyPartition,
  b: TaskbarKeyPartition,
): boolean {
  if (a.visible.length !== b.visible.length) return false;
  if (a.overflow.length !== b.overflow.length) return false;
  for (let i = 0; i < a.visible.length; i++) {
    if (a.visible[i] !== b.visible[i]) return false;
  }
  for (let i = 0; i < a.overflow.length; i++) {
    if (a.overflow[i] !== b.overflow[i]) return false;
  }
  return true;
}

/** Check whether a tab's session is currently running (fine-grained primitive read). */
export function isTabRunning(tab: ShellTab | undefined): boolean {
  const ref = tab?.session;
  if (!ref) return false;
  try {
    return ref.server.data.session.status(ref.id) === "running";
  } catch {
    return false;
  }
}

/** Check whether a tab's session is awaiting permission or user form input. */
export function isTabAttention(tab: ShellTab | undefined): boolean {
  const ref = tab?.session;
  if (!ref) return false;
  try {
    const perms = ref.server.data.session.permission.list(ref.id);
    if ((perms?.length ?? 0) > 0) return true;
    const forms = ref.server.data.session.form.list(ref.id);
    return (forms?.length ?? 0) > 0;
  } catch {
    return false;
  }
}

/** Partition open tabs into primitive key arrays without reading full SessionInfo objects. */
export function partitionTabKeys(
  tabs: readonly ShellTab[],
  maxSlots: number,
): TaskbarKeyPartition {
  const slots = Math.max(2, maxSlots);
  if (tabs.length <= slots) {
    return { visible: tabs.map((t) => t.key), overflow: [] };
  }

  const visibleBudget = Math.max(1, slots - 1);
  const chosen = new Set<number>();

  for (let i = 0; i < tabs.length && chosen.size < visibleBudget; i++) {
    if (tabs[i].active) chosen.add(i);
  }
  for (let i = 0; i < tabs.length && chosen.size < visibleBudget; i++) {
    if (isTabAttention(tabs[i])) chosen.add(i);
  }
  for (let i = 0; i < tabs.length && chosen.size < visibleBudget; i++) {
    if (isTabRunning(tabs[i])) chosen.add(i);
  }
  for (let i = 0; i < tabs.length && chosen.size < visibleBudget; i++) {
    chosen.add(i);
  }

  const visible: string[] = [];
  const overflow: string[] = [];
  for (let i = 0; i < tabs.length; i++) {
    if (chosen.has(i)) visible.push(tabs[i].key);
    else overflow.push(tabs[i].key);
  }
  return { visible, overflow };
}

/** Partition open sessions into readable taskbar buttons + a grouped overflow bucket. */
export function partitionTaskbarSessions(
  sessions: readonly TaskbarSessionItem[],
  maxSlots: number,
): { visible: TaskbarSessionItem[]; overflow: TaskbarSessionItem[] } {
  const slots = Math.max(2, maxSlots);
  if (sessions.length <= slots) {
    return { visible: [...sessions], overflow: [] };
  }

  const visibleBudget = Math.max(1, slots - 1);
  const chosen = new Set<number>();

  for (let i = 0; i < sessions.length && chosen.size < visibleBudget; i++) {
    if (sessions[i].active) chosen.add(i);
  }
  for (let i = 0; i < sessions.length && chosen.size < visibleBudget; i++) {
    if (sessions[i].attention) chosen.add(i);
  }
  for (let i = 0; i < sessions.length && chosen.size < visibleBudget; i++) {
    if (sessions[i].running) chosen.add(i);
  }
  for (let i = 0; i < sessions.length && chosen.size < visibleBudget; i++) {
    chosen.add(i);
  }

  const visible: TaskbarSessionItem[] = [];
  const overflow: TaskbarSessionItem[] = [];
  for (let i = 0; i < sessions.length; i++) {
    if (chosen.has(i)) visible.push(sessions[i]);
    else overflow.push(sessions[i]);
  }
  return { visible, overflow };
}

/** Navigate to an in-app route via Solid Router without reloading Electron. */
export function navigateAppRoute(path: string): boolean {
  if (typeof document === "undefined" || !document.body) return false;
  const anchor = document.createElement("a");
  anchor.href = path;
  anchor.style.position = "fixed";
  anchor.style.opacity = "0";
  anchor.style.pointerEvents = "none";
  anchor.setAttribute("aria-hidden", "true");
  anchor.tabIndex = -1;
  document.body.appendChild(anchor);

  let handled = false;
  const event = new MouseEvent("click", {
    bubbles: true,
    cancelable: true,
    composed: true,
    button: 0,
  });
  const guard = (e: Event) => {
    if (e !== event) return;
    handled = e.defaultPrevented;
    if (!handled) e.preventDefault();
  };
  window.addEventListener("click", guard);
  try {
    anchor.dispatchEvent(event);
    return handled;
  } finally {
    window.removeEventListener("click", guard);
    anchor.remove();
  }
}

/** Read display metadata for an open shell tab reactively from OpenCode's data store. */
export function describeShellTab(tab: ShellTab): TaskbarSessionItem {
  const ref = tab.session;
  if (!ref) {
    return {
      key: tab.key,
      title: "New Session",
      active: tab.active,
      running: false,
      attention: false,
      isDraft: true,
    };
  }

  let title = "";
  let running = false;
  let attention = false;
  try {
    const info = ref.server.data.session.get(ref.id);
    title = info?.title?.trim() ?? "";
    running = ref.server.data.session.status(ref.id) === "running";
    const perms = ref.server.data.session.permission.list(ref.id);
    const forms = ref.server.data.session.form.list(ref.id);
    attention = (perms?.length ?? 0) > 0 || (forms?.length ?? 0) > 0;
  } catch {
    // Session store may still be hydrating.
  }

  const dirName = ref.location?.directory.split("/").filter(Boolean).pop();
  if (!title) title = dirName || "Session";

  return {
    key: tab.key,
    title,
    subtitle: dirName && dirName !== title ? dirName : undefined,
    active: tab.active,
    running,
    attention,
    isDraft: false,
  };
}

type MenuIconKind =
  | "new"
  | "home"
  | "search"
  | "automations"
  | "session"
  | "sidebar"
  | "panel"
  | "terminal"
  | "settings"
  | "appearance"
  | "shortcuts"
  | "skins"
  | "next";

/** Rich classic shaded Windows XP / Win95 Start Menu icons. */
export function MenuIcon(props: {
  readonly kind: MenuIconKind;
  readonly size?: number;
}) {
  const s = () => props.size ?? 20;
  return (
    <svg
      width={s()}
      height={s()}
      viewBox="0 0 24 24"
      class="rs-sm-icon"
      aria-hidden="true"
    >
      <Show when={props.kind === "new"}>
        <path
          d="M4 2.5h10l4.5 4.5v14.5H4z"
          fill="#FFFFFF"
          stroke="#2A5EA8"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
        <path
          d="M14 2.5V7h4.5"
          fill="#D5E7FF"
          stroke="#2A5EA8"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
        <path
          d="M7 10.5h8M7 14h6"
          stroke="#7A9DD4"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <circle
          cx="17.5"
          cy="17.5"
          r="5"
          fill="#3FA83F"
          stroke="#186818"
          stroke-width="1.2"
        />
        <path
          d="M17.5 14.8v5.4M14.8 17.5h5.4"
          stroke="#FFFFFF"
          stroke-width="1.8"
          stroke-linecap="round"
        />
      </Show>

      <Show when={props.kind === "home"}>
        <path
          d="M12 3L2.5 11.2H5.5V20.5H10V14.5H14V20.5H18.5V11.2H21.5Z"
          fill="#F9D576"
          stroke="#8A5208"
          stroke-width="1.3"
          stroke-linejoin="round"
        />
        <path
          d="M2 11.4L12 2.8L22 11.4"
          fill="none"
          stroke="#CC3314"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <rect x="10.2" y="14.5" width="3.6" height="6" fill="#7D4A18" />
        <rect
          x="6.8"
          y="12"
          width="2.4"
          height="2.4"
          fill="#7CC0FF"
          stroke="#265EA8"
          stroke-width="0.7"
        />
        <rect
          x="14.8"
          y="12"
          width="2.4"
          height="2.4"
          fill="#7CC0FF"
          stroke="#265EA8"
          stroke-width="0.7"
        />
      </Show>

      <Show when={props.kind === "search"}>
        <circle
          cx="10"
          cy="10"
          r="6.2"
          fill="#D8EEFF"
          stroke="#1E5AC4"
          stroke-width="1.8"
        />
        <path
          d="M7.2 7.2a4 4 0 0 1 5.2-0.5"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="1.4"
          stroke-linecap="round"
        />
        <path
          d="M14.8 14.8L20.5 20.5"
          stroke="#9C6418"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M14.8 14.8L20.2 20.2"
          stroke="#D99B38"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </Show>

      <Show when={props.kind === "automations"}>
        <circle
          cx="12"
          cy="12"
          r="8.8"
          fill="#FFFDF5"
          stroke="#245EDC"
          stroke-width="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="7"
          fill="none"
          stroke="#B8D4FA"
          stroke-width="1"
        />
        <path
          d="M12 6.8v5.5l4 2.4"
          fill="none"
          stroke="#D12D10"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="12" cy="12" r="1.4" fill="#1C4BA8" />
      </Show>

      <Show when={props.kind === "session"}>
        <rect
          x="2.5"
          y="3.5"
          width="19"
          height="17"
          rx="2"
          fill="#FFFFFF"
          stroke="#1E52B5"
          stroke-width="1.4"
        />
        <rect x="3.2" y="4.2" width="17.6" height="4.2" rx="1" fill="#2A6CE8" />
        <rect
          x="17.2"
          y="5.1"
          width="2.2"
          height="2.2"
          rx="0.4"
          fill="#E34E26"
        />
        <path
          d="M6 12h12M6 15.5h8.5"
          stroke="#6B8AC0"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </Show>

      <Show when={props.kind === "sidebar"}>
        <path
          d="M2.5 5.5h7l1.8 2h10.2v12.5H2.5z"
          fill="#F9D56E"
          stroke="#9A6408"
          stroke-width="1.3"
          stroke-linejoin="round"
        />
        <rect
          x="3.5"
          y="9"
          width="6"
          height="10"
          fill="#82B6F8"
          stroke="#265CA8"
          stroke-width="0.9"
        />
      </Show>

      <Show when={props.kind === "panel"}>
        <rect
          x="2.5"
          y="4"
          width="19"
          height="16"
          rx="1.8"
          fill="#FFFFFF"
          stroke="#1E52B5"
          stroke-width="1.4"
        />
        <rect x="3.2" y="4.7" width="17.6" height="3.5" fill="#2A6CE8" />
        <rect
          x="13.5"
          y="8.2"
          width="7.2"
          height="11"
          fill="#CBE2FD"
          stroke="#2A5CA8"
          stroke-width="0.9"
        />
      </Show>

      <Show when={props.kind === "terminal"}>
        <rect
          x="2.5"
          y="4"
          width="19"
          height="16"
          rx="1.8"
          fill="#141923"
          stroke="#365A99"
          stroke-width="1.4"
        />
        <rect x="3.2" y="4.7" width="17.6" height="3.2" fill="#245EDC" />
        <path
          d="M6.2 11.4L10 14L6.2 16.6"
          fill="none"
          stroke="#52F074"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <line
          x1="11.5"
          y1="16.6"
          x2="16.8"
          y2="16.6"
          stroke="#FFFFFF"
          stroke-width="1.6"
          stroke-linecap="round"
        />
      </Show>

      <Show when={props.kind === "settings"}>
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="2"
          fill="#E8EEF8"
          stroke="#2456A8"
          stroke-width="1.3"
        />
        <rect x="3.7" y="4.7" width="16.6" height="3.4" fill="#2E74E6" />
        <circle
          cx="12"
          cy="14"
          r="3.6"
          fill="#FFD55C"
          stroke="#9A6408"
          stroke-width="1.3"
        />
        <circle cx="12" cy="14" r="1.3" fill="#FFFFFF" />
      </Show>

      <Show when={props.kind === "appearance"}>
        <rect
          x="3"
          y="3.5"
          width="18"
          height="13.5"
          rx="1.8"
          fill="#63B4FF"
          stroke="#1E4B94"
          stroke-width="1.4"
        />
        <path d="M3.8 14.2c3-2.2 6.5-2.6 16.4-0.5v2.6H3.8z" fill="#46A832" />
        <path
          d="M9 17.5h6l1.5 3H7.5z"
          fill="#CBD4E2"
          stroke="#4D5F7A"
          stroke-width="1.1"
          stroke-linejoin="round"
        />
      </Show>

      <Show when={props.kind === "shortcuts"}>
        <rect
          x="2.5"
          y="6.5"
          width="19"
          height="11.5"
          rx="1.8"
          fill="#F2F4F8"
          stroke="#4A5D7A"
          stroke-width="1.3"
        />
        <path
          d="M5.5 10h2.2M9.5 10h2.2M13.5 10h2.2M17 10h1.6M5.5 13h3M10 13h4M15.5 13h3M7 15.6h10"
          stroke="#284B8A"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </Show>

      <Show when={props.kind === "skins"}>
        <path
          d="M12 3.2c-5 0-9 3.6-9 8.2 0 4 3.2 7.2 7.2 7.2 1.2 0 2-0.7 2-1.7 0-0.5-0.2-0.9-0.2-1.3 0-0.8 0.7-1.4 1.6-1.4h1.9c3 0 5.5-2.1 5.5-4.9 0-3.5-4-6.1-9-6.1z"
          fill="#FFE488"
          stroke="#9A6408"
          stroke-width="1.3"
        />
        <circle cx="7.8" cy="10.2" r="1.5" fill="#E04220" />
        <circle cx="11.2" cy="7.5" r="1.5" fill="#2468E0" />
        <circle cx="15.2" cy="8.4" r="1.5" fill="#2FA030" />
        <circle cx="16.5" cy="11.8" r="1.4" fill="#9040C8" />
      </Show>

      <Show when={props.kind === "next"}>
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="#3FA83F"
          stroke="#186818"
          stroke-width="1.4"
        />
        <path d="M9.6 7.8L16.2 12L9.6 16.2Z" fill="#FFFFFF" />
      </Show>
    </svg>
  );
}

function GroupMenuRow(props: {
  readonly tabKey: string;
  readonly getTab: (key: string) => ShellTab | undefined;
  readonly onFocus: (key: string) => void;
  readonly onCloseTab: (key: string) => void;
  readonly onDismiss: () => void;
}) {
  const item = createMemo(
    () => {
      const tab = props.getTab(props.tabKey);
      return tab ? describeShellTab(tab) : undefined;
    },
    undefined,
    { equals: sameSessionItem },
  );

  return (
    <Show when={item()}>
      {(info) => (
        <div
          class="rs-grp-row"
          data-active={info().active ? "true" : undefined}
          data-attention={info().attention ? "true" : undefined}
        >
          <button
            type="button"
            class="rs-grp-item"
            role="menuitem"
            title={
              info().subtitle
                ? `${info().title} (${info().subtitle})`
                : info().title
            }
            onClick={() => {
              props.onDismiss();
              props.onFocus(props.tabKey);
            }}
          >
            <MenuIcon kind="session" size={15} />
            <span class="rs-sm-label">{info().title}</span>
            <Show when={info().attention}>
              <span
                class="rs-sm-dot rs-sm-dot--attention"
                title="Needs attention"
              />
            </Show>
            <Show when={!info().attention && info().running}>
              <span class="rs-sm-dot rs-sm-dot--running" title="Running" />
            </Show>
          </button>
          <button
            type="button"
            class="rs-grp-close"
            title={`Close ${info().title}`}
            aria-label={`Close ${info().title}`}
            onClick={(e) => {
              e.stopPropagation();
              props.onCloseTab(props.tabKey);
            }}
          >
            ×
          </button>
        </div>
      )}
    </Show>
  );
}

function StartMenuSessionRow(props: {
  readonly tabKey: string;
  readonly variant: "xp-luna" | "win95-classic";
  readonly getTab: (key: string) => ShellTab | undefined;
  readonly onSelect: (key: string) => void;
}) {
  const item = createMemo(
    () => {
      const tab = props.getTab(props.tabKey);
      return tab ? describeShellTab(tab) : undefined;
    },
    undefined,
    { equals: sameSessionItem },
  );

  return (
    <Show when={item()}>
      {(info) => (
        <button
          type="button"
          class={
            props.variant === "xp-luna" ? "rs-sm-xp-item" : "rs-sm-w95-item"
          }
          data-active={info().active ? "true" : undefined}
          role="menuitem"
          title={info().title}
          onClick={() => props.onSelect(props.tabKey)}
        >
          <MenuIcon
            kind="session"
            size={props.variant === "xp-luna" ? 20 : 16}
          />
          <span class="rs-sm-label">{info().title}</span>
          <Show when={props.variant === "xp-luna" && info().attention}>
            <span
              class="rs-sm-dot rs-sm-dot--attention"
              title="Needs attention"
            />
          </Show>
          <Show
            when={
              props.variant === "xp-luna"
                ? !info().attention && info().running
                : info().running
            }
          >
            <span class="rs-sm-dot rs-sm-dot--running" title="Running" />
          </Show>
        </button>
      )}
    </Show>
  );
}

export interface TaskbarGroupMenuProps {
  readonly variant: "xp-luna" | "win95-classic";
  readonly open: boolean;
  readonly tabKeys: readonly string[];
  readonly getTab: (key: string) => ShellTab | undefined;
  readonly anchorRight: number;
  readonly onFocus: (key: string) => void;
  readonly onCloseTab: (key: string) => void;
  readonly onDismiss: () => void;
}

/** Authentic Windows XP / Win95 grouped-taskbar vertical popup menu for overflow sessions. */
export function TaskbarGroupMenu(props: TaskbarGroupMenuProps) {
  let menuRef: HTMLDivElement | undefined;

  createEffect(() => {
    if (!props.open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (menuRef?.contains(target)) return;
      if (target.closest("[data-rs-group-trigger='true']")) return;
      props.onDismiss();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        props.onDismiss();
      }
    };
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown, true);
    onCleanup(() => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown, true);
    });
  });

  return (
    <Show when={props.open && props.tabKeys.length > 0}>
      <div
        ref={menuRef}
        class={`rs-grp-menu rs-grp-menu--${props.variant}`}
        style={{ right: `${Math.max(8, props.anchorRight)}px` }}
        role="menu"
        aria-label="More open sessions"
      >
        <div class="rs-grp-list">
          <For each={props.tabKeys}>
            {(key) => (
              <GroupMenuRow
                tabKey={key}
                getTab={props.getTab}
                onFocus={props.onFocus}
                onCloseTab={props.onCloseTab}
                onDismiss={props.onDismiss}
              />
            )}
          </For>
        </div>
      </div>
    </Show>
  );
}

export interface RetroStartMenuProps {
  readonly variant: "xp-luna" | "win95-classic";
  readonly open: boolean;
  readonly sessionKeys: readonly string[];
  readonly getTab: (key: string) => ShellTab | undefined;
  readonly workspaceName: string;
  readonly ctx: Context & {
    readonly stores: { readonly prefs: { readonly value: unknown } };
  };
  readonly onClose: () => void;
  readonly onPickSkin: () => void;
  readonly onCycleSkin: (dir: 1 | -1) => void;
  readonly onOpenSettings: () => void;
}

export function RetroStartMenu(props: RetroStartMenuProps) {
  let menuRef: HTMLDivElement | undefined;

  createEffect(() => {
    if (!props.open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (menuRef?.contains(target)) return;
      if (target.closest("[data-rs-start-trigger='true']")) return;
      props.onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        props.onClose();
      }
    };
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKeyDown, true);
    onCleanup(() => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKeyDown, true);
    });
  });

  const runAndClose = (fn: () => void) => {
    props.onClose();
    fn();
  };

  const openHome = () =>
    runAndClose(() => {
      if (!props.ctx.commands.run("home.toggle")) {
        navigateAppRoute("/");
      }
    });

  const openSearch = () =>
    runAndClose(() => {
      props.ctx.commands.run("sessions.search");
    });

  const openAutomations = () =>
    runAndClose(() => {
      navigateAppRoute("/automations");
    });

  const openNewSession = () =>
    runAndClose(() => {
      props.ctx.commands.run("tab.new");
    });

  const toggleSidebar = () =>
    runAndClose(() => {
      props.ctx.commands.run("sidebar.toggle");
    });

  const toggleSidePanel = () =>
    runAndClose(() => {
      const cur = props.ctx.sessions.current();
      if (cur) {
        props.ctx.layout.side.toggle(cur);
      } else {
        props.ctx.commands.run("review.toggle");
      }
    });

  const toggleTerminal = () =>
    runAndClose(() => {
      props.ctx.commands.run("terminal.toggle");
    });

  const recentKeys = () => props.sessionKeys;
  const focusSession = (key: string) =>
    runAndClose(() => props.ctx.tabs.focus(key));

  return (
    <Show when={props.open}>
      <Show
        when={props.variant === "xp-luna"}
        fallback={
          /* Classic Windows 95 Start Menu */
          <div
            ref={menuRef}
            class="rs-sm rs-sm--w95"
            role="menu"
            aria-label="Windows 95 Start Menu"
          >
            <div class="rs-sm-w95-banner" aria-hidden="true">
              <span class="rs-sm-w95-brand">OpenCode</span>
              <span class="rs-sm-w95-ver">95</span>
            </div>
            <div class="rs-sm-w95-items">
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={openNewSession}
              >
                <MenuIcon kind="new" size={16} />
                <span>New Session</span>
              </button>
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={openHome}
              >
                <MenuIcon kind="home" size={16} />
                <span>Home</span>
              </button>
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={openSearch}
              >
                <MenuIcon kind="search" size={16} />
                <span>Search Sessions</span>
              </button>
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={openAutomations}
              >
                <MenuIcon kind="automations" size={16} />
                <span>Automations</span>
              </button>

              <Show when={recentKeys().length > 0}>
                <div class="rs-sm-w95-sep" />
                <div class="rs-sm-w95-heading">Open Sessions</div>
                <For each={recentKeys()}>
                  {(key) => (
                    <StartMenuSessionRow
                      tabKey={key}
                      variant="win95-classic"
                      getTab={props.getTab}
                      onSelect={focusSession}
                    />
                  )}
                </For>
              </Show>

              <div class="rs-sm-w95-sep" />
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={toggleSidebar}
              >
                <MenuIcon kind="sidebar" size={16} />
                <span>Toggle Sidebar</span>
              </button>
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={toggleSidePanel}
              >
                <MenuIcon kind="panel" size={16} />
                <span>Toggle Side Panel</span>
              </button>
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={toggleTerminal}
              >
                <MenuIcon kind="terminal" size={16} />
                <span>Toggle Terminal</span>
              </button>

              <div class="rs-sm-w95-sep" />
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={() => runAndClose(() => props.ctx.layout.settings())}
              >
                <MenuIcon kind="settings" size={16} />
                <span>Settings...</span>
              </button>
              <button
                type="button"
                class="rs-sm-w95-item"
                role="menuitem"
                onClick={() => runAndClose(() => props.onPickSkin())}
              >
                <MenuIcon kind="skins" size={16} />
                <span>Retro Skins...</span>
              </button>
            </div>
          </div>
        }
      >
        {/* Pixel-authentic Windows XP Luna 2-Column Start Menu */}
        <div
          ref={menuRef}
          class="rs-sm rs-sm--xp"
          role="menu"
          aria-label="Windows XP Start Menu"
        >
          <div class="rs-sm-xp-header">
            <div class="rs-sm-xp-avatar" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 36 36">
                <defs>
                  <linearGradient id="rsXpAvSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#69B7FF" />
                    <stop offset="62%" stop-color="#B9E1FF" />
                    <stop offset="100%" stop-color="#DDF2FF" />
                  </linearGradient>
                  <linearGradient id="rsXpAvHill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#7FD048" />
                    <stop offset="100%" stop-color="#2D8B22" />
                  </linearGradient>
                </defs>
                <rect width="36" height="36" fill="url(#rsXpAvSky)" />
                <path
                  d="M0 24 Q11 17 20 22 T36 20 L36 36 L0 36 Z"
                  fill="url(#rsXpAvHill)"
                />
                <rect
                  x="8"
                  y="8"
                  width="20"
                  height="15"
                  rx="2"
                  fill="#18263C"
                  stroke="#FFFFFF"
                  stroke-width="1.5"
                />
                <path
                  d="M12.5 13L16 15.6L12.5 18.2"
                  fill="none"
                  stroke="#5BF07E"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <line
                  x1="17.5"
                  y1="18.2"
                  x2="22.5"
                  y2="18.2"
                  stroke="#FFFFFF"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <div class="rs-sm-xp-user">
              <span class="rs-sm-xp-username">OpenCode</span>
              <span class="rs-sm-xp-sub">{props.workspaceName}</span>
            </div>
          </div>
          <div class="rs-sm-xp-orange-rule" aria-hidden="true" />

          <div class="rs-sm-xp-body">
            {/* Left column: Pinned sidebar items + Recent sessions + iconic "All Sessions ▶" bar */}
            <div class="rs-sm-xp-left">
              <div class="rs-sm-xp-left-scroll">
                <button
                  type="button"
                  class="rs-sm-xp-item rs-sm-xp-item--pinned"
                  role="menuitem"
                  onClick={openNewSession}
                >
                  <MenuIcon kind="new" size={28} />
                  <span class="rs-sm-xp-text">
                    <strong>New Session</strong>
                    <small>Start a new chat</small>
                  </span>
                </button>
                <button
                  type="button"
                  class="rs-sm-xp-item rs-sm-xp-item--pinned"
                  role="menuitem"
                  onClick={openHome}
                >
                  <MenuIcon kind="home" size={28} />
                  <span class="rs-sm-xp-text">
                    <strong>Home</strong>
                    <small>Projects &amp; workspaces</small>
                  </span>
                </button>

                <div class="rs-sm-xp-divider" />

                <button
                  type="button"
                  class="rs-sm-xp-item"
                  role="menuitem"
                  onClick={openSearch}
                >
                  <MenuIcon kind="search" size={22} />
                  <span class="rs-sm-label">Search Sessions</span>
                </button>
                <button
                  type="button"
                  class="rs-sm-xp-item"
                  role="menuitem"
                  onClick={openAutomations}
                >
                  <MenuIcon kind="automations" size={22} />
                  <span class="rs-sm-label">Automations</span>
                </button>

                <Show when={recentKeys().length > 0}>
                  <div class="rs-sm-xp-divider" />
                  <For each={recentKeys()}>
                    {(key) => (
                      <StartMenuSessionRow
                        tabKey={key}
                        variant="xp-luna"
                        getTab={props.getTab}
                        onSelect={focusSession}
                      />
                    )}
                  </For>
                </Show>
              </div>

              <div class="rs-sm-xp-allwrap">
                <div class="rs-sm-xp-divider" />
                <button
                  type="button"
                  class="rs-sm-xp-allbtn"
                  role="menuitem"
                  onClick={openSearch}
                >
                  <span>All Sessions</span>
                  <span class="rs-sm-xp-greenarrow" aria-hidden="true">
                    ▶
                  </span>
                </button>
              </div>
            </div>

            {/* Right soft-blue column: iconic XP Places & Control Panel */}
            <div class="rs-sm-xp-right">
              <button
                type="button"
                class="rs-sm-xp-place rs-sm-xp-place--bold"
                role="menuitem"
                onClick={toggleSidebar}
              >
                <MenuIcon kind="sidebar" size={22} />
                <span>Toggle Sidebar</span>
              </button>
              <button
                type="button"
                class="rs-sm-xp-place rs-sm-xp-place--bold"
                role="menuitem"
                onClick={toggleSidePanel}
              >
                <MenuIcon kind="panel" size={22} />
                <span>Side Panel</span>
              </button>
              <button
                type="button"
                class="rs-sm-xp-place rs-sm-xp-place--bold"
                role="menuitem"
                onClick={toggleTerminal}
              >
                <MenuIcon kind="terminal" size={22} />
                <span>Terminal</span>
              </button>

              <div class="rs-sm-xp-right-divider" />

              <button
                type="button"
                class="rs-sm-xp-place"
                role="menuitem"
                onClick={() => runAndClose(() => props.ctx.layout.settings())}
              >
                <MenuIcon kind="settings" size={22} />
                <span>Control Panel</span>
              </button>
              <button
                type="button"
                class="rs-sm-xp-place"
                role="menuitem"
                onClick={() =>
                  runAndClose(() => props.ctx.layout.settings("appearance"))
                }
              >
                <MenuIcon kind="appearance" size={22} />
                <span>Appearance</span>
              </button>
              <button
                type="button"
                class="rs-sm-xp-place"
                role="menuitem"
                onClick={() =>
                  runAndClose(() => props.ctx.layout.settings("shortcuts"))
                }
              >
                <MenuIcon kind="shortcuts" size={22} />
                <span>Shortcuts</span>
              </button>
              <button
                type="button"
                class="rs-sm-xp-place"
                role="menuitem"
                onClick={() => runAndClose(() => props.onOpenSettings())}
              >
                <MenuIcon kind="skins" size={22} />
                <span>Retro Skins</span>
              </button>

              <div class="rs-sm-xp-right-divider" />

              <button
                type="button"
                class="rs-sm-xp-place"
                role="menuitem"
                onClick={() => runAndClose(() => props.onPickSkin())}
              >
                <MenuIcon kind="skins" size={20} />
                <span>Switch Skin...</span>
              </button>
              <button
                type="button"
                class="rs-sm-xp-place"
                role="menuitem"
                onClick={() => runAndClose(() => props.onCycleSkin(1))}
              >
                <MenuIcon kind="next" size={20} />
                <span>Next Skin</span>
              </button>
            </div>
          </div>

          <div class="rs-sm-xp-footer">
            <button
              type="button"
              class="rs-sm-xp-footbtn"
              onClick={() => runAndClose(() => props.onPickSkin())}
            >
              <span
                class="rs-sm-xp-badge rs-sm-xp-badge--amber"
                aria-hidden="true"
              >
                <svg width="13" height="13" viewBox="0 0 16 16">
                  <circle
                    cx="6"
                    cy="7"
                    r="3.5"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-width="2"
                  />
                  <path
                    d="M8.8 9.2L14 14.2M11.5 11.8L13.5 9.8"
                    stroke="#FFFFFF"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </span>
              <span>Switch Skin</span>
            </button>
            <button
              type="button"
              class="rs-sm-xp-footbtn"
              onClick={() => runAndClose(() => props.ctx.layout.settings())}
            >
              <span
                class="rs-sm-xp-badge rs-sm-xp-badge--red"
                aria-hidden="true"
              >
                <svg width="13" height="13" viewBox="0 0 16 16">
                  <path
                    d="M8 2.5v5"
                    stroke="#FFFFFF"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                  <path
                    d="M4.6 4.8a5 5 0 1 0 6.8 0"
                    fill="none"
                    stroke="#FFFFFF"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </span>
              <span>Settings</span>
            </button>
          </div>
        </div>
      </Show>
    </Show>
  );
}
