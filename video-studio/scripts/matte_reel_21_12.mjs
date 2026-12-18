import { registerMediabunnyServer } from "@mediabunny/server";
import {
  canUseVideoMatting,
  disposeVideoMattingModel,
  downloadVideoMattingModel,
  separateVideoLayers,
} from "@remotion/video-matting";
import { writeFile } from "node:fs/promises";
import path from "node:path";

registerMediabunnyServer();

const model = "modnet";
const support = await canUseVideoMatting({ model });
console.log("canUseVideoMatting:", JSON.stringify(support));

if (!support.supported) {
  console.error("Video matting unsupported:", support.detailedReason);
  process.exit(2);
}

console.log("Downloading model:", model);
await downloadVideoMattingModel({
  model,
  onProgress: (p) => {
    if (p.progress !== null && Math.round(p.progress * 100) % 25 === 0) {
      console.log(`Download: ${Math.round(p.progress * 100)}%`);
    }
  },
});

const inputPath = path.resolve("public/reel-21-12-mega-da-virada.mp4");
const fgOutPath = path.resolve("public/reel-21-12-foreground.webm");

console.log("Separating video layers from:", inputPath);
let lastPct = -1;
const result = await separateVideoLayers({
  src: inputPath,
  model,
  audio: "foreground",
  onProgress: (p) => {
    if (p.stage === "processing") {
      const pct = Math.floor(p.progress * 100);
      if (pct >= lastPct + 10) {
        lastPct = pct;
        console.log(
          `Matting progress: ${pct}% (${p.processedFrames} frames)`,
        );
      }
    } else {
      console.log("Finalizing WebM...");
    }
  },
});

const fgBlob = await result.foreground.getBlob();
const fgBuffer = Buffer.from(await fgBlob.arrayBuffer());
await writeFile(fgOutPath, fgBuffer);
console.log(
  `Saved foreground WebM: ${fgOutPath} (${(fgBuffer.length / 1024 / 1024).toFixed(2)} MB, ${result.processedFrames} frames)`,
);

await result[Symbol.asyncDispose]();
await disposeVideoMattingModel({ model });
console.log("Done!");
