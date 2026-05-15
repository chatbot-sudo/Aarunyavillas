import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "public/images/blue.jpg";
const OUT_DIR = "public/splash";

await mkdir(OUT_DIR, { recursive: true });

const widths = [1280, 1920];
const tasks = [];

for (const w of widths) {
  tasks.push(
    sharp(SRC)
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 55, effort: 5 })
      .toFile(`${OUT_DIR}/villa-hero-${w}.avif`),
    sharp(SRC)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(`${OUT_DIR}/villa-hero-${w}.webp`)
  );
}

tasks.push(
  sharp(SRC).resize({ width: 32 }).blur(2).webp({ quality: 35 }).toFile(`${OUT_DIR}/villa-hero-lqip.webp`)
);

const results = await Promise.all(tasks);
for (const r of results) {
  console.log(`${r.format} ${r.width}x${r.height} → ${(r.size / 1024).toFixed(1)} KB`);
}
