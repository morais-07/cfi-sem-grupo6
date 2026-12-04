// Ponto de entrada comum: estilos, tipos de letra, shell e página ativa (definida em <body data-page>).
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/inter';
import './styles/main.css';
import './styles/pages.css';
import './styles/pitch.css';

import { renderShell } from './lib/shell.js';
import { initReveal } from './lib/util.js';

const PAGES = {
  home: () => import('./pages/home.js'),
  tecnologia: () => import('./pages/tecnologia.js'),
  plano: () => import('./pages/plano.js'),
  impacto: () => import('./pages/impacto.js'),
  equipa: () => import('./pages/equipa.js'),
};

const page = document.body.dataset.page || 'home';
renderShell(page);

const main = document.getElementById('conteudo');
PAGES[page]().then((mod) => {
  main.innerHTML = mod.render();
  mod.mount?.(main);
  initReveal(main);
  // Chegada com âncora (#…): garantir o scroll após a renderização dinâmica.
  if (location.hash) {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) requestAnimationFrame(() => t.scrollIntoView());
  }
});
