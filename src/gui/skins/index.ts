import { aimClassicSkin } from "./aim-classic.js";
import { amberCrtSkin } from "./amber-crt.js";
import { macosAquaSkin } from "./macos-aqua.js";
import { macosBrushedMetalSkin } from "./macos-brushed-metal.js";
import { macos9PlatinumSkin } from "./macos9-platinum.js";
import { nextstepSkin } from "./nextstep.js";
import { buildTokenCss, expandRightmostIs } from "./tokens.js";
import type {
  ActiveSkinId,
  SkinCssOptions,
  SkinDefinition,
  SkinId,
} from "./types.js";
import { win95ClassicSkin } from "./win95-classic.js";
import { winampClassicSkin } from "./winamp-classic.js";
import { xpLunaSkin } from "./xp-luna.js";

export const SKINS: readonly SkinDefinition[] = [
  xpLunaSkin,
  macosAquaSkin,
  macosBrushedMetalSkin,
  aimClassicSkin,
  win95ClassicSkin,
  macos9PlatinumSkin,
  winampClassicSkin,
  nextstepSkin,
  amberCrtSkin,
];

const SKIN_MAP = new Map<ActiveSkinId, SkinDefinition>(
  SKINS.map((s) => [s.id, s]),
);

export function getSkin(id: SkinId): SkinDefinition | undefined {
  if (id === "none") return undefined;
  return SKIN_MAP.get(id);
}

export function resolveSkinQuery(raw: string): SkinId | undefined {
  const q = raw.trim().toLowerCase();
  if (!q) return undefined;
  if (q === "off" || q === "none" || q === "default" || q === "reset")
    return "none";
  for (const skin of SKINS) {
    if (
      skin.id === q ||
      skin.shortName.toLowerCase() === q ||
      skin.name.toLowerCase() === q
    ) {
      return skin.id;
    }
    if (skin.aliases.includes(q)) return skin.id;
  }
  for (const skin of SKINS) {
    if (
      skin.id.includes(q) ||
      skin.name.toLowerCase().includes(q) ||
      skin.aliases.some((alias) => alias.includes(q))
    ) {
      return skin.id;
    }
  }
  return undefined;
}

export function nextSkinId(
  current: SkinId,
  direction: 1 | -1 = 1,
): ActiveSkinId {
  const idx = SKINS.findIndex((s) => s.id === current);
  if (idx === -1) return SKINS[0].id;
  const next = (idx + direction + SKINS.length) % SKINS.length;
  return SKINS[next].id;
}

export function buildSkinCss(
  id: SkinId,
  options: SkinCssOptions,
): string | undefined {
  const skin = getSkin(id);
  if (!skin) return undefined;
  const root = `:root:root[data-retro-skin="${skin.id}"]`;
  return expandRightmostIs(
    `${buildTokenCss(root, skin.palette, options)}\n\n${skin.buildChromeCss(root, options)}`,
  );
}

export type {
  ActiveSkinId,
  SkinCssOptions,
  SkinDefinition,
  SkinId,
  SkinPrefs,
} from "./types.js";
