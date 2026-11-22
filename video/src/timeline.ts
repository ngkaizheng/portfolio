import voiceover from "./voiceover.json";
import { FPS, PAD_END, PAD_START, TRANSITION } from "./theme";

export type SceneTiming = (typeof voiceover)[number];

export const sceneTiming = (id: string): SceneTiming => {
  const s = voiceover.find((v) => v.id === id);
  if (!s) throw new Error(`No voiceover for scene "${id}"`);
  return s;
};

export const sceneFrames = (id: string) =>
  Math.ceil(sceneTiming(id).durationInSeconds * FPS) + PAD_START + PAD_END;

export const totalFrames = () =>
  voiceover.reduce((sum, s) => sum + sceneFrames(s.id), 0) -
  TRANSITION * (voiceover.length - 1);
