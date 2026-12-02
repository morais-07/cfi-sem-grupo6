import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const r = (p) => fileURLToPath(new URL(p, import.meta.url));

// BASE_PATH é definido no workflow do GitHub Pages (ex.: "/nome-do-repositorio/").
// Localmente e em Netlify/Vercel fica "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  build: {
    rollupOptions: {
      input: {
        main: r('./index.html'),
        tecnologia: r('./tecnologia/index.html'),
        plano: r('./plano-orcamento/index.html'),
        impacto: r('./impacto-etica/index.html'),
        equipa: r('./equipa/index.html'),
      },
    },
  },
});
