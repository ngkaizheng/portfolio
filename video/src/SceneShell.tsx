import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Captions } from "./Captions";
import { SCENES } from "./script";
import { PAD_START, theme } from "./theme";
import { sceneTiming } from "./timeline";

// Wraps a scene's visuals with its voiceover, captions and a section tag.
export const SceneShell: React.FC<{ id: string; tag: string; children: React.ReactNode }> = ({
  id,
  tag,
  children,
}) => {
  const timing = sceneTiming(id);
  const script = SCENES.find((s) => s.id === id)!;
  return (
    <AbsoluteFill>
      <Sequence from={PAD_START} layout="none">
        <Audio src={staticFile(timing.file)} />
      </Sequence>
      <AbsoluteFill style={{ padding: "100px 140px 260px" }}>{children}</AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 140,
          fontFamily: theme.mono,
          fontSize: 24,
          letterSpacing: 4,
          color: theme.dim,
          textTransform: "uppercase",
        }}
      >
        <span style={{ color: theme.accent }}>●</span> {tag}
      </div>
      <Captions lines={script.lines} timing={timing} />
    </AbsoluteFill>
  );
};
