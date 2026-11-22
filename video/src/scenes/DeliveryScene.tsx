import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SceneShell } from "../SceneShell";
import { theme } from "../theme";
import { rise } from "./anim";

const FULL = 1300;

const Bar: React.FC<{ label: string; value: string; width: number; color: string; progress: number }> = ({
  label,
  value,
  width,
  color,
  progress,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", width: FULL, fontFamily: theme.mono, fontSize: 30, color: theme.dim }}>
      <span>{label}</span>
      <span style={{ color, opacity: progress }}>{value} / module</span>
    </div>
    <div style={{ width: FULL, height: 70, borderRadius: 14, backgroundColor: "#121211" }}>
      <div style={{ width: width * progress, height: 70, borderRadius: 14, backgroundColor: color }} />
    </div>
  </div>
);

export const DeliveryScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell id="delivery" tag="Spec-driven delivery">
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "100px 140px 260px", gap: 44 }}>
        <Bar label="Projected" value="2 weeks" width={FULL} color={theme.dim} progress={rise(frame, 10, 50)} />
        <Bar label="Delivered" value="1 week" width={FULL / 2} color={theme.accent} progress={rise(frame, 60, 40)} />
        <div
          style={{
            alignSelf: "flex-start",
            marginLeft: 170,
            marginTop: 20,
            fontFamily: theme.display,
            fontWeight: 800,
            fontSize: 78,
            whiteSpace: "nowrap",
            color: theme.fg,
            opacity: rise(frame, 150),
            translate: `0px ${(1 - rise(frame, 150)) * 30}px`,
          }}
        >
          <span style={{ color: theme.accent }}>50%</span> shorter lead time
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
