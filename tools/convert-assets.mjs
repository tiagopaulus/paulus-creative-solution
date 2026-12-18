// Stage 1: convert approved assets into site/assets/img (WebP) and site/assets/logos (PNG).
// Usage: node tools/convert-assets.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = f => path.join(root, 'assets', f);
const imgDir = path.join(root, 'site/assets/img');
const logoDir = path.join(root, 'site/assets/logos');
const ss = t => `스크린샷 2026-${t}.png`;

const photos = {
  'image-01csweb.jpg': 'sight-beyond-seeing',
  'image-02csweb.jpg': 'hyundai-nano-cooling',
  [ss('09-17 101016')]: 'work-sofa-couple',
  [ss('09-17 101443')]: 'house-of-mccain',
  [ss('09-23 155750')]: 'stayfolio',
  [ss('09-23 154843')]: 'work-garden-generations',
  [ss('09-23 155201')]: 'work-girl-eating',
  [ss('09-23 162529')]: 'work-arms-open',
  [ss('09-23 162719')]: 'work-red-scarf',
  [ss('09-23 162905')]: 'work-doorstep-wave',
  [ss('09-23 163226')]: 'work-balloons',
  [ss('09-23 163542')]: 'work-silhouette',
  [ss('09-28 171955')]: 'sbs-process-01',
  [ss('09-28 172011')]: 'sbs-process-02',
  [ss('09-28 172106')]: 'sbs-process-03',
  [ss('09-29 104908')]: 'sbs-gallery-01',
  [ss('09-29 104948')]: 'sbs-gallery-02',
  [ss('09-29 104756')]: 'sbs-gallery-03',
  [ss('09-29 104650')]: 'sbs-gallery-04',
  [ss('09-30 140025')]: 'hyundai-shucle',
  [ss('09-30 140816')]: 'related-gate',
  'IMG_4835.jpeg': 'sbs-thoughts-03-sketch',
  [ss('09-17 141518')]: 'expertise-01-creative-direction',
  [ss('09-17 152549')]: 'expertise-02-art-direction',
  [ss('09-17 162551')]: 'expertise-03-copywriting',
  'IMG_4834.jpeg': 'team-saffaan-qadir',
  'IMG_4844.jpeg': 'team-saffaan-qadir-flip',
  'IMG_4831.jpeg': 'team-lee-jisu',
  'IMG_4845.jpeg': 'team-lee-jisu-flip',
  'IMG_4832.jpg': 'team-jaeyoung-jung',
  'IMG_4843.jpeg': 'team-jaeyoung-jung-flip',
};

const logos = {
  'Hyundai_Motor_Group_CI_BLACK.png': 'partner-hyundai-motor-group',
  'icheongonsa.png': 'partner-incheon-ih',
  'mccain-logo-black-and-white.png': 'partner-mccain',
  'vidawell.png': 'partner-vidawell',
  'korean_tourism_org.png': 'partner-korea-tourism',
  'oneblack.png': 'award-one-show',
  'cannes-lions-logo-1.png': 'award-cannes-lions',
  'sabre_trans.png': 'award-sabre',
  'spikes_trans.png': 'award-spikes-asia',
  'lia_trans.png': 'award-lia',
};

await mkdir(imgDir, { recursive: true });
await mkdir(logoDir, { recursive: true });

// Narrower caps for images that only ever show small (paper grain makes the sketch heavy).
const maxWidth = { 'sbs-thoughts-03-sketch': 1200 };

for (const [f, name] of Object.entries(photos)) {
  const info = await sharp(src(f), { limitInputPixels: false })
    .rotate() // respect EXIF orientation on phone photos
    .flatten({ background: '#ffffff' })
    .resize({ width: maxWidth[name] ?? 2400, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(imgDir, `${name}.webp`));
  console.log(`img   ${name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);

  // Smaller variants for srcset (phones, thumbnails). Skipped when the source is already that small.
  for (const w of [640, 1280]) {
    if (w >= info.width) continue;
    await sharp(src(f), { limitInputPixels: false })
      .rotate()
      .flatten({ background: '#ffffff' })
      .resize({ width: w })
      .webp({ quality: 78 })
      .toFile(path.join(imgDir, `${name}-${w}.webp`));
  }
}

for (const [f, name] of Object.entries(logos)) {
  const info = await sharp(src(f), { limitInputPixels: false })
    .trim() // drop empty transparent margins so tiles can size logos consistently
    .resize({ width: 800, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(logoDir, `${name}.png`));
  console.log(`logo  ${name}.png  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
}
