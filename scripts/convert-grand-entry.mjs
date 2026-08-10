import sharp from "sharp";
import { mkdir } from "node:fs/promises";

// Full-resolution source lives outside public/ so it is never served or
// deployed — only the generated derivatives below ship with the site.
// assets-src/ is git-ignored; keep a backup of the original elsewhere.
const SRC = "assets-src/grandentry2.JPEG";
const OUT_DIR = "public/images/grand-entry";

await mkdir(OUT_DIR, { recursive: true });

const widths = [768, 1280, 1920, 2560];
const tasks = [];

for (const w of widths) {
  tasks.push(
    sharp(SRC)
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 55, effort: 5 })
      .toFile(`${OUT_DIR}/grand-entry-${w}.avif`),
    sharp(SRC)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(`${OUT_DIR}/grand-entry-${w}.webp`)
  );
}

const results = await Promise.all(tasks);
for (const r of results) {
  console.log(`${r.format} ${r.width}x${r.height} → ${(r.size / 1024).toFixed(1)} KB`);
}
