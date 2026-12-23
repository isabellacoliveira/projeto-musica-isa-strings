# React + TypeScript + Vite

## Vídeos do YouTube

A seção de vídeos consulta automaticamente a função `/api/youtube` ao abrir a
página. A função busca todas as páginas da playlist de uploads do canal e usa
um cache de cinco minutos na Vercel para reduzir o consumo da API. Os vídeos
mais recentes aparecem primeiro, e a busca é feita localmente na lista carregada.

Para configurar a publicação:

1. Crie uma chave para a YouTube Data API v3 no Google Cloud e restrinja seu uso
   à API e, quando possível, à infraestrutura autorizada.
2. Na Vercel, adicione a variável de ambiente **`YOUTUBE_API_KEY`** ao projeto
   para os ambientes desejados e faça um novo deploy. Não use o prefixo `VITE_`:
   a chave deve ficar apenas no servidor.
3. Para testar localmente a função junto com o site, use `vercel dev` com a
   variável configurada no ambiente local. `npm run dev` inicia apenas o Vite,
   sem as funções da Vercel.

Se a consulta falhar ou a chave não estiver configurada, o site apresenta um
aviso e usa o catálogo salvo em `src/data/youtube-catalog.json`, que pode estar
desatualizado. Os instrumentos anotados nesse arquivo são preservados para vídeos
existentes; novos vídeos aparecem sem instrumento até serem anotados ali.
O script `buscar-videos.py` é opcional, exige `YOUTUBE_API_KEY` no ambiente e
gera apenas `videos.json`; ele não atualiza automaticamente o catálogo salvo.

Uma chave anteriormente incluída no script deve ser revogada no Google Cloud:
removê-la do arquivo não a remove do histórico do Git.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
