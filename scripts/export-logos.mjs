import sharp from 'sharp';
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const sourceLogo = 'public/Zeichenfläche 1.png';

console.log('🎨 Generating PNG variants from source logo...');

// Generate PNG variants from the source PNG
for (const size of [512, 1024]) {
  const out = `public/mark@${size === 512 ? '2x' : '4x'}.png`;

  await sharp(sourceLogo)
    .resize(size, size, { fit: 'inside', withoutEnlargement: false })
    .png({ compressionLevel: 9, quality: 95 })
    .toFile(out);

  console.log(`✅ ${out} (${size}x${size}px)`);
}

// Also create a favicon
await sharp(sourceLogo)
  .resize(32, 32, { fit: 'inside', withoutEnlargement: false })
  .png({ compressionLevel: 9, quality: 95 })
  .toFile('public/favicon.png');

console.log('✅ public/favicon.png (32x32px)');

// Create an ICO version for better browser support
await sharp(sourceLogo)
  .resize(32, 32, { fit: 'inside', withoutEnlargement: false })
  .png({ compressionLevel: 9, quality: 95 })
  .toFile('public/favicon.ico');

console.log('✅ public/favicon.ico (32x32px)');

console.log('🎉 All logo variants exported successfully!');
