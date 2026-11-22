import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FPS, PAD_START, theme } from "./theme";
import type { CaptionLine } from "./script";
import type { SceneTiming } from "./timeline";

// Bilingual subtitles: English (spoken) on top, Chinese below.
export const Captions: React.FC<{ lines: CaptionLine[]; timing: SceneTiming }> = ({
  lines,
  timing,
}) => {
  const frame = useCurrentFrame();
  const t = (frame - PAD_START) / FPS;
  const idx = timing.captions.findIndex((c, i) => {
    const next = timing.captions[i + 1];
    return t >= c.start - 0.1 && (next ? t < next.start - 0.1 : true);
  });
  if (idx < 0) return null;
  const cue = timing.captions[idx];
  const line = lines[idx];
  const local = (t - cue.start) * FPS;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}>
      <div
        style={{
          maxWidth: 1500,
          padding: "18px 36px",
          borderRadius: 14,
          backgroundColor: "rgba(5,5,5,0.72)",
          textAlign: "center",
          opacity: interpolate(local, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(local, [0, 8], ["0px 12px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ fontFamily: theme.body, fontSize: 40, fontWeight: 500, color: theme.fg, lineHeight: 1.3 }}>
          {line.en}
        </div>
        <div style={{ fontFamily: theme.body, fontSize: 34, color: theme.accent, marginTop: 6, lineHeight: 1.3 }}>
          {line.zh}
        </div>
      </div>
    </AbsoluteFill>
  );
};
