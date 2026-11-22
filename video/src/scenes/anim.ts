import { Easing, interpolate } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);

// Small helpers shared by scenes: 0→1 progress for a window of frames.
export const rise = (frame: number, start: number, len = 18) =>
  interpolate(frame, [start, start + len], [0, 1], { ...clamp, easing: out });

export const count = (frame: number, start: number, len: number, to: number) =>
  Math.round(interpolate(frame, [start, start + len], [0, to], { ...clamp, easing: out }));
