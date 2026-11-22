# Self-intro video (Remotion)

~44s, 1920×1080 @ 30fps self-introduction video with an ElevenLabs English
voiceover and bilingual (EN/ZH) captions. Visuals mirror the portfolio's dark
theme (lime `#d4ff3a` accent, Syne / Inter / JetBrains Mono).

All facts come from `../src/data/content.ts` (AGENTS.md R1).

## Structure

| Path | Purpose |
|---|---|
| `src/script.ts` | Voiceover lines (EN + ZH caption) per scene and the ElevenLabs voice/style settings |
| `scripts/generate-voiceover.mts` | Calls ElevenLabs `with-timestamps`, writes `public/voiceover/*.mp3` and `src/voiceover.json` (durations + caption timings) |
| `src/timeline.ts` | Scene lengths derived from audio duration + padding |
| `src/scenes/*` | One component per scene (Intro, Agents, Delivery, Scale, Outro) |
| `src/SelfIntro.tsx` | Main composition: background + scenes joined with fades |

## Commands

```bash
npm i
ELEVENLABS_API_KEY=... npm run voiceover   # regenerate audio after editing src/script.ts
npm run dev                                # Remotion Studio
npx remotion render SelfIntro out/SelfIntro.mp4
```

## Changing the voice style

Edit `VOICE` in `src/script.ts`: `voiceId` (pick from your ElevenLabs voice
library), `modelId`, and `settings` (`stability` lower = more expressive,
`style` = exaggeration, `speed`). Re-run `npm run voiceover`; scene durations
and caption timing follow the new audio automatically.
