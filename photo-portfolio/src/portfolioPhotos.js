import { titleFromFileName } from './photoUtils';

export const eventTypes = [
  'Casamento',
  'Casamento Civil',
  'Batizado',
  'Aniversário',
  'Ensaio',
  'Outro tipo de evento',
];

const photoCategoryOrder = [
  'Casamento',
  'Ensaio',
  'Aniversário',
  'Casamento Civil',
  'Batizado',
  'Outro tipo de evento',
];

const imageContext = require.context(
  './generated-assets/portfolio',
  true,
  /\.(jpe?g|png|webp)$/i
);

function categoryFromFolder(folderName) {
  const folder = folderName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  if (folder.startsWith('casamento-civil')) {
    return 'Casamento Civil';
  }
  if (folder.startsWith('casamento')) {
    return 'Casamento';
  }
  if (folder.startsWith('batizado')) {
    return 'Batizado';
  }
  if (folder.startsWith('aniversario')) {
    return 'Aniversário';
  }
  if (folder.startsWith('ensaio')) {
    return 'Ensaio';
  }
  if (folder.startsWith('outro-tipo-de-evento')) {
    return 'Outro tipo de evento';
  }

  return null;
}

const photos = imageContext
  .keys()
  .flatMap((imagePath) => {
    const pathParts = imagePath.replace(/^\.\//, '').split('/');
    const fileName = pathParts.pop();
    const folder = pathParts[0];

    if (!folder || folder.toLowerCase() === 'carrossel') {
      return [];
    }

    const category = categoryFromFolder(folder);
    if (!category) {
      throw new Error(`Unknown portfolio event folder "${folder}" in ${imagePath}.`);
    }

    const title = titleFromFileName(fileName);

    return [{
      id: imagePath,
      title,
      category,
      image: imageContext(imagePath),
      alt: `${title} — ${category}`,
    }];
  })
  .sort((first, second) => {
    const categoryOrder =
      photoCategoryOrder.indexOf(first.category) - photoCategoryOrder.indexOf(second.category);
    return categoryOrder || first.title.localeCompare(second.title, 'pt-BR');
  });

export default photos;
