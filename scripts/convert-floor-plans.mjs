import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, parse } from "node:path";

const SRC_DIR = "public/2d floor plans";
const OUT_DIR = "public/floor-plans";
const WIDTHS = [400, 800, 1200, 2000];
const AVIF_OPTS = { quality: 50, effort: 4 };
const WEBP_OPTS = { quality: 72, effort: 4 };

sharp.cache(false);
sharp.concurrency(1);

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function convertOne(file) {
  const inputPath = join(SRC_DIR, file);
  const base = slugify(parse(file).name);
  const tasks = [];

  for (const w of WIDTHS) {
    const avifOut = join(OUT_DIR, `${base}-${w}.avif`);
    const webpOut = join(OUT_DIR, `${base}-${w}.webp`);
    if (!existsSync(avifOut)) {
      tasks.push(
        sharp(inputPath, { limitInputPixels: false })
          .resize({ width: w, withoutEnlargement: true })
          .avif(AVIF_OPTS)
          .toFile(avifOut)
          .then(() => console.log(`  ✓ ${base}-${w}.avif`))
      );
    }
    if (!existsSync(webpOut)) {
      tasks.push(
        sharp(inputPath, { limitInputPixels: false })
          .resize({ width: w, withoutEnlargement: true })
          .webp(WEBP_OPTS)
          .toFile(webpOut)
          .then(() => console.log(`  ✓ ${base}-${w}.webp`))
      );
    }
  }

  const lqipOut = join(OUT_DIR, `${base}-lqip.webp`);
  if (!existsSync(lqipOut)) {
    tasks.push(
      sharp(inputPath, { limitInputPixels: false })
        .resize({ width: 24 })
        .blur(2)
        .webp({ quality: 40 })
        .toFile(lqipOut)
        .then(() => console.log(`  ✓ ${base}-lqip.webp`))
    );
  }

  await Promise.all(tasks);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const files = (await readdir(SRC_DIR)).filter((f) => /\.(png|jpe?g)$/i.test(f));
  console.log(`Found ${files.length} source plans. Converting → ${OUT_DIR}`);
  console.log(`Widths: ${WIDTHS.join(", ")} px | Formats: avif + webp + lqip\n`);

  let i = 0;
  for (const file of files) {
    i += 1;
    console.log(`[${i}/${files.length}] ${file}`);
    try {
      await convertOne(file);
    } catch (err) {
      console.error(`  ✗ failed: ${file}`, err.message);
    }
  }

  const out = await readdir(OUT_DIR);
  let total = 0;
  for (const f of out) {
    const s = await stat(join(OUT_DIR, f));
    total += s.size;
  }
  console.log(`\nDone. ${out.length} files, ${(total / 1024 / 1024).toFixed(2)} MB total in ${OUT_DIR}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
