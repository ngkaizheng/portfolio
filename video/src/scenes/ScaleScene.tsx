import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneShell } from "../SceneShell";
import { theme } from "../theme";
import { count, rise } from "./anim";

const MODULES = ["Recruitment", "Onboarding", "OKR Management"];
const FLOWS = ["Sequential", "Parallel", "Percentage"];

const Chip: React.FC<{ text: string; p: number; accent?: boolean }> = ({ text, p, accent }) => (
  <div
    style={{
      fontFamily: theme.mono,
      fontSize: 26,
      padding: "12px 22px",
      borderRadius: 14,
      border: `2px solid ${accent ? theme.accent : theme.line}`,
      color: accent ? theme.accent : theme.fg,
      backgroundColor: "#0d0d0c",
      opacity: p,
      translate: `${(1 - p) * 30}px 0px`,
    }}
  >
    {text}
  </div>
);

export const ScaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell id="scale" tag="Enterprise scale">
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "100px 140px 260px", gap: 90 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: theme.display, fontWeight: 800, fontSize: 160, color: theme.accent, lineHeight: 1 }}>
            {count(frame, 20, 70, 7000).toLocaleString("en-US")}+
          </div>
          <div style={{ fontFamily: theme.body, fontSize: 48, color: theme.fg, opacity: rise(frame, 40) }}>
            internal users · Maybank group
          </div>
          <div style={{ fontFamily: theme.mono, fontSize: 28, color: theme.dim, marginTop: 14, opacity: rise(frame, 60) }}>
            4-person team · full SDLC
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontFamily: theme.mono, fontSize: 24, color: theme.dim, letterSpacing: 3 }}>HRMS MODULES</div>
          {MODULES.map((m, i) => (
            <Chip key={m} text={m} p={rise(frame, 70 + i * 12)} />
          ))}
          <div style={{ fontFamily: theme.mono, fontSize: 24, color: theme.dim, letterSpacing: 3, marginTop: 24, opacity: rise(frame, 200) }}>
            WORKFLOW ENGINE · 100% AUDITABLE
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {FLOWS.map((f, i) => (
              <Chip key={f} text={f} p={rise(frame, 210 + i * 12)} accent />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
