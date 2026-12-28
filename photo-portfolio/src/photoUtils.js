export function titleFromFileName(fileName) {
  const title = fileName
    .replace(/\.[^.]+$/, '')
    .split(/[-_ ]+/)
    .filter(Boolean)
    .join(' ');

  return `${title.slice(0, 1).toLocaleUpperCase('pt-BR')}${title.slice(1)}`;
}
