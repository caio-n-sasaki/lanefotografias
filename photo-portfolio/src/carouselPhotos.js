import { titleFromFileName } from './photoUtils';

const imageContext = require.context(
  './generated-assets/portfolio/carrossel',
  false,
  /\.(jpe?g|png|webp)$/i
);

const photos = imageContext.keys().map((imagePath) => {
  const fileName = imagePath.split('/').pop();
  const title = titleFromFileName(fileName);

  return {
    id: imagePath,
    title,
    category: 'Carrossel',
    image: imageContext(imagePath),
    alt: title,
  };
});

export default photos;
