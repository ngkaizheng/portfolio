import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill } from "remotion";
import { Background } from "./Background";
import { AgentsScene } from "./scenes/AgentsScene";
import { DeliveryScene } from "./scenes/DeliveryScene";
import { IntroScene } from "./scenes/IntroScene";
import { OutroScene } from "./scenes/OutroScene";
import { ScaleScene } from "./scenes/ScaleScene";
import { TRANSITION } from "./theme";
import { sceneFrames } from "./timeline";

const SCENES = [
  { id: "intro", name: "Intro", C: IntroScene },
  { id: "agents", name: "AI Agents", C: AgentsScene },
  { id: "delivery", name: "Delivery", C: DeliveryScene },
  { id: "scale", name: "Scale", C: ScaleScene },
  { id: "outro", name: "Outro", C: OutroScene },
];

export const SelfIntro: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <TransitionSeries>
      {SCENES.flatMap(({ id, name, C }, i) => [
        ...(i > 0
          ? [<TransitionSeries.Transition key={`t-${id}`} presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />]
          : []),
        <TransitionSeries.Sequence key={id} name={name} durationInFrames={sceneFrames(id)}>
          <C />
        </TransitionSeries.Sequence>,
      ])}
    </TransitionSeries>
  </AbsoluteFill>
);
