import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const focusin = path.resolve("../focusin");
const captures = process.env.FOCUSIN_CAPTURES ?? path.join(focusin, ".build-local/orbit-qa");
const output = path.resolve("public/images/focusin");
const sources = {
  "focusin-loop-hero": path.join(focusin, "docs/evidence/orbit/focusin.png"),
  "loop-focus": path.join(captures, "light-focusing.png"),
  "loop-due": path.join(captures, "light-break-due.png"),
  "loop-reset": path.join(captures, "dark-breaking.png"),
};

await fs.mkdir(output, { recursive: true });
await Promise.all(Object.values(sources).map(source => fs.access(source)));
for (const [name, source] of Object.entries(sources)) {
  const { width, height } = await sharp(source)
    .webp({ quality: 94, smartSubsample: true })
    .toFile(path.join(output, name + ".webp"));
  console.log(name, width, height);
}
