// Stage 0: cut each design/*.png into 1440px-wide JPG slices (~1600px tall) in design/_preview/.
// Usage: node tools/slice-previews.mjs [nameFilter...]   (run from repo root or tools/)
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

sharp.cache(false);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const designDir = path.join(root, 'design');
const outDir = path.join(designDir, '_preview');
const WIDTH = 1440;
const SLICE_H = 1600;

await mkdir(outDir, { recursive: true });
// Optional args: only slice files whose name contains one of them, e.g. `node tools/slice-previews.mjs LIST`
const only = process.argv.slice(2);
const files = (await readdir(designDir)).filter(f => f.toLowerCase().endsWith('.png') && (!only.length || only.some(o => f.includes(o))));

for (const file of files) {
  const src = path.join(designDir, file);
  const meta = await sharp(src, { limitInputPixels: false }).metadata();
  const scaledH = Math.round(meta.height * WIDTH / meta.width);
  // Resize once into a raw buffer, then cut slices from it.
  const { data, info } = await sharp(src, { limitInputPixels: false })
    .flatten({ background: '#ffffff' })
    .resize({ width: WIDTH })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const base = path.parse(file).name;
  const count = Math.ceil(info.height / SLICE_H);
  for (let i = 0; i < count; i++) {
    const top = i * SLICE_H;
    const h = Math.min(SLICE_H, info.height - top);
    await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
      .extract({ left: 0, top, width: info.width, height: h })
      .jpeg({ quality: 82 })
      .toFile(path.join(outDir, `${base}_${String(i + 1).padStart(2, '0')}.jpg`));
  }
  console.log(`${file}: ${meta.width}x${meta.height} -> ${WIDTH}x${scaledH}, ${count} slices`);
}
