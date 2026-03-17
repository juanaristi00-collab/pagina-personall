import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const INPUT = 'Whisk_gdzykjnxcdo2igo10cnxetytqjm1qtl5e2m50sn-ezgif.com-video-to-webp-converter.webp';
const OUT_DIR = path.join('public', 'sequence');

fs.mkdirSync(OUT_DIR, { recursive: true });

const image = sharp(INPUT, { animated: true });
const metadata = await image.metadata();

const { width, height, pages } = metadata;
const pageHeight = height / pages;

console.log(`Animated WebP: ${width}x${pageHeight}, ${pages} frames`);

for (let i = 0; i < pages; i++) {
  const frameNum = String(i + 1).padStart(4, '0');
  const outPath = path.join(OUT_DIR, `frame_${frameNum}.webp`);
  
  await sharp(INPUT, { animated: true, pages: 1, page: i })
    .resize(width, pageHeight)
    .webp({ quality: 85 })
    .toFile(outPath);
  
  process.stdout.write(`\rExtracted frame ${i + 1}/${pages}`);
}

console.log('\nDone!');
