#!/usr/bin/env node
/**
 * Image optimization pipeline.
 *
 * Reads originals from `assets-source/` and writes responsive
 * AVIF + WebP + JPEG variants to `public/img/flatburger/`.
 *
 * Output naming: <slug>-<width>.<ext>
 * Widths: 480, 960, 1600  (480 used on mobile, 960 default, 1600 retina/hero)
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = "assets-source";
const OUT_DIR = path.join("public", "img", "flatburger");
const WIDTHS = [480, 960, 1600];
const QUALITY = { avif: 55, webp: 72, jpeg: 78 };

function slugify(name) {
  const base = name.replace(/\.(jpe?g|png)$/i, "");
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function processFile(file) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) return null;

  const slug = slugify(file);
  const src = path.join(SOURCE_DIR, file);
  const buffer = await fs.readFile(src);
  const meta = await sharp(buffer).metadata();
  const origWidth = meta.width || 1600;

  const variants = WIDTHS.filter((w) => w <= origWidth);
  if (variants.length === 0) variants.push(origWidth);

  const written = [];
  for (const width of variants) {
    const base = sharp(buffer).rotate().resize({ width, withoutEnlargement: true });

    const avifPath = path.join(OUT_DIR, `${slug}-${width}.avif`);
    const webpPath = path.join(OUT_DIR, `${slug}-${width}.webp`);
    const jpegPath = path.join(OUT_DIR, `${slug}-${width}.jpg`);

    await Promise.all([
      base.clone().avif({ quality: QUALITY.avif, effort: 4 }).toFile(avifPath),
      base.clone().webp({ quality: QUALITY.webp, effort: 5 }).toFile(webpPath),
      base.clone().jpeg({ quality: QUALITY.jpeg, mozjpeg: true, progressive: true }).toFile(jpegPath),
    ]);

    const [avifStat, webpStat, jpegStat] = await Promise.all([
      fs.stat(avifPath),
      fs.stat(webpPath),
      fs.stat(jpegPath),
    ]);
    written.push({ width, avif: avifStat.size, webp: webpStat.size, jpeg: jpegStat.size });
  }

  return {
    src: file,
    slug,
    origSize: buffer.length,
    variants: written,
  };
}

function fmt(bytes) {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)}MB`;
}

async function main() {
  await ensureDir(OUT_DIR);

  const files = (await fs.readdir(SOURCE_DIR))
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort();

  if (files.length === 0) {
    console.error(`No source images found in ${SOURCE_DIR}/`);
    process.exit(1);
  }

  console.log(`Optimizing ${files.length} images → ${OUT_DIR}\n`);

  let totalIn = 0;
  let totalOut = 0;

  for (const file of files) {
    const result = await processFile(file);
    if (!result) continue;
    totalIn += result.origSize;
    const fileOut = result.variants.reduce(
      (sum, v) => sum + v.avif + v.webp + v.jpeg,
      0,
    );
    totalOut += fileOut;
    console.log(
      `  ${result.src.padEnd(48)} ${fmt(result.origSize).padStart(8)} → ${fmt(fileOut).padStart(8)}  (${result.slug})`,
    );
  }

  console.log(
    `\nTotal: ${fmt(totalIn)} → ${fmt(totalOut)}  (${(((totalIn - totalOut) / totalIn) * 100).toFixed(1)}% smaller)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
