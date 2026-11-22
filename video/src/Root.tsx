import "@fontsource-variable/syne";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import { Composition, Folder } from "remotion";
import { SelfIntro } from "./SelfIntro";
import { AgentsScene } from "./scenes/AgentsScene";
import { DeliveryScene } from "./scenes/DeliveryScene";
import { IntroScene } from "./scenes/IntroScene";
import { OutroScene } from "./scenes/OutroScene";
import { ScaleScene } from "./scenes/ScaleScene";
import { FPS } from "./theme";
import { sceneFrames, totalFrames } from "./timeline";

const size = { fps: FPS, width: 1920, height: 1080 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SelfIntro" component={SelfIntro} durationInFrames={totalFrames()} {...size} />
    <Folder name="Scenes">
      <Composition id="Intro" component={IntroScene} durationInFrames={sceneFrames("intro")} {...size} />
      <Composition id="Agents" component={AgentsScene} durationInFrames={sceneFrames("agents")} {...size} />
      <Composition id="Delivery" component={DeliveryScene} durationInFrames={sceneFrames("delivery")} {...size} />
      <Composition id="Scale" component={ScaleScene} durationInFrames={sceneFrames("scale")} {...size} />
      <Composition id="Outro" component={OutroScene} durationInFrames={sceneFrames("outro")} {...size} />
    </Folder>
  </>
);
