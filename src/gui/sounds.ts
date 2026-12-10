import type { SoundKind } from "./contract.js";
import { SOUND_DATA_URIS } from "./sound-assets.js";
import type { ActiveSkinId, SkinId } from "./skins/types.js";

/**
 * Exact mid-stream base64 slices from OpenCode's Vite-inlined notification sounds
 * so we only intercept OpenCode's own chimes and pass unrelated media through untouched.
 */
const ERROR_B64_SIGNATURES = new Set([
  "mZg9v2/b7hH2fr9/0v4v9X/9z7/b7/Y+", // nope-01
  "mZg9v2/b9eeL8+a/Bl//3D7v1D29f9nX", // nope-03 (default error)
  "mTQ9D2/b9egff7fjrz+n2B7evxPuNLY8", // nope-04
  "JlSqFJgJCUbb53D8R6p1iwKHZrODOd00", // nope-06
  "lsSuEzVKmSLyUg/VTsMh6IogspTxGU8I", // nope-07
  "cuApbK3rXKZeslKgkfv6995jOA1z1P0f", // nope-09
  "W5wqrutwjiqkVUVd1V4XofefUImy4h27", // nope-10
]);

const PERMISSION_B64_SIGNATURES = new Set([
  "mZg9v2/b9V9vuvLqrz/sfXy+/fGaqfZ9", // staplebops-02 (default permission)
  "mYw9vQil+364rb9fzr3vd9/jet+/4B+n", // staplebops-05 (default question)
  "NMURN2gyuPLiHNjECNLASbEBNrxFA6Ar", // alert-03
  "eRRKlVMkwyQP7DuNBs+7x4MNvcYmIxL3", // alert-09
]);

const AGENT_B64_SIGNATURES = new Set([
  "mZg9vQRIS/b4qKXGvVfv33//ED6gPtof", // staplebops-01 (default agent)
  "pvW7xFWEbaMxriilH03jNA0mpTxTHSHZ", // bip-bop-01
  "q0xGZZAV1xkkobZA5IIAqjETxPtzHL9j", // bip-bop-02
  "CYt6DCyVzqmULK/Y5PF1u2YhjHuqjt8B", // bip-bop-05
  "a61790zmTxvVCb4unP7o+YcGiCCikAoI", // bip-bop-07
  "qqLSklRiSqTniufahQ4AabZaAAAIABM5", // bip-bop-10
  "XaplpsiZaqmaC5/q5dCoDHuGJkuPwKyr", // yup-02
  "jq/Ezxeqf3NbmcOZS8zXrhlPgdU/cNBW", // yup-06
]);

const OPENCODE_CHIME_URL =
  /(?:^|\/)(staplebops|bip-bop|yup|alert|nope)-\d+[^/]*\.aac(?:$|\?)/i;
const OPENCODE_INLINE_AAC = "data:audio/aac;base64,";

export function classifyOpenCodeSound(src: string): SoundKind | undefined {
  if (!src) return undefined;
  const urlMatch = src.match(OPENCODE_CHIME_URL);
  if (urlMatch) {
    const family = urlMatch[1].toLowerCase();
    if (family === "nope") return "error";
    if (family === "alert") return "permission";
    if (/staplebops-0[25]/i.test(src)) return "permission";
    return "agent";
  }
  if (src.startsWith(OPENCODE_INLINE_AAC)) {
    const sig = src.slice(
      OPENCODE_INLINE_AAC.length + 64,
      OPENCODE_INLINE_AAC.length + 96,
    );
    if (ERROR_B64_SIGNATURES.has(sig)) return "error";
    if (PERMISSION_B64_SIGNATURES.has(sig)) return "permission";
    if (AGENT_B64_SIGNATURES.has(sig)) return "agent";
  }
  return undefined;
}

export interface RetroSoundPlayer {
  play(skin: SkinId, kind: SoundKind): Promise<void>;
  installInterceptor(
    getState: () => { readonly enabled: boolean; readonly skin: SkinId },
  ): () => void;
}

export function createRetroSoundPlayer(): RetroSoundPlayer {
  const ownAudios = new WeakSet<HTMLMediaElement>();
  let originalPlay: typeof HTMLMediaElement.prototype.play | undefined;

  const play = (skin: SkinId, kind: SoundKind): Promise<void> => {
    if (skin === "none" || typeof Audio === "undefined") {
      return Promise.resolve();
    }
    const uri = SOUND_DATA_URIS[`${skin as ActiveSkinId}--${kind}`];
    if (!uri) return Promise.resolve();
    const audio = new Audio(uri);
    ownAudios.add(audio);
    const runner = originalPlay ?? HTMLMediaElement.prototype.play;
    return Promise.resolve(runner.call(audio));
  };

  const installInterceptor = (
    getState: () => { readonly enabled: boolean; readonly skin: SkinId },
  ) => {
    if (typeof HTMLMediaElement === "undefined") return () => {};
    const orig = HTMLMediaElement.prototype.play;
    originalPlay = orig;

    const patchedPlay = function patchedPlay(this: HTMLMediaElement) {
      if (!ownAudios.has(this)) {
        const state = getState();
        if (state.enabled && state.skin !== "none") {
          const src = this.currentSrc || this.src || "";
          const kind = classifyOpenCodeSound(src);
          if (kind) {
            return play(state.skin, kind);
          }
        }
      }
      return orig.call(this);
    };

    HTMLMediaElement.prototype.play = patchedPlay;

    return () => {
      // Only restore if another plugin has not wrapped `play` after us.
      if (HTMLMediaElement.prototype.play === patchedPlay) {
        HTMLMediaElement.prototype.play = orig;
      }
      originalPlay = undefined;
    };
  };

  return { play, installInterceptor };
}
