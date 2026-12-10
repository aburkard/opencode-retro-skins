import { Schema } from "effect";
import { Ipc } from "@opencode/plugin/gui";

export const SOUND_KINDS = ["agent", "permission", "error"] as const;
export type SoundKind = (typeof SOUND_KINDS)[number];

export const RetroHostIpc = Ipc.define({
  id: "retro-skins.host",
  methods: {
    setNativeHidden: {
      input: Schema.Boolean,
      output: Schema.Boolean,
    },
    windowAction: {
      input: Schema.Literals(["close", "minimize", "maximize"]),
    },
  },
});

export const RetroWindowSurfaceIpc = Ipc.define({
  id: "retro-skins.surface",
  methods: {
    setBackgroundColor: {
      input: Schema.NullOr(Schema.String),
      output: Schema.Boolean,
    },
  },
});
