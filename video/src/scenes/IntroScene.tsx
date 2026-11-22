import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneShell } from "../SceneShell";
import { theme } from "../theme";
import { rise } from "./anim";

const STACK = [".NET", "React", "Azure"];

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell id="intro" tag="Hello">
      <AbsoluteFill style={{ justifyContent: "center", padding: "100px 140px 260px" }}>
        {["NG KAI", "ZHENG"].map((word, i) => (
          <div key={word} style={{ overflow: "hidden", height: 210 }}>
            <div
              style={{
                fontFamily: theme.display,
                fontWeight: 800,
                fontSize: 220,
                lineHeight: 0.95,
                letterSpacing: -6,
                color: i === 1 ? theme.accent : theme.fg,
                translate: `0px ${(1 - rise(frame, 4 + i * 6, 24)) * 220}px`,
              }}
            >
              {word}
            </div>
          </div>
        ))}
        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: rise(frame, 50),
            translate: `0px ${(1 - rise(frame, 50)) * 20}px`,
          }}
        >
          <div style={{ fontFamily: theme.mono, fontSize: 40, color: theme.fg }}>
            Full-Stack Software Engineer
          </div>
          {STACK.map((s, i) => (
            <div
              key={s}
              style={{
                fontFamily: theme.mono,
                fontSize: 30,
                padding: "8px 22px",
                borderRadius: 999,
                border: `2px solid ${theme.accent}`,
                color: theme.accent,
                opacity: rise(frame, 80 + i * 10),
                scale: 0.8 + 0.2 * rise(frame, 80 + i * 10),
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
