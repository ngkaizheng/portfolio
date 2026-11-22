import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { SceneShell } from "../SceneShell";
import { theme } from "../theme";
import { rise } from "./anim";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const route = rise(frame, 10, 60);
  return (
    <SceneShell id="outro" tag="Next stop">
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "100px 140px 260px", gap: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <div style={{ fontFamily: theme.display, fontSize: 80, fontWeight: 700, color: theme.fg }}>Johor</div>
          <svg width={460} height={80}>
            <line x1={10} y1={40} x2={450} y2={40} stroke={theme.line} strokeWidth={4} strokeDasharray="10 12" />
            <line x1={10} y1={40} x2={10 + 440 * route} y2={40} stroke={theme.accent} strokeWidth={4} />
            <circle cx={10 + 440 * route} cy={40} r={12} fill={theme.accent} />
          </svg>
          <div style={{ fontFamily: theme.display, fontSize: 80, fontWeight: 700, color: theme.accent, opacity: interpolate(route, [0.8, 1], [0.3, 1]) }}>
            Singapore
          </div>
        </div>
        <div
          style={{
            fontFamily: theme.display,
            fontWeight: 800,
            fontSize: 120,
            color: theme.fg,
            opacity: rise(frame, 90),
            translate: `0px ${(1 - rise(frame, 90)) * 30}px`,
          }}
        >
          Let&apos;s build.
        </div>
        <div style={{ display: "flex", gap: 50, fontFamily: theme.mono, fontSize: 32, color: theme.dim, opacity: rise(frame, 110) }}>
          <span>github.com/ngkaizheng</span>
          <span>linkedin.com/in/kai-zheng-ng-tech</span>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};
