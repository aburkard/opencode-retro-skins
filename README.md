# opencode-retro-skins

Classic OS and app skins for [OpenCode Desktop](https://opencode.ai/) (V2). Swaps out the chrome, fonts, window buttons, bottom bar, and notification sounds with instant live switching and no restart.

![Mac OS X Brushed Metal skin](assets/macos-brushed-metal.png)

![Windows XP Luna skin](assets/xp-luna.png)

## All 9 skins

<table>
  <tr>
    <td width="50%">
      <img src="assets/macos-aqua.png" alt="Mac OS X Aqua skin" /><br />
      <sub><strong>Mac OS X — Aqua (2002)</strong> · Jaguar pinstripes, blue gel pills, Finder status bar</sub>
    </td>
    <td width="50%">
      <img src="assets/win95-classic.png" alt="Windows 95 Classic skin" /><br />
      <sub><strong>Windows 95 (1995)</strong> · 2px bevels, navy titlebar, working Start menu &amp; taskbar</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="assets/macos9-platinum.png" alt="Mac OS 9 Platinum skin" /><br />
      <sub><strong>Mac OS 9 — Platinum (1999)</strong> · 6-line title ridges, square window boxes, grow-box footer</sub>
    </td>
    <td width="50%">
      <img src="assets/aim-classic.png" alt="AIM Classic skin" /><br />
      <sub><strong>AIM Classic (2000)</strong> · Win2K chrome, Buddy List sidebar, red <code>You:</code> / blue <code>OpenCode:</code> chat</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="assets/winamp-classic.png" alt="Winamp Classic skin" /><br />
      <sub><strong>Winamp 2.x (1999)</strong> · Dark steel bevels, green playlist LCD, transport &amp; EQ bar</sub>
    </td>
    <td width="50%">
      <img src="assets/nextstep.png" alt="NeXTSTEP 3.3 skin" /><br />
      <sub><strong>NeXTSTEP 3.3 (1993)</strong> · Strict 4-shade grayscale, black titlebar, notched resize bar</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="assets/amber-crt.png" alt="VT220 Amber CRT skin" width="75%" /><br />
      <sub><strong>VT220 — Amber CRT (1983)</strong> · P3 amber phosphor, toggleable scanlines, terminal status line</sub>
    </td>
  </tr>
</table>

Each skin sticks to what the original OS or app actually put on screen: Windows XP and Windows 95 get working Start menus and grouped open-session taskbars, Brushed Metal gets the recessed iTunes 4 olive LCD pill and Panther splitter dimples, Aqua and Mac OS 9 get slim Finder status bars with corner resize grips, NeXTSTEP gets its notched resize bar, and Winamp gets its transport/EQ strip.

## Install

Clone directly into your OpenCode plugins folder. The built `dist/gui-experimental.cjs` bundle is checked in, so you don't need Node or a build step:

```bash
git clone https://github.com/aburkard/opencode-retro-skins ~/.config/opencode/plugins/opencode-retro-skins
```

OpenCode Desktop picks up plugins in `~/.config/opencode/plugins/` automatically (reload or restart once if it's already open).

If you'd rather keep the repo somewhere else, add its path to `plugins` in `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "plugins": ["/path/to/opencode-retro-skins"]
}
```

To update later:

```bash
git -C ~/.config/opencode/plugins/opencode-retro-skins pull
```

## Usage

- **Slash command:** `/skin` opens a picker, or jump straight to one with `/skin metal`, `/skin xp`, `/skin aqua`, `/skin win95`, `/skin macos9`, `/skin aim`, `/skin winamp`, `/skin nextstep`, `/skin crt`, or `/skin off`.
- **Settings → Retro Skins:** visual gallery plus toggles for custom window buttons (replaces macOS traffic lights), bottom chrome, retro system fonts, CRT scanlines, and notification sounds (with preview buttons).
- **Command Palette:** `Switch Retro Skin...`, `Next Retro Skin`, or `Skin: ...`.

## Development

Requires Node.js 20+.

```bash
npm install
npm run typecheck
npm run build
```

When cloned inside `~/.config/opencode/plugins/`, `npm run build` (or `npm run watch`) hot-reloads straight into OpenCode Desktop.

## Notes

- Targets OpenCode Desktop V2 (`@opencode/plugin` 2.4.x). The GUI plugin API (`./gui-experimental`) is still experimental in OpenCode and may change between Desktop releases.
- Classic OS notification chimes are bundled inline in `src/gui/sound-assets.ts` and can be turned off in Settings → Retro Skins.
