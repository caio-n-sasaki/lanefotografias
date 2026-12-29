# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Fotos do portfólio

Este app usa Create React App (`react-scripts`). O campo `homepage`
no `package.json` configura os caminhos dos arquivos para o GitHub Pages do
repositório `caio-n-sasaki/lanefotografias`. O workflow
[deploy.yml](../.github/workflows/deploy.yml) instala e compila o projeto nesta
pasta e publica `build/` ao receber push em `main`. Em **Settings > Pages**,
selecione **GitHub Actions** como fonte de publicação.

Coloque a foto de perfil em `src/assets/profile_picture.jpg`. As fotos do
carrossel vão em `src/assets/portfolio/carrossel/`; as outras fotos vão em
pastas por evento dentro de `src/assets/portfolio/`.

Antes de iniciar ou compilar, o projeto gera cópias WebP otimizadas em
`src/generated-assets/`. Os originais não são alterados; essa pasta é gerada
automaticamente e ignorada pelo Git. Para otimizar manualmente, execute
`npm run optimize:images`. Reinicie `npm start` após adicionar ou remover fotos.

O carrossel horizontal usa Swiper.
Fotos em retrato mantêm sua proporção original; fotos em paisagem são recortadas
para caber no quadro retrato. Não há texto sobreposto. No celular, deslize para os
lados para navegar. Adicione ou remova fotos nessa pasta para atualizar os slides.

A seção “Encontre seu momento” lê as outras pastas de `src/assets/portfolio/`.
Organize as fotos por evento, por exemplo `Casamento Cecília e Hudson`,
`Ensaio Gestante Darah`, `casamento-civil` ou `batizado`. O tipo é identificado
pelo início do nome da pasta; fotos dentro de `carrossel` não aparecem nessa seção.

São aceitos arquivos `.jpg`, `.jpeg`, `.png` e `.webp`. O nome do arquivo vira o
título da foto: por exemplo, `um-dia-para-lembrar.jpg` aparece como “Um dia para
lembrar”. As pastas de eventos podem ficar vazias até receberem fotos.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
