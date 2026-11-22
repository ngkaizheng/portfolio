// Generates one MP3 per scene with ElevenLabs and writes caption timings.
// Usage: ELEVENLABS_API_KEY=... npm run voiceover
import { mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { SCENES, VOICE } from "../src/script.ts";

const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error("Set ELEVENLABS_API_KEY");
  process.exit(1);
}

type Alignment = {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
};

const outDir = "public/voiceover";
mkdirSync(outDir, { recursive: true });

const manifest: {
  id: string;
  file: string;
  durationInSeconds: number;
  captions: { start: number; end: number }[];
}[] = [];

for (const scene of SCENES) {
  const text = scene.lines.map((l) => l.en).join(" ");
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE.voiceId}/with-timestamps?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        model_id: VOICE.modelId,
        voice_settings: VOICE.settings,
      }),
    },
  );
  if (!res.ok) {
    throw new Error(`${scene.id}: ${res.status} ${await res.text()}`);
  }
  const json = (await res.json()) as {
    audio_base64: string;
    alignment: Alignment;
  };
  const file = `${outDir}/${scene.id}.mp3`;
  writeFileSync(file, Buffer.from(json.audio_base64, "base64"));

  const durationInSeconds = Number(
    execFileSync("ffprobe", [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=nw=1:nk=1",
      file,
    ]).toString(),
  );

  // Map each caption line to its character span in the joined text.
  const a = json.alignment;
  const captions: { start: number; end: number }[] = [];
  let offset = 0;
  for (const line of scene.lines) {
    const first = offset;
    const last = offset + line.en.length - 1;
    captions.push({
      start: a.character_start_times_seconds[first],
      end: a.character_end_times_seconds[last],
    });
    offset += line.en.length + 1;
  }

  manifest.push({ id: scene.id, file: `voiceover/${scene.id}.mp3`, durationInSeconds, captions });
  console.log(`${scene.id}: ${durationInSeconds.toFixed(2)}s`);
}

writeFileSync("src/voiceover.json", JSON.stringify(manifest, null, 2) + "\n");
