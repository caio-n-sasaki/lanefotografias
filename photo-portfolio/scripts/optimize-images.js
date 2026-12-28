const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const sourceAssets = path.resolve(__dirname, '..', 'src', 'assets');
const sourcePortfolio = path.join(sourceAssets, 'portfolio');
const sourceProfile = path.join(sourceAssets, 'profile_picture.jpg');
const generatedAssets = path.resolve(__dirname, '..', 'src', 'generated-assets');
const generatedPortfolio = path.join(generatedAssets, 'portfolio');
const generatedProfile = path.join(generatedAssets, 'profile_picture.webp');
const supportedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function optimizeDirectory(sourceDirectory, outputDirectory) {
  const entries = fs.readdirSync(sourceDirectory, { withFileTypes: true });
  fs.mkdirSync(outputDirectory, { recursive: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDirectory, entry.name);

    if (entry.isDirectory()) {
      await optimizeDirectory(sourcePath, path.join(outputDirectory, entry.name));
      continue;
    }

    if (!supportedExtensions.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    const webpPath = path.join(outputDirectory, `${path.parse(entry.name).name}.webp`);
    await sharp(sourcePath)
      .rotate()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(webpPath);
  }
}

async function optimizeImages() {
  if (!fs.existsSync(sourceProfile)) {
    throw new Error(`Profile photo not found: ${sourceProfile}`);
  }
  if (!fs.existsSync(sourcePortfolio)) {
    throw new Error(`Portfolio image folder not found: ${sourcePortfolio}`);
  }

  fs.rmSync(generatedPortfolio, { recursive: true, force: true });
  fs.mkdirSync(generatedAssets, { recursive: true });

  await optimizeDirectory(sourcePortfolio, generatedPortfolio);
  await sharp(sourceProfile)
    .rotate()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(generatedProfile);
}

optimizeImages().catch((error) => {
  console.error('Failed to optimize portfolio images:', error);
  process.exitCode = 1;
});
