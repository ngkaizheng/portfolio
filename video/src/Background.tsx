import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { theme } from "./theme";

const DOTS = new Array(70).fill(0).map((_, i) => ({
  x: random(`x${i}`) * 1920,
  y: random(`y${i}`) * 1080,
  r: 1 + random(`r${i}`) * 2.2,
  speed: 0.15 + random(`s${i}`) * 0.5,
  phase: random(`p${i}`) * Math.PI * 2,
}));

// Decorative grid + slow particle drift, a flat nod to the site's WebGL swarm.
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${theme.line} 1px, transparent 1px), linear-gradient(90deg, ${theme.line} 1px, transparent 1px)`,
          backgroundSize: "120px 120px",
          backgroundPosition: `${-frame * 0.4}px ${-frame * 0.4}px`,
          opacity: 0.35,
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {DOTS.map((d, i) => (
          <circle
            key={i}
            cx={(d.x + frame * d.speed) % 1920}
            cy={d.y + Math.sin(frame / 40 + d.phase) * 14}
            r={d.r}
            fill={i % 9 === 0 ? theme.accent : theme.fg}
            opacity={interpolate(Math.sin(frame / 30 + d.phase), [-1, 1], [0.08, 0.4])}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
