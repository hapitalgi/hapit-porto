const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const MAX_SIZE = 800;

function getAllImages(dir) {
  const files = fs.readdirSync(dir);
  return files.filter(f => {
    const ext = path.extname(f).toLowerCase();
    return ['.jpg', '.jpeg', '.png'].includes(ext);
  }).map(f => path.join(dir, f));
}

async function resizeImage(filePath) {
  const original = fs.statSync(filePath).size;
  const ext = path.extname(filePath).toLowerCase();

  const image = sharp(filePath);
  const metadata = await image.metadata();

  const longestSide = Math.max(metadata.width, metadata.height);
  if (longestSide <= MAX_SIZE) {
    console.log(`  SKIP ${path.basename(filePath)} — ${metadata.width}x${metadata.height} already small`);
    return;
  }

  const resizeOpts = {
    fit: 'inside',
    withoutEnlargement: true,
    [metadata.width >= metadata.height ? 'width' : 'height']: MAX_SIZE,
  };

  let pipeline = image.resize(resizeOpts);

  if (ext === '.jpg' || ext === '.jpeg') {
    pipeline = pipeline.jpeg({ quality: 100, mozjpeg: false });
  } else if (ext === '.png') {
    pipeline = pipeline.png({ compressionLevel: 6 }); // lossless
  }

  await pipeline.toFile(filePath + '.tmp');
  fs.renameSync(filePath + '.tmp', filePath);

  const newSize = fs.statSync(filePath).size;
  const saved = ((1 - newSize / original) * 100).toFixed(0);
  console.log(`  OK   ${path.basename(filePath)} — ${metadata.width}x${metadata.height} → ${newSize/1024}KB (${saved}% smaller)`);
}

async function main() {
  const galDir = path.join(__dirname, 'public', 'aset', 'Galeri');
  const asetDir = path.join(__dirname, 'public', 'aset');

  const galFiles = getAllImages(galDir);
  const asetFiles = getAllImages(asetDir).filter(f => path.basename(f) !== 'Foto-profile.png');

  const allFiles = [...galFiles, ...asetFiles];

  console.log(`Found ${allFiles.length} images to resize...\n`);

  for (const file of allFiles) {
    try {
      await resizeImage(file);
    } catch (e) {
      console.error(`  ERR  ${path.basename(file)}: ${e.message}`);
    }
  }

  console.log('\nDone!');
}

main();
