import { mkdirSync, writeFileSync } from "node:fs";

// A reusable-character AI video formula: train once, freeze the look, reuse forever.
// One LoRA, one frozen workflow, one voice: the character survives 30 scenes unchanged.
const ENTRY = `For a character you will reuse in 30 or more scenes, train her once instead of describing her 30 times. 1) Make 20 images: 6 face, 8 half body, 6 full body, mixed angles, plain backgrounds. Caption each with one trigger word, e.g. "mirakid". 2) Train a Flux LoRA: 1,500 steps, rank 16. 3) In ComfyUI save ONE workflow and never edit it: Flux dev, LoRA strength 0.9, 28 steps, guidance 3.5, seed 77031, 1344x768. Prompt: "mirakid, [ACTION], [PLACE], flat cel shading, teal and orange, 35mm". The last three items are your look. Type them once and freeze them. 4) Image-to-video with Wan 2.2 in the same ComfyUI, 81 frames at 16 fps, prompt = motion only. 5) Sound: one ElevenLabs voice plus one 90-second music bed, mixed to -14 LUFS in DaVinci Resolve. Save the workflow JSON inside the project folder. In six months that file is the only thing that remembers her face, so back it up.`;

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
