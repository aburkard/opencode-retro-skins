import { Schema } from "effect";
import { Plugin, Store } from "@opencode/plugin/gui";
import { SKIN_IDS, type SkinPrefs } from "./skins/types.js";
import retroIcon from "./icons/retro.svg?raw";

const DEFAULT_PREFS: SkinPrefs = {
  skin: "xp-luna",
  showTaskbar: true,
  showTitlebarButton: true,
  customWindowControls: true,
  useRetroFonts: true,
  playSounds: true,
  crtScanlines: true,
};

export const definition = Plugin.define({
  icons: {
    retro: retroIcon,
  },
  stores: {
    prefs: Store.global(
      Schema.Struct({
        skin: Schema.Literals([...SKIN_IDS]),
        showTaskbar: Schema.Boolean,
        showTitlebarButton: Schema.Boolean,
        customWindowControls: Schema.Boolean,
        useRetroFonts: Schema.Boolean,
        playSounds: Schema.Boolean,
        crtScanlines: Schema.Boolean,
      }),
      DEFAULT_PREFS,
    ),
  },
  i18n: {
    en: {
      "plugin.title": "Retro Skins",
      "plugin.description":
        "Transform OpenCode Desktop with pixel-accurate classic OS and Y2K app skins.",
      "group.title": "Retro Skins",
      "command.pick": "Switch Retro Skin...",
      "command.next": "Next Retro Skin",
      "command.off": "Turn Off Retro Skin (Default UI)",
      "command.settings": "Open Retro Skins Settings",
      "command.slash.desc":
        "Switch OpenCode Desktop retro skin (xp, aqua, metal, aim, win95, macos9, winamp, nextstep, crt, off)",
      "picker.title": "Choose a Retro Skin",
      "picker.placeholder":
        "Search skins (XP, Aqua, Brushed Metal, AIM, Win95, Mac OS 9, Winamp, NeXTSTEP, CRT...)",
      "settings.section.skins": "Skin Gallery",
      "settings.section.chrome": "Chrome & Authenticity",
      "settings.windowControls.title":
        "Skin-matched window buttons (replace macOS stoplights)",
      "settings.windowControls.description":
        "Hides the native macOS traffic lights and renders era-accurate Close/Minimize/Maximize buttons for each skin.",
      "settings.taskbar.title": "Retro bottom chrome (taskbar / status bar)",
      "settings.taskbar.description":
        "Shows each OS/app's authentic bottom chrome (XP/Win95 Start taskbar, Aqua status bar, iTunes 4 LCD metal footer, NeXTSTEP resize bar, Winamp transport, VT220 status line).",
      "settings.titlebar.title": "Sidebar / titlebar skin switcher button",
      "settings.titlebar.description":
        "Adds a one-click skin switcher button to the titlebar or sidebar footer.",
      "settings.fonts.title": "Authentic system fonts",
      "settings.fonts.description":
        "Applies era-accurate fonts (Tahoma, Trebuchet MS, Lucida Grande, Geneva, Microsoft Sans Serif, Helvetica, Monaco).",
      "settings.sounds.title": "Authentic OS notification sounds",
      "settings.sounds.description":
        "Replaces OpenCode's default chimes (turn finished, permissions, questions, errors) with real historical sounds from the active skin's OS.",
      "settings.sounds.testAgent": "Turn done",
      "settings.sounds.testPerm": "Alert",
      "settings.sounds.testError": "Error",
      "settings.scanlines.title": "CRT scanlines (VT220 Amber)",
      "settings.scanlines.description":
        "Renders subtle non-blocking phosphor scanlines when using the VT220 Amber CRT skin.",
      "toast.switched": "Skin: {{name}}",
      "toast.off": "Retro skin turned off",
      "toast.unknown":
        'Unknown skin "{{query}}". Try: xp, aqua, metal, aim, win95, macos9, winamp, nextstep, crt, off.',
    },
  },
});
