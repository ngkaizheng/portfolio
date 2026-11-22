import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SceneShell } from "../SceneShell";
import { theme } from "../theme";
import { count, rise } from "./anim";

const STAGES = ["Analyst", "Planner", "Implementer", "Reviewer"];
const W = 330;
const GAP = 70;

export const AgentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const total = STAGES.length * W + (STAGES.length - 1) * GAP;
  return (
    <SceneShell id="agents" tag="AI agent orchestration">
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "100px 140px 260px", gap: 70 }}>
        <div style={{ position: "relative", width: total, height: 150 }}>
          {/* connector draws left → right */}
          <div
            style={{
              position: "absolute",
              top: 74,
              left: W / 2,
              height: 3,
              width: (total - W) * rise(frame, 20, 90),
              backgroundColor: theme.accent,
            }}
          />
          {/* context packet travelling the pipeline */}
          <div
            style={{
              position: "absolute",
              top: 64,
              left: W / 2 - 12 + (total - W) * ((Math.max(0, frame - 110) % 75) / 75),
              width: 24,
              height: 24,
              borderRadius: 6,
              backgroundColor: theme.accent,
              boxShadow: `0 0 30px ${theme.accent}`,
              opacity: frame > 110 ? 1 : 0,
            }}
          />
          {STAGES.map((s, i) => (
            <div
              key={s}
              style={{
                position: "absolute",
                left: i * (W + GAP),
                width: W,
                height: 150,
                borderRadius: 20,
                border: `2px solid ${theme.line}`,
                backgroundColor: "#0d0d0c",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 8,
                opacity: rise(frame, 10 + i * 22),
                translate: `0px ${(1 - rise(frame, 10 + i * 22)) * 40}px`,
              }}
            >
              <div style={{ fontFamily: theme.mono, fontSize: 24, color: theme.dim }}>0{i + 1}</div>
              <div style={{ fontFamily: theme.display, fontSize: 42, fontWeight: 700, color: theme.fg }}>{s}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: -30,
            fontFamily: theme.mono,
            fontSize: 26,
            color: theme.dim,
            opacity: interpolate(frame, [130, 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          each agent receives only the context it needs
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 36, opacity: rise(frame, 200) }}>
          <div style={{ fontFamily: theme.display, fontWeight: 800, fontSize: 200, color: theme.accent, lineHeight: 1 }}>
            {count(frame, 200, 50, 60)}%
          </div>
          <div style={{ fontFamily: theme.body, fontSize: 52, color: theme.fg, maxWidth: 520, lineHeight: 1.15 }}>
            team productivity boost
          </div>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
